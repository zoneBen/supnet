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

// Client access states. Normal clients consume the server quota, trusted
// clients bypass the quota, and blocked clients are always rejected.
const (
	ClientAccessNormal  = 1
	ClientAccessTrusted = 2
	ClientAccessBlocked = 3
)

// ClientAccess records a supnetc machine that has connected or that an
// administrator has pre-registered. The machine code is the stable identity
// used for concurrent client accounting, so one machine only consumes one
// quota slot regardless of how many times it reconnects.
type ClientAccess struct {
	ID           string `gorm:"primaryKey" json:"id"`
	MachineCode  string `gorm:"uniqueIndex;not null;column:machine_code" json:"machineCode"`
	Status       int    `gorm:"index;not null" json:"status"` // 1 normal, 2 trusted, 3 blocked
	Remark       string `json:"remark"`
	LastRunID    string `json:"lastRunId"`
	LastHostname string `json:"lastHostname"`
	LastOS       string `json:"lastOs"`
	LastArch     string `json:"lastArch"`
	LastIP       string `gorm:"index" json:"lastIp"`
	LastLocation string `json:"lastLocation"`
	LastSeenAt   int64  `gorm:"index" json:"lastSeenAt"`
	CreatedAt    int64  `json:"createdAt"`
	UpdatedAt    int64  `json:"updatedAt"`
}

func (ClientAccess) TableName() string { return "client_accesses" }

// IsValidClientAccessStatus reports whether status is a supported value.
func IsValidClientAccessStatus(status int) bool {
	return status == ClientAccessNormal || status == ClientAccessTrusted || status == ClientAccessBlocked
}
