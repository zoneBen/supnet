package server

import (
	"encoding/json"
	"net/http"
	"supnet/pkg/models"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
	"strconv"

	"github.com/gorilla/mux"
)

type AppAPIService struct {
	appService *services.AppService
}

func NewAppAPIService(appService *services.AppService) *AppAPIService {
	return &AppAPIService{appService: appService}
}

func (s *AppAPIService) RegisterRoutes(r *mux.Router) {
	sub := r.PathPrefix("/apps").Subrouter()
	sub.HandleFunc("", s.List).Methods("GET")
	sub.HandleFunc("/all", s.ListAll).Methods("GET")
	sub.HandleFunc("/{id}", s.Get).Methods("GET")
	sub.HandleFunc("", s.Create).Methods("POST")
	sub.HandleFunc("/{id}", s.Update).Methods("PUT")
	sub.HandleFunc("/{id}", s.Delete).Methods("DELETE")
}

func (s *AppAPIService) List(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:view") {
		return
	}

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("pageSize"))
	keyword := r.URL.Query().Get("keyword")

	result, err := s.appService.List(page, pageSize, keyword)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code":     200,
		"msg":      "success",
		"data":     result.Data,
		"total":    result.Total,
		"page":     result.Page,
		"pageSize": result.PageSize,
	})
}

func (s *AppAPIService) ListAll(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:view") {
		return
	}

	apps, err := s.appService.ListAllEnabled()
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": apps,
	})
}

func (s *AppAPIService) Get(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:view") {
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	app, err := s.appService.GetByID(id)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "应用不存在",
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": app,
	})
}

type appPortInput struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	ProxyType   string `json:"proxyType"`
	Port        int    `json:"port"`
	SortOrder   int    `json:"sortOrder"`
}

type appCreateRequest struct {
	Name        string         `json:"name"`
	Code        string         `json:"code"`
	Description string         `json:"description"`
	Icon        string         `json:"icon"`
	SortOrder   int            `json:"sortOrder"`
	Enabled     bool           `json:"enabled"`
	Ports       []appPortInput `json:"ports"`
}

func (s *AppAPIService) Create(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:manage") {
		return
	}

	var req appCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	ports := make([]models.AppPort, len(req.Ports))
	for i, p := range req.Ports {
		ports[i] = models.AppPort{
			Name:        p.Name,
			Description: p.Description,
			ProxyType:   p.ProxyType,
			Port:        p.Port,
			SortOrder:   p.SortOrder,
		}
	}

	app, err := s.appService.Create(req.Name, req.Code, req.Description, req.Icon, req.SortOrder, req.Enabled, ports)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "创建成功",
		"data": app,
	})
}

func (s *AppAPIService) Update(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:manage") {
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	var req appCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	ports := make([]models.AppPort, len(req.Ports))
	for i, p := range req.Ports {
		ports[i] = models.AppPort{
			Name:        p.Name,
			Description: p.Description,
			ProxyType:   p.ProxyType,
			Port:        p.Port,
			SortOrder:   p.SortOrder,
		}
	}

	app, err := s.appService.Update(id, req.Name, req.Code, req.Description, req.Icon, req.SortOrder, req.Enabled, ports)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "更新成功",
		"data": app,
	})
}

func (s *AppAPIService) Delete(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "apps:manage") {
		return
	}

	vars := mux.Vars(r)
	id := vars["id"]

	if err := s.appService.Delete(id); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "删除成功",
	})
}
