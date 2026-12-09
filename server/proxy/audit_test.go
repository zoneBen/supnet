package proxy

import (
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"supnet/pkg/audit"
	v1 "supnet/pkg/config/v1"
	"supnet/pkg/models"
	"supnet/pkg/msg"
	plugin "supnet/pkg/plugin/server"
)

func TestStartAuditConnection(t *testing.T) {
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := db.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(1)
	require.NoError(t, db.AutoMigrate(&models.AuditConnection{}))

	recorder := audit.New(db)
	recorder.SetDefault()
	defer recorder.Flush()

	cfg := &v1.TCPProxyConfig{
		ProxyBaseConfig: v1.ProxyBaseConfig{
			Name: "rdp",
			Type: "tcp",
			ProxyBackend: v1.ProxyBackend{
				LocalIP:   "192.168.1.10",
				LocalPort: 3389,
			},
		},
	}
	pxy := &BaseProxy{
		name:       "rdp",
		configurer: cfg,
		loginMsg:   &msg.Login{Hostname: "office-pc", MachineCode: "machine-1", User: "alice"},
		clientAddr: "198.51.100.2:7000",
		userInfo:   plugin.UserInfo{RunID: "run-1"},
		LocalIP:    "192.168.1.10",
		LocalPort:  3389,
	}

	conn := pxy.startAuditConnection("203.0.113.9:12345")
	require.NotNil(t, conn)
	conn.Finish(1024, 2048, "")
	recorder.Flush()

	var record models.AuditConnection
	require.NoError(t, db.First(&record).Error)
	assert.Equal(t, "run-1", record.RunID)
	assert.Equal(t, "office-pc", record.ClientName)
	assert.Equal(t, "machine-1", record.MachineCode)
	assert.Equal(t, "198.51.100.2", audit.NormalizeIP(record.ClientAddr))
	assert.Equal(t, "203.0.113.9", record.SourceIP)
	assert.Equal(t, "192.168.1.10", record.TargetIP)
	assert.Equal(t, 3389, record.TargetPort)
	assert.Equal(t, int64(1024), record.TrafficIn)
	assert.Equal(t, int64(2048), record.TrafficOut)
	assert.Equal(t, models.AuditConnClosed, record.Status)
}
