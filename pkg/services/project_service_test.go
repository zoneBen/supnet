package services

import (
	"testing"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"supnet/pkg/models"
)

// newServiceTestDB 打开内存 SQLite 并迁移项目相关表
func newServiceTestDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	if err != nil {
		t.Fatalf("打开内存数据库失败: %v", err)
	}
	sqlDB, err := db.DB()
	if err != nil {
		t.Fatalf("获取底层 sql.DB 失败: %v", err)
	}
	sqlDB.SetMaxOpenConns(1)
	t.Cleanup(func() { sqlDB.Close() })

	if err := db.AutoMigrate(
		&models.Project{},
		&models.ProjectDevice{},
		&models.ProjectDeviceApp{},
		&models.App{},
		&models.AppPort{},
	); err != nil {
		t.Fatalf("AutoMigrate 失败: %v", err)
	}
	return db
}

// seedApp 创建应用及其端口，返回应用 ID
func seedApp(t *testing.T, db *gorm.DB, name, code string) string {
	t.Helper()
	appService := NewAppService(db)
	ports := []models.AppPort{
		{Name: "mysql", ProxyType: "tcp", Port: 3306},
		{Name: "nginx", ProxyType: "tcp", Port: 80},
	}
	app, err := appService.Create(name, code, "", "", 0, true, ports)
	if err != nil {
		t.Fatalf("创建应用失败: %v", err)
	}
	return app.ID
}

func TestProjectServiceCRUD(t *testing.T) {
	db := newServiceTestDB(t)
	svc := NewProjectService(db)

	appID := seedApp(t, db, "V5.0", "V5")

	// 创建项目（含两个设备，其中一个设备部署了两个应用）
	project, err := svc.Create(
		"城市大脑", "csdn", "简介", "描述",
		[]ProjectDeviceInput{
			{
				Code: "dev-01", IP: "192.168.100.3", SSHPort: 22,
				SSHUser: "root", SSHPassword: "pwd", Remark: "主设备",
				AppIDs: []string{appID},
			},
			{
				Code: "dev-02", IP: "192.168.100.4", SSHPort: 22,
				SSHUser: "root", SSHPassword: "pwd",
				AppIDs: []string{},
			},
		},
	)
	if err != nil {
		t.Fatalf("创建项目失败: %v", err)
	}
	if project.ID == "" {
		t.Fatal("项目 ID 为空")
	}
	if len(project.Devices) != 2 {
		t.Fatalf("设备数量应为 2，实际 %d", len(project.Devices))
	}

	// 第一个设备应包含 1 个应用，且应用含 2 个端口
	dev1 := project.Devices[0]
	if len(dev1.Apps) != 1 {
		t.Fatalf("dev-01 应用数量应为 1，实际 %d", len(dev1.Apps))
	}
	if len(dev1.Apps[0].Ports) != 2 {
		t.Fatalf("应用端口数量应为 2，实际 %d", len(dev1.Apps[0].Ports))
	}

	// 重复 code 应报错
	if _, err := svc.Create("重复", "csdn", "", "", nil); err == nil {
		t.Fatal("重复项目 code 应返回错误")
	}

	// 更新项目：改为一个设备
	updated, err := svc.Update(project.ID, "城市大脑", "csdn", "", "", []ProjectDeviceInput{
		{Code: "dev-03", IP: "10.0.0.1", AppIDs: []string{appID}},
	})
	if err != nil {
		t.Fatalf("更新项目失败: %v", err)
	}
	if len(updated.Devices) != 1 {
		t.Fatalf("更新后设备数量应为 1，实际 %d", len(updated.Devices))
	}

	// 更新维护时间
	if err := svc.TouchMaintained(project.ID); err != nil {
		t.Fatalf("更新维护时间失败: %v", err)
	}
	afterTouch, _ := svc.GetByID(project.ID)
	if afterTouch.LastMaintainedAt == 0 {
		t.Fatal("维护时间未更新")
	}

	// 删除项目
	if err := svc.Delete(project.ID); err != nil {
		t.Fatalf("删除项目失败: %v", err)
	}
	if _, err := svc.GetByID(project.ID); err == nil {
		t.Fatal("删除后应查询不到项目")
	}
}
