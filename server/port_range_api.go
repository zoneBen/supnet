package server

import (
	"encoding/json"
	"net/http"
	"strconv"

	"supnet/pkg/services"
	serverauth "supnet/server/auth"

	"github.com/gorilla/mux"
)

type PortRangeAPIService struct {
	service *services.PortRangeService
}

func NewPortRangeAPIService(s *services.PortRangeService) *PortRangeAPIService {
	return &PortRangeAPIService{service: s}
}

func (s *PortRangeAPIService) RegisterRoutes(r *mux.Router) {
	r.HandleFunc("/port-ranges", s.List).Methods("GET")
	r.HandleFunc("/port-ranges", s.Create).Methods("POST")
	r.HandleFunc("/port-ranges/{id}", s.Get).Methods("GET")
	r.HandleFunc("/port-ranges/{id}", s.Update).Methods("PUT")
	r.HandleFunc("/port-ranges/{id}", s.Delete).Methods("DELETE")
}

func (s *PortRangeAPIService) List(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-ranges:view") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	if page <= 0 {
		page = 1
	}
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("pageSize"))
	if pageSize <= 0 {
		pageSize = 20
	}

	ranges, total, err := s.service.List(page, pageSize)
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
		"data":     ranges,
		"total":    total,
		"page":     page,
		"pageSize": pageSize,
	})
}

func (s *PortRangeAPIService) Get(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-ranges:view") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	id := mux.Vars(r)["id"]
	pr, err := s.service.GetByID(id)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  err.Error(),
		})
		return
	}
	if pr == nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "端口段不存在",
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": pr,
	})
}

func (s *PortRangeAPIService) Create(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-ranges:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	var req struct {
		Name      string `json:"name"`
		StartPort int    `json:"startPort"`
		EndPort   int    `json:"endPort"`
		Protocol  string `json:"protocol"`
		Enabled   bool   `json:"enabled"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "参数错误",
		})
		return
	}

	pr, err := s.service.Create(req.Name, req.StartPort, req.EndPort, req.Protocol, req.Enabled)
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
		"data": pr,
	})
}

func (s *PortRangeAPIService) Update(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-ranges:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	id := mux.Vars(r)["id"]
	var req struct {
		Name      string `json:"name"`
		StartPort int    `json:"startPort"`
		EndPort   int    `json:"endPort"`
		Protocol  string `json:"protocol"`
		Enabled   bool   `json:"enabled"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "参数错误",
		})
		return
	}

	pr, err := s.service.Update(id, req.Name, req.StartPort, req.EndPort, req.Protocol, req.Enabled)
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
		"data": pr,
	})
}

func (s *PortRangeAPIService) Delete(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-ranges:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	id := mux.Vars(r)["id"]
	if err := s.service.Delete(id); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "删除成功",
	})
}
