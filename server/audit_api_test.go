package server

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"supnet/pkg/models"
	serverauth "supnet/server/auth"
)

func setupAuditAPITest(t *testing.T) *Service {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)
	sqlDB, err := db.DB()
	require.NoError(t, err)
	sqlDB.SetMaxOpenConns(1)
	require.NoError(t, db.AutoMigrate(&models.AuditLogin{}, &models.AuditConnection{}, &models.AuditClientAccess{}))
	return &Service{db: db}
}

func auditRequest(t *testing.T, handler http.HandlerFunc, target string) *httptest.ResponseRecorder {
	t.Helper()
	serverauth.InitJWT("audit-test-secret")
	token, err := serverauth.GenerateToken(&serverauth.UserContext{
		UserID:      "user-1",
		LoginName:   "admin",
		Permissions: []string{"audit:view"},
	})
	require.NoError(t, err)
	req := httptest.NewRequest(http.MethodGet, target, nil)
	req.Header.Set("Authorization", "Bearer "+token)
	recorder := httptest.NewRecorder()
	serverauth.Middleware(handler).ServeHTTP(recorder, req)
	return recorder
}

func TestListAuditLogins(t *testing.T) {
	svr := setupAuditAPITest(t)
	require.NoError(t, svr.db.Create(&models.AuditLogin{
		ID:        "login-1",
		LoginName: "alice",
		IP:        "203.0.113.9",
		Status:    models.AuditLoginSuccess,
		LoginAt:   100,
	}).Error)

	recorder := auditRequest(t, svr.ListAuditLogins, "/api/audit/logins?loginName=ali")
	assert.Equal(t, http.StatusOK, recorder.Code)

	var response struct {
		Code int `json:"code"`
		Data struct {
			List  []models.AuditLogin `json:"list"`
			Total int64               `json:"total"`
		} `json:"data"`
	}
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &response))
	assert.Equal(t, 200, response.Code)
	assert.Equal(t, int64(1), response.Data.Total)
	require.Len(t, response.Data.List, 1)
	assert.Equal(t, "alice", response.Data.List[0].LoginName)
}

func TestListAuditConnectionsFilters(t *testing.T) {
	svr := setupAuditAPITest(t)
	require.NoError(t, svr.db.Create(&models.AuditConnection{
		ID:        "conn-1",
		SourceIP:  "203.0.113.9",
		TargetIP:  "192.168.1.10",
		ProxyName: "rdp",
		ProxyType: "tcp",
		Status:    models.AuditConnClosed,
		StartedAt: 100,
	}).Error)
	require.NoError(t, svr.db.Create(&models.AuditConnection{
		ID:        "conn-2",
		SourceIP:  "203.0.113.10",
		TargetIP:  "192.168.1.11",
		ProxyName: "web",
		ProxyType: "http",
		Status:    models.AuditConnActive,
		StartedAt: 200,
	}).Error)

	recorder := auditRequest(t, svr.ListAuditConnections, "/api/audit/connections?proxyType=tcp&status=closed")
	assert.Equal(t, http.StatusOK, recorder.Code)

	var response struct {
		Data struct {
			List []models.AuditConnection `json:"list"`
		} `json:"data"`
	}
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &response))
	require.Len(t, response.Data.List, 1)
	assert.Equal(t, "conn-1", response.Data.List[0].ID)
}

func TestListAuditClientAccessFilters(t *testing.T) {
	svr := setupAuditAPITest(t)
	require.NoError(t, svr.db.Create(&models.AuditClientAccess{
		ID:          "access-1",
		MachineCode: "machine-a",
		IP:          "203.0.113.9",
		Category:    models.AuditAccessCategoryQuota,
		Result:      models.AuditClientAccessDenied,
		CreatedAt:   100,
	}).Error)
	require.NoError(t, svr.db.Create(&models.AuditClientAccess{
		ID:          "access-2",
		MachineCode: "machine-b",
		IP:          "203.0.113.10",
		Category:    models.AuditAccessCategoryIP,
		Result:      models.AuditClientAccessDenied,
		CreatedAt:   200,
	}).Error)

	recorder := auditRequest(t, svr.ListAuditClientAccess, "/api/audit/client-access?category=quota")
	assert.Equal(t, http.StatusOK, recorder.Code)

	var response struct {
		Data struct {
			List []models.AuditClientAccess `json:"list"`
		} `json:"data"`
	}
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &response))
	require.Len(t, response.Data.List, 1)
	assert.Equal(t, "access-1", response.Data.List[0].ID)
}
