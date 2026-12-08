// Copyright 2026 The supnet Authors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

package license

import (
	"context"
	"encoding/hex"
	"fmt"
	"strings"

	"github.com/tetratelabs/wazero"
	"github.com/tetratelabs/wazero/api"
)

const (
	abiVersion      = 1
	maxRequestSize  = 2 * 1024 * 1024
	maxResponseSize = 2 * 1024 * 1024
)

type wasmHost struct {
	runtime wazero.Runtime
	module  api.Module
	memory  api.Memory
	alloc   api.Function
	invoke  api.Function
	free    api.Function
}

// newWasmHost loads sigil_core.wasm. expectedSM3, when non-empty, is verified
// before instantiation.
func newWasmHost(ctx context.Context, wasmBytes []byte, expectedSM3 string) (*wasmHost, error) {
	if expectedSM3 != "" {
		sum := sumSM3(wasmBytes)
		got := hex.EncodeToString(sum[:])
		if !strings.EqualFold(got, expectedSM3) {
			return nil, fmt.Errorf("license: core SM3 mismatch: expected %s, got %s", expectedSM3, got)
		}
	}

	rt := wazero.NewRuntime(ctx)
	compiled, err := rt.CompileModule(ctx, wasmBytes)
	if err != nil {
		_ = rt.Close(ctx)
		return nil, fmt.Errorf("license: compile core: %w", err)
	}
	if len(compiled.ImportedFunctions()) != 0 {
		_ = compiled.Close(ctx)
		_ = rt.Close(ctx)
		return nil, fmt.Errorf("license: core must not import host functions")
	}
	mod, err := rt.InstantiateModule(ctx, compiled, wazero.NewModuleConfig())
	if err != nil {
		_ = compiled.Close(ctx)
		_ = rt.Close(ctx)
		return nil, fmt.Errorf("license: instantiate core: %w", err)
	}
	host := &wasmHost{runtime: rt, module: mod, memory: mod.Memory()}
	if host.memory == nil {
		host.Close(ctx)
		return nil, fmt.Errorf("license: core has no exported memory")
	}

	versionFn := mod.ExportedFunction("sigil_abi_version")
	if versionFn == nil {
		host.Close(ctx)
		return nil, fmt.Errorf("license: missing sigil_abi_version")
	}
	version, err := versionFn.Call(ctx)
	if err != nil {
		host.Close(ctx)
		return nil, fmt.Errorf("license: sigil_abi_version: %w", err)
	}
	if len(version) != 1 || version[0] != abiVersion {
		host.Close(ctx)
		return nil, fmt.Errorf("license: unsupported core ABI version: %v", version)
	}

	host.alloc = mod.ExportedFunction("sigil_alloc")
	host.invoke = mod.ExportedFunction("sigil_invoke")
	host.free = mod.ExportedFunction("sigil_free")
	if host.alloc == nil || host.invoke == nil || host.free == nil {
		host.Close(ctx)
		return nil, fmt.Errorf("license: core is missing sigil_alloc/invoke/free")
	}
	return host, nil
}

func (h *wasmHost) Close(ctx context.Context) {
	if h.runtime != nil {
		_ = h.runtime.Close(ctx)
	}
}

// Invoke performs one ABI call and returns the response bytes.
func (h *wasmHost) Invoke(ctx context.Context, request []byte) ([]byte, error) {
	if len(request) == 0 || len(request) > maxRequestSize {
		return nil, fmt.Errorf("license: request size out of range")
	}

	allocated, err := h.alloc.Call(ctx, uint64(len(request)))
	if err != nil {
		return nil, fmt.Errorf("license: sigil_alloc: %w", err)
	}
	if len(allocated) != 1 {
		return nil, fmt.Errorf("license: sigil_alloc returned %d values", len(allocated))
	}
	reqPtr := uint32(allocated[0])
	if reqPtr == 0 {
		return nil, fmt.Errorf("license: sigil_alloc returned 0")
	}
	if !h.memory.Write(reqPtr, request) {
		_, _ = h.free.Call(ctx, uint64(reqPtr), uint64(len(request)))
		return nil, fmt.Errorf("license: request does not fit in wasm memory")
	}

	packedValues, err := h.invoke.Call(ctx, uint64(reqPtr), uint64(len(request)))
	_, _ = h.free.Call(ctx, uint64(reqPtr), uint64(len(request)))
	if err != nil {
		return nil, fmt.Errorf("license: sigil_invoke: %w", err)
	}
	if len(packedValues) != 1 {
		return nil, fmt.Errorf("license: sigil_invoke returned %d values", len(packedValues))
	}

	packed := packedValues[0]
	outPtr := uint32(packed >> 32)
	outLen := uint32(packed)
	if outPtr == 0 || outLen == 0 {
		return nil, fmt.Errorf("license: core returned an empty response buffer")
	}
	if outLen > maxResponseSize {
		return nil, fmt.Errorf("license: core response is too large")
	}
	if uint64(outPtr)+uint64(outLen) > uint64(h.memory.Size()) {
		return nil, fmt.Errorf("license: core response points outside wasm memory")
	}

	out, ok := h.memory.Read(outPtr, outLen)
	if !ok {
		return nil, fmt.Errorf("license: failed to read core response")
	}
	response := append([]byte(nil), out...)
	_, _ = h.free.Call(ctx, uint64(outPtr), uint64(outLen))
	return response, nil
}
