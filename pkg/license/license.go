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

// Package license verifies Sigil (.sigil) licenses for supnets. Verification
// can use the embedded Sigil Core WebAssembly module or the Go SM2/SM3 path.
package license

import (
	"context"
	"crypto/elliptic"
	"crypto/hmac"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"math/big"
	"os"
	"strings"
	"time"

	"github.com/tjfoc/gmsm/sm2"
)

const licenseMagic = "SIGIL1"

// Config configures a Verifier.
type Config struct {
	// LicenseFile is the path to the .sigil license.
	LicenseFile string
	// Optional state files. Defaults live next to the license file.
	StateFile  string
	AnchorFile string
	SecretFile string
	// IssuerPublicKey is the SEC1 uncompressed hex public key used to verify
	// licenses in Go. Required when UseCore is false.
	IssuerPublicKey string
	// UseCore enables verification through sigil_core.wasm. The core must be
	// rebuilt with SIGIL_TRUSTED_PUBKEYS matching your issuer key.
	UseCore bool
	// CoreFile optionally overrides the embedded sigil_core.wasm.
	CoreFile string
	// CoreSM3 optionally pins the core hash (hex).
	CoreSM3 string
	// MachineID is sent as the hardware profile for strict/flexible binding.
	MachineID string
}

// Verifier holds a loaded Sigil Core instance.
type Verifier struct {
	cfg  Config
	host *wasmHost
}

// New loads the core and prepares a verifier.
func New(ctx context.Context, cfg Config) (*Verifier, error) {
	if cfg.LicenseFile == "" {
		return nil, errors.New("license: license file is required")
	}
	// Default to the embedded Sigil Core. The Go verification path is used
	// only when an issuer public key is configured and the core is not forced.
	useWasm := cfg.UseCore || cfg.CoreFile != "" || cfg.IssuerPublicKey == ""
	if !useWasm {
		return &Verifier{cfg: cfg}, nil
	}
	core := coreWASM
	if cfg.CoreFile != "" {
		b, err := os.ReadFile(cfg.CoreFile)
		if err != nil {
			return nil, fmt.Errorf("license: read core: %w", err)
		}
		core = b
	}
	host, err := newWasmHost(ctx, core, cfg.CoreSM3)
	if err != nil {
		return nil, err
	}
	return &Verifier{cfg: cfg, host: host}, nil
}

// Close releases the Wasm runtime.
func (v *Verifier) Close(ctx context.Context) {
	if v.host != nil {
		v.host.Close(ctx)
	}
}

func (v *Verifier) profile() json.RawMessage {
	machineID := v.cfg.MachineID
	if machineID == "" {
		machineID = "unknown"
	}
	components := []map[string]any{}
	if v.cfg.MachineID != "" {
		components = append(components, map[string]any{
			"kind": "machine_id", "value": v.cfg.MachineID, "weight": 100,
		})
	}
	profile, err := json.Marshal(map[string]any{
		"machine_id": machineID,
		"components": components,
	})
	if err != nil {
		return json.RawMessage(`{"machine_id":"unknown","components":[]}`)
	}
	return profile
}

func (v *Verifier) readLicense() ([]byte, error) {
	data, err := os.ReadFile(v.cfg.LicenseFile)
	if err != nil {
		return nil, fmt.Errorf("license: read license: %w", err)
	}
	return data, nil
}

func (v *Verifier) invoke(ctx context.Context, req coreRequest) (*coreResponse, error) {
	requestBytes, err := json.Marshal(req)
	if err != nil {
		return nil, fmt.Errorf("license: encode request: %w", err)
	}
	responseBytes, err := v.host.Invoke(ctx, requestBytes)
	if err != nil {
		return nil, err
	}
	var resp coreResponse
	if err := json.Unmarshal(responseBytes, &resp); err != nil {
		return nil, fmt.Errorf("license: decode core response: %w", err)
	}
	if !resp.OK {
		return &resp, fmt.Errorf("license: %s (code %d)", resp.Message, resp.Code)
	}
	return &resp, nil
}

