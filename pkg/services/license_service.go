package services

import (
	"errors"
	"time"

	"gorm.io/gorm"

	"supnet/pkg/models"
)

// LicenseService manages the persisted licensing configuration and licenses.
type LicenseService struct {
	db *gorm.DB
}

func NewLicenseService(db *gorm.DB) *LicenseService {
	return &LicenseService{db: db}
}

// GetSetting returns the singleton settings row, or nil when absent.
func (s *LicenseService) GetSetting() (*models.LicenseSetting, error) {
	var setting models.LicenseSetting
	err := s.db.Where("key = ?", "default").First(&setting).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &setting, nil
}

// SaveSetting creates or updates the singleton settings row.
func (s *LicenseService) SaveSetting(setting *models.LicenseSetting) error {
	setting.Key = "default"
	now := time.Now().Unix()
	setting.UpdatedAt = now
	var existing models.LicenseSetting
	err := s.db.Where("key = ?", "default").First(&existing).Error
	switch {
	case errors.Is(err, gorm.ErrRecordNotFound):
		setting.CreatedAt = now
		return s.db.Create(setting).Error
	case err != nil:
		return err
	default:
		setting.ID = existing.ID
		setting.CreatedAt = existing.CreatedAt
		return s.db.Save(setting).Error
	}
}

func (s *LicenseService) List() ([]*models.License, error) {
	var list []*models.License
	err := s.db.Order("created_at DESC").Find(&list).Error
	return list, err
}

func (s *LicenseService) Get(id string) (*models.License, error) {
	var l models.License
	err := s.db.Where("id = ?", id).First(&l).Error
	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, nil
	}
	if err != nil {
		return nil, err
	}
	return &l, nil
}

// Upsert creates or replaces a license record.
func (s *LicenseService) Upsert(l *models.License) error {
	if l.ID == "" {
		return errors.New("license id is required")
	}
	now := time.Now().Unix()
	var existing models.License
	err := s.db.Where("id = ?", l.ID).First(&existing).Error
	switch {
	case errors.Is(err, gorm.ErrRecordNotFound):
		l.CreatedAt = now
		l.UpdatedAt = now
		if l.Status == 0 {
			l.Status = 1
		}
		return s.db.Create(l).Error
	case err != nil:
		return err
	default:
		l.CreatedAt = existing.CreatedAt
		l.UpdatedAt = now
		return s.db.Save(l).Error
	}
}

func (s *LicenseService) Delete(id string) error {
	return s.db.Delete(&models.License{}, "id = ?", id).Error
}
