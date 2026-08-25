package server

import (
	"encoding/json"
	"net/http"
	"strconv"
	"time"

	"github.com/gorilla/mux"
	"gorm.io/gorm"
	"supnet/pkg/models"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
	"supnet/pkg/util/log"
)

// UserAPIService 用户管理 API 服务
type UserAPIService struct {
	db      *gorm.DB
	service *services.UserService
}

// NewUserAPIService 创建用户管理 API 服务
func NewUserAPIService(db *gorm.DB, service *services.UserService) *UserAPIService {
	return &UserAPIService{db: db, service: service}
}

// RegisterRoutes 注册用户管理相关路由（在已鉴权的 router 上注册）
func (s *UserAPIService) RegisterRoutes(r *mux.Router) {
	// 用户管理接口
	r.HandleFunc("/users", s.ListUsers).Methods("GET")
	r.HandleFunc("/users", s.CreateUser).Methods("POST")
	r.HandleFunc("/users/{id}", s.GetUser).Methods("GET")
	r.HandleFunc("/users/{id}", s.UpdateUser).Methods("PUT")
	r.HandleFunc("/users/{id}", s.DeleteUser).Methods("DELETE")
	r.HandleFunc("/users/{id}/status", s.SetUserStatus).Methods("PUT")
	r.HandleFunc("/users/{id}/roles", s.GetUserRoles).Methods("GET")
	r.HandleFunc("/users/{id}/roles", s.AssignRoles).Methods("PUT")

	// 角色管理接口
	r.HandleFunc("/roles", s.ListRoles).Methods("GET")
	r.HandleFunc("/roles", s.CreateRole).Methods("POST")
	r.HandleFunc("/roles/{id}", s.GetRole).Methods("GET")
	r.HandleFunc("/roles/{id}", s.UpdateRole).Methods("PUT")
	r.HandleFunc("/roles/{id}", s.DeleteRole).Methods("DELETE")

	// 权限管理接口
	r.HandleFunc("/permissions", s.ListPermissions).Methods("GET")
	r.HandleFunc("/roles/{id}/permissions", s.GetRolePermissions).Methods("GET")
	r.HandleFunc("/roles/{id}/permissions", s.AssignRolePermissions).Methods("PUT")
}

// ListUsers 获取用户列表
func (s *UserAPIService) ListUsers(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:view") {
		return
	}

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	if page <= 0 {
		page = 1
	}
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("pageSize"))
	if pageSize <= 0 {
		pageSize = 10
	}
	keyword := r.URL.Query().Get("keyword")

	users, total, err := s.service.ListUsers(page, pageSize, keyword)
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code":    200,
		"msg":     "success",
		"data":    users,
		"total":   total,
		"page":    page,
		"pageSize": pageSize,
	}
	json.NewEncoder(w).Encode(resp)
}

