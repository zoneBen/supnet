package services

import (
	"fmt"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

// MaintenanceRecordService 维护记录服务
type MaintenanceRecordService struct {
	db *gorm.DB
}

func NewMaintenanceRecordService(db *gorm.DB) *MaintenanceRecordService {
	return &MaintenanceRecordService{db: db}
}

// MaintenanceRecordListResult 维护记录列表结果
type MaintenanceRecordListResult struct {
	Data     []*models.MaintenanceRecord
	Total    int64
	Page     int
	PageSize int
}

func (s *MaintenanceRecordService) List(page, pageSize int, keyword string, projectID string) (*MaintenanceRecordListResult, error) {
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}

	query := s.db.Model(&models.MaintenanceRecord{})
	if projectID != "" {
		query = query.Where("project_id = ?", projectID)
	}
	if keyword != "" {
		like := "%" + keyword + "%"
		query = query.Where("project_name LIKE ? OR maintainer_name LIKE ?", like, like)
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		return nil, err
	}

	var records []*models.MaintenanceRecord
	offset := (page - 1) * pageSize
	if err := query.Order("maintenance_date DESC").Offset(offset).Limit(pageSize).Find(&records).Error; err != nil {
		return nil, err
	}

	return &MaintenanceRecordListResult{
		Data:     records,
		Total:    total,
		Page:     page,
		PageSize: pageSize,
	}, nil
}

func (s *MaintenanceRecordService) GetByID(id string) (*models.MaintenanceRecord, error) {
	var record models.MaintenanceRecord
	if err := s.db.First(&record, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &record, nil
}

func (s *MaintenanceRecordService) Create(record *models.MaintenanceRecord) error {
	// 检查同一天同一项目是否已有记录
	var existing models.MaintenanceRecord
	if err := s.db.Where("project_id = ? AND maintenance_date = ?", record.ProjectID, record.MaintenanceDate).First(&existing).Error; err == nil {
		return fmt.Errorf("该项目在 %d 已有维护记录", record.MaintenanceDate)
	} else if err != gorm.ErrRecordNotFound {
		return err
	}

	if record.ID == "" {
		record.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if record.CreatedAt == 0 {
		record.CreatedAt = now
	}
	if record.UpdatedAt == 0 {
		record.UpdatedAt = now
	}

	return s.db.Create(record).Error
}

func (s *MaintenanceRecordService) Update(id string, updates map[string]interface{}) error {
	updates["updated_at"] = time.Now().Unix()
	return s.db.Model(&models.MaintenanceRecord{}).Where("id = ?", id).Updates(updates).Error
}

func (s *MaintenanceRecordService) Delete(id string) error {
	return s.db.Where("id = ?", id).Delete(&models.MaintenanceRecord{}).Error
}

// CreateOrUpdateToday 自动创建今日维护记录（同一天同一项目只生成一条）
func (s *MaintenanceRecordService) CreateOrUpdateToday(projectID, projectName, maintainerID, maintainerName string) error {
	today := todayDateInt()

	// 检查今天是否已有记录
	var existing models.MaintenanceRecord
	if err := s.db.Where("project_id = ? AND maintenance_date = ?", projectID, today).First(&existing).Error; err == nil {
		// 已存在，跳过
		return nil
	} else if err != gorm.ErrRecordNotFound {
		return err
	}

	// 创建新记录
	record := &models.MaintenanceRecord{
		ProjectID:         projectID,
		ProjectName:       projectName,
		MaintainerID:      maintainerID,
		MaintainerName:    maintainerName,
		Status:            0,
		ResolutionOpinion: 0,
		MaintenanceDate:   today,
	}

	return s.Create(record)
}

// todayDateInt 返回今天的日期整数，格式 YYYYMMDD
func todayDateInt() int64 {
	now := time.Now()
	return int64(now.Year()*10000 + int(now.Month())*100 + now.Day())
}
