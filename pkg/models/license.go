package models

// Default quotas applied when no authorization has been imported. They keep an
// unlicensed deployment usable while bounding resource consumption.
const (
	DefaultMaxClients = 20
	DefaultMaxProxies = 100
)

// LicenseSetting is the singleton licensing configuration.
type LicenseSetting struct {
	ID             uint   `gorm:"primaryKey" json:"id"`
	Key            string `gorm:"uniqueIndex;not null" json:"key"`
	Enabled        bool   `json:"enabled"`
	RequireLicense bool   `json:"requireLicense"`
	// ActiveLicenseID selects the license record used for enforcement.
	ActiveLicenseID   string `json:"activeLicenseId"`
	TrustedPublicKey  string `json:"trustedPublicKey"`
	TrustedKeyID      string `json:"trustedKeyId"`
	CoreSM3           string `json:"coreSm3"`
	MaxClientsDefault int    `json:"maxClientsDefault"`
	MaxProxiesDefault int    `json:"maxProxiesDefault"`
	CreatedAt         int64  `json:"createdAt"`
	UpdatedAt         int64  `json:"updatedAt"`
}

func (LicenseSetting) TableName() string { return "license_settings" }

// License is a persisted issued license record used by the server to enforce
// limits independently of the values reported by clients.
type License struct {
	ID          string `gorm:"primaryKey" json:"id"`
	Product     string `json:"product"`
	Modules     string `json:"modules"`
	MaxClients  int    `json:"maxClients"`
	MaxProxies  int    `json:"maxProxies"`
	NotBefore   int64  `json:"notBefore"`
	ExpiresAt   int64  `json:"expiresAt"`
	MachineCode string `json:"machineCode"`
	Status      int    `json:"status"` // 1 active, 2 disabled
	Comment     string `json:"comment"`
	CreatedAt   int64  `json:"createdAt"`
	UpdatedAt   int64  `json:"updatedAt"`
}

func (License) TableName() string { return "licenses" }

// IsValid reports whether the license is active at the given unix time.
func (l *License) IsValid(now int64) bool {
	if l.Status != 1 {
		return false
	}
	if l.NotBefore > 0 && now < l.NotBefore {
		return false
	}
	if l.ExpiresAt > 0 && now > l.ExpiresAt {
		return false
	}
	return true
}
