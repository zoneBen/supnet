// Copyright 2024 fatedier, fatedier@gmail.com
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
	"errors"
	"log"
	"net"
	"os"
	"path/filepath"
	"runtime"
	"sort"
	"strings"

	"supnet/pkg/msg"
)

var cachedMachineCode string

const (
	machineIDFileName = ".supnet_machine_id"
	// MachineIDEnvVar overrides the machine code file path. Deployments that
	// run supnetc as a service with an unstable home directory should point
	// this at persistent storage.
	MachineIDEnvVar = "SUPNET_MACHINE_ID_FILE"
)

// GenerateMachineCode generates a unique machine code based on hardware identifiers.
// It uses MAC address, hostname, OS, arch and other machine-specific info.
//
// The code is generated once and then loaded from a local file forever after.
// Hardware changes (new NIC, new hostname, replaced disk) therefore do not
// change the identity supnetc reports to supnets.
func GenerateMachineCode() string {
	if cachedMachineCode != "" {
		return cachedMachineCode
	}

	// Try to load persisted machine code first.
	if code, err := loadPersistedMachineCode(); err == nil && code != "" {
		cachedMachineCode = code
		return cachedMachineCode
	}

	// Generate new machine code and persist it before it is ever submitted.
	cachedMachineCode = generateNewMachineCode()
	if err := persistMachineCode(cachedMachineCode); err != nil {
		log.Printf("[machine] persist machine code failed: %v", err)
	}

	return cachedMachineCode
}

// generateNewMachineCode generates a new machine code based on hardware identifiers.
func generateNewMachineCode() string {
	// Collect machine identifiers
	var info strings.Builder

	// Add hostname
	if hostname, err := os.Hostname(); err == nil {
		info.WriteString(hostname)
		info.WriteString("|")
	}

	// Add MAC addresses (sorted and filtered)
	if macAddrs := getPhysicalMACAddresses(); len(macAddrs) > 0 {
		info.WriteString(strings.Join(macAddrs, ","))
		info.WriteString("|")
	}

	// Add OS and Arch
	info.WriteString(runtime.GOOS)
	info.WriteString("|")
	info.WriteString(runtime.GOARCH)

	// Generate hash
	hash := sha256.Sum256([]byte(info.String()))
	return hex.EncodeToString(hash[:16]) // Use first 16 bytes (32 characters)
}

// machineIDFileCandidates returns the possible machine ID file locations in
// preference order. The file may live in a different place after an upgrade
// (or when supnetc runs under a different account), so loading checks all of
// them before generating a new identity.
func machineIDFileCandidates() []string {
	if override := strings.TrimSpace(os.Getenv(MachineIDEnvVar)); override != "" {
		return []string{override}
	}
	candidates := make([]string, 0, 4)
	seen := make(map[string]struct{})
	add := func(path string) {
		if path == "" {
			return
		}
		if _, ok := seen[path]; ok {
			return
		}
		seen[path] = struct{}{}
		candidates = append(candidates, path)
	}
	if homeDir, err := os.UserHomeDir(); err == nil && homeDir != "" {
		add(filepath.Join(homeDir, machineIDFileName))
	}
	if configDir, err := os.UserConfigDir(); err == nil && configDir != "" {
		add(filepath.Join(configDir, "supnet", machineIDFileName))
	}
	if exePath, err := os.Executable(); err == nil && exePath != "" {
		add(filepath.Join(filepath.Dir(exePath), machineIDFileName))
	}
	if wd, err := os.Getwd(); err == nil && wd != "" {
		add(filepath.Join(wd, machineIDFileName))
	}
	return candidates
}

// getMachineIDFilePath returns the preferred path to the machine ID file.
func getMachineIDFilePath() (string, error) {
	candidates := machineIDFileCandidates()
	if len(candidates) == 0 {
		return "", errors.New("machine: no writable location for machine id file")
	}
	return candidates[0], nil
}