// Verify checks the signature, time window and hardware binding.
func (v *Verifier) Verify(ctx context.Context) (*Info, *coreResponse, error) {
	licenseBytes, err := v.readLicense()
	if err != nil {
		return nil, nil, err
	}
	if v.host == nil {
		info, err := v.verifyGo(licenseBytes)
		return info, nil, err
	}
	resp, err := v.invoke(ctx, coreRequest{
		Op:         "verify",
		LicenseHex: hex.EncodeToString(licenseBytes),
		Profile:    v.profile(),
		Now:        time.Now().Unix(),
	})
	if err != nil {
		return nil, resp, err
	}
	info, err := parseInfo(licenseBytes)
	if err != nil {
		return nil, resp, err
	}
	var reviewed struct {
		MachineScoreBP int `json:"machine_score_bp"`
	}
	_ = json.Unmarshal(resp.License, &reviewed)
	info.MachineScoreBP = reviewed.MachineScoreBP
	return info, resp, nil
}

// Status verifies the license and advances the persisted usage state.
func (v *Verifier) Status(ctx context.Context) (*Info, *coreResponse, error) {
	licenseBytes, err := v.readLicense()
	if err != nil {
		return nil, nil, err
	}
	if v.host == nil {
		info, err := v.verifyGo(licenseBytes)
		return info, nil, err
	}
	paths := resolvePaths(v.cfg.LicenseFile, v.cfg.StateFile, v.cfg.AnchorFile, v.cfg.SecretFile)
	lock, err := lockState(paths)
	if err != nil {
		return nil, nil, err
	}
	defer func() { _ = lock.Unlock() }()

	stateHex, err := readHexFile(paths.state)
	if err != nil {
		return nil, nil, err
	}
	anchorHex, err := readHexFile(paths.anchor)
	if err != nil {
		return nil, nil, err
	}
	secret, err := ensureSecret(paths.secret)
	if err != nil {
		return nil, nil, err
	}

	resp, err := v.invoke(ctx, coreRequest{
		Op:              "status",
		LicenseHex:      hex.EncodeToString(licenseBytes),
		Profile:         v.profile(),
		Now:             time.Now().Unix(),
		StateHex:        stateHex,
		AnchorHex:       anchorHex,
		DeviceSecretHex: hex.EncodeToString(secret),
	})
	if err != nil {
		return nil, resp, err
	}
	if resp.StateHex != nil {
		if err := writeHexAtomic(paths.state, *resp.StateHex); err != nil {
			return nil, resp, err
		}
	}
	if resp.AnchorHex != nil {
		if err := writeHexAtomic(paths.anchor, *resp.AnchorHex); err != nil {
			return nil, resp, err
		}
	}
	info, err := parseInfo(licenseBytes)
	if err != nil {
		return nil, resp, err
	}
	return info, resp, nil
}

// VerifyBytes validates a .sigil file against an issuer public key without the
// Wasm core. It is used by the server when importing licenses.
func VerifyBytes(licenseBytes []byte, issuerPublicKeyHex string) (*Info, error) {
	v := &Verifier{cfg: Config{IssuerPublicKey: issuerPublicKeyHex}}
	return v.verifyGo(licenseBytes)
}

// InspectBytes extracts the signed payload and parsed info from a .sigil file
// without verifying its signature. Callers must verify separately before
// trusting the result.
func InspectBytes(licenseBytes []byte) (json.RawMessage, *Info, error) {
	if len(licenseBytes) < 85 || string(licenseBytes[:6]) != licenseMagic {
		return nil, nil, fmt.Errorf("license: invalid license format")
	}
	if licenseBytes[6] != 1 {
		return nil, nil, fmt.Errorf("license: unsupported license version %d", licenseBytes[6])
	}
	payloadLen := binary.LittleEndian.Uint32(licenseBytes[9:13])
	if payloadLen == 0 || payloadLen > 1<<20 {
		return nil, nil, fmt.Errorf("license: invalid payload length")
	}
	if len(licenseBytes) != int(85+payloadLen) {
		return nil, nil, fmt.Errorf("license: truncated or trailing data")
	}
	payloadJSON := append(json.RawMessage(nil), licenseBytes[13:13+payloadLen]...)
	info, err := parseInfo(licenseBytes)
	if err != nil {
		return nil, nil, err
	}
	return payloadJSON, info, nil
}

