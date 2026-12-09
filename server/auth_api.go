package server

import (
	"encoding/json"
	"net/http"
	"supnet/pkg/audit"
	"supnet/pkg/models"
	"supnet/pkg/services"
	httppkg "supnet/pkg/util/http"
	"supnet/server/auth"
)

type AuthAPIService struct {
	service *services.UserService
	audit   *audit.Recorder
}

func NewAuthAPIService(service *services.UserService, recorder *audit.Recorder) *AuthAPIService {
	return &AuthAPIService{service: service, audit: recorder}
}

func (s *AuthAPIService) RegisterRoutes(helper *httppkg.RouterRegisterHelper) {
	helper.Router.HandleFunc("/api/auth/login", s.Login).Methods("POST")

	authRouter := helper.Router.NewRoute().Subrouter()
	authRouter.Use(auth.Middleware)
	authRouter.HandleFunc("/api/auth/me", s.Me).Methods("GET")
	authRouter.HandleFunc("/api/auth/logout", s.Logout).Methods("POST")
	authRouter.HandleFunc("/api/auth/password", s.ChangePassword).Methods("PUT")
}

type loginRequest struct {
	LoginName string `json:"loginName"`
	Password  string `json:"password"`
}

type loginUserInfo struct {
	ID        string   `json:"id"`
	LoginName string   `json:"loginName"`
	RealName  string   `json:"realName"`
	Roles     []string `json:"roles"`
}

type loginResponse struct {
	Token       string        `json:"token"`
	User        loginUserInfo `json:"user"`
	Permissions []string      `json:"permissions"`
}

func (s *AuthAPIService) Login(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var req loginRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	if req.LoginName == "" || req.Password == "" {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "用户名和密码不能为空",
		})
		return
	}

	user, perms, err := s.service.GetUserByLoginNameWithPermissions(req.LoginName)
	if err != nil || user == nil {
		s.audit.LogLogin("", req.LoginName, audit.ClientIP(r), r.UserAgent(), false, "用户名或密码错误")
		w.WriteHeader(http.StatusUnauthorized)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 401,
			"msg":  "用户名或密码错误",
		})
		return
	}

	if !services.CheckPassword(req.Password, user.PasswordHash) {
		s.audit.LogLogin(user.ID, req.LoginName, audit.ClientIP(r), r.UserAgent(), false, "用户名或密码错误")
		w.WriteHeader(http.StatusUnauthorized)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 401,
			"msg":  "用户名或密码错误",
		})
		return
	}

	if !user.IsValid() {
		s.audit.LogLogin(user.ID, req.LoginName, audit.ClientIP(r), r.UserAgent(), false, "账号已被禁用或已过期")
		w.WriteHeader(http.StatusForbidden)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 403,
			"msg":  "账号已被禁用或已过期",
		})
		return
	}

	roleCodes := make([]string, 0, len(user.Roles))
	for _, role := range user.Roles {
		roleCodes = append(roleCodes, role.Code)
	}

	userCtx := &auth.UserContext{
		UserID:      user.ID,
		LoginName:   user.LoginName,
		Roles:       roleCodes,
		Permissions: perms,
	}

	token, err := auth.GenerateToken(userCtx)
	if err != nil {
		s.audit.LogLogin(user.ID, req.LoginName, audit.ClientIP(r), r.UserAgent(), false, "生成令牌失败")
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "生成令牌失败",
		})
		return
	}
	s.audit.LogLogin(user.ID, req.LoginName, audit.ClientIP(r), r.UserAgent(), true, "登录成功")

	resp := loginResponse{
		Token: token,
		User: loginUserInfo{
			ID:        user.ID,
			LoginName: user.LoginName,
			RealName:  user.RealName,
			Roles:     roleCodes,
		},
		Permissions: perms,
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": resp,
	})
}

func (s *AuthAPIService) Me(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	userCtx, ok := auth.GetUserFromContext(r)
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 401,
			"msg":  "未登录",
		})
		return
	}

	user, err := s.service.GetUserByID(userCtx.UserID)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "获取用户信息失败",
		})
		return
	}

	roles := make([]map[string]interface{}, 0, len(user.Roles))
	for _, role := range user.Roles {
		roles = append(roles, map[string]interface{}{
			"id":   role.ID,
			"code": role.Code,
			"name": role.Name,
		})
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": map[string]interface{}{
			"id":          user.ID,
			"loginName":   user.LoginName,
			"realName":    user.RealName,
			"phone":       user.Phone,
			"status":      user.Status,
			"roles":       roles,
			"permissions": userCtx.Permissions,
		},
	})
}

func (s *AuthAPIService) Logout(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
	})
}

type changePasswordRequest struct {
	OldPassword string `json:"oldPassword"`
	NewPassword string `json:"newPassword"`
}

func (s *AuthAPIService) ChangePassword(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	userCtx, ok := auth.GetUserFromContext(r)
	if !ok {
		w.WriteHeader(http.StatusUnauthorized)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 401,
			"msg":  "未登录",
		})
		return
	}

	var req changePasswordRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	if req.OldPassword == "" || req.NewPassword == "" {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "旧密码和新密码不能为空",
		})
		return
	}

	if len(req.NewPassword) < 6 {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "新密码长度不能少于6位",
		})
		return
	}

	user, err := s.service.GetUserByID(userCtx.UserID)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "获取用户信息失败",
		})
		return
	}

	if !services.CheckPassword(req.OldPassword, user.PasswordHash) {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "旧密码错误",
		})
		return
	}

	newHash, err := services.HashPassword(req.NewPassword)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "密码加密失败",
		})
		return
	}

	user.PasswordHash = newHash
	if err := s.service.UpdateUser(user); err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "修改密码失败",
		})
		return
	}

	var _ *models.User
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "修改成功",
	})
}
