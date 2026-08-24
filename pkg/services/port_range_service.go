package services

import (
	"errors"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

type PortRangeService struct {
	db *gorm.DB
}

func NewPortRangeService(db *gorm.DB) *PortRangeService {
	return &PortRangeService{db: db}
}

func (s *PortRangeService) List(page, pageSize int) ([]*models.PortRange, int64, error) {
	var ranges []*models.PortRange
	var total int64

	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = 20
	}

	s.db.Model(&models.PortRange{}).Count(&total)
	offset := (page - 1) * pageSize
	err := s.db.Order("created_at DESC").Offset(offset).Limit(pageSize).Find(&ranges).Error
	if err != nil {
		return nil, 0, err
	}

	return ranges, total, nil
}

func (s *PortRangeService) ListAllEnabled() ([]*models.PortRange, error) {
	var ranges []*models.PortRange
	err := s.db.Where("enabled = ?", true).Order("start_port ASC").Find(&ranges).Error
	return ranges, err
}

func (s *PortRangeService) GetByID(id string) (*models.PortRange, error) {
	var pr models.PortRange
	err := s.db.Where("id = ?", id).First(&pr).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, nil
		}
		return nil, err
	}
	return &pr, nil
}

func (s *PortRangeService) Create(name string, startPort, endPort int, protocol string, enabled bool) (*models.PortRange, error) {
	if name == "" {
		return nil, errors.New("名称不能为空")
	}
	if startPort <= 0 || endPort <= 0 || startPort > endPort {
		return nil, errors.New("端口范围无效")
	}
	if startPort < 1 || endPort > 65535 {
		return nil, errors.New("端口范围必须在 1-65535 之间")
	}

	now := time.Now().Unix()
	pr := &models.PortRange{
		ID:        uuid.New().String(),
		Name:      name,
		StartPort: startPort,
		EndPort:   endPort,
		Protocol:  protocol,
		Enabled:   enabled,
		CreatedAt: now,
		UpdatedAt: now,
	}

	if err := s.db.Create(pr).Error; err != nil {
		return nil, err
	}

	return pr, nil
}

func (s *PortRangeService) Update(id, name string, startPort, endPort int, protocol string, enabled bool) (*models.PortRange, error) {
	var pr models.PortRange
	if err := s.db.Where("id = ?", id).First(&pr).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("端口段不存在")
		}
		return nil, err
	}

	if startPort <= 0 || endPort <= 0 || startPort > endPort {
		return nil, errors.New("端口范围无效")
	}

	pr.Name = name
	pr.StartPort = startPort
	pr.EndPort = endPort
	pr.Protocol = protocol
	pr.Enabled = enabled
	pr.UpdatedAt = time.Now().Unix()

	if err := s.db.Save(&pr).Error; err != nil {
		return nil, err
	}

	return &pr, nil
}

func (s *PortRangeService) Delete(id string) error {
	return s.db.Delete(&models.PortRange{}, "id = ?", id).Error
}

// GetNextAvailablePort 在所有启用的端口段中查找下一个可用端口
// usedPorts: 当前已占用的端口集合
// preferredStart: 首选起始端口（如果在某个段内则从该位置开始找）
func (s *PortRangeService) GetNextAvailablePort(usedPorts map[int]struct{}, preferredStart int) (int, error) {
	ranges, err := s.ListAllEnabled()
	if err != nil {
		return 0, err
	}

	if len(ranges) == 0 {
		// 没有配置端口段时，从 6000 开始
		start := 6000
		if preferredStart > start {
			start = preferredStart
		}
		for port := start; port <= 65535; port++ {
			if _, used := usedPorts[port]; !used {
				return port, nil
			}
		}
		return 0, errors.New("没有可用端口")
	}

	// 先尝试从首选端口所在的段开始找
	for _, pr := range ranges {
		start := pr.StartPort
		if preferredStart >= pr.StartPort && preferredStart <= pr.EndPort {
			start = preferredStart
		}
		for port := start; port <= pr.EndPort; port++ {
			if _, used := usedPorts[port]; !used {
				return port, nil
			}
		}
	}

	// 如果首选段用完了，遍历所有段找
	for _, pr := range ranges {
		for port := pr.StartPort; port <= pr.EndPort; port++ {
			if _, used := usedPorts[port]; !used {
				return port, nil
			}
		}
	}

	return 0, errors.New("没有可用端口")
}
