package models

import (
	"time"

	"gorm.io/gorm"
)

// MachineAlias 机器码别名表
type MachineAlias struct {
	ID          string         `gorm:"primaryKey" json:"id"`
	MachineCode string         `gorm:"uniqueIndex;not null;column:machine_code" json:"machineCode"`
	Alias       string         `gorm:"uniqueIndex;not null;column:alias" json:"alias"`
	Description string         `json:"description"`
	CreatedAt   int64          `json:"createdAt"`
	UpdatedAt   int64          `json:"updatedAt"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}

// TableName 指定表名
func (MachineAlias) TableName() string {
	return "machine_aliases"
}

// BeforeCreate 创建前的钩子
func (ma *MachineAlias) BeforeCreate(tx *gorm.DB) error {
	now := time.Now().Unix()
	if ma.CreatedAt == 0 {
		ma.CreatedAt = now
	}
	if ma.UpdatedAt == 0 {
		ma.UpdatedAt = now
	}
	return nil
}

// BeforeUpdate 更新前的钩子
func (ma *MachineAlias) BeforeUpdate(tx *gorm.DB) error {
	ma.UpdatedAt = time.Now().Unix()
	return nil
}

// CreateMachineAliasRequest 创建别名请求
type CreateMachineAliasRequest struct {
	MachineCode string `json:"machineCode" validate:"required"`
	Alias       string `json:"alias" validate:"required,min=2,max=50"`
	Description string `json:"description"`
}

// UpdateMachineAliasRequest 更新别名请求
type UpdateMachineAliasRequest struct {
	Alias       string `json:"alias" validate:"required,min=2,max=50"`
	Description string `json:"description"`
}
