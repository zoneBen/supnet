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

import "encoding/json"

// coreRequest matches the Sigil Wasm ABI JSON schema.
type coreRequest struct {
	Op              string          `json:"op"`
	LicenseHex      string          `json:"license_hex"`
	Profile         json.RawMessage `json:"profile"`
	Now             int64           `json:"now"`
	StateHex        *string         `json:"state_hex"`
	AnchorHex       *string         `json:"anchor_hex"`
	DeviceSecretHex string          `json:"device_secret_hex"`
	Module          *string         `json:"module"`
	Amount          *uint32         `json:"amount"`
}

type coreResponse struct {
	OK           bool            `json:"ok"`
	Code         int             `json:"code"`
	Message      string          `json:"message"`
	License      json.RawMessage `json:"license,omitempty"`
	StateHex     *string         `json:"state_hex,omitempty"`
	AnchorHex    *string         `json:"anchor_hex,omitempty"`
	StateCreated bool            `json:"state_created"`
	Usage        json.RawMessage `json:"usage,omitempty"`
	Remaining    json.RawMessage `json:"remaining,omitempty"`
	Warnings     []string        `json:"warnings,omitempty"`
	Detail       json.RawMessage `json:"detail,omitempty"`
}

// Info is the license information extracted from a verified payload.
type Info struct {
	LicenseID      string   `json:"licenseId"`
	Product        string   `json:"product"`
	Modules        []string `json:"modules"`
	NotBefore      int64    `json:"notBefore"`
	ExpiresAt      int64    `json:"expiresAt,omitempty"`
	MachineMode    string   `json:"machineMode,omitempty"`
	MachineCode    string   `json:"machineCode,omitempty"`
	MachineScoreBP int      `json:"machineScoreBp,omitempty"`
	MaxClients     int      `json:"maxClients,omitempty"`
	MaxProxies     int      `json:"maxProxies,omitempty"`
}

// payload is the signed JSON body of a .sigil license.
type payload struct {
	Fmt       int      `json:"fmt"`
	LicenseID string   `json:"license_id"`
	Product   string   `json:"product"`
	Modules   []string `json:"modules"`
	NotBefore int64    `json:"not_before"`
	ExpiresAt int64    `json:"expires_at"`
	Machine   struct {
		Mode string `json:"mode"`
		Code string `json:"code,omitempty"`
	} `json:"machine"`
	// SupNet product extension. Unknown fields are ignored by Sigil Core but
	// remain part of the signed payload.
	MaxClients int `json:"max_clients,omitempty"`
	MaxProxies int `json:"max_proxies,omitempty"`
	Metadata   struct {
		SupNet struct {
			MaxClients int `json:"max_clients"`
			MaxProxies int `json:"max_proxies"`
		} `json:"supnet"`
	} `json:"metadata"`
}

func (p *payload) info() *Info {
	maxClients := p.MaxClients
	if maxClients == 0 {
		maxClients = p.Metadata.SupNet.MaxClients
	}
	maxProxies := p.MaxProxies
	if maxProxies == 0 {
		maxProxies = p.Metadata.SupNet.MaxProxies
	}
	return &Info{
		LicenseID:   p.LicenseID,
		Product:     p.Product,
		Modules:     p.Modules,
		NotBefore:   p.NotBefore,
		ExpiresAt:   p.ExpiresAt,
		MachineMode: p.Machine.Mode,
		MachineCode: p.Machine.Code,
		MaxClients:  maxClients,
		MaxProxies:  maxProxies,
	}
}
