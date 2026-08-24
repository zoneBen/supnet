package services

import (
	"time"

	"supnet/pkg/models"

	"github.com/google/uuid"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

var ErrUserNotFound = gorm.ErrRecordNotFound

type UserService struct {
	db *gorm.DB
}

func NewUserService(db *gorm.DB) *UserService {
	return &UserService{db: db}
}

// CreateUser 创建新用户
func (s *UserService) CreateUser(user *models.User) error {
	// 生成 UUID
	if user.ID == "" {
		user.ID = uuid.New().String()
	}

	// 设置时间戳
	now := time.Now().Unix()
	user.CreatedAt = now
	user.UpdatedAt = now

	return s.db.Create(user).Error
}

// GetUserByID 根据 ID 获取用户
func (s *UserService) GetUserByID(id string) (*models.User, error) {
	var user models.User
	err := s.db.Preload("Roles").First(&user, "id = ? AND deleted_at IS NULL", id).Error
	if err != nil {
		if err == gorm.ErrRecordNotFound {
			return nil, ErrUserNotFound
		}
		return nil, err
	}
	return &user, nil
}

// GetUserByLoginName 根据登录名获取用户
func (s *UserService) GetUserByLoginName(loginName string) (*models.User, error) {
	var user models.User
	err := s.db.Preload("Roles").First(&user, "login_name = ? AND deleted_at IS NULL", loginName).Error
	if err != nil {
		return nil, err
	}
	return &user, nil
}

// ListUsers 列出用户列表
func (s *UserService) ListUsers(page, pageSize int, keyword string) ([]*models.User, int64, error) {
	var users []*models.User
	var total int64

	// 查询用户信息并预加载角色信息
	db := s.db.Preload("Roles").Where("deleted_at IS NULL")

	if keyword != "" {
		db = db.Where("login_name LIKE ? OR real_name LIKE ? OR phone LIKE ?",
			"%"+keyword+"%", "%"+keyword+"%", "%"+keyword+"%")
	}

	// 计算总数
	db.Model(&models.User{}).Count(&total)

	// 分页查询
	offset := (page - 1) * pageSize
	db.Offset(offset).Limit(pageSize).Order("created_at DESC").Find(&users)

	return users, total, nil
}

// UpdateUser 更新用户信息
func (s *UserService) UpdateUser(user *models.User) error {
	user.UpdatedAt = time.Now().Unix()
	return s.db.Save(user).Error
}

// DeleteUser 软删除用户
func (s *UserService) DeleteUser(id string) error {
	now := time.Now().Unix()
	return s.db.Model(&models.User{}).Where("id = ?", id).Update("deleted_at", now).Error
}

// SetUserStatus 设置用户状态
func (s *UserService) SetUserStatus(id string, status int) error {
	return s.db.Model(&models.User{}).Where("id = ?", id).Update("status", status).Error
}

// AssignRoles 为用户分配角色
func (s *UserService) AssignRoles(userID string, roleIDs []string) error {
	// 先删除原有的角色
	s.db.Where("user_id = ?", userID).Delete(&models.UserRole{})

	// 添加新角色
	for _, roleID := range roleIDs {
		s.db.Create(&models.UserRole{
			UserID: userID,
			RoleID: roleID,
		})
	}

	return nil
}

// GetUserRoles 获取用户的角色列表
func (s *UserService) GetUserRoles(userID string) ([]*models.Role, error) {
	var roles []*models.Role
	err := s.db.Table("roles").
		Select("roles.*").
		Joins("JOIN user_roles ON user_roles.role_id = roles.id").
		Where("user_roles.user_id = ?", userID).
		Find(&roles).Error
	if err != nil {
		return nil, err
	}

	return roles, nil
}

// ListRoles 列出所有角色
func (s *UserService) ListRoles() ([]*models.Role, error) {
	var roles []*models.Role
	err := s.db.Find(&roles).Error
	if err != nil {
		return nil, err
	}
	return roles, nil
}

// CreateRole 创建角色
func (s *UserService) CreateRole(role *models.Role) error {
	if role.ID == "" {
		role.ID = uuid.New().String()
	}
	now := time.Now().Unix()
	role.CreatedAt = now
	role.UpdatedAt = now
	return s.db.Create(role).Error
}

// UpdateRole 更新角色信息
func (s *UserService) UpdateRole(role *models.Role) error {
	role.UpdatedAt = time.Now().Unix()
	return s.db.Save(role).Error
}

// DeleteRole 删除角色
func (s *UserService) DeleteRole(id string) error {
	return s.db.Delete(&models.Role{}, "id = ?", id).Error
}

// ListAllPermissions 列出所有权限点
func (s *UserService) ListAllPermissions() ([]*models.Permission, error) {
	var permissions []*models.Permission
	err := s.db.Order("module, type, code").Find(&permissions).Error
	if err != nil {
		return nil, err
	}
	return permissions, nil
}

// GetRolePermissions 获取角色的权限列表
func (s *UserService) GetRolePermissions(roleID string) ([]*models.Permission, error) {
	var permissions []*models.Permission
	err := s.db.Table("permissions").
		Select("permissions.*").
		Joins("JOIN role_permissions ON role_permissions.permission_id = permissions.id").
		Where("role_permissions.role_id = ?", roleID).
		Order("permissions.module, permissions.type, permissions.code").
		Find(&permissions).Error
	if err != nil {
		return nil, err
	}
	return permissions, nil
}

// AssignRolePermissions 为角色分配权限
func (s *UserService) AssignRolePermissions(roleID string, permissionIDs []string) error {
	return s.db.Transaction(func(tx *gorm.DB) error {
		if err := tx.Where("role_id = ?", roleID).Delete(&models.RolePermission{}).Error; err != nil {
			return err
		}
		for _, permID := range permissionIDs {
			if err := tx.Create(&models.RolePermission{
				RoleID:       roleID,
				PermissionID: permID,
			}).Error; err != nil {
				return err
			}
		}
		return nil
	})
}

// GetUserPermissions 获取用户所有权限 code（通过角色关联）
func (s *UserService) GetUserPermissions(userID string) ([]string, error) {
	var codes []string
	err := s.db.Table("permissions").
		Select("DISTINCT permissions.code").
		Joins("JOIN role_permissions ON role_permissions.permission_id = permissions.id").
		Joins("JOIN user_roles ON user_roles.role_id = role_permissions.role_id").
		Where("user_roles.user_id = ?", userID).
		Pluck("code", &codes).Error
	if err != nil {
		return nil, err
	}
	return codes, nil
}

// GetUserByLoginNameWithPermissions 获取用户及所有权限 code
func (s *UserService) GetUserByLoginNameWithPermissions(loginName string) (*models.User, []string, error) {
	user, err := s.GetUserByLoginName(loginName)
	if err != nil {
		return nil, nil, err
	}
	perms, err := s.GetUserPermissions(user.ID)
	if err != nil {
		return nil, nil, err
	}
	return user, perms, nil
}

// HashPassword 密码加密
func HashPassword(password string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}
	return string(hash), nil
}

// CheckPassword 验证密码
func CheckPassword(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}
