package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// Project 项目管理
type Project struct {
	ID               string          `gorm:"primaryKey" json:"id"`
	Title            string          `gorm:"not null" json:"title"`            // 项目标题
	Code             string          `gorm:"uniqueIndex;not null" json:"code"` // 项目 code（用于代理命名）
	Brief            string          `json:"brief"`                            // 简介
	Description      string          `gorm:"size:1000" json:"description"`     // 描述
	LastMaintainedAt int64           `json:"lastMaintainedAt"`                 // 上次维护日期
	CreatedAt        int64           `json:"createdAt"`                        // 创建日期
	UpdatedAt        int64           `json:"updatedAt"`
	Devices          []ProjectDevice `gorm:"foreignKey:ProjectID" json:"devices,omitempty"`
}

func (Project) TableName() string {
	return "projects"
}

// ProjectDevice 项目设备
type ProjectDevice struct {
	ID          string `gorm:"primaryKey" json:"id"`
	ProjectID   string `gorm:"index;not null" json:"projectId"`
	Code        string `gorm:"not null" json:"code"` // 设备 CODE
	IP          string `gorm:"not null" json:"ip"`
	SSHPort     int    `json:"sshPort"`
	SSHUser     string `json:"sshUser"`
	SSHPassword string `json:"sshPassword"` // 明文存储（按需求）
	Remark      string `json:"remark"`
	CreatedAt   int64  `json:"createdAt"`
	UpdatedAt   int64  `json:"updatedAt"`

	// 部署的应用（一对多）
	Apps []App `gorm:"many2many:project_device_apps" json:"apps,omitempty"`
}

func (ProjectDevice) TableName() string {
	return "project_devices"
}

// ProjectDeviceApp 设备-应用关联表
type ProjectDeviceApp struct {
	ProjectDeviceID string `gorm:"primaryKey" json:"projectDeviceId"`
	AppID           string `gorm:"primaryKey" json:"appId"`
}

func (ProjectDeviceApp) TableName() string {
	return "project_device_apps"
}

func (p *Project) BeforeCreate(tx *gorm.DB) error {
	if p.ID == "" {
		p.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if p.CreatedAt == 0 {
		p.CreatedAt = now
	}
	if p.UpdatedAt == 0 {
		p.UpdatedAt = now
	}
	return nil
}

func (p *Project) BeforeUpdate(tx *gorm.DB) error {
	p.UpdatedAt = time.Now().Unix()
	return nil
}

func (d *ProjectDevice) BeforeCreate(tx *gorm.DB) error {
	if d.ID == "" {
		d.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if d.CreatedAt == 0 {
		d.CreatedAt = now
	}
	if d.UpdatedAt == 0 {
		d.UpdatedAt = now
	}
	return nil
}

func (d *ProjectDevice) BeforeUpdate(tx *gorm.DB) error {
	d.UpdatedAt = time.Now().Unix()
	return nil
}
