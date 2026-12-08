package services

import (
	"errors"
	"supnet/pkg/models"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type AppService struct {
	db *gorm.DB
}

func NewAppService(db *gorm.DB) *AppService {
	return &AppService{db: db}
}

type AppListResult struct {
	Data     []*models.App
	Total    int64
	Page     int
	PageSize int
}

func (s *AppService) List(page, pageSize int, keyword string) (*AppListResult, error) {
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}

	query := s.db.Model(&models.App{})
	if keyword != "" {
		query = query.Where("name LIKE ? OR code LIKE ?", "%"+keyword+"%", "%"+keyword+"%")
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		return nil, err
	}

	var apps []*models.App
	offset := (page - 1) * pageSize
	if err := query.Order("sort_order ASC, created_at DESC").
		Offset(offset).Limit(pageSize).Find(&apps).Error; err != nil {
		return nil, err
	}

	return &AppListResult{
		Data:     apps,
		Total:    total,
		Page:     page,
		PageSize: pageSize,
	}, nil
}

func (s *AppService) ListAllEnabled() ([]*models.App, error) {
	var apps []*models.App
	if err := s.db.Where("enabled = ?", true).
		Order("sort_order ASC, created_at DESC").Find(&apps).Error; err != nil {
		return nil, err
	}
	return apps, nil
}

func (s *AppService) GetByID(id string) (*models.App, error) {
	var app models.App
	if err := s.db.Preload("Ports", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order ASC, created_at ASC")
	}).First(&app, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &app, nil
}

func (s *AppService) GetByCode(code string) (*models.App, error) {
	var app models.App
	if err := s.db.Preload("Ports", func(db *gorm.DB) *gorm.DB {
		return db.Order("sort_order ASC, created_at ASC")
	}).First(&app, "code = ?", code).Error; err != nil {
		return nil, err
	}
	return &app, nil
}

func (s *AppService) Create(name, code, description, icon string, sortOrder int, enabled bool, ports []models.AppPort) (*models.App, error) {
	if name == "" {
		return nil, errors.New("应用名称不能为空")
	}
	if code == "" {
		return nil, errors.New("应用 CODE 不能为空")
	}

	var existing models.App
	if err := s.db.Where("code = ?", code).First(&existing).Error; err == nil {
		return nil, errors.New("应用 CODE 已存在")
	} else if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	now := time.Now().Unix()
	app := &models.App{
		ID:          uuid.New().String(),
		Name:        name,
		Code:        code,
		Description: description,
		Icon:        icon,
		SortOrder:   sortOrder,
		Enabled:     enabled,
		CreatedAt:   now,
		UpdatedAt:   now,
	}

	err := s.db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(app).Error; err != nil {
			return err
		}

		for i := range ports {
			ports[i].ID = uuid.New().String()
			ports[i].AppID = app.ID
			ports[i].CreatedAt = now
			ports[i].UpdatedAt = now
		}
		if len(ports) > 0 {
			if err := tx.Create(&ports).Error; err != nil {
				return err
			}
		}
		app.Ports = ports
		return nil
	})
	if err != nil {
		return nil, err
	}

	return app, nil
}

func (s *AppService) Update(id, name, code, description, icon string, sortOrder int, enabled bool, ports []models.AppPort) (*models.App, error) {
	app, err := s.GetByID(id)
	if err != nil {
		return nil, errors.New("应用不存在")
	}

	if code != "" && code != app.Code {
		var existing models.App
		if err := s.db.Where("code = ? AND id != ?", code, id).First(&existing).Error; err == nil {
			return nil, errors.New("应用 CODE 已存在")
		} else if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	now := time.Now().Unix()

	err = s.db.Transaction(func(tx *gorm.DB) error {
		updates := map[string]interface{}{
			"name":        name,
			"code":        code,
			"description": description,
			"icon":        icon,
			"sort_order":  sortOrder,
			"enabled":     enabled,
			"updated_at":  now,
		}
		if err := tx.Model(&models.App{}).Where("id = ?", id).Updates(updates).Error; err != nil {
			return err
		}

		if err := tx.Where("app_id = ?", id).Delete(&models.AppPort{}).Error; err != nil {
			return err
		}

		for i := range ports {
			ports[i].ID = uuid.New().String()
			ports[i].AppID = id
			ports[i].CreatedAt = now
			ports[i].UpdatedAt = now
		}
		if len(ports) > 0 {
			if err := tx.Create(&ports).Error; err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}

	return s.GetByID(id)
}

func (s *AppService) Delete(id string) error {
	result := s.db.Where("id = ?", id).Delete(&models.App{})
	if result.Error != nil {
		return result.Error
	}
	if result.RowsAffected == 0 {
		return errors.New("应用不存在")
	}
	s.db.Where("app_id = ?", id).Delete(&models.AppPort{})
	return nil
}
