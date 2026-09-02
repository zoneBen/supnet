package services

import (
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

func setupTestDB(t *testing.T) *gorm.DB {
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)

	err = db.AutoMigrate(&models.PortBinding{})
	require.NoError(t, err)

	return db
}

func TestCreateBinding_Success(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req := &models.CreatePortBindingRequest{
		MachineCode:   "test-machine-001",
		ProxyName:     "test-proxy-001",
		ProxyType:     "tcp",
		LocalIP:       "127.0.0.1",
		LocalPort:     8080,
		RemotePort:    6000,
		CustomDomains: "",
		Name:          "测试代理",
		Comment:       "测试用",
		Enabled:       true,
		ExpiredAt:     0, // 永久有效
	}

	binding, err := service.CreateBinding(req)
	require.NoError(t, err)
	assert.NotEmpty(t, binding.ID)
	assert.Equal(t, req.MachineCode, binding.MachineCode)
	assert.Equal(t, req.ProxyName, binding.ProxyName)
	assert.Equal(t, req.ProxyType, binding.ProxyType)
	assert.Equal(t, req.RemotePort, binding.RemotePort)
	assert.True(t, binding.Enabled)
}

func TestCreateBinding_DuplicateProxyName(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req := &models.CreatePortBindingRequest{
		MachineCode: "test-machine-001",
		ProxyName:   "test-proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "测试代理",
		Enabled:     true,
		ExpiredAt:   0,
	}

	// 第一次创建成功
	_, err := service.CreateBinding(req)
	require.NoError(t, err)

	// 第二次创建应该失败（代理名称重复）
	req.RemotePort = 6001 // 改变端口
	_, err = service.CreateBinding(req)
	assert.ErrorIs(t, err, ErrProxyNameAlreadyExists)
}

func TestCreateBinding_DuplicatePort(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req1 := &models.CreatePortBindingRequest{
		MachineCode: "test-machine-001",
		ProxyName:   "test-proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "测试代理1",
		Enabled:     true,
		ExpiredAt:   0,
	}

	// 第一次创建成功
	_, err := service.CreateBinding(req1)
	require.NoError(t, err)

	// 第二次创建，使用相同端口且启用，应该失败
	req2 := &models.CreatePortBindingRequest{
		MachineCode: "test-machine-002",
		ProxyName:   "test-proxy-002",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   9090,
		RemotePort:  6000, // 相同的远端端口
		Name:        "测试代理2",
		Enabled:     true,
		ExpiredAt:   0,
	}

	_, err = service.CreateBinding(req2)
	assert.ErrorIs(t, err, ErrRemotePortAlreadyUsed)
}

func TestCreateBinding_SamePortButDisabled(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req1 := &models.CreatePortBindingRequest{
		MachineCode: "test-machine-001",
		ProxyName:   "test-proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "测试代理1",
		Enabled:     false, // 禁用
		ExpiredAt:   0,
	}

	// 第一次创建成功（禁用）
	_, err := service.CreateBinding(req1)
	require.NoError(t, err)

	// 第二次创建，使用相同端口但启用，应该成功（因为第一个禁用了）
	req2 := &models.CreatePortBindingRequest{
		MachineCode: "test-machine-002",
		ProxyName:   "test-proxy-002",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   9090,
		RemotePort:  6000,
		Name:        "测试代理2",
		Enabled:     true,
		ExpiredAt:   0,
	}

	_, err = service.CreateBinding(req2)
	assert.NoError(t, err)
}

func TestGetActiveBindings_FilterByMachineCode(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	// 创建多个绑定
	bindings := []*models.CreatePortBindingRequest{
		{
			MachineCode: "machine-001",
			ProxyName:   "proxy-001",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8080,
			RemotePort:  6000,
			Name:        "代理1",
			Enabled:     true,
			ExpiredAt:   0,
		},
		{
			MachineCode: "machine-001",
			ProxyName:   "proxy-002",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8081,
			RemotePort:  6001,
			Name:        "代理2",
			Enabled:     true,
			ExpiredAt:   0,
		},
		{
			MachineCode: "machine-002",
			ProxyName:   "proxy-003",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8082,
			RemotePort:  6002,
			Name:        "代理3",
			Enabled:     true,
			ExpiredAt:   0,
		},
	}

	for _, req := range bindings {
		_, err := service.CreateBinding(req)
		require.NoError(t, err)
	}

	// 查询 machine-001 的绑定
	activeBindings, err := service.GetActiveBindingsByMachineCode("machine-001")
	require.NoError(t, err)
	assert.Len(t, activeBindings, 2)
}

