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
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"net/http"
	"strings"
	"time"

	"github.com/gorilla/mux"

	"supnet/pkg/license"
	"supnet/pkg/machinecode"
	"supnet/pkg/models"
	"supnet/pkg/util/machine"
	serverauth "supnet/server/auth"
)

func writeLicenseJSON(w http.ResponseWriter, code int, msg string, data interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": code,
		"msg":  msg,
		"data": data,
	})
}

// GetLicenseStatus returns the machine code and the active authorization in a
// single response, which is what the simplified license page needs.
// GET /api/license/status
func (svr *Service) GetLicenseStatus(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	if svr.licenseService == nil {
		writeLicenseJSON(w, 500, "许可证服务未初始化", nil)
		return
	}
	setting, active := svr.licenseSnapshot()
	if setting == nil {
		s, err := svr.licenseService.GetSetting()
		if err != nil {
			writeLicenseJSON(w, 500, err.Error(), nil)
			return
		}
		setting = s
	}
	profile := machine.ServerMachineProfile()
	effectiveMaxClients, effectiveMaxProxies, _, limitsEnabled := svr.effectiveLicenseLimits()
	writeLicenseJSON(w, 200, "", map[string]interface{}{
		"config":              setting,
		"active":              active,
		"machineCode":         profile.MachineCode,
		"hostname":            profile.Hostname,
		"os":                  profile.OS,
		"arch":                profile.Arch,
		"profile":             profile,
		"connectedClients":    svr.countQuotaClients(),
		"activeProxies":       svr.pxyManager.Count(),
		"effectiveMaxClients": effectiveMaxClients,
		"effectiveMaxProxies": effectiveMaxProxies,
		"limitsEnabled":       limitsEnabled,
		"now":                 time.Now().Unix(),
	})
}

// GetMachineCode returns this server's machine fingerprint for license
// binding. The response can be saved as a .supm file by the dashboard.
// GET /api/license/machine-code
func (svr *Service) GetMachineCode(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	writeLicenseJSON(w, 200, "", machine.ServerMachineProfile())
}

// ExportMachineCode returns an encrypted .supm file for the license issuer.
// GET /api/license/machine-code/export
func (svr *Service) ExportMachineCode(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	secret := ""
	if svr.cfg != nil {
		secret = svr.cfg.MachineCodeKey
	}
	profile := machine.ServerMachineProfile()
	data, err := machinecode.Seal(machinecode.FromProfile(profile), secret)
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	filename := "supnets-machine-" + strings.ReplaceAll(profile.MachineCode, "-", "") + ".supm"
	w.Header().Set("Content-Type", "application/octet-stream")
	w.Header().Set("Content-Disposition", "attachment; filename=\""+filename+"\"")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(data)
}

// GetLicenseConfig returns the persisted licensing configuration.
// GET /api/license/config
func (svr *Service) GetLicenseConfig(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	writeLicenseJSON(w, 200, "", setting)
}

// UpdateLicenseConfig saves the licensing configuration.
// PUT /api/license/config
func (svr *Service) UpdateLicenseConfig(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	var setting models.LicenseSetting
	if err := json.NewDecoder(r.Body).Decode(&setting); err != nil {
		writeLicenseJSON(w, 400, "无效的请求参数", nil)
		return
	}
	if err := svr.licenseService.SaveSetting(&setting); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if err := svr.reloadLicense(); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	saved, err := svr.licenseService.GetSetting()
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	writeLicenseJSON(w, 200, "", saved)
}

// ListLicenses returns all persisted license records.
// GET /api/licenses
func (svr *Service) ListLicenses(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	list, err := svr.licenseService.List()
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	writeLicenseJSON(w, 200, "", list)
}

// GetLicense returns one license record.
// GET /api/licenses/{id}
func (svr *Service) GetLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:view") {
		return
	}
	id := mux.Vars(r)["id"]
	l, err := svr.licenseService.Get(id)
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if l == nil {
		writeLicenseJSON(w, 404, "许可证未找到", nil)
		return
	}
	writeLicenseJSON(w, 200, "", l)
}

// CreateLicense creates a license record.
// POST /api/licenses
func (svr *Service) CreateLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	var l models.License
	if err := json.NewDecoder(r.Body).Decode(&l); err != nil {
		writeLicenseJSON(w, 400, "无效的请求参数", nil)
		return
	}
	if strings.TrimSpace(l.ID) == "" {
		writeLicenseJSON(w, 400, "许可证 ID 不能为空", nil)
		return
	}
	svr.applyLicenseDefaults(&l)
	if err := svr.licenseService.Upsert(&l); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	_ = svr.reloadLicense()
	writeLicenseJSON(w, 200, "", l)
}

// UpdateLicense updates a license record.
// PUT /api/licenses/{id}
func (svr *Service) UpdateLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	id := mux.Vars(r)["id"]
	var l models.License
	if err := json.NewDecoder(r.Body).Decode(&l); err != nil {
		writeLicenseJSON(w, 400, "无效的请求参数", nil)
		return
	}
	l.ID = id
	svr.applyLicenseDefaults(&l)
	if err := svr.licenseService.Upsert(&l); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	_ = svr.reloadLicense()
	writeLicenseJSON(w, 200, "", l)
}

// DeleteLicense removes a license record.
// DELETE /api/licenses/{id}
func (svr *Service) DeleteLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	id := mux.Vars(r)["id"]
	if err := svr.licenseService.Delete(id); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if setting, err := svr.licenseService.GetSetting(); err == nil && setting != nil && setting.ActiveLicenseID == id {
		setting.ActiveLicenseID = ""
		_ = svr.licenseService.SaveSetting(setting)
	}
	_ = svr.reloadLicense()
	writeLicenseJSON(w, 200, "", nil)
}

