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
	"errors"
	"net/http"
	"strings"

	"github.com/gorilla/mux"

	"supnet/pkg/access"
	v1 "supnet/pkg/config/v1"
	"supnet/pkg/models"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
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
	if !serverauth.RequirePermission(w, r, "access-control:view") {
		return
	}
	if svr.accessCtrl == nil {
		writeAccessJSON(w, 400, "access control unavailable", nil)
		return
	}
	writeAccessJSON(w, 200, "", svr.accessCtrl.Snapshot())
}

// UpdateAccessControl replaces the region/IP access rules.
// PUT /api/access/control
func (svr *Service) UpdateAccessControl(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:manage") {
		return
	}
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
	svr.revokeDisallowedUserConns()
	if svr.accessSettingService != nil {
		if err := svr.accessSettingService.Save(cfg); err != nil {
			writeAccessJSON(w, 500, "persist failed: "+err.Error(), nil)
			return
		}
	}
	writeAccessJSON(w, 200, "", cfg)
}

// revokeDisallowedUserConns closes live user connections that the updated
// access rules no longer permit. New connections are checked at accept time.
func (svr *Service) revokeDisallowedUserConns() {
	if svr.accessCtrl == nil || svr.pxyManager == nil {
		return
	}
	for _, pxy := range svr.pxyManager.GetPxys() {
		pxy.RejectDisallowedUserConns(svr.accessCtrl.Allowed)
	}
}

// LookupIP resolves the region of an IP address.
// GET /api/access/lookup?ip=1.2.3.4
func (svr *Service) LookupIP(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:view") {
		return
	}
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

// ListClientAccess returns the machine-code admission records.
// GET /api/access/clients
func (svr *Service) ListClientAccess(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:view") {
		return
	}
	if svr.clientAccessService == nil {
		writeAccessJSON(w, 500, "客户端准入服务未初始化", nil)
		return
	}
	records, err := svr.clientAccessService.List()
	if err != nil {
		writeAccessJSON(w, 500, err.Error(), nil)
		return
	}
	writeAccessJSON(w, 200, "", records)
}

// CreateClientAccess creates or updates a machine-code admission record.
// POST /api/access/clients
func (svr *Service) CreateClientAccess(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:manage") {
		return
	}
	if svr.clientAccessService == nil {
		writeAccessJSON(w, 500, "客户端准入服务未初始化", nil)
		return
	}
	var req struct {
		MachineCode string `json:"machineCode"`
		Status      int    `json:"status"`
		Remark      string `json:"remark"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeAccessJSON(w, 400, "无效的请求参数", nil)
		return
	}
	if strings.TrimSpace(req.MachineCode) == "" {
		writeAccessJSON(w, 400, "机器码不能为空", nil)
		return
	}
	if req.Status == 0 {
		req.Status = models.ClientAccessNormal
	}
	record, err := svr.clientAccessService.Upsert(req.MachineCode, req.Status, req.Remark)
	if err != nil {
		writeAccessJSON(w, 400, err.Error(), nil)
		return
	}
	svr.applyClientAccessStatus(record)
	writeAccessJSON(w, 200, "", record)
}

// UpdateClientAccess changes the state of an admission record.
// PUT /api/access/clients/{id}
func (svr *Service) UpdateClientAccess(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:manage") {
		return
	}
	if svr.clientAccessService == nil {
		writeAccessJSON(w, 500, "客户端准入服务未初始化", nil)
		return
	}
	id := mux.Vars(r)["id"]
	if id == "" {
		writeAccessJSON(w, 400, "缺少记录 ID", nil)
		return
	}
	var req struct {
		Status int    `json:"status"`
		Remark string `json:"remark"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeAccessJSON(w, 400, "无效的请求参数", nil)
		return
	}
	record, err := svr.clientAccessService.SetStatus(id, req.Status, req.Remark)
	if err != nil {
		if errors.Is(err, services.ErrClientAccessNotFound) {
			writeAccessJSON(w, 404, "记录不存在", nil)
			return
		}
		writeAccessJSON(w, 400, err.Error(), nil)
		return
	}
	svr.applyClientAccessStatus(record)
	writeAccessJSON(w, 200, "", record)
}

// DeleteClientAccess removes an admission record.
// DELETE /api/access/clients/{id}
func (svr *Service) DeleteClientAccess(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "access-control:manage") {
		return
	}
	if svr.clientAccessService == nil {
		writeAccessJSON(w, 500, "客户端准入服务未初始化", nil)
		return
	}
	id := mux.Vars(r)["id"]
	if id == "" {
		writeAccessJSON(w, 400, "缺少记录 ID", nil)
		return
	}
	if err := svr.clientAccessService.Delete(id); err != nil {
		if errors.Is(err, services.ErrClientAccessNotFound) {
			writeAccessJSON(w, 404, "记录不存在", nil)
			return
		}
		writeAccessJSON(w, 500, err.Error(), nil)
		return
	}
	writeAccessJSON(w, 200, "", nil)
}

// applyClientAccessStatus reacts immediately to an admission change. Blocking
// a machine closes its live control connections instead of waiting for the
// next heartbeat or restart.
func (svr *Service) applyClientAccessStatus(record *models.ClientAccess) {
	if record == nil || record.MachineCode == "" {
		return
	}
	if record.Status != models.ClientAccessBlocked {
		return
	}
	for _, ctl := range svr.ctlManager.GetAllControls() {
		if ctl.loginMsg != nil && strings.EqualFold(strings.TrimSpace(ctl.loginMsg.MachineCode), record.MachineCode) {
			ctl.Close()
		}
	}
}