func validMachineCode(code string) bool {
	if len(code) != 32 {
		return false
	}
	for _, c := range code {
		if !((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) {
			return false
		}
	}
	return true
}

// loadPersistedMachineCode loads the machine code from the first valid
// persisted file.
func loadPersistedMachineCode() (string, error) {
	var lastErr error
	for _, filePath := range machineIDFileCandidates() {
		data, err := os.ReadFile(filePath)
		if err != nil {
			lastErr = err
			continue
		}
		code := strings.TrimSpace(string(data))
		if !validMachineCode(code) {
			lastErr = os.ErrInvalid
			continue
		}
		return code, nil
	}
	if lastErr == nil {
		lastErr = os.ErrNotExist
	}
	return "", lastErr
}

// persistMachineCode saves the machine code to the first writable location.
func persistMachineCode(code string) error {
	if !validMachineCode(code) {
		return os.ErrInvalid
	}
	var lastErr error
	for _, filePath := range machineIDFileCandidates() {
		if err := os.MkdirAll(filepath.Dir(filePath), 0o700); err != nil {
			lastErr = err
			continue
		}
		if err := os.WriteFile(filePath, []byte(code), 0o600); err != nil {
			lastErr = err
			continue
		}
		return nil
	}
	if lastErr == nil {
		lastErr = errors.New("machine: no writable location for machine id file")
	}
	return lastErr
}

// GetNetworkInfo collects network interface, routing, and DNS information.
func GetNetworkInfo() *msg.NetworkInfo {
	info := &msg.NetworkInfo{
		Interfaces: []msg.NetworkInterface{},
		Routes:     []msg.RouteEntry{},
		DNSServers: []string{},
	}

	ifaces, err := net.Interfaces()
	if err != nil {
		return info
	}

	for _, iface := range ifaces {
		ni := msg.NetworkInterface{
			Name:     iface.Name,
			MTU:      iface.MTU,
			HwAddr:   iface.HardwareAddr.String(),
			Flags:    []string{},
			IPs:      []string{},
			Netmasks: []string{},
		}

		if iface.Flags&net.FlagUp != 0 {
			ni.Flags = append(ni.Flags, "up")
		}
		if iface.Flags&net.FlagBroadcast != 0 {
			ni.Flags = append(ni.Flags, "broadcast")
		}
		if iface.Flags&net.FlagLoopback != 0 {
			ni.Flags = append(ni.Flags, "loopback")
		}
		if iface.Flags&net.FlagPointToPoint != 0 {
			ni.Flags = append(ni.Flags, "pointtopoint")
		}
		if iface.Flags&net.FlagMulticast != 0 {
			ni.Flags = append(ni.Flags, "multicast")
		}

		addrs, err := iface.Addrs()
		if err == nil {
			for _, addr := range addrs {
				ip, ipNet, err := net.ParseCIDR(addr.String())
				if err != nil {
					continue
				}
				if ip.To4() != nil {
					ni.IPs = append(ni.IPs, ip.String())
					if ipNet != nil && ipNet.Mask != nil {
						ni.Netmasks = append(ni.Netmasks, net.IP(ipNet.Mask).String())
					}
				}
			}
		}

		info.Interfaces = append(info.Interfaces, ni)
	}

	return info
}

// getPhysicalMACAddresses retrieves MAC addresses of physical network interfaces only.
// It filters out virtual interfaces and sorts the result for consistency.
func getPhysicalMACAddresses() []string {
	var macAddrs []string
	interfaces, err := net.Interfaces()
	if err != nil {
		return macAddrs
	}

	// Virtual interface prefixes to filter out
	virtualPrefixes := []string{
		"veth",   // Docker virtual ethernet
		"docker", // Docker bridge
		"br-",    // Linux bridge
		"vmnet",  // VMware
		"vbox",   // VirtualBox
		"virbr",  // libvirt bridge
		"tun",    // TUN device
		"tap",    // TAP device
		"utun",   // macOS VPN
		"awdl",   // Apple Wireless Direct Link
		"llw",    // macOS low-latency WLAN
		"bridge", // Generic bridge
		"vnic",   // Virtual NIC
	}

	for _, iface := range interfaces {
		// Skip loopback interfaces
		if iface.Flags&net.FlagLoopback != 0 {
			continue
		}

		// Skip interfaces without MAC address
		if iface.HardwareAddr == nil || len(iface.HardwareAddr) == 0 {
			continue
		}

		// Skip virtual interfaces by name prefix
		isVirtual := false
		ifaceName := strings.ToLower(iface.Name)
		for _, prefix := range virtualPrefixes {
			if strings.HasPrefix(ifaceName, prefix) {
				isVirtual = true
				break
			}
		}
		if isVirtual {
			continue
		}

		macAddrs = append(macAddrs, iface.HardwareAddr.String())
	}

	// Sort MAC addresses to ensure consistent order
	sort.Strings(macAddrs)

	return macAddrs
}
