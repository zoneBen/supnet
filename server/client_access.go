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
	"errors"
	"fmt"
	"strings"

	"supnet/pkg/audit"
	"supnet/pkg/models"
	"supnet/pkg/msg"
	"supnet/pkg/util/log"
)

// clientAdmissionError carries the audit category for a rejected client.
type clientAdmissionError struct {
	Category string
	Reason   string
}

func (e *clientAdmissionError) Error() string { return e.Reason }

func clientAdmissionCategory(err error) string {
	var admissionErr *clientAdmissionError
	if errors.As(err, &admissionErr) {
		return admissionErr.Category
	}
	return models.AuditAccessCategoryQuota
}

// observeClient records that a machine code was seen, creating a normal access
// record on first contact. The administrator-controlled status is preserved.
func (svr *Service) observeClient(loginMsg *msg.Login, remoteAddr string) *models.ClientAccess {
	if svr == nil || svr.clientAccessService == nil || loginMsg == nil {
		return nil
	}
	machineCode := strings.TrimSpace(loginMsg.MachineCode)
	if machineCode == "" {
		return nil
	}
	ip := audit.NormalizeIP(remoteAddr)
	record, err := svr.clientAccessService.RecordConnect(
		machineCode,
		loginMsg.RunID,
		loginMsg.Hostname,
		loginMsg.Os,
		loginMsg.Arch,
		ip,
		audit.ResolveLocation(ip),
	)
	if err != nil {
		log.Warnf("record client access for machine %s failed: %v", machineCode, err)
		return nil
	}
	return record
}

// recordClientAccessDenied writes a rejection to the client access audit log.
func (svr *Service) recordClientAccessDenied(loginMsg *msg.Login, remoteAddr, category, reason string) {
	if svr == nil || svr.auditRecorder == nil || loginMsg == nil {
		return
	}
	svr.auditRecorder.LogClientAccess(audit.ClientAccessInfo{
		MachineCode: loginMsg.MachineCode,
		RunID:       loginMsg.RunID,
		Hostname:    loginMsg.Hostname,
		IP:          remoteAddr,
		Category:    category,
		Reason:      reason,
		Allowed:     false,
	})
}

// machineCodeConnected reports whether a control with the same machine code is
// already online. A reconnect therefore never consumes a second quota slot.
func (svr *Service) machineCodeConnected(machineCode string) bool {
	machineCode = strings.TrimSpace(machineCode)
	if machineCode == "" {
		return false
	}
	for _, ctl := range svr.ctlManager.GetAllControls() {
		if ctl.loginMsg == nil {
			continue
		}
		if strings.EqualFold(strings.TrimSpace(ctl.loginMsg.MachineCode), machineCode) {
			return true
		}
	}
	return false
}

// countQuotaClients counts distinct online machine codes. Trusted machines do
// not consume a slot. Legacy clients that do not report a machine code are
// counted per connection so they cannot bypass the quota.
func (svr *Service) countQuotaClients() int {
	seen := make(map[string]struct{})
	emptyCode := 0
	for _, ctl := range svr.ctlManager.GetAllControls() {
		if ctl.loginMsg == nil {
			continue
		}
		code := strings.TrimSpace(ctl.loginMsg.MachineCode)
		if code == "" {
			emptyCode++
			continue
		}
		seen[strings.ToLower(code)] = struct{}{}
	}
	if len(seen) == 0 {
		return emptyCode
	}
	statuses := map[string]int{}
	if svr.clientAccessService != nil {
		codes := make([]string, 0, len(seen))
		for code := range seen {
			codes = append(codes, code)
		}
		if loaded, err := svr.clientAccessService.StatusByMachineCodes(codes); err == nil {
			for code, status := range loaded {
				statuses[strings.ToLower(code)] = status
			}
		} else {
			log.Warnf("load client access statuses failed: %v", err)
		}
	}
	count := emptyCode
	for code := range seen {
		if statuses[code] == models.ClientAccessTrusted {
			continue
		}
		count++
	}
	return count
}

// admitClient enforces the machine-code blacklist/trust list and the concurrent
// client quota. It must be called while svr.loginMu is held.
func (svr *Service) admitClient(loginMsg *msg.Login, remoteAddr string) (*models.ClientAccess, error) {
	if loginMsg == nil {
		return nil, nil
	}
	machineCode := strings.TrimSpace(loginMsg.MachineCode)
	record := svr.observeClient(loginMsg, remoteAddr)

	if record != nil && record.Status == models.ClientAccessBlocked {
		return record, &clientAdmissionError{
			Category: models.AuditAccessCategoryBlacklist,
			Reason:   "客户端机器码已被拉黑",
		}
	}

	maxClients, _, requireLicense, enabled := svr.effectiveLicenseLimits()
	if !enabled {
		return record, nil
	}
	if requireLicense {
		if _, active := svr.licenseSnapshot(); active == nil {
			return record, &clientAdmissionError{
				Category: models.AuditAccessCategoryLicense,
				Reason:   "服务器需要有效授权，但当前没有可用授权",
			}
		}
	}
	if record != nil && record.Status == models.ClientAccessTrusted {
		return record, nil
	}
	if maxClients <= 0 {
		return record, nil
	}

	// Reconnecting an existing client or machine does not consume a new slot.
	if machineCode != "" && svr.machineCodeConnected(machineCode) {
		return record, nil
	}
	if machineCode == "" && loginMsg.RunID != "" {
		if _, ok := svr.ctlManager.GetByID(loginMsg.RunID); ok {
			return record, nil
		}
	}

	if svr.countQuotaClients() >= maxClients {
		return record, &clientAdmissionError{
			Category: models.AuditAccessCategoryQuota,
			Reason:   fmt.Sprintf("服务器最多允许 %d 个客户端同时在线", maxClients),
		}
	}
	return record, nil
}
