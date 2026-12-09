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

// Package access evaluates region and IP range allow/deny rules for incoming
// clients.
package access

import (
	"fmt"
	"net"
	"strings"
	"sync"

	v1 "supnet/pkg/config/v1"
	"supnet/pkg/geoip"
)

// Controller is a thread-safe access rule evaluator.
type Controller struct {
	mu    sync.RWMutex
	cfg   v1.AccessControlConfig
	deny  []*net.IPNet
	allow []*net.IPNet
}

// New builds a Controller from the configuration.
func New(cfg v1.AccessControlConfig) (*Controller, error) {
	c := &Controller{}
	if err := c.Update(cfg); err != nil {
		return nil, err
	}
	return c, nil
}

// Update replaces the active rules atomically.
func (c *Controller) Update(cfg v1.AccessControlConfig) error {
	deny, err := parseCIDRs(cfg.CIDRDeny)
	if err != nil {
		return fmt.Errorf("access: invalid CIDR deny rule: %w", err)
	}
	allow, err := parseCIDRs(cfg.CIDRAllow)
	if err != nil {
		return fmt.Errorf("access: invalid CIDR allow rule: %w", err)
	}

	c.mu.Lock()
	defer c.mu.Unlock()
	c.cfg = cfg
	c.deny = deny
	c.allow = allow
	return nil
}

// Snapshot returns the current configuration.
func (c *Controller) Snapshot() v1.AccessControlConfig {
	c.mu.RLock()
	defer c.mu.RUnlock()
	return c.cfg
}

func parseCIDRs(list []string) ([]*net.IPNet, error) {
	out := make([]*net.IPNet, 0, len(list))
	for _, s := range list {
		s = strings.TrimSpace(s)
		if s == "" {
			continue
		}
		if !strings.Contains(s, "/") {
			// Treat a bare address as a single-host prefix.
			if ip := net.ParseIP(s); ip != nil {
				bits := 32
				if ip.To4() == nil {
					bits = 128
				}
				s = fmt.Sprintf("%s/%d", s, bits)
			}
		}
		_, n, err := net.ParseCIDR(s)
		if err != nil {
			return nil, err
		}
		out = append(out, n)
	}
	return out, nil
}

func contains(nets []*net.IPNet, ip net.IP) bool {
	for _, n := range nets {
		if n.Contains(ip) {
			return true
		}
	}
	return false
}

func matchRegion(patterns []string, loc geoip.Location) bool {
	if len(patterns) == 0 {
		return false
	}
	subject := normalize(loc.Country + "-" + loc.Area)
	for _, p := range patterns {
		p = normalize(p)
		if p == "" {
			continue
		}
		if strings.Contains(subject, p) {
			return true
		}
	}
	return false
}

func normalize(s string) string {
	replacer := strings.NewReplacer("–", "-", "—", "-", " ", "", "\t", "")
	return strings.ToLower(replacer.Replace(s))
}

// Allowed reports whether the client address may connect and the reason when
// it is denied.
func (c *Controller) Allowed(ipStr string) (bool, string) {
	host, _, err := net.SplitHostPort(ipStr)
	if err != nil {
		host = ipStr
	}
	ip := net.ParseIP(strings.Trim(host, "[]"))
	if ip == nil {
		return false, "invalid client address"
	}

	c.mu.RLock()
	cfg := c.cfg
	deny := c.deny
	allow := c.allow
	c.mu.RUnlock()

	if !cfg.Enable {
		return true, ""
	}

	// Explicit deny rules always win, including for private and loopback
	// addresses. Previously the private-address shortcut ran first, so an
	// enabled deny list silently accepted every LAN client.
	if contains(deny, ip) {
		return false, "ip range denied"
	}
	var (
		loc        geoip.Location
		locationOK bool
	)
	if len(cfg.RegionDeny) > 0 || len(cfg.RegionAllow) > 0 {
		var err error
		loc, err = lookup(ip)
		locationOK = err == nil
		if locationOK && matchRegion(cfg.RegionDeny, loc) {
			return false, "region denied: " + loc.String()
		}
	}
	if contains(allow, ip) {
		return true, ""
	}
	if ip.IsLoopback() || ip.IsPrivate() {
		if cfg.DenyPrivate {
			return false, "private address denied"
		}
		return true, ""
	}
	if locationOK && matchRegion(cfg.RegionAllow, loc) {
		return true, ""
	}

	if cfg.WhitelistMode {
		return false, "not in allow list"
	}
	return true, ""
}

func lookup(ip net.IP) (geoip.Location, error) {
	db, err := geoip.Default()
	if err != nil {
		return geoip.Location{}, err
	}
	return db.Search(ip)
}

// Lookup returns the geolocation for an address string.
func Lookup(ipStr string) (geoip.Location, error) {
	host, _, err := net.SplitHostPort(ipStr)
	if err != nil {
		host = ipStr
	}
	ip := net.ParseIP(strings.Trim(host, "[]"))
	if ip == nil {
		return geoip.Location{}, fmt.Errorf("invalid IP address")
	}
	return lookup(ip)
}
