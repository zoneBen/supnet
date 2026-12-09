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

package machine

import (
	"crypto/sha256"
	"encoding/hex"
	"os"
	"runtime"
	"sort"
	"strings"
	"sync"
)

// ServerProfile describes the machine fingerprint exported by supnets for
// license binding. Components are included for support and diagnostics; the
// machine code itself is an irreversible hash.
type ServerProfile struct {
	MachineCode string   `json:"machineCode"`
	Hostname    string   `json:"hostname"`
	OS          string   `json:"os"`
	Arch        string   `json:"arch"`
	Product     string   `json:"product"`
	Components  []string `json:"components,omitempty"`
}

var (
	serverMachineOnce sync.Once
	serverMachine     ServerProfile
)

// GenerateServerMachineCode returns a stable fingerprint for the host running
// supnets. Unlike GenerateMachineCode, it does not persist a file in the
// user's home directory and therefore also works for service accounts.
func GenerateServerMachineCode() string {
	return ServerMachineProfile().MachineCode
}

// ServerMachineProfile returns the machine code together with diagnostic
// metadata. The result is cached for the lifetime of the process.
func ServerMachineProfile() ServerProfile {
	serverMachineOnce.Do(func() {
		serverMachine = buildServerProfile()
	})
	return serverMachine
}

func buildServerProfile() ServerProfile {
	hostname, _ := os.Hostname()

	components := make([]string, 0, 8)
	if hostname != "" {
		components = append(components, "hostname="+hostname)
	}

	// Prefer stable OS-provided identifiers when present.
	for _, path := range []string{
		"/etc/machine-id",
		"/var/lib/dbus/machine-id",
		"/sys/class/dmi/id/product_uuid",
		"/sys/class/dmi/id/board_serial",
	} {
		if value := readTrimmed(path); value != "" {
			components = append(components, path+"="+value)
		}
	}

	macs := getPhysicalMACAddresses()
	sort.Strings(macs)
	if len(macs) > 0 {
		components = append(components, "macs="+strings.Join(macs, ","))
	}
	components = append(components, "platform="+runtime.GOOS+"/"+runtime.GOARCH)

	sum := sha256.Sum256([]byte(strings.Join(components, "|")))
	code := formatMachineCode(hex.EncodeToString(sum[:16]))

	return ServerProfile{
		MachineCode: code,
		Hostname:    hostname,
		OS:          runtime.GOOS,
		Arch:        runtime.GOARCH,
		Product:     "supnet",
		Components:  components,
	}
}

func readTrimmed(path string) string {
	data, err := os.ReadFile(path)
	if err != nil {
		return ""
	}
	return strings.TrimSpace(string(data))
}

// formatMachineCode renders 32 hex characters as SUPNET-XXXX... groups.
func formatMachineCode(hexCode string) string {
	hexCode = strings.ToUpper(hexCode)
	groups := make([]string, 0, 4)
	for i := 0; i+8 <= len(hexCode); i += 8 {
		groups = append(groups, hexCode[i:i+8])
	}
	if len(groups) == 0 {
		return "SUPNET-" + hexCode
	}
	return "SUPNET-" + strings.Join(groups, "-")
}
