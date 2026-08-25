package services

import (
	"errors"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

// ProjectService 项目管理服务
type ProjectService struct {
	db *gorm.DB
}

func NewProjectService(db *gorm.DB) *ProjectService {
	return &ProjectService{db: db}
}

// ProjectListResult 项目列表结果
type ProjectListResult struct {
	Data     []*models.Project
	Total    int64
	Page     int
	PageSize int
}

// ProjectDeviceInput 项目设备输入（含部署应用 ID 列表）
type ProjectDeviceInput struct {
	Code        string   `json:"code"`
	IP          string   `json:"ip"`
	SSHPort     int      `json:"sshPort"`
	SSHUser     string   `json:"sshUser"`
	SSHPassword string   `json:"sshPassword"`
	Remark      string   `json:"remark"`
	AppIDs      []string `json:"appIds"`
}

func (s *ProjectService) List(page, pageSize int, keyword string) (*ProjectListResult, error) {
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}

	query := s.db.Model(&models.Project{})
	if keyword != "" {
		query = query.Where("title LIKE ? OR code LIKE ?", "%"+keyword+"%", "%"+keyword+"%")
	}

	var total int64
	if err := query.Count(&total).Error; err != nil {
		return nil, err
	}

	var projects []*models.Project
	offset := (page - 1) * pageSize
	if err := query.Preload("Devices").Order("created_at DESC").Offset(offset).Limit(pageSize).Find(&projects).Error; err != nil {
		return nil, err
	}

	return &ProjectListResult{
		Data:     projects,
		Total:    total,
		Page:     page,
		PageSize: pageSize,
	}, nil
}

// ListAll 获取所有项目（供维护项目弹窗选择）
func (s *ProjectService) ListAll() ([]*models.Project, error) {
	var projects []*models.Project
	if err := s.db.Order("created_at DESC").Find(&projects).Error; err != nil {
		return nil, err
	}
	return projects, nil
}

func (s *ProjectService) GetByID(id string) (*models.Project, error) {
	var project models.Project
	if err := s.db.Preload("Devices.Apps.Ports").First(&project, "id = ?", id).Error; err != nil {
		return nil, err
	}
	return &project, nil
}

func (s *ProjectService) GetByCode(code string) (*models.Project, error) {
	var project models.Project
	if err := s.db.Preload("Devices.Apps.Ports").First(&project, "code = ?", code).Error; err != nil {
		return nil, err
	}
	return &project, nil
}

func (s *ProjectService) Create(title, code, brief, description string, devices []ProjectDeviceInput) (*models.Project, error) {
	if title == "" {
		return nil, errors.New("项目标题不能为空")
	}
	if code == "" {
		return nil, errors.New("项目 code 不能为空")
	}

	var existing models.Project
	if err := s.db.Where("code = ?", code).First(&existing).Error; err == nil {
		return nil, errors.New("项目 code 已存在")
	} else if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	now := time.Now().Unix()
	project := &models.Project{
		ID:          uuid.New().String(),
		Title:       title,
		Code:        code,
		Brief:       brief,
		Description: description,
		CreatedAt:   now,
		UpdatedAt:   now,
	}

	err := s.db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Create(project).Error; err != nil {
			return err
		}
		for _, d := range devices {
			if err := s.createDevice(tx, project.ID, d, now); err != nil {
				return err
			}
		}
		return nil
	})
	if err != nil {
		return nil, err
	}

	return s.GetByID(project.ID)
}

func (s *ProjectService) Update(id, title, code, brief, description string, devices []ProjectDeviceInput) (*models.Project, error) {
	project, err := s.GetByID(id)
	if err != nil {
		return nil, errors.New("项目不存在")
	}

	if code != "" && code != project.Code {
		var existing models.Project
		if err := s.db.Where("code = ? AND id != ?", code, id).First(&existing).Error; err == nil {
			return nil, errors.New("项目 code 已存在")
		} else if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	now := time.Now().Unix()
	err = s.db.Transaction(func(tx *gorm.DB) error {
		updates := map[string]interface{}{
			"title":       title,
			"code":        code,
			"brief":       brief,
			"description": description,
			"updated_at":  now,
		}
		if err := tx.Model(&models.Project{}).Where("id = ?", id).Updates(updates).Error; err != nil {
			return err
		}

		if err := s.clearDevices(tx, id); err != nil {
			return err
		}

		for _, d := range devices {
			if err := s.createDevice(tx, id, d, now); err != nil {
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

func (s *ProjectService) Delete(id string) error {
	return s.db.Transaction(func(tx *gorm.DB) error {
		if err := s.clearDevices(tx, id); err != nil {
			return err
		}
		return tx.Where("id = ?", id).Delete(&models.Project{}).Error
	})
}

// TouchMaintained 更新项目的上次维护日期
func (s *ProjectService) TouchMaintained(id string) error {
	return s.db.Model(&models.Project{}).Where("id = ?", id).
		Update("last_maintained_at", time.Now().Unix()).Error
}

// clearDevices 删除项目下所有设备及其应用关联
func (s *ProjectService) clearDevices(tx *gorm.DB, projectID string) error {
	var deviceIDs []string
	if err := tx.Model(&models.ProjectDevice{}).Where("project_id = ?", projectID).Pluck("id", &deviceIDs).Error; err != nil {
		return err
	}
	if len(deviceIDs) == 0 {
		return nil
	}
	if err := tx.Where("project_device_id IN ?", deviceIDs).Delete(&models.ProjectDeviceApp{}).Error; err != nil {
		return err
	}
	return tx.Where("project_id = ?", projectID).Delete(&models.ProjectDevice{}).Error
}

// createDevice 创建单个设备并绑定部署应用
func (s *ProjectService) createDevice(tx *gorm.DB, projectID string, input ProjectDeviceInput, now int64) error {
	device := &models.ProjectDevice{
		ID:          uuid.New().String(),
		ProjectID:   projectID,
		Code:        input.Code,
		IP:          input.IP,
		SSHPort:     input.SSHPort,
		SSHUser:     input.SSHUser,
		SSHPassword: input.SSHPassword,
		Remark:      input.Remark,
		CreatedAt:   now,
		UpdatedAt:   now,
	}
	if err := tx.Create(device).Error; err != nil {
		return err
	}

	apps := make([]models.App, 0, len(input.AppIDs))
	for _, id := range input.AppIDs {
		if id == "" {
			continue
		}
		apps = append(apps, models.App{ID: id})
	}
	return tx.Model(device).Association("Apps").Replace(apps)
}
