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

package server

import (
	"encoding/json"
	"net/http"

	"supnet/pkg/access"
	v1 "supnet/pkg/config/v1"
)

func writeAccessJSON(w http.ResponseWriter, code int, msg string, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": code,
		"msg":  msg,
		"data": data,
	})
}

// GetAccessControl returns the current region/IP access rules.
// GET /api/access/control
func (svr *Service) GetAccessControl(w http.ResponseWriter, r *http.Request) {
	if svr.accessCtrl == nil {
		writeAccessJSON(w, 400, "access control unavailable", nil)
		return
	}
	writeAccessJSON(w, 200, "", svr.accessCtrl.Snapshot())
}

// UpdateAccessControl replaces the region/IP access rules.
// PUT /api/access/control
func (svr *Service) UpdateAccessControl(w http.ResponseWriter, r *http.Request) {
	if svr.accessCtrl == nil {
		writeAccessJSON(w, 400, "access control unavailable", nil)
		return
	}
	var cfg v1.AccessControlConfig
	if err := json.NewDecoder(r.Body).Decode(&cfg); err != nil {
		writeAccessJSON(w, 400, "invalid request body: "+err.Error(), nil)
		return
	}
	if err := svr.accessCtrl.Update(cfg); err != nil {
		writeAccessJSON(w, 400, err.Error(), nil)
		return
	}
	if svr.accessSettingService != nil {
		if err := svr.accessSettingService.Save(cfg); err != nil {
			writeAccessJSON(w, 500, "persist failed: "+err.Error(), nil)
			return
		}
	}
	writeAccessJSON(w, 200, "", cfg)
}

// LookupIP resolves the region of an IP address.
// GET /api/access/lookup?ip=1.2.3.4
func (svr *Service) LookupIP(w http.ResponseWriter, r *http.Request) {
	ip := r.URL.Query().Get("ip")
	if ip == "" {
		writeAccessJSON(w, 400, "missing ip", nil)
		return
	}
	loc, err := access.Lookup(ip)
	if err != nil {
		writeAccessJSON(w, 400, err.Error(), nil)
		return
	}
	writeAccessJSON(w, 200, "", loc)
}
