package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// MaintenanceRecord 维护记录
type MaintenanceRecord struct {
	ID                 string `gorm:"primaryKey" json:"id"`
	ProjectID          string `gorm:"index;not null" json:"projectId"`          // 项目 ID
	ProjectName        string `gorm:"not null" json:"projectName"`              // 项目名称
	MaintainerID       string `json:"maintainerId"`                             // 维护人员用户 ID
	MaintainerName     string `json:"maintainerName"`                           // 维护人员姓名
	ProblemDescription string `gorm:"size:2000" json:"problemDescription"`      // 问题描述
	Solution           string `gorm:"size:2000" json:"solution"`                // 解决方案
	Status             int    `gorm:"default:0" json:"status"`                  // 0=未处理, 1=已处理
	ResolutionOpinion  int    `gorm:"default:0" json:"resolutionOpinion"`       // 0=待解决, 1=待观望, 2=已解决
	Remark             string `gorm:"size:1000" json:"remark"`                  // 备注
	MaintenanceDate    int64  `gorm:"index;not null" json:"maintenanceDate"`    // 维护日期 YYYYMMDD
	CreatedAt          int64  `json:"createdAt"`
	UpdatedAt          int64  `json:"updatedAt"`
}

func (MaintenanceRecord) TableName() string {
	return "maintenance_records"
}

func (m *MaintenanceRecord) BeforeCreate(tx *gorm.DB) error {
	if m.ID == "" {
		m.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if m.CreatedAt == 0 {
		m.CreatedAt = now
	}
	if m.UpdatedAt == 0 {
		m.UpdatedAt = now
	}
	return nil
}

func (m *MaintenanceRecord) BeforeUpdate(tx *gorm.DB) error {
	m.UpdatedAt = time.Now().Unix()
	return nil
}