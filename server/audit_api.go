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
	"strconv"
	"strings"

	"supnet/pkg/models"
	serverauth "supnet/server/auth"
)

func writeAuditJSON(w http.ResponseWriter, code int, msg string, data interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": code,
		"msg":  msg,
		"data": data,
	})
}

func auditPageParams(r *http.Request) (page, pageSize int) {
	page, _ = strconv.Atoi(r.URL.Query().Get("page"))
	pageSize, _ = strconv.Atoi(r.URL.Query().Get("pageSize"))
	if page < 1 {
		page = 1
	}
	if pageSize < 1 {
		pageSize = 20
	}
	if pageSize > 200 {
		pageSize = 200
	}
	return page, pageSize
}

func auditQueryInt64(r *http.Request, key string) int64 {
	value, _ := strconv.ParseInt(strings.TrimSpace(r.URL.Query().Get(key)), 10, 64)
	return value
}

func auditQueryInt(r *http.Request, key string) int {
	value, _ := strconv.Atoi(strings.TrimSpace(r.URL.Query().Get(key)))
	return value
}

func auditQueryLike(r *http.Request, key string) string {
	return strings.TrimSpace(r.URL.Query().Get(key))
}

// ListAuditClientAccess returns supnetc admission decisions, including clients
// rejected by region/IP access control, the blacklist, or the client quota.
// GET /api/audit/client-access
func (svr *Service) ListAuditClientAccess(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "audit:view") {
		return
	}
	if svr.db == nil {
		writeAuditJSON(w, 500, "数据库未初始化", nil)
		return
	}
	page, pageSize := auditPageParams(r)
	query := svr.db.Model(&models.AuditClientAccess{})

	if v := auditQueryLike(r, "machineCode"); v != "" {
		query = query.Where("machine_code LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "ip"); v != "" {
		query = query.Where("ip LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "category"); v != "" {
		query = query.Where("category = ?", v)
	}
	if v := auditQueryInt(r, "result"); v > 0 {
		query = query.Where("result = ?", v)
	}
	if v := auditQueryInt64(r, "start"); v > 0 {
		query = query.Where("created_at >= ?", v)
	}
	if v := auditQueryInt64(r, "end"); v > 0 {
		query = query.Where("created_at <= ?", v)
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	list := make([]models.AuditClientAccess, 0, pageSize)
	if err := query.Order("created_at DESC").Offset((page - 1) * pageSize).Limit(pageSize).Find(&list).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	writeAuditJSON(w, 200, "", map[string]interface{}{
		"list":     list,
		"total":    total,
		"page":     page,
		"pageSize": pageSize,
	})
}

// ListAuditLogins returns dashboard login audit entries.
// GET /api/audit/logins
func (svr *Service) ListAuditLogins(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "audit:view") {
		return
	}
	if svr.db == nil {
		writeAuditJSON(w, 500, "数据库未初始化", nil)
		return
	}
	page, pageSize := auditPageParams(r)
	query := svr.db.Model(&models.AuditLogin{})

	if v := auditQueryLike(r, "loginName"); v != "" {
		query = query.Where("login_name LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "ip"); v != "" {
		query = query.Where("ip LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "location"); v != "" {
		query = query.Where("location LIKE ?", "%"+v+"%")
	}
	if v := auditQueryInt(r, "status"); v > 0 {
		query = query.Where("status = ?", v)
	}
	if v := auditQueryInt64(r, "start"); v > 0 {
		query = query.Where("login_at >= ?", v)
	}
	if v := auditQueryInt64(r, "end"); v > 0 {
		query = query.Where("login_at <= ?", v)
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	list := make([]models.AuditLogin, 0, pageSize)
	if err := query.Order("login_at DESC").Offset((page - 1) * pageSize).Limit(pageSize).Find(&list).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	writeAuditJSON(w, 200, "", map[string]interface{}{
		"list":     list,
		"total":    total,
		"page":     page,
		"pageSize": pageSize,
	})
}

// ListAuditConnections returns relayed user connection audit entries.
// GET /api/audit/connections
func (svr *Service) ListAuditConnections(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "audit:view") {
		return
	}
	if svr.db == nil {
		writeAuditJSON(w, 500, "数据库未初始化", nil)
		return
	}
	page, pageSize := auditPageParams(r)
	query := svr.db.Model(&models.AuditConnection{})

	if v := auditQueryLike(r, "sourceIp"); v != "" {
		query = query.Where("source_ip LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "targetIp"); v != "" {
		query = query.Where("target_ip LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "proxyName"); v != "" {
		query = query.Where("proxy_name LIKE ?", "%"+v+"%")
	}
	if v := auditQueryLike(r, "runId"); v != "" {
		query = query.Where("run_id = ?", v)
	}
	if v := auditQueryLike(r, "proxyType"); v != "" {
		query = query.Where("proxy_type = ?", v)
	}
	if v := auditQueryLike(r, "status"); v != "" {
		query = query.Where("status = ?", v)
	}
	if v := auditQueryLike(r, "machineCode"); v != "" {
		query = query.Where("machine_code = ?", v)
	}
	if v := auditQueryInt64(r, "start"); v > 0 {
		query = query.Where("started_at >= ?", v)
	}
	if v := auditQueryInt64(r, "end"); v > 0 {
		query = query.Where("started_at <= ?", v)
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	list := make([]models.AuditConnection, 0, pageSize)
	if err := query.Order("started_at DESC").Offset((page - 1) * pageSize).Limit(pageSize).Find(&list).Error; err != nil {
		writeAuditJSON(w, 500, err.Error(), nil)
		return
	}
	writeAuditJSON(w, 200, "", map[string]interface{}{
		"list":     list,
		"total":    total,
		"page":     page,
		"pageSize": pageSize,
	})
}