// CreateUser 创建用户
func (s *UserAPIService) CreateUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:create") {
		return
	}

	var req struct {
		LoginName  string   `json:"loginName"`
		Password   string   `json:"password"`
		RealName   string   `json:"realName"`
		Phone      string   `json:"phone"`
		ValidFrom  int64    `json:"validFrom"`
		ValidTo    int64    `json:"validTo"`
		RoleIDs    []string `json:"roleIds"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	// 验证参数
	if req.LoginName == "" || req.Password == "" {
		http.Error(w, `{"code":400,"msg":"登录名和密码不能为空"}`, http.StatusBadRequest)
		return
	}

	// 加密密码
	hash, err := services.HashPassword(req.Password)
	if err != nil {
		http.Error(w, `{"code":500,"msg":"密码加密失败"}`, http.StatusInternalServerError)
		return
	}

	// 设置默认有效期（默认为1年）
	if req.ValidFrom == 0 {
		req.ValidFrom = time.Now().Unix()
	}
	if req.ValidTo == 0 {
		req.ValidTo = time.Now().AddDate(1, 0, 0).Unix()
	}

	// 创建用户
	user := &models.User{
		LoginName:    req.LoginName,
		PasswordHash: hash,
		RealName:     req.RealName,
		Phone:        req.Phone,
		ValidFrom:    req.ValidFrom,
		ValidTo:      req.ValidTo,
		Status:       models.UserStatusNormal,
		CreatedAt:    time.Now().Unix(),
		UpdatedAt:    time.Now().Unix(),
	}

	if err := s.service.CreateUser(user); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	// 分配角色
	if len(req.RoleIDs) > 0 {
		if err := s.service.AssignRoles(user.ID, req.RoleIDs); err != nil {
			log.Warnf("分配角色失败: %v", err)
		}
	}

	// 重新加载用户信息并预加载角色
	user, err = s.service.GetUserByID(user.ID)
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "创建成功",
		"data": user,
	}
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(resp)
}

// GetUser 获取用户信息
func (s *UserAPIService) GetUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:view") {
		return
	}

	id := r.URL.Query().Get("id")
	if id == "" {
		id = mux.Vars(r)["id"]
	}
	if id == "" {
		http.Error(w, `{"code":400,"msg":"用户ID不能为空"}`, http.StatusBadRequest)
		return
	}

	user, err := s.service.GetUserByID(id)
	if err != nil {
		if err == services.ErrUserNotFound {
			http.Error(w, `{"code":404,"msg":"用户不存在"}`, http.StatusNotFound)
		} else {
			http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		}
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": user,
	}
	json.NewEncoder(w).Encode(resp)
}

// UpdateUser 更新用户信息
func (s *UserAPIService) UpdateUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:update") {
		return
	}

	id := mux.Vars(r)["id"]
	var req struct {
		RealName  string   `json:"realName"`
		Phone     string   `json:"phone"`
		ValidFrom int64    `json:"validFrom"`
		ValidTo   int64    `json:"validTo"`
		Status    int      `json:"status"`
		RoleIDs   []string `json:"roleIds"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	user, err := s.service.GetUserByID(id)
	if err != nil {
		http.Error(w, `{"code":404,"msg":"用户不存在"}`, http.StatusNotFound)
		return
	}

	// 更新用户信息
	user.RealName = req.RealName
	user.Phone = req.Phone
	user.ValidFrom = req.ValidFrom
	user.ValidTo = req.ValidTo
	user.Status = req.Status
	user.UpdatedAt = time.Now().Unix()

	if err := s.service.UpdateUser(user); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	// 更新角色
	if len(req.RoleIDs) > 0 {
		if err := s.service.AssignRoles(user.ID, req.RoleIDs); err != nil {
			log.Warnf("分配角色失败: %v", err)
		}
	}

	// 重新加载用户信息并预加载角色
	user, err = s.service.GetUserByID(id)
	if err != nil {
		http.Error(w, `{"code":404,"msg":"用户不存在"}`, http.StatusNotFound)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "更新成功",
		"data": user,
	}
	json.NewEncoder(w).Encode(resp)
}

// DeleteUser 删除用户
func (s *UserAPIService) DeleteUser(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:delete") {
		return
	}

	id := mux.Vars(r)["id"]
	if err := s.service.DeleteUser(id); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "删除成功",
	}
	json.NewEncoder(w).Encode(resp)
}

// SetUserStatus 设置用户状态
func (s *UserAPIService) SetUserStatus(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:update") {
		return
	}

	id := mux.Vars(r)["id"]
	var req struct {
		Status int `json:"status"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	if err := s.service.SetUserStatus(id, req.Status); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "状态更新成功",
	}
	json.NewEncoder(w).Encode(resp)
}

// GetUserRoles 获取用户角色
func (s *UserAPIService) GetUserRoles(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:view") {
		return
	}

	id := mux.Vars(r)["id"]
	roles, err := s.service.GetUserRoles(id)
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": roles,
	}
	json.NewEncoder(w).Encode(resp)
}

// AssignRoles 分配角色
func (s *UserAPIService) AssignRoles(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "users:update") {
		return
	}

	id := mux.Vars(r)["id"]
	var req struct {
		RoleIDs []string `json:"roleIds"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	if err := s.service.AssignRoles(id, req.RoleIDs); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "角色分配成功",
	}
	json.NewEncoder(w).Encode(resp)
}

// ListRoles 列出角色
func (s *UserAPIService) ListRoles(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:view") {
		return
	}

	roles, err := s.service.ListRoles()
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": roles,
	}
	json.NewEncoder(w).Encode(resp)
}

