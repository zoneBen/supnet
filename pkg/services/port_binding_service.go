package services

import (
	"errors"
	"fmt"
	"time"

	"gorm.io/gorm"
	"supnet/pkg/models"
)

var (
	ErrPortBindingNotFound       = errors.New("port binding not found")
	ErrProxyNameAlreadyExists    = errors.New("proxy name already exists")
	ErrRemotePortAlreadyUsed     = errors.New("remote port already used by another enabled binding")
	ErrInvalidExpiredAt          = errors.New("invalid expired time")
)

// PortBindingService 端口绑定服务
type PortBindingService struct {
	db *gorm.DB
}

// NewPortBindingService 创建端口绑定服务
func NewPortBindingService(db *gorm.DB) *PortBindingService {
	return &PortBindingService{db: db}
}

// CreateBinding 创建端口绑定
func (s *PortBindingService) CreateBinding(req *models.CreatePortBindingRequest) (*models.PortBinding, error) {
	// 注意：允许创建过期的绑定（例如导入历史数据），但会在查询时自动过滤

	// 检查代理名称是否已存在
	var existing models.PortBinding
	err := s.db.Where("proxy_name = ?", req.ProxyName).First(&existing).Error
	if err == nil {
		return nil, ErrProxyNameAlreadyExists
	}
	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	// 检查远端端口是否被其他启用的绑定占用（只有当新绑定也是启用状态时才需要检查）
	if req.Enabled {
		var conflict models.PortBinding
		err = s.db.Where("remote_port = ? AND enabled = ?", req.RemotePort, true).First(&conflict).Error
		if err == nil {
			return nil, fmt.Errorf("%w: proxy '%s' is using port %d", ErrRemotePortAlreadyUsed, conflict.ProxyName, req.RemotePort)
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	// 创建新绑定
	binding := &models.PortBinding{
		MachineCode:   req.MachineCode,
		ProxyName:     req.ProxyName,
		ProxyType:     req.ProxyType,
		LocalIP:       req.LocalIP,
		LocalPort:     req.LocalPort,
		RemotePort:    req.RemotePort,
		CustomDomains: req.CustomDomains,
		Name:          req.Name,
		Comment:       req.Comment,
		Enabled:       req.Enabled,
		ExpiredAt:     req.ExpiredAt,
	}

	if err := s.db.Create(binding).Error; err != nil {
		return nil, err
	}

	return binding, nil
}

// UpdateBinding 更新端口绑定
func (s *PortBindingService) UpdateBinding(id string, req *models.UpdatePortBindingRequest) (*models.PortBinding, error) {
	// 验证有效期
	if req.ExpiredAt > 0 && req.ExpiredAt <= time.Now().Unix() {
		return nil, ErrInvalidExpiredAt
	}

	var binding models.PortBinding
	err := s.db.Where("id = ?", id).First(&binding).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrPortBindingNotFound
		}
		return nil, err
	}

	// 检查代理名称是否被其他记录占用
	if req.ProxyName != binding.ProxyName {
		var duplicate models.PortBinding
		err = s.db.Where("proxy_name = ? AND id != ?", req.ProxyName, id).First(&duplicate).Error
		if err == nil {
			return nil, ErrProxyNameAlreadyExists
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	// 检查远端端口是否被其他启用的绑定占用（如果启用且端口变化）
	if req.Enabled && req.RemotePort != binding.RemotePort {
		var conflict models.PortBinding
		err = s.db.Where("remote_port = ? AND enabled = ? AND id != ?", req.RemotePort, true, id).First(&conflict).Error
		if err == nil {
			return nil, fmt.Errorf("%w: proxy '%s' is using port %d", ErrRemotePortAlreadyUsed, conflict.ProxyName, req.RemotePort)
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	// 更新字段
	binding.ProxyName = req.ProxyName
	binding.ProxyType = req.ProxyType
	binding.LocalIP = req.LocalIP
	binding.LocalPort = req.LocalPort
	binding.RemotePort = req.RemotePort
	binding.CustomDomains = req.CustomDomains
	binding.Name = req.Name
	binding.Comment = req.Comment
	binding.Enabled = req.Enabled
	binding.ExpiredAt = req.ExpiredAt

	if err := s.db.Save(&binding).Error; err != nil {
		return nil, err
	}

	return &binding, nil
}

// DeleteBinding 删除端口绑定
func (s *PortBindingService) DeleteBinding(id string) error {
	result := s.db.Delete(&models.PortBinding{}, "id = ?", id)
	if result.Error != nil {
		return result.Error
	}
	if result.RowsAffected == 0 {
		return ErrPortBindingNotFound
	}
	return nil
}

// GetBindingByID 根据ID获取端口绑定
func (s *PortBindingService) GetBindingByID(id string) (*models.PortBinding, error) {
	var binding models.PortBinding
	err := s.db.Where("id = ?", id).First(&binding).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrPortBindingNotFound
		}
		return nil, err
	}
	return &binding, nil
}

// GetBindingByProxyName 根据代理名称获取端口绑定
func (s *PortBindingService) GetBindingByProxyName(proxyName string) (*models.PortBinding, error) {
	var binding models.PortBinding
	err := s.db.Where("proxy_name = ?", proxyName).First(&binding).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &binding, nil
}

// ListBindings 分页查询端口绑定列表
func (s *PortBindingService) ListBindings(query *models.ListPortBindingsQuery) ([]*models.PortBinding, int64, error) {
	var bindings []*models.PortBinding
	var total int64

	// 构建查询
	db := s.db.Model(&models.PortBinding{})

	// 过滤条件
	if query.MachineCode != "" {
		db = db.Where("machine_code = ?", query.MachineCode)
	}
	if query.Enabled != nil {
		db = db.Where("enabled = ?", *query.Enabled)
	}
	if query.ProxyType != "" {
		db = db.Where("proxy_type = ?", query.ProxyType)
	}

	// 统计总数
	if err := db.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// 分页参数
	page := query.Page
	if page < 1 {
		page = 1
	}
	pageSize := query.PageSize
	if pageSize < 1 {
		pageSize = 20
	}
	if pageSize > 100 {
		pageSize = 100
	}

	offset := (page - 1) * pageSize

	// 查询数据
	if err := db.Order("created_at DESC").Limit(pageSize).Offset(offset).Find(&bindings).Error; err != nil {
		return nil, 0, err
	}

	return bindings, total, nil
}

// ToggleEnabled 切换启用状态
func (s *PortBindingService) ToggleEnabled(id string, enabled bool) (*models.PortBinding, error) {
	var binding models.PortBinding
	err := s.db.Where("id = ?", id).First(&binding).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrPortBindingNotFound
		}
		return nil, err
	}

	// 如果要启用，检查远端端口是否冲突
	if enabled && !binding.Enabled {
		var conflict models.PortBinding
		err = s.db.Where("remote_port = ? AND enabled = ? AND id != ?", binding.RemotePort, true, id).First(&conflict).Error
		if err == nil {
			return nil, fmt.Errorf("%w: proxy '%s' is using port %d", ErrRemotePortAlreadyUsed, conflict.ProxyName, binding.RemotePort)
		}
		if !errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, err
		}
	}

	binding.Enabled = enabled
	if err := s.db.Save(&binding).Error; err != nil {
		return nil, err
	}

	return &binding, nil
}

