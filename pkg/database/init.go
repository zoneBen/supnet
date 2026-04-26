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
	// 自动迁移
	log.Println("正在迁移数据库...")
	if err := db.AutoMigrate(&models.User{}, &models.Role{}, &models.UserRole{}, &models.MachineAlias{}); err != nil {
		return err
	}

	// 初始化默认数据
	if err := initDefaultData(db); err != nil {
		return err
	}

	return nil
}

func initDefaultData(db *gorm.DB) error {
	// 检查是否已有角色
	var roleCount int64
	db.Model(&models.Role{}).Count(&roleCount)
	if roleCount == 0 {
		log.Println("正在创建默认角色...")

		// 创建默认角色
		roles := []models.Role{
			{
				ID:          uuid.New().String(),
				Code:        "admin",
				Name:        "管理员",
				Description: "系统管理员，拥有所有权限",
			},
			{
				ID:          uuid.New().String(),
				Code:        "r_d",
				Name:        "研发人员",
				Description: "研发部门人员",
			},
			{
				ID:          uuid.New().String(),
				Code:        "support",
				Name:        "技术支持",
				Description: "技术支持人员",
			},
		}

		for i := range roles {
			if err := db.Create(&roles[i]).Error; err != nil {
				log.Printf("创建角色失败: %v", err)
				return err
			}
		}

		log.Println("默认角色创建成功")
	}

	// 检查是否已有用户
	var userCount int64
	db.Model(&models.User{}).Count(&userCount)
	if userCount == 0 {
		log.Println("正在创建默认用户...")

		// 获取管理员角色
		var adminRole models.Role
		if err := db.Where("code = ?", "admin").First(&adminRole).Error; err != nil {
			log.Printf("获取管理员角色失败: %v", err)
			return err
		}

		// 创建默认管理员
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
			ValidTo:      now + 86400*365*10, // 10年有效期
			Status:       models.UserStatusNormal,
			CreatedAt:    now,
			UpdatedAt:    now,
		}

		if err := db.Create(adminUser).Error; err != nil {
			log.Printf("创建默认用户失败: %v", err)
			return err
		}

		// 分配管理员角色
		if err := db.Create(&models.UserRole{
			UserID: adminUser.ID,
			RoleID: adminRole.ID,
		}).Error; err != nil {
			log.Printf("分配角色失败: %v", err)
		}

		log.Println("默认用户创建成功: admin / admin123")
	}

	return nil
}
