package services

import (
	"encoding/json"
	"errors"
	"time"

	"gorm.io/gorm"

	v1 "supnet/pkg/config/v1"
	"supnet/pkg/models"
)

// AccessSettingService persists the region/IP access control configuration.
type AccessSettingService struct {
	db *gorm.DB
}

func NewAccessSettingService(db *gorm.DB) *AccessSettingService {
	return &AccessSettingService{db: db}
}

// Load returns the persisted configuration and whether a row exists.
func (s *AccessSettingService) Load() (v1.AccessControlConfig, bool, error) {
	var row models.AccessControlSetting
	err := s.db.Where("key = ?", "default").First(&row).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return v1.AccessControlConfig{}, false, nil
	}
	if err != nil {
		return v1.AccessControlConfig{}, false, err
	}
	var cfg v1.AccessControlConfig
	if err := json.Unmarshal([]byte(row.Config), &cfg); err != nil {
		return v1.AccessControlConfig{}, false, err
	}
	return cfg, true, nil
}

// Save stores the configuration.
func (s *AccessSettingService) Save(cfg v1.AccessControlConfig) error {
	data, err := json.Marshal(cfg)
	if err != nil {
		return err
	}
	now := time.Now().Unix()
	var row models.AccessControlSetting
	err = s.db.Where("key = ?", "default").First(&row).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return s.db.Create(&models.AccessControlSetting{
			Key:       "default",
			Config:    string(data),
			UpdatedAt: now,
		}).Error
	}
	if err != nil {
		return err
	}
	row.Config = string(data)
	row.UpdatedAt = now
	return s.db.Save(&row).Error
}
