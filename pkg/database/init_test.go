package database

import (
	"strings"
	"testing"

	"gorm.io/gorm"
	"supnet/pkg/models"
)

// newTestDB 打开一个内存 SQLite 数据库，并限制为单连接（:memory: 要求）
func newTestDB(t *testing.T) *gorm.DB {
	t.Helper()
	db, err := OpenSQLite(":memory:")
	if err != nil {
		t.Fatalf("打开内存数据库失败: %v", err)
	}
	sqlDB, err := db.DB()
	if err != nil {
		t.Fatalf("获取底层 sql.DB 失败: %v", err)
	}
	sqlDB.SetMaxOpenConns(1)
	t.Cleanup(func() { sqlDB.Close() })
	return db
}

// TestBackfillMissingIDs 验证历史数据（早期 seed 未生成 ID 的 admin 用户）能被补全，
// 且 user_roles 关联记录的外键引用同步修复。
func TestBackfillMissingIDs(t *testing.T) {
	db := newTestDB(t)

	// 建表（与 InitDatabase 行为一致）
	if err := db.AutoMigrate(
		&models.User{},
		&models.Role{},
		&models.UserRole{},
		&models.MachineAlias{},
		&models.Permission{},
		&models.RolePermission{},
	); err != nil {
		t.Fatalf("AutoMigrate 失败: %v", err)
	}

	// 模拟早期版本的脏数据：admin 用户没有 ID，其角色关联 user_id 也为空
	adminRoleID := "role-admin-fixed-uuid-000000000000"
	if err := db.Create(&models.Role{ID: adminRoleID, Code: "admin"}).Error; err != nil {
		t.Fatalf("创建角色失败: %v", err)
	}
	if err := db.Exec("INSERT INTO users (id, login_name, password_hash) VALUES ('', 'admin', 'x')").Error; err != nil {
		t.Fatalf("插入脏数据 admin 失败: %v", err)
	}
	if err := db.Exec("INSERT INTO user_roles (user_id, role_id) VALUES ('', ?)", adminRoleID).Error; err != nil {
		t.Fatalf("插入脏数据 user_roles 失败: %v", err)
	}

	// 执行补全
	if err := backfillMissingIDs(db); err != nil {
		t.Fatalf("backfillMissingIDs 失败: %v", err)
	}

	// 断言 admin 用户已获得非空 ID
	var user models.User
	if err := db.Where("login_name = ?", "admin").First(&user).Error; err != nil {
		t.Fatalf("查询 admin 用户失败: %v", err)
	}
	if user.ID == "" {
		t.Fatal("admin 用户的 ID 仍为空")
	}
	if strings.TrimSpace(user.ID) != user.ID {
		t.Fatalf("admin 用户 ID 含空白字符: %q", user.ID)
	}

	// 断言 user_roles 关联记录已指向补全后的用户 ID
	var link models.UserRole
	if err := db.Where("role_id = ?", adminRoleID).First(&link).Error; err != nil {
		t.Fatalf("查询 user_roles 失败: %v", err)
	}
	if link.UserID != user.ID {
		t.Fatalf("user_roles.user_id 未同步修复: 期望 %q 实际 %q", user.ID, link.UserID)
	}
}

// TestBackfillMissingIDsSkipsValidData 验证已有 ID 的记录不会被重复改写。
func TestBackfillMissingIDsSkipsValidData(t *testing.T) {
	db := newTestDB(t)

	if err := db.AutoMigrate(
		&models.User{},
		&models.Role{},
		&models.UserRole{},
		&models.Permission{},
		&models.RolePermission{},
	); err != nil {
		t.Fatalf("AutoMigrate 失败: %v", err)
	}

	keepID := "keep-me-uuid-00000000000000"
	if err := db.Create(&models.User{ID: keepID, LoginName: "normal"}).Error; err != nil {
		t.Fatalf("创建用户失败: %v", err)
	}

	if err := backfillMissingIDs(db); err != nil {
		t.Fatalf("backfillMissingIDs 失败: %v", err)
	}

	var user models.User
	if err := db.Where("login_name = ?", "normal").First(&user).Error; err != nil {
		t.Fatalf("查询用户失败: %v", err)
	}
	if user.ID != keepID {
		t.Fatalf("已有 ID 被改写: 期望 %q 实际 %q", keepID, user.ID)
	}
}

// TestUserBeforeCreateGeneratesID 验证通过 GORM 创建的 User 会自动生成 UUID。
func TestUserBeforeCreateGeneratesID(t *testing.T) {
	db := newTestDB(t)

	if err := db.AutoMigrate(&models.User{}); err != nil {
		t.Fatalf("AutoMigrate 失败: %v", err)
	}

	u := &models.User{LoginName: "autogen"}
	if err := db.Create(u).Error; err != nil {
		t.Fatalf("创建用户失败: %v", err)
	}
	if u.ID == "" {
		t.Fatal("BeforeCreate 未生成用户 ID")
	}
}
