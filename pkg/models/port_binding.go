package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// PortBinding 端口绑定表 - 持久化代理配置
type PortBinding struct {
	ID            string         `gorm:"primaryKey" json:"id"`
	MachineCode   string         `gorm:"index;not null;column:machine_code" json:"machineCode"`   // 机器码
	ProxyName     string         `gorm:"uniqueIndex;not null;column:proxy_name" json:"proxyName"` // 代理名称（全局唯一）
	ProxyType     string         `gorm:"not null;column:proxy_type" json:"proxyType"`             // 代理类型 tcp/udp/http/https/stcp/sudp/xtcp/tcpmux
	LocalIP       string         `gorm:"not null;column:local_ip" json:"localIp"`                 // 本地IP
	LocalPort     int            `gorm:"not null;column:local_port" json:"localPort"`             // 本地端口
	RemotePort    int            `gorm:"not null;column:remote_port" json:"remotePort"`           // 远端端口
	CustomDomains string         `gorm:"column:custom_domains" json:"customDomains,omitempty"`    // 自定义域名（HTTP/HTTPS），逗号分隔
	Name          string         `gorm:"not null;column:name" json:"name"`                        // 显示名称
	Comment       string         `gorm:"column:comment" json:"comment"`                           // 备注
	Enabled       bool           `gorm:"not null;column:enabled" json:"enabled"`                  // 是否启用
	ExpiredAt     int64          `gorm:"column:expired_at" json:"expiredAt"`                      // 有效期（Unix时间戳，0表示永久）
	CreatedAt     int64          `gorm:"column:created_at" json:"createdAt"`
	UpdatedAt     int64          `gorm:"column:updated_at" json:"updatedAt"`
	DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`
}

// TableName 指定表名
func (PortBinding) TableName() string {
	return "port_bindings"
}

// BeforeCreate 创建前的钩子
func (pb *PortBinding) BeforeCreate(tx *gorm.DB) error {
	if pb.ID == "" {
		pb.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	if pb.CreatedAt == 0 {
		pb.CreatedAt = now
	}
	if pb.UpdatedAt == 0 {
		pb.UpdatedAt = now
	}
	return nil
}

// BeforeUpdate 更新前的钩子
func (pb *PortBinding) BeforeUpdate(tx *gorm.DB) error {
	pb.UpdatedAt = time.Now().Unix()
	return nil
}

// IsValid 检查绑定是否在有效期内
func (pb *PortBinding) IsValid() bool {
	if pb.ExpiredAt == 0 {
		return true // 永久有效
	}
	now := time.Now().Unix()
	return now <= pb.ExpiredAt
}

// IsActive 检查绑定是否激活（启用且有效）
func (pb *PortBinding) IsActive() bool {
	return pb.Enabled && pb.IsValid()
}

// CreatePortBindingRequest 创建端口绑定请求
type CreatePortBindingRequest struct {
	MachineCode   string `json:"machineCode" validate:"required"`
	ProxyName     string `json:"proxyName" validate:"required,min=2,max=100"`
	ProxyType     string `json:"proxyType" validate:"required,oneof=tcp udp http https stcp sudp xtcp tcpmux"`
	LocalIP       string `json:"localIp" validate:"required,ip"`
	LocalPort     int    `json:"localPort" validate:"required,min=1,max=65535"`
	RemotePort    int    `json:"remotePort" validate:"required,min=1,max=65535"`
	CustomDomains string `json:"customDomains"`
	Name          string `json:"name" validate:"required,min=2,max=100"`
	Comment       string `json:"comment"`
	Enabled       bool   `json:"enabled"`
	ExpiredAt     int64  `json:"expiredAt" validate:"min=0"`
}

// UpdatePortBindingRequest 更新端口绑定请求
type UpdatePortBindingRequest struct {
	ProxyName     string `json:"proxyName" validate:"required,min=2,max=100"`
	ProxyType     string `json:"proxyType" validate:"required,oneof=tcp udp http https stcp sudp xtcp tcpmux"`
	LocalIP       string `json:"localIp" validate:"required,ip"`
	LocalPort     int    `json:"localPort" validate:"required,min=1,max=65535"`
	RemotePort    int    `json:"remotePort" validate:"required,min=1,max=65535"`
	CustomDomains string `json:"customDomains"`
	Name          string `json:"name" validate:"required,min=2,max=100"`
	Comment       string `json:"comment"`
	Enabled       bool   `json:"enabled"`
	ExpiredAt     int64  `json:"expiredAt" validate:"min=0"`
}

// ListPortBindingsQuery 查询端口绑定列表参数
type ListPortBindingsQuery struct {
	MachineCode string `form:"machineCode"` // 按机器码过滤
	Enabled     *bool  `form:"enabled"`     // 按启用状态过滤
	ProxyType   string `form:"proxyType"`   // 按代理类型过滤
	Page        int    `form:"page"`        // 页码，默认1
	PageSize    int    `form:"pageSize"`    // 每页数量，默认20
}