func TestGetActiveBindings_FilterByEnabled(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	// 创建启用和禁用的绑定
	req1 := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "启用代理",
		Enabled:     true,
		ExpiredAt:   0,
	}
	_, err := service.CreateBinding(req1)
	require.NoError(t, err)

	req2 := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-002",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8081,
		RemotePort:  6001,
		Name:        "禁用代理",
		Enabled:     false,
		ExpiredAt:   0,
	}
	_, err = service.CreateBinding(req2)
	require.NoError(t, err)

	// 查询 machine-001 的有效绑定（只返回启用的）
	activeBindings, err := service.GetActiveBindingsByMachineCode("machine-001")
	require.NoError(t, err)
	assert.Len(t, activeBindings, 1)
	assert.Equal(t, "proxy-001", activeBindings[0].ProxyName)
}

func TestGetActiveBindings_FilterByExpired(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	now := time.Now().Unix()

	// 创建未过期和已过期的绑定
	req1 := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "未过期代理",
		Enabled:     true,
		ExpiredAt:   now + 86400, // 明天过期
	}
	_, err := service.CreateBinding(req1)
	require.NoError(t, err)

	req2 := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-002",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8081,
		RemotePort:  6001,
		Name:        "已过期代理",
		Enabled:     true,
		ExpiredAt:   now - 86400, // 昨天已过期
	}
	_, err = service.CreateBinding(req2)
	require.NoError(t, err)

	// 查询有效绑定（排除过期的）
	activeBindings, err := service.GetActiveBindingsByMachineCode("machine-001")
	require.NoError(t, err)
	assert.Len(t, activeBindings, 1)
	assert.Equal(t, "proxy-001", activeBindings[0].ProxyName)
}

func TestToggleEnabled(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "测试代理",
		Enabled:     true,
		ExpiredAt:   0,
	}

	binding, err := service.CreateBinding(req)
	require.NoError(t, err)
	assert.True(t, binding.Enabled)

	// 禁用
	updated, err := service.ToggleEnabled(binding.ID, false)
	require.NoError(t, err)
	assert.False(t, updated.Enabled)

	// 再次启用
	updated, err = service.ToggleEnabled(binding.ID, true)
	require.NoError(t, err)
	assert.True(t, updated.Enabled)
}

func TestGetOccupiedPorts(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	// 创建多个绑定
	bindings := []*models.CreatePortBindingRequest{
		{
			MachineCode: "machine-001",
			ProxyName:   "proxy-001",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8080,
			RemotePort:  6000,
			Name:        "代理1",
			Enabled:     true,
			ExpiredAt:   0,
		},
		{
			MachineCode: "machine-001",
			ProxyName:   "proxy-002",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8081,
			RemotePort:  6001,
			Name:        "代理2",
			Enabled:     true,
			ExpiredAt:   0,
		},
		{
			MachineCode: "machine-002",
			ProxyName:   "proxy-003",
			ProxyType:   "tcp",
			LocalIP:     "127.0.0.1",
			LocalPort:   8082,
			RemotePort:  6002,
			Name:        "代理3",
			Enabled:     false, // 禁用
			ExpiredAt:   0,
		},
	}

	for _, req := range bindings {
		_, err := service.CreateBinding(req)
		require.NoError(t, err)
	}

	// 获取占用的端口（只包括启用的）
	ports, err := service.GetOccupiedPorts()
	require.NoError(t, err)
	assert.Len(t, ports, 2)
	assert.Contains(t, ports, 6000)
	assert.Contains(t, ports, 6001)
	assert.NotContains(t, ports, 6002) // 禁用的不包括
}

func TestUpdateBinding(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "原始名称",
		Enabled:     true,
		ExpiredAt:   0,
	}

	binding, err := service.CreateBinding(req)
	require.NoError(t, err)

	// 更新
	updateReq := &models.UpdatePortBindingRequest{
		ProxyName:  "proxy-001",
		ProxyType:  "tcp",
		LocalIP:    "127.0.0.1",
		LocalPort:  9090,
		RemotePort: 6000,
		Name:       "更新后名称",
		Enabled:    true,
		ExpiredAt:  0,
	}

	updated, err := service.UpdateBinding(binding.ID, updateReq)
	require.NoError(t, err)
	assert.Equal(t, "更新后名称", updated.Name)
	assert.Equal(t, 9090, updated.LocalPort)
}

func TestDeleteBinding(t *testing.T) {
	db := setupTestDB(t)
	service := NewPortBindingService(db)

	req := &models.CreatePortBindingRequest{
		MachineCode: "machine-001",
		ProxyName:   "proxy-001",
		ProxyType:   "tcp",
		LocalIP:     "127.0.0.1",
		LocalPort:   8080,
		RemotePort:  6000,
		Name:        "测试代理",
		Enabled:     true,
		ExpiredAt:   0,
	}

	binding, err := service.CreateBinding(req)
	require.NoError(t, err)

	// 删除
	err = service.DeleteBinding(binding.ID)
	require.NoError(t, err)

	// 验证已删除
	_, err = service.GetBindingByID(binding.ID)
	assert.ErrorIs(t, err, ErrPortBindingNotFound)
}