// CreateRole 创建角色
func (s *UserAPIService) CreateRole(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:create") {
		return
	}

	var req struct {
		Code            string   `json:"code"`
		Name            string   `json:"name"`
		Description     string   `json:"description"`
		PermissionIDs   []string `json:"permissionIds"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	role := &models.Role{
		Code:        req.Code,
		Name:        req.Name,
		Description: req.Description,
		CreatedAt:   time.Now().Unix(),
		UpdatedAt:   time.Now().Unix(),
	}

	if err := s.service.CreateRole(role); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	if len(req.PermissionIDs) > 0 {
		if err := s.service.AssignRolePermissions(role.ID, req.PermissionIDs); err != nil {
			log.Warnf("分配角色权限失败: %v", err)
		}
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "创建成功",
		"data": role,
	}
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(resp)
}

// GetRole 获取角色
func (s *UserAPIService) GetRole(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:view") {
		return
	}

	id := mux.Vars(r)["id"]
	var role models.Role
	err := s.db.First(&role, "id = ?", id).Error
	if err != nil {
		http.Error(w, `{"code":404,"msg":"角色不存在"}`, http.StatusNotFound)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": role,
	}
	json.NewEncoder(w).Encode(resp)
}

// UpdateRole 更新角色
func (s *UserAPIService) UpdateRole(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:update") {
		return
	}

	id := mux.Vars(r)["id"]
	var req struct {
		Name        string `json:"name"`
		Description string `json:"description"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	var role models.Role
	err := s.db.First(&role, "id = ?", id).Error
	if err != nil {
		http.Error(w, `{"code":404,"msg":"角色不存在"}`, http.StatusNotFound)
		return
	}

	role.Name = req.Name
	role.Description = req.Description
	role.UpdatedAt = time.Now().Unix()

	if err := s.db.Save(&role).Error; err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "更新成功",
		"data": role,
	}
	json.NewEncoder(w).Encode(resp)
}

// DeleteRole 删除角色
func (s *UserAPIService) DeleteRole(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:delete") {
		return
	}

	id := mux.Vars(r)["id"]
	if err := s.service.DeleteRole(id); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "删除成功",
	}
	json.NewEncoder(w).Encode(resp)
}

// ListPermissions 列出所有权限点
func (s *UserAPIService) ListPermissions(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:view") {
		return
	}

	permissions, err := s.service.ListAllPermissions()
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	// 按模块分组返回
	grouped := make(map[string]map[string][]map[string]interface{})
	for _, p := range permissions {
		if grouped[p.Module] == nil {
			grouped[p.Module] = make(map[string][]map[string]interface{})
		}
		item := map[string]interface{}{
			"id":          p.ID,
			"code":        p.Code,
			"name":        p.Name,
			"type":        p.Type,
			"description": p.Description,
		}
		grouped[p.Module][p.Type] = append(grouped[p.Module][p.Type], item)
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": permissions,
	}
	json.NewEncoder(w).Encode(resp)
}

// GetRolePermissions 获取角色权限
func (s *UserAPIService) GetRolePermissions(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:view") {
		return
	}

	id := mux.Vars(r)["id"]
	permissions, err := s.service.GetRolePermissions(id)
	if err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	ids := make([]string, 0, len(permissions))
	for _, p := range permissions {
		ids = append(ids, p.ID)
	}

	resp := map[string]interface{}{
		"code":            200,
		"msg":             "success",
		"data":            permissions,
		"permissionIds":   ids,
	}
	json.NewEncoder(w).Encode(resp)
}

// AssignRolePermissions 分配角色权限
func (s *UserAPIService) AssignRolePermissions(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "roles:update") {
		return
	}

	id := mux.Vars(r)["id"]
	var req struct {
		PermissionIDs []string `json:"permissionIds"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, `{"code":400,"msg":"参数错误"}`, http.StatusBadRequest)
		return
	}

	if err := s.service.AssignRolePermissions(id, req.PermissionIDs); err != nil {
		http.Error(w, `{"code":500,"msg":"`+err.Error()+`"}`, http.StatusInternalServerError)
		return
	}

	resp := map[string]interface{}{
		"code": 200,
		"msg":  "分配成功",
	}
	json.NewEncoder(w).Encode(resp)
}
