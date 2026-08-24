package services

import (
	"errors"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

// MachineAliasService 机器码别名服务
type MachineAliasService struct {
	db *gorm.DB
}

// NewMachineAliasService 创建机器码别名服务
func NewMachineAliasService(db *gorm.DB) *MachineAliasService {
	return &MachineAliasService{db: db}
}

// CreateAlias 创建机器码别名
func (s *MachineAliasService) CreateAlias(machineCode, alias, description string) (*models.MachineAlias, error) {
	if machineCode == "" || alias == "" {
		return nil, errors.New("machineCode and alias are required")
	}

	// 检查 machine_code 是否已存在（包括软删除的）
	var existingByCode models.MachineAlias
	err := s.db.Unscoped().Where("machine_code = ?", machineCode).First(&existingByCode).Error
	if err == nil {
		// 已存在：如果是软删除的，恢复它
		if existingByCode.DeletedAt.Valid {
			existingByCode.Alias = alias
			existingByCode.Description = description
			existingByCode.DeletedAt = gorm.DeletedAt{}
			now := time.Now().Unix()
			existingByCode.CreatedAt = now
			existingByCode.UpdatedAt = now
			if err := s.db.Unscoped().Save(&existingByCode).Error; err != nil {
				return nil, err
			}
			return &existingByCode, nil
		}
		return nil, errors.New("machineCode already exists")
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	// 检查 alias 是否已存在（包括软删除的）
	var existingByAlias models.MachineAlias
	err = s.db.Unscoped().Where("alias = ?", alias).First(&existingByAlias).Error
	if err == nil {
		if existingByAlias.DeletedAt.Valid {
			// 软删除的别名记录可以复用，但用新的 machine_code
			existingByAlias.MachineCode = machineCode
			existingByAlias.Description = description
			existingByAlias.DeletedAt = gorm.DeletedAt{}
			now := time.Now().Unix()
			existingByAlias.CreatedAt = now
			existingByAlias.UpdatedAt = now
			if err := s.db.Unscoped().Save(&existingByAlias).Error; err != nil {
				return nil, err
			}
			return &existingByAlias, nil
		}
		return nil, errors.New("alias already exists")
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	// 创建新别名
	newAlias := &models.MachineAlias{
		ID:          uuid.New().String(),
		MachineCode: machineCode,
		Alias:       alias,
		Description: description,
	}

	err = s.db.Create(newAlias).Error
	if err != nil {
		return nil, err
	}

	return newAlias, nil
}

// UpdateAlias 更新机器码别名
func (s *MachineAliasService) UpdateAlias(id, alias, description string) (*models.MachineAlias, error) {
	var existing models.MachineAlias
	err := s.db.Where("id = ?", id).First(&existing).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrUserNotFound
		}
		return nil, err
	}

	// 检查别名是否被其他记录占用
	var duplicate models.MachineAlias
	err = s.db.Where("alias = ? AND id != ?", alias, id).First(&duplicate).Error
	if err == nil {
		return nil, errors.New("alias already exists")
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	// 更新
	existing.Alias = alias
	existing.Description = description

	err = s.db.Save(&existing).Error
	if err != nil {
		return nil, err
	}

	return &existing, nil
}

// DeleteAlias 删除机器码别名
func (s *MachineAliasService) DeleteAlias(id string) error {
	return s.db.Delete(&models.MachineAlias{}, "id = ?", id).Error
}

// GetAliasByMachineCode 通过机器码获取别名
func (s *MachineAliasService) GetAliasByMachineCode(machineCode string) (*models.MachineAlias, error) {
	var alias models.MachineAlias
	err := s.db.Where("machine_code = ?", machineCode).First(&alias).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &alias, nil
}

// GetAliasByAlias 通过别名获取别名记录
func (s *MachineAliasService) GetAliasByAlias(alias string) (*models.MachineAlias, error) {
	var machineAlias models.MachineAlias
	err := s.db.Where("alias = ?", alias).First(&machineAlias).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &machineAlias, nil
}

// GetAllAliases 获取所有别名
func (s *MachineAliasService) GetAllAliases() ([]*models.MachineAlias, error) {
	var aliases []*models.MachineAlias
	err := s.db.Order("created_at DESC").Find(&aliases).Error
	if err != nil {
		return nil, err
	}
	return aliases, nil
}

// GetAliasByID 通过ID获取别名记录
func (s *MachineAliasService) GetAliasByID(id string) (*models.MachineAlias, error) {
	var alias models.MachineAlias
	err := s.db.Where("id = ?", id).First(&alias).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &alias, nil
}

// GetAliasMap 获取机器码到别名的映射
func (s *MachineAliasService) GetAliasMap() (map[string]string, error) {
	var aliases []*models.MachineAlias
	err := s.db.Find(&aliases).Error
	if err != nil {
		return nil, err
	}

	aliasMap := make(map[string]string)
	for _, a := range aliases {
		aliasMap[a.MachineCode] = a.Alias
	}

	return aliasMap, nil
}
