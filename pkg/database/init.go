package database

import (
	"log"
	"supnet/pkg/models"
	"supnet/pkg/services"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

// InitDatabase 初始化数据库
func InitDatabase(db *gorm.DB) error {
	log.Println("正在迁移数据库...")
	if err := db.AutoMigrate(
		&models.User{},
		&models.Role{},
		&models.UserRole{},
		&models.MachineAlias{},
		&models.Permission{},
		&models.RolePermission{},
		&models.PortRange{},
		&models.App{},
		&models.AppPort{},
		&models.Project{},
		&models.ProjectDevice{},
		&models.ProjectDeviceApp{},
		&models.MaintenanceRecord{},
		&models.PortBinding{},
		&models.LicenseSetting{},
		&models.License{},
		&models.AccessControlSetting{},
		&models.ClientAccess{},
		&models.AuditLogin{},
		&models.AuditConnection{},
		&models.AuditClientAccess{},
	); err != nil {
		return err
	}

	if err := backfillMissingIDs(db); err != nil {
		return err
	}

	if err := initDefaultData(db); err != nil {
		return err
	}

	if err := seedLicenseSetting(db); err != nil {
		return err
	}

	return nil
}

// seedLicenseSetting creates the default licensing configuration. The
// trusted public key is the one baked into the released sigil_core.wasm.
func seedLicenseSetting(db *gorm.DB) error {
	const releasePublicKey = "04039d0bd7f4de1d80042a14e4f77a358ad7123230263bc3422ddb57e31feda112a0fd9e61dfe044c20b36b497ebc084394631315bc46ef9871cc50647ec6c0472"
	const releaseKeyID = "429ad1bcd6cfa1c3"
	var count int64
	if err := db.Model(&models.LicenseSetting{}).Where("key = ?", "default").Count(&count).Error; err != nil {
		return err
	}
	if count > 0 {
		// Backfill limits introduced after the settings row was first created.
		var existing models.LicenseSetting
		if err := db.Where("key = ?", "default").First(&existing).Error; err != nil {
			return err
		}
		changed := false
		if existing.MaxClientsDefault <= 0 {
			existing.MaxClientsDefault = models.DefaultMaxClients
			changed = true
		}
		if existing.MaxProxiesDefault <= 0 {
			existing.MaxProxiesDefault = models.DefaultMaxProxies
			changed = true
		}
		if changed {
			existing.UpdatedAt = time.Now().Unix()
			return db.Save(&existing).Error
		}
		return nil
	}
	now := time.Now().Unix()
	return db.Create(&models.LicenseSetting{
		Key:               "default",
		Enabled:           true,
		RequireLicense:    false,
		TrustedPublicKey:  releasePublicKey,
		TrustedKeyID:      releaseKeyID,
		MaxClientsDefault: models.DefaultMaxClients,
		MaxProxiesDefault: models.DefaultMaxProxies,
		CreatedAt:         now,
		UpdatedAt:         now,
	}).Error
}

// backfillMissingIDs 为历史数据中缺少主键 ID 的记录补全 UUID，并同步修复关联表中的外键引用。
// 早期版本的 seed 逻辑未为默认 admin 用户生成 ID，导致其 user_roles 关联记录同样缺失 user_id。
func backfillMissingIDs(db *gorm.DB) error {
	// 逐行补全指定表中空 ID 的主记录，返回新分配的 UUID 列表
	backfillTable := func(table string) ([]string, error) {
		type row struct {
			RowID int64 `gorm:"column:rowid"`
			ID    string
		}
		var rows []row
		if err := db.Raw("SELECT rowid, id FROM " + table + " WHERE id = '' OR id IS NULL").Scan(&rows).Error; err != nil {
			return nil, err
		}
		var assigned []string
		for _, r := range rows {
			newID := uuid.New().String()
			assigned = append(assigned, newID)
			log.Printf("补全 %s 缺失 ID (rowid=%d): %s", table, r.RowID, newID)
			if err := db.Exec("UPDATE "+table+" SET id = ? WHERE rowid = ?", newID, r.RowID).Error; err != nil {
				return nil, err
			}
		}
		return assigned, nil
	}

	// 主表补全
	userIDs, err := backfillTable("users")
	if err != nil {
		return err
	}
	roleIDs, err := backfillTable("roles")
	if err != nil {
		return err
	}
	if _, err := backfillTable("permissions"); err != nil {
		return err
	}

	// 关联表外键引用修复：空 user_id 归属到补全后的用户
	if len(userIDs) > 0 {
		var links []struct {
			RowID  int64 `gorm:"column:rowid"`
			UserID string
		}
		if err := db.Raw("SELECT rowid, user_id FROM user_roles WHERE user_id = '' OR user_id IS NULL").Scan(&links).Error; err != nil {
			return err
		}
		for _, l := range links {
			if err := db.Exec("UPDATE user_roles SET user_id = ? WHERE rowid = ?", userIDs[0], l.RowID).Error; err != nil {
				return err
			}
		}
	}

	// 关联表外键引用修复：空 role_id 归属到补全后的角色
	if len(roleIDs) > 0 {
		fixRoleLinks := func(table string) error {
			var links []struct {
				RowID  int64 `gorm:"column:rowid"`
				RoleID string
			}
			if err := db.Raw("SELECT rowid, role_id FROM " + table + " WHERE role_id = '' OR role_id IS NULL").Scan(&links).Error; err != nil {
				return err
			}
			for _, l := range links {
				if err := db.Exec("UPDATE "+table+" SET role_id = ? WHERE rowid = ?", roleIDs[0], l.RowID).Error; err != nil {
					return err
				}
			}
			return nil
		}
		if err := fixRoleLinks("user_roles"); err != nil {
			return err
		}
		if err := fixRoleLinks("role_permissions"); err != nil {
			return err
		}
	}

	return nil
}

func initDefaultData(db *gorm.DB) error {
	if err := seedPermissions(db); err != nil {
		return err
	}

	if err := seedRoles(db); err != nil {
		return err
	}

	if err := assignRolePermissions(db); err != nil {
		return err
	}

	if err := seedDefaultAdminUser(db); err != nil {
		return err
	}

	if err := seedDefaultPortRanges(db); err != nil {
		return err
	}

	return nil
}

func seedPermissions(db *gorm.DB) error {
	permissions := []struct {
		Code        string
		Name        string
		Type        string
		Module      string
		Description string
	}{
		{"dashboard:view", "查看仪表盘", "menu", "dashboard", "查看仪表盘页面"},
		{"clients:view", "查看客户端列表", "menu", "clients", "查看在线客户端列表"},
		{"clients:detail", "查看客户端详情", "menu", "clients", "查看客户端详细信息"},
		{"clients:shell", "Shell终端", "operation", "clients", "使用Shell终端连接客户端"},
		{"clients:disconnect", "断开客户端", "operation", "clients", "强制断开客户端连接"},
		{"proxies:view", "查看代理列表", "menu", "proxies", "查看代理管理列表"},
		{"proxies:create", "创建代理", "operation", "proxies", "创建新代理配置"},
		{"proxies:delete", "删除代理", "operation", "proxies", "删除代理配置"},
		{"proxies:manage", "管理运行时代理", "operation", "proxies", "运行时动态增删代理"},
		{"users:view", "查看用户管理", "menu", "users", "查看用户管理页面"},
		{"users:create", "创建用户", "operation", "users", "创建新用户"},
		{"users:update", "编辑用户", "operation", "users", "编辑用户信息"},
		{"users:delete", "删除用户", "operation", "users", "删除用户"},
		{"roles:view", "查看角色管理", "menu", "roles", "查看角色管理页面"},
		{"roles:create", "创建角色", "operation", "roles", "创建新角色"},
		{"roles:update", "编辑角色", "operation", "roles", "编辑角色信息"},
		{"roles:delete", "删除角色", "operation", "roles", "删除角色"},
		{"machine-aliases:view", "查看机器码别名", "menu", "machine-aliases", "查看机器码别名列表"},
		{"machine-aliases:manage", "管理机器码别名", "operation", "machine-aliases", "增删改机器码别名"},
		{"port-ranges:view", "查看端口段配置", "menu", "port-ranges", "查看端口段配置列表"},
		{"port-ranges:manage", "管理端口段配置", "operation", "port-ranges", "增删改端口段配置"},
		{"apps:view", "查看应用管理", "menu", "apps", "查看应用管理列表"},
		{"apps:manage", "管理应用", "operation", "apps", "增删改应用配置"},
		{"projects:view", "查看项目管理", "menu", "projects", "查看项目管理列表"},
		{"projects:manage", "管理项目", "operation", "projects", "增删改项目配置"},
		{"projects:maintain", "维护项目", "operation", "projects", "为项目设备批量生成代理"},
		{"maintenance:view", "查看维护记录", "menu", "maintenance", "查看维护记录列表"},
		{"maintenance:manage", "管理维护记录", "operation", "maintenance", "增删改维护记录"},
		{"port-bindings:view", "查看端口绑定", "menu", "port-bindings", "查看长期端口绑定列表"},
		{"port-bindings:manage", "管理端口绑定", "operation", "port-bindings", "增删改端口绑定配置"},
		{"access-control:view", "查看访问控制", "menu", "access-control", "查看区域与 IP 段访问控制"},
		{"access-control:manage", "管理访问控制", "operation", "access-control", "修改区域与 IP 段黑白名单"},
		{"downloads:view", "查看下载任务", "menu", "downloads", "查看内置下载任务列表"},
		{"downloads:manage", "发起下载", "operation", "downloads", "向客户端下发文件下载任务"},
		{"licenses:view", "查看许可证", "menu", "licenses", "查看授权配置与许可证列表"},
		{"licenses:manage", "管理许可证", "operation", "licenses", "修改授权配置、导入与删除许可证"},
		{"audit:view", "查看审计日志", "menu", "audit", "查看登录审计与连接审计日志"},
	}

	for _, p := range permissions {
		var existing models.Permission
		result := db.Where("code = ?", p.Code).First(&existing)
		if result.Error == gorm.ErrRecordNotFound {
			perm := models.Permission{
				ID:          uuid.New().String(),
				Code:        p.Code,
				Name:        p.Name,
				Type:        p.Type,
				Module:      p.Module,
				Description: p.Description,
			}
			if err := db.Create(&perm).Error; err != nil {
				log.Printf("创建权限失败 [%s]: %v", p.Code, err)
				return err
			}
		} else if result.Error != nil {
			return result.Error
		}
	}

	log.Println("权限点初始化完成")
	return nil
}

func seedRoles(db *gorm.DB) error {
	roles := []struct {
		Code        string
		Name        string
		Description string
	}{
		{"admin", "系统管理", "系统管理员，拥有所有权限"},
		{"support", "技术支持", "技术支持人员，可管理客户端和代理"},
		{"on_site", "现场实施", "现场实施人员，只读权限"},
	}

	for _, r := range roles {
		var existing models.Role
		result := db.Where("code = ?", r.Code).First(&existing)
		if result.Error == gorm.ErrRecordNotFound {
			role := models.Role{
				ID:          uuid.New().String(),
				Code:        r.Code,
				Name:        r.Name,
				Description: r.Description,
			}
			if err := db.Create(&role).Error; err != nil {
				log.Printf("创建角色失败 [%s]: %v", r.Code, err)
				return err
			}
			log.Printf("创建角色: %s (%s)", r.Name, r.Code)
		} else if result.Error != nil {
			return result.Error
		} else {
			if existing.Name != r.Name || existing.Description != r.Description {
				existing.Name = r.Name
				existing.Description = r.Description
				if err := db.Save(&existing).Error; err != nil {
					log.Printf("更新角色失败 [%s]: %v", r.Code, err)
					return err
				}
				log.Printf("更新角色: %s (%s)", r.Name, r.Code)
			}
		}
	}

	return nil
}

func assignRolePermissions(db *gorm.DB) error {
	rolePerms := map[string][]string{
		"admin": {
			"dashboard:view",
			"clients:view", "clients:detail", "clients:shell", "clients:disconnect",
			"proxies:view", "proxies:create", "proxies:delete", "proxies:manage",
			"users:view", "users:create", "users:update", "users:delete",
			"roles:view", "roles:create", "roles:update", "roles:delete",
			"machine-aliases:view", "machine-aliases:manage",
			"port-ranges:view", "port-ranges:manage",
			"port-bindings:view", "port-bindings:manage",
			"access-control:view", "access-control:manage",
			"downloads:view", "downloads:manage",
			"licenses:view", "licenses:manage",
			"audit:view",
			"apps:view", "apps:manage",
			"projects:view", "projects:manage", "projects:maintain",
			"maintenance:view", "maintenance:manage",
		},
		"support": {
			"dashboard:view",
			"clients:view", "clients:detail", "clients:shell", "clients:disconnect",
			"proxies:view", "proxies:manage",
			"machine-aliases:view", "machine-aliases:manage",
			"port-bindings:view", "port-bindings:manage",
			"access-control:view", "access-control:manage",
			"downloads:view", "downloads:manage",
			"licenses:view", "licenses:manage",
			"audit:view",
			"apps:view", "apps:manage",
			"projects:view", "projects:maintain",
			"maintenance:view", "maintenance:manage",
		},
		"on_site": {
			"projects:view",
			"maintenance:view",
			"port-bindings:view",
		},
	}

	for roleCode, permCodes := range rolePerms {
		var role models.Role
		if err := db.Where("code = ?", roleCode).First(&role).Error; err != nil {
			log.Printf("查找角色失败 [%s]: %v", roleCode, err)
			continue
		}

		addedCount := 0
		for _, permCode := range permCodes {
			var perm models.Permission
			if err := db.Where("code = ?", permCode).First(&perm).Error; err != nil {
				log.Printf("查找权限失败 [%s]: %v", permCode, err)
				continue
			}

			var existing models.RolePermission
			result := db.Where("role_id = ? AND permission_id = ?", role.ID, perm.ID).First(&existing)
			if result.Error == gorm.ErrRecordNotFound {
				if err := db.Create(&models.RolePermission{
					RoleID:       role.ID,
					PermissionID: perm.ID,
				}).Error; err != nil {
					log.Printf("分配角色权限失败 [%s -> %s]: %v", roleCode, permCode, err)
				} else {
					addedCount++
				}
			}
		}
		if addedCount > 0 {
			log.Printf("同步角色权限: %s (新增 %d 个权限)", roleCode, addedCount)
		}
	}

	return nil
}

func seedDefaultAdminUser(db *gorm.DB) error {
	var userCount int64
	db.Model(&models.User{}).Count(&userCount)
	if userCount > 0 {
		return nil
	}

	log.Println("正在创建默认用户...")

	var adminRole models.Role
	if err := db.Where("code = ?", "admin").First(&adminRole).Error; err != nil {
		log.Printf("获取管理员角色失败: %v", err)
		return err
	}

	hash, err := services.HashPassword("admin123")
	if err != nil {
		return err
	}

	now := time.Now().Unix()
	adminUser := &models.User{
		LoginName:    "admin",
		PasswordHash: hash,
		RealName:     "系统管理员",
		Phone:        "13800138000",
		ValidFrom:    now,
		ValidTo:      now + 86400*365*10,
		Status:       models.UserStatusNormal,
		CreatedAt:    now,
		UpdatedAt:    now,
	}

	if err := db.Create(adminUser).Error; err != nil {
		log.Printf("创建默认用户失败: %v", err)
		return err
	}

	if err := db.Create(&models.UserRole{
		UserID: adminUser.ID,
		RoleID: adminRole.ID,
	}).Error; err != nil {
		log.Printf("分配角色失败: %v", err)
	}

	log.Println("默认用户创建成功: admin / admin123")
	return nil
}

func seedDefaultPortRanges(db *gorm.DB) error {
	var count int64
	db.Model(&models.PortRange{}).Count(&count)
	if count > 0 {
		return nil
	}

	now := time.Now().Unix()
	defaultRanges := []models.PortRange{
		{
			ID:        uuid.New().String(),
			Name:      "常用端口段",
			StartPort: 6000,
			EndPort:   6999,
			Protocol:  "all",
			Enabled:   true,
			CreatedAt: now,
			UpdatedAt: now,
		},
		{
			ID:        uuid.New().String(),
			Name:      "高端口段",
			StartPort: 20000,
			EndPort:   30000,
			Protocol:  "all",
			Enabled:   true,
			CreatedAt: now,
			UpdatedAt: now,
		},
	}

	for _, pr := range defaultRanges {
		if err := db.Create(&pr).Error; err != nil {
			log.Printf("创建默认端口段失败 [%s]: %v", pr.Name, err)
			return err
		}
	}

	log.Println("默认端口段配置初始化完成")
	return nil
}