// verifyGo validates a license with SM2/SM3 in Go, without the Wasm core.
func (v *Verifier) verifyGo(licenseBytes []byte) (*Info, error) {
	if len(licenseBytes) < 85 || string(licenseBytes[:6]) != licenseMagic {
		return nil, fmt.Errorf("license: invalid license format")
	}
	if licenseBytes[6] != 1 {
		return nil, fmt.Errorf("license: unsupported license version %d", licenseBytes[6])
	}
	payloadLen := binary.LittleEndian.Uint32(licenseBytes[9:13])
	if payloadLen == 0 || payloadLen > 1<<20 {
		return nil, fmt.Errorf("license: invalid payload length")
	}
	if len(licenseBytes) != int(85+payloadLen) {
		return nil, fmt.Errorf("license: truncated or trailing data")
	}
	payloadBytes := licenseBytes[13 : 13+payloadLen]
	sig := licenseBytes[13+payloadLen : 13+payloadLen+64]
	keyID := licenseBytes[13+payloadLen+64:]

	pubBytes, err := hex.DecodeString(strings.TrimSpace(v.cfg.IssuerPublicKey))
	if err != nil || len(pubBytes) != 65 {
		return nil, fmt.Errorf("license: invalid issuer public key")
	}
	if !hmac.Equal(sumSM3(pubBytes)[:8], keyID) {
		return nil, fmt.Errorf("license: key id mismatch")
	}
	x, y := elliptic.Unmarshal(sm2.P256Sm2(), pubBytes)
	if x == nil || y == nil {
		return nil, fmt.Errorf("license: invalid issuer public key point")
	}
	pub := &sm2.PublicKey{Curve: sm2.P256Sm2(), X: x, Y: y}
	r := new(big.Int).SetBytes(sig[:32])
	s := new(big.Int).SetBytes(sig[32:])
	if !sm2.Sm2Verify(pub, payloadBytes, nil, r, s) {
		return nil, fmt.Errorf("license: bad signature")
	}

	info, err := parseInfo(licenseBytes)
	if err != nil {
		return nil, err
	}
	now := time.Now().Unix()
	if info.NotBefore > 0 && now < info.NotBefore {
		return nil, fmt.Errorf("license: not yet valid")
	}
	if info.ExpiresAt > 0 && now > info.ExpiresAt {
		return nil, fmt.Errorf("license: expired")
	}
	return info, nil
}

func parseInfo(licenseBytes []byte) (*Info, error) {
	if len(licenseBytes) < 85 || string(licenseBytes[:6]) != licenseMagic {
		return nil, fmt.Errorf("license: invalid license format")
	}
	if licenseBytes[6] != 1 {
		return nil, fmt.Errorf("license: unsupported license version %d", licenseBytes[6])
	}
	payloadLen := binary.LittleEndian.Uint32(licenseBytes[9:13])
	if payloadLen == 0 || payloadLen > 1<<20 {
		return nil, fmt.Errorf("license: invalid payload length")
	}
	if len(licenseBytes) != int(85+payloadLen) {
		return nil, fmt.Errorf("license: truncated or trailing data")
	}
	var p payload
	if err := json.Unmarshal(licenseBytes[13:13+payloadLen], &p); err != nil {
		return nil, fmt.Errorf("license: decode payload: %w", err)
	}
	if p.LicenseID == "" {
		return nil, fmt.Errorf("license: missing license_id")
	}
	return p.info(), nil
}
