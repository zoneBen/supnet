package models

type App struct {
	ID          string    `gorm:"primaryKey" json:"id"`
	Name        string    `gorm:"not null" json:"name"`
	Code        string    `gorm:"not null;uniqueIndex" json:"code"`
	Description string    `gorm:"size:500" json:"description"`
	Icon        string    `json:"icon"`
	SortOrder   int       `gorm:"default:0" json:"sortOrder"`
	Enabled     bool      `gorm:"default:true" json:"enabled"`
	Ports       []AppPort `gorm:"foreignKey:AppID" json:"ports,omitempty"`
	CreatedAt   int64     `json:"createdAt"`
	UpdatedAt   int64     `json:"updatedAt"`
}

func (App) TableName() string {
	return "apps"
}

type AppPort struct {
	ID          string `gorm:"primaryKey" json:"id"`
	AppID       string `gorm:"index;not null" json:"appId"`
	Name        string `gorm:"not null" json:"name"`
	Description string `gorm:"size:200" json:"description"`
	ProxyType   string `gorm:"not null" json:"proxyType"` // tcp, udp, http, https, stcp, xtcp
	Port        int    `gorm:"not null" json:"port"`      // 本地端口
	SortOrder   int    `gorm:"default:0" json:"sortOrder"`
	CreatedAt   int64  `json:"createdAt"`
	UpdatedAt   int64  `json:"updatedAt"`
}

func (AppPort) TableName() string {
	return "app_ports"
}
