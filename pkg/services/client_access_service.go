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

package services

import (
	"errors"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"

	"supnet/pkg/models"
)

// ErrClientAccessNotFound is returned when an access record does not exist.
var ErrClientAccessNotFound = errors.New("client access record not found")

// ClientAccessService manages machine-code based client admission records.
type ClientAccessService struct {
	db *gorm.DB
}

func NewClientAccessService(db *gorm.DB) *ClientAccessService {
	return &ClientAccessService{db: db}
}

// RecordConnect upserts a connection observation. The administrator-controlled
// status is preserved for existing records.
func (s *ClientAccessService) RecordConnect(machineCode, runID, hostname, osName, arch, ip, location string) (*models.ClientAccess, error) {
	machineCode = strings.TrimSpace(machineCode)
	if machineCode == "" {
		return nil, nil
	}
	now := time.Now().Unix()
	var record models.ClientAccess
	created := false
	err := s.db.Where("machine_code = ?", machineCode).First(&record).Error
	switch {
	case errors.Is(err, gorm.ErrRecordNotFound):
		record = models.ClientAccess{
			ID:          uuid.New().String(),
			MachineCode: machineCode,
			Status:      models.ClientAccessNormal,
			CreatedAt:   now,
		}
		created = true
	case err != nil:
		return nil, err
	}
	record.LastRunID = runID
	record.LastHostname = hostname
	record.LastOS = osName
	record.LastArch = arch
	record.LastIP = ip
	record.LastLocation = location
	record.LastSeenAt = now
	record.UpdatedAt = now

	if created {
		if err := s.db.Create(&record).Error; err != nil {
			return nil, err
		}
		return &record, nil
	}
	if err := s.db.Save(&record).Error; err != nil {
		// A concurrent insert may have won the unique index race. Reload and
		// retry the update so a login is never lost to a race.
		var existing models.ClientAccess
		if findErr := s.db.Where("machine_code = ?", machineCode).First(&existing).Error; findErr == nil {
			existing.LastRunID = runID
			existing.LastHostname = hostname
			existing.LastOS = osName
			existing.LastArch = arch
			existing.LastIP = ip
			existing.LastLocation = location
			existing.LastSeenAt = now
			existing.UpdatedAt = now
			if saveErr := s.db.Save(&existing).Error; saveErr == nil {
				return &existing, nil
			}
		}
		return nil, err
	}
	return &record, nil
}

// GetByMachineCode returns the access record for a machine code, or nil when
// the machine has never been seen.
func (s *ClientAccessService) GetByMachineCode(machineCode string) (*models.ClientAccess, error) {
	machineCode = strings.TrimSpace(machineCode)
	if machineCode == "" {
		return nil, nil
	}
	var record models.ClientAccess
	err := s.db.Where("machine_code = ?", machineCode).First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

// GetByID returns one access record.
func (s *ClientAccessService) GetByID(id string) (*models.ClientAccess, error) {
	var record models.ClientAccess
	err := s.db.Where("id = ?", id).First(&record).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &record, nil
}

// List returns all access records ordered by the most recent connection.
func (s *ClientAccessService) List() ([]*models.ClientAccess, error) {
	var records []*models.ClientAccess
	err := s.db.Order("last_seen_at DESC, created_at DESC").Find(&records).Error
	return records, err
}

// Upsert creates or updates an access record explicitly managed by an
// administrator.
func (s *ClientAccessService) Upsert(machineCode string, status int, remark string) (*models.ClientAccess, error) {
	machineCode = strings.TrimSpace(machineCode)
	if machineCode == "" {
		return nil, errors.New("machine code is required")
	}
	if !models.IsValidClientAccessStatus(status) {
		return nil, errors.New("invalid client access status")
	}
	now := time.Now().Unix()
	var record models.ClientAccess
	err := s.db.Where("machine_code = ?", machineCode).First(&record).Error
	switch {
	case errors.Is(err, gorm.ErrRecordNotFound):
		record = models.ClientAccess{
			ID:          uuid.New().String(),
			MachineCode: machineCode,
			Status:      status,
			Remark:      strings.TrimSpace(remark),
			CreatedAt:   now,
			UpdatedAt:   now,
		}
		return &record, s.db.Create(&record).Error
	case err != nil:
		return nil, err
	}
	record.Status = status
	record.Remark = strings.TrimSpace(remark)
	record.UpdatedAt = now
	return &record, s.db.Save(&record).Error
}

// SetStatus updates the admission state and remark of a record.
func (s *ClientAccessService) SetStatus(id string, status int, remark string) (*models.ClientAccess, error) {
	if !models.IsValidClientAccessStatus(status) {
		return nil, errors.New("invalid client access status")
	}
	record, err := s.GetByID(id)
	if err != nil {
		return nil, err
	}
	if record == nil {
		return nil, ErrClientAccessNotFound
	}
	record.Status = status
	record.Remark = strings.TrimSpace(remark)
	record.UpdatedAt = time.Now().Unix()
	if err := s.db.Save(record).Error; err != nil {
		return nil, err
	}
	return record, nil
}

// Delete removes an access record.
func (s *ClientAccessService) Delete(id string) error {
	result := s.db.Delete(&models.ClientAccess{}, "id = ?", id)
	if result.Error != nil {
		return result.Error
	}
	if result.RowsAffected == 0 {
		return ErrClientAccessNotFound
	}
	return nil
}

// StatusByMachineCodes returns a machineCode -> status map for the given codes.
func (s *ClientAccessService) StatusByMachineCodes(codes []string) (map[string]int, error) {
	statuses := make(map[string]int, len(codes))
	if len(codes) == 0 {
		return statuses, nil
	}
	var records []models.ClientAccess
	if err := s.db.Where("LOWER(machine_code) IN ?", codes).Find(&records).Error; err != nil {
		return statuses, err
	}
	for _, record := range records {
		statuses[strings.ToLower(record.MachineCode)] = record.Status
	}
	return statuses, nil
}
