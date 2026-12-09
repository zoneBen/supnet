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

package models

// Audit login result values.
const (
	AuditLoginSuccess = 1
	AuditLoginFailed  = 2
)

// Audit connection status values.
const (
	AuditConnActive      = "active"
	AuditConnClosed      = "closed"
	AuditConnInterrupted = "interrupted"
)

// Audit client access result values.
const (
	AuditClientAccessAllowed = 1
	AuditClientAccessDenied  = 2
)

// Audit client access categories.
const (
	AuditAccessCategoryIP         = "ip-access"
	AuditAccessCategoryBlacklist  = "blacklist"
	AuditAccessCategoryQuota      = "quota"
	AuditAccessCategoryLicense    = "license"
	AuditAccessCategoryUserAccess = "user-access"
)

// AuditClientAccess records a supnetc admission decision. Denied entries are
// what administrators use to see why a client was not allowed in.
type AuditClientAccess struct {
	ID          string `gorm:"primaryKey" json:"id"`
	MachineCode string `gorm:"index" json:"machineCode"`
	RunID       string `gorm:"index" json:"runId"`
	Hostname    string `json:"hostname"`
	IP          string `gorm:"index" json:"ip"`
	Location    string `json:"location"`
	Category    string `gorm:"index" json:"category"`
	Result      int    `gorm:"index" json:"result"` // 1 allowed, 2 denied
	Reason      string `json:"reason"`
	ProxyName   string `json:"proxyName"`
	ProxyType   string `json:"proxyType"`
	CreatedAt   int64  `gorm:"index" json:"createdAt"`
}

func (AuditClientAccess) TableName() string { return "audit_client_access" }

// AuditLogin records every dashboard login attempt.
type AuditLogin struct {
	ID        string `gorm:"primaryKey" json:"id"`
	UserID    string `gorm:"index" json:"userId"`
	LoginName string `gorm:"index" json:"loginName"`
	IP        string `gorm:"index" json:"ip"`
	Location  string `json:"location"`
	UserAgent string `json:"userAgent"`
	Status    int    `gorm:"index" json:"status"` // 1 success, 2 failed
	Message   string `json:"message"`
	LoginAt   int64  `gorm:"index" json:"loginAt"`
}

func (AuditLogin) TableName() string { return "audit_logins" }

// AuditConnection records a user connection relayed to a target device.
// TrafficIn is user -> target, TrafficOut is target -> user.
type AuditConnection struct {
	ID             string `gorm:"primaryKey" json:"id"`
	RunID          string `gorm:"index" json:"runId"`
	ClientName     string `json:"clientName"`
	MachineCode    string `json:"machineCode"`
	ClientUser     string `json:"clientUser"`
	ClientAddr     string `json:"clientAddr"`
	ClientLocation string `json:"clientLocation"`
	ProxyName      string `gorm:"index" json:"proxyName"`
	ProxyType      string `gorm:"index" json:"proxyType"`
	SourceAddr     string `json:"sourceAddr"`
	SourceIP       string `gorm:"index" json:"sourceIp"`
	SourceLocation string `json:"sourceLocation"`
	TargetAddr     string `json:"targetAddr"`
	TargetIP       string `json:"targetIp"`
	TargetPort     int    `json:"targetPort"`
	TargetLocation string `json:"targetLocation"`
	TrafficIn      int64  `json:"trafficIn"`
	TrafficOut     int64  `json:"trafficOut"`
	Status         string `gorm:"index" json:"status"`
	Error          string `json:"error,omitempty"`
	StartedAt      int64  `gorm:"index" json:"startedAt"`
	EndedAt        int64  `json:"endedAt"`
}

func (AuditConnection) TableName() string { return "audit_connections" }
