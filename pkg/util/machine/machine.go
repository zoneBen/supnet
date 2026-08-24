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
	"net"
	"os"
	"runtime"
	"strings"

	"supnet/pkg/msg"
)

var cachedMachineCode string

// GenerateMachineCode generates a unique machine code based on hardware identifiers.
// It uses MAC address, hostname, OS, arch and other machine-specific info.
func GenerateMachineCode() string {
	if cachedMachineCode != "" {
		return cachedMachineCode
	}

	// Collect machine identifiers
	var info strings.Builder

	// Add hostname
	if hostname, err := os.Hostname(); err == nil {
		info.WriteString(hostname)
		info.WriteString("|")
	}

	// Add MAC addresses
	if macAddrs := getMACAddresses(); len(macAddrs) > 0 {
		info.WriteString(strings.Join(macAddrs, ","))
		info.WriteString("|")
	}

	// Add OS and Arch
	info.WriteString(runtime.GOOS)
	info.WriteString("|")
	info.WriteString(runtime.GOARCH)

	// Generate hash
	hash := sha256.Sum256([]byte(info.String()))
	cachedMachineCode = hex.EncodeToString(hash[:16]) // Use first 16 bytes (32 characters)

	return cachedMachineCode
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
			Name:   iface.Name,
			MTU:    iface.MTU,
			HwAddr: iface.HardwareAddr.String(),
			Flags:  []string{},
			IPs:    []string{},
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

// getMACAddresses retrieves all MAC addresses of the machine.
func getMACAddresses() []string {
	var macAddrs []string
	interfaces, err := net.Interfaces()
	if err != nil {
		return macAddrs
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
		macAddrs = append(macAddrs, iface.HardwareAddr.String())
	}
	return macAddrs
}
