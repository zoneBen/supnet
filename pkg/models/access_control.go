package models

// AccessControlSetting persists the region/IP access control configuration.
type AccessControlSetting struct {
	ID        uint   `gorm:"primaryKey" json:"id"`
	Key       string `gorm:"uniqueIndex;not null" json:"key"`
	Config    string `gorm:"type:text" json:"config"`
	UpdatedAt int64  `json:"updatedAt"`
}

func (AccessControlSetting) TableName() string { return "access_control_settings" }