// GetActiveBindingsByMachineCode 获取指定机器的所有有效绑定（启用且未过期）
func (s *PortBindingService) GetActiveBindingsByMachineCode(machineCode string) ([]*models.PortBinding, error) {
	var bindings []*models.PortBinding
	now := time.Now().Unix()

	// 查询启用且未过期的绑定
	err := s.db.Where("machine_code = ? AND enabled = ? AND (expired_at = 0 OR expired_at > ?)",
		machineCode, true, now).Find(&bindings).Error
	if err != nil {
		return nil, err
	}

	return bindings, nil
}

// GetOccupiedPorts 获取所有已启用绑定占用的远端端口列表
func (s *PortBindingService) GetOccupiedPorts() ([]int, error) {
	var ports []int
	err := s.db.Model(&models.PortBinding{}).
		Where("enabled = ?", true).
		Pluck("remote_port", &ports).Error
	if err != nil {
		return nil, err
	}
	return ports, nil
}

// GetAllBindingsMap 获取所有绑定的 ProxyName -> Binding 映射（用于前端展示）
func (s *PortBindingService) GetAllBindingsMap() (map[string]*models.PortBinding, error) {
	var bindings []*models.PortBinding
	err := s.db.Find(&bindings).Error
	if err != nil {
		return nil, err
	}

	bindingMap := make(map[string]*models.PortBinding)
	for _, b := range bindings {
		bindingMap[b.ProxyName] = b
	}

	return bindingMap, nil
}
