package models

type PortRange struct {
	ID        string `gorm:"primaryKey" json:"id"`
	Name      string `gorm:"not null" json:"name"`
	StartPort int    `gorm:"not null" json:"startPort"`
	EndPort   int    `gorm:"not null" json:"endPort"`
	Protocol  string `gorm:"default:tcp" json:"protocol"` // tcp, udp, all
	Enabled   bool   `gorm:"default:true" json:"enabled"`
	CreatedAt int64  `json:"createdAt"`
	UpdatedAt int64  `json:"updatedAt"`
}

func (PortRange) TableName() string {
	return "port_ranges"
}
