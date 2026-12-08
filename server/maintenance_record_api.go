package server

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/gorilla/mux"
	"supnet/pkg/models"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
)

// MaintenanceRecordAPIService 维护记录 API
type MaintenanceRecordAPIService struct {
	service *services.MaintenanceRecordService
}

func NewMaintenanceRecordAPIService(service *services.MaintenanceRecordService) *MaintenanceRecordAPIService {
	return &MaintenanceRecordAPIService{service: service}
}

func (s *MaintenanceRecordAPIService) RegisterRoutes(r *mux.Router) {
	sub := r.PathPrefix("/maintenance-records").Subrouter()
	sub.HandleFunc("", s.List).Methods("GET")
	sub.HandleFunc("/{id}", s.Get).Methods("GET")
	sub.HandleFunc("", s.Create).Methods("POST")
	sub.HandleFunc("/{id}", s.Update).Methods("PUT")
	sub.HandleFunc("/{id}", s.Delete).Methods("DELETE")
}

func (s *MaintenanceRecordAPIService) List(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "maintenance:view") {
		return
	}

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("pageSize"))
	keyword := r.URL.Query().Get("keyword")
	projectID := r.URL.Query().Get("projectId")

	result, err := s.service.List(page, pageSize, keyword, projectID)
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

func (s *MaintenanceRecordAPIService) Get(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "maintenance:view") {
		return
	}

	id := mux.Vars(r)["id"]
	record, err := s.service.GetByID(id)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "维护记录不存在",
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": record,
	})
}

type maintenanceRecordCreateRequest struct {
	ProjectID          string `json:"projectId"`
	ProjectName        string `json:"projectName"`
	MaintainerID       string `json:"maintainerId"`
	MaintainerName     string `json:"maintainerName"`
	ProblemDescription string `json:"problemDescription"`
	Solution           string `json:"solution"`
	Status             int    `json:"status"`
	ResolutionOpinion  int    `json:"resolutionOpinion"`
	Remark             string `json:"remark"`
	MaintenanceDate    int64  `json:"maintenanceDate"`
}

func (s *MaintenanceRecordAPIService) Create(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "maintenance:manage") {
		return
	}

	var req maintenanceRecordCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	if req.ProjectName == "" || req.MaintenanceDate == 0 {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "项目名称和维护日期不能为空",
		})
		return
	}

	record := &models.MaintenanceRecord{
		ProjectID:          req.ProjectID,
		ProjectName:        req.ProjectName,
		MaintainerID:       req.MaintainerID,
		MaintainerName:     req.MaintainerName,
		ProblemDescription: req.ProblemDescription,
		Solution:           req.Solution,
		Status:             req.Status,
		ResolutionOpinion:  req.ResolutionOpinion,
		Remark:             req.Remark,
		MaintenanceDate:    req.MaintenanceDate,
	}

	if err := s.service.Create(record); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "创建成功",
		"data": record,
	})
}

func (s *MaintenanceRecordAPIService) Update(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "maintenance:manage") {
		return
	}

	id := mux.Vars(r)["id"]

	var req maintenanceRecordCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	updates := map[string]interface{}{
		"project_name":        req.ProjectName,
		"maintainer_name":     req.MaintainerName,
		"problem_description": req.ProblemDescription,
		"solution":            req.Solution,
		"status":              req.Status,
		"resolution_opinion":  req.ResolutionOpinion,
		"remark":              req.Remark,
	}
	if req.MaintenanceDate > 0 {
		updates["maintenance_date"] = req.MaintenanceDate
	}

	if err := s.service.Update(id, updates); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  err.Error(),
		})
		return
	}

	record, _ := s.service.GetByID(id)
	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "更新成功",
		"data": record,
	})
}

func (s *MaintenanceRecordAPIService) Delete(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "maintenance:manage") {
		return
	}

	id := mux.Vars(r)["id"]
	if err := s.service.Delete(id); err != nil {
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
