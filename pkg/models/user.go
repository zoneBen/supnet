package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type User struct {
	ID           string `gorm:"primaryKey" json:"id"`
	LoginName    string `gorm:"uniqueIndex;not null" json:"loginName"`
	PasswordHash string `gorm:"not null" json:"-"`
	RealName     string `json:"realName"`
	Phone        string `json:"phone"`
	ValidFrom    int64  `json:"validFrom"`                                       // Unix time
	ValidTo      int64  `json:"validTo"`                                         // Unix time
	Status       int    `gorm:"default:1;check:status IN (1,2,3)" json:"status"` // 1:正常 2:冻结 3:过期
	CreatedAt    int64  `json:"createdAt"`
	UpdatedAt    int64  `json:"updatedAt"`
	DeletedAt    *int64 `gorm:"index" json:"deletedAt,omitempty"`

	// 关联关系
	Roles []Role `gorm:"many2many:user_roles" json:"roles,omitempty"`
}

type Role struct {
	ID          string `gorm:"primaryKey" json:"id"`
	Code        string `gorm:"uniqueIndex;not null" json:"code"` // admin, support, on_site
	Name        string `gorm:"not null" json:"name"`
	Description string `json:"description"`
	CreatedAt   int64  `json:"createdAt"`
	UpdatedAt   int64  `json:"updatedAt"`

	Permissions []Permission `gorm:"many2many:role_permissions" json:"permissions,omitempty"`
}

// UserRole 用户角色关联表
type UserRole struct {
	UserID string `gorm:"primaryKey" json:"userId"`
	RoleID string `gorm:"primaryKey" json:"roleId"`
}

// Status 常量
const (
	UserStatusNormal  = 1
	UserStatusFrozen  = 2
	UserStatusExpired = 3
)

// TableName 指定表名
func (User) TableName() string {
	return "users"
}

func (Role) TableName() string {
	return "roles"
}

func (UserRole) TableName() string {
	return "user_roles"
}

// BeforeCreate 钩子，生成UUID并设置创建时间和更新时间
func (u *User) BeforeCreate(tx *gorm.DB) error {
	if u.ID == "" {
		u.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if u.CreatedAt == 0 {
		u.CreatedAt = now
	}
	if u.UpdatedAt == 0 {
		u.UpdatedAt = now
	}
	return nil
}

// BeforeUpdate 钩子，更新更新时间
func (u *User) BeforeUpdate(tx *gorm.DB) error {
	u.UpdatedAt = time.Now().Unix()
	return nil
}

func (r *Role) BeforeCreate(tx *gorm.DB) error {
	if r.ID == "" {
		r.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if r.CreatedAt == 0 {
		r.CreatedAt = now
	}
	if r.UpdatedAt == 0 {
		r.UpdatedAt = now
	}
	return nil
}

func (r *Role) BeforeUpdate(tx *gorm.DB) error {
	r.UpdatedAt = time.Now().Unix()
	return nil
}

// IsValid 检查用户是否有效
func (u *User) IsValid() bool {
	if u.Status != UserStatusNormal {
		return false
	}
	now := time.Now().Unix()
	if u.ValidFrom > 0 && now < u.ValidFrom {
		return false
	}
	if u.ValidTo > 0 && now > u.ValidTo {
		return false
	}
	return true
}

// GetStatusText 获取状态文本
func (u *User) GetStatusText() string {
	switch u.Status {
	case UserStatusNormal:
		return "正常"
	case UserStatusFrozen:
		return "冻结"
	case UserStatusExpired:
		return "过期"
	default:
		return "未知"
	}
}