// ActivateLicense marks a license record as the active server license.
// PUT /api/licenses/{id}/activate
func (svr *Service) ActivateLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	id := mux.Vars(r)["id"]
	l, err := svr.licenseService.Get(id)
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if l == nil {
		writeLicenseJSON(w, 404, "许可证未找到", nil)
		return
	}
	if !licenseMatchesMachine(l) {
		writeLicenseJSON(w, 400, "许可证绑定的机器码与本机不匹配", nil)
		return
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if setting == nil {
		setting = &models.LicenseSetting{Key: "default", Enabled: true}
	}
	setting.ActiveLicenseID = id
	if err := svr.licenseService.SaveSetting(setting); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if err := svr.reloadLicense(); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	writeLicenseJSON(w, 200, "", l)
}

// ImportLicense verifies a signed .sigil file and stores its limits.
// POST /api/licenses/import
func (svr *Service) ImportLicense(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "licenses:manage") {
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, 2<<20)
	var req struct {
		License  string `json:"license"` // base64 or hex
		Comment  string `json:"comment"`
		Activate bool   `json:"activate"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeLicenseJSON(w, 400, "无效的请求参数", nil)
		return
	}
	raw, err := decodeLicenseInput(req.License)
	if err != nil {
		writeLicenseJSON(w, 400, err.Error(), nil)
		return
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if setting == nil || setting.TrustedPublicKey == "" {
		writeLicenseJSON(w, 400, "尚未配置可信签发公钥", nil)
		return
	}
	info, err := license.VerifyBytes(raw, setting.TrustedPublicKey)
	if err != nil {
		writeLicenseJSON(w, 400, "许可证验签失败: "+err.Error(), nil)
		return
	}
	if info.Product != "" && !strings.EqualFold(info.Product, "supnet") {
		writeLicenseJSON(w, 400, "许可证产品不匹配: "+info.Product, nil)
		return
	}
	if len(info.Modules) > 0 && !containsFold(info.Modules, "supnet") {
		writeLicenseJSON(w, 400, "许可证未包含 supnet 模块", nil)
		return
	}
	if err := checkLicenseMachine(info); err != nil {
		writeLicenseJSON(w, 400, err.Error(), nil)
		return
	}
	l := &models.License{
		ID:          info.LicenseID,
		Product:     info.Product,
		Modules:     strings.Join(info.Modules, ","),
		MaxClients:  info.MaxClients,
		MaxProxies:  info.MaxProxies,
		NotBefore:   info.NotBefore,
		ExpiresAt:   info.ExpiresAt,
		MachineCode: info.MachineCode,
		Status:      1,
		Comment:     req.Comment,
	}
	svr.applyLicenseDefaults(l)
	if err := svr.licenseService.Upsert(l); err != nil {
		writeLicenseJSON(w, 500, err.Error(), nil)
		return
	}
	if req.Activate || setting.ActiveLicenseID == "" {
		setting.ActiveLicenseID = l.ID
		if err := svr.licenseService.SaveSetting(setting); err != nil {
			writeLicenseJSON(w, 500, err.Error(), nil)
			return
		}
	}
	_ = svr.reloadLicense()
	writeLicenseJSON(w, 200, "", l)
}

// checkLicenseMachine enforces machine binding declared in the signed payload.
func checkLicenseMachine(info *license.Info) error {
	mode := strings.ToLower(strings.TrimSpace(info.MachineMode))
	code := strings.TrimSpace(info.MachineCode)
	if mode == "strict" && code == "" {
		return errLicenseMachineMissing
	}
	if code == "" {
		return nil
	}
	current := machine.GenerateServerMachineCode()
	if !strings.EqualFold(code, current) {
		return &licenseInputError{msg: "许可证与本机机器码不匹配（授权机器码 " + code + "，本机 " + current + "）"}
	}
	return nil
}

func containsFold(values []string, want string) bool {
	for _, value := range values {
		if strings.EqualFold(strings.TrimSpace(value), want) {
			return true
		}
	}
	return false
}

func (svr *Service) applyLicenseDefaults(l *models.License) {
	if l.Status == 0 {
		l.Status = 1
	}
	if l.MaxClients == 0 || l.MaxProxies == 0 {
		if setting, err := svr.licenseService.GetSetting(); err == nil && setting != nil {
			if l.MaxClients == 0 {
				l.MaxClients = setting.MaxClientsDefault
			}
			if l.MaxProxies == 0 {
				l.MaxProxies = setting.MaxProxiesDefault
			}
		}
		if l.MaxClients == 0 {
			l.MaxClients = models.DefaultMaxClients
		}
		if l.MaxProxies == 0 {
			l.MaxProxies = models.DefaultMaxProxies
		}
	}
	if l.CreatedAt == 0 {
		l.CreatedAt = time.Now().Unix()
	}
}

func decodeLicenseInput(s string) ([]byte, error) {
	s = strings.TrimSpace(s)
	if s == "" {
		return nil, errEmptyLicense
	}
	if b, err := base64.StdEncoding.DecodeString(s); err == nil {
		return b, nil
	}
	if b, err := base64.RawStdEncoding.DecodeString(s); err == nil {
		return b, nil
	}
	if b, err := hex.DecodeString(s); err == nil {
		return b, nil
	}
	return nil, errBadLicenseEncoding
}

var (
	errEmptyLicense          = &licenseInputError{"许可证内容为空"}
	errBadLicenseEncoding    = &licenseInputError{"许可证需为 base64 或 hex 编码"}
	errLicenseMachineMissing = &licenseInputError{"许可证要求绑定机器码，但未包含机器码"}
)

type licenseInputError struct{ msg string }

func (e *licenseInputError) Error() string { return e.msg }
