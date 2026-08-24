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
	); err != nil {
		return err
	}

	if err := initDefaultData(db); err != nil {
		return err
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
			"apps:view", "apps:manage",
		},
		"support": {
			"dashboard:view",
			"clients:view", "clients:detail", "clients:shell", "clients:disconnect",
			"proxies:view", "proxies:manage",
			"machine-aliases:view", "machine-aliases:manage",
			"apps:view", "apps:manage",
		},
		"on_site": {
			"dashboard:view",
			"clients:view", "clients:detail",
			"proxies:view",
			"machine-aliases:view",
			"apps:view",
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
