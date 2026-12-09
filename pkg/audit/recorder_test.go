package audit

import (
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"supnet/pkg/models"
)

func setupAuditDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := db.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(1)
	require.NoError(t, db.AutoMigrate(&models.AuditLogin{}, &models.AuditConnection{}))
	return db
}

func TestRecorderLoginAndConnection(t *testing.T) {
	db := setupAuditDB(t)
	recorder := New(db)

	recorder.LogLogin("user-1", "alice", "203.0.113.9", "test-agent", true, "登录成功")

	conn := recorder.StartConnection(ConnectionInfo{
		RunID:       "run-1",
		ClientName:  "office-pc",
		MachineCode: "machine-1",
		ClientUser:  "alice",
		ClientAddr:  "198.51.100.2:6000",
		ProxyName:   "rdp",
		ProxyType:   "tcp",
		SourceAddr:  "203.0.113.9:51234",
		TargetAddr:  "192.168.1.10",
		TargetPort:  3389,
	})
	require.NotNil(t, conn)
	conn.Finish(1024, 2048, "")
	recorder.Flush()

	var login models.AuditLogin
	require.NoError(t, db.First(&login).Error)
	assert.Equal(t, "alice", login.LoginName)
	assert.Equal(t, "203.0.113.9", login.IP)
	assert.Equal(t, models.AuditLoginSuccess, login.Status)

	var relay models.AuditConnection
	require.NoError(t, db.First(&relay).Error)
	assert.Equal(t, "run-1", relay.RunID)
	assert.Equal(t, "203.0.113.9", relay.SourceIP)
	assert.Equal(t, "192.168.1.10", relay.TargetIP)
	assert.Equal(t, 3389, relay.TargetPort)
	assert.Equal(t, int64(1024), relay.TrafficIn)
	assert.Equal(t, int64(2048), relay.TrafficOut)
	assert.Equal(t, models.AuditConnClosed, relay.Status)
	assert.NotZero(t, relay.EndedAt)
}

func TestRecorderMarksInterrupted(t *testing.T) {
	db := setupAuditDB(t)
	recorder := New(db)

	conn := recorder.StartConnection(ConnectionInfo{
		ProxyName:  "web",
		ProxyType:  "http",
		SourceAddr: "203.0.113.10:12345",
	})
	require.NotNil(t, conn)
	recorder.Flush()

	recorder.MarkInterrupted()
	recorder.Flush()

	var relay models.AuditConnection
	require.NoError(t, db.First(&relay).Error)
	assert.Equal(t, models.AuditConnInterrupted, relay.Status)
}

func TestNormalizeIP(t *testing.T) {
	assert.Equal(t, "203.0.113.9", NormalizeIP("203.0.113.9:8080"))
	assert.Equal(t, "2001:db8::1", NormalizeIP("[2001:db8::1]:443"))
	assert.Equal(t, "203.0.113.9", NormalizeIP("203.0.113.9"))
	assert.Equal(t, "", NormalizeIP(""))
}
