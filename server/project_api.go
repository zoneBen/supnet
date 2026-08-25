package server

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/gorilla/mux"
	"supnet/pkg/msg"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
)

// ProjectAPIService 项目管理 API
type ProjectAPIService struct {
	projectService *services.ProjectService
}

func NewProjectAPIService(projectService *services.ProjectService) *ProjectAPIService {
	return &ProjectAPIService{projectService: projectService}
}

func (s *ProjectAPIService) RegisterRoutes(r *mux.Router) {
	sub := r.PathPrefix("/projects").Subrouter()
	sub.HandleFunc("", s.List).Methods("GET")
	sub.HandleFunc("/all", s.ListAll).Methods("GET")
	sub.HandleFunc("/{id}", s.Get).Methods("GET")
	sub.HandleFunc("", s.Create).Methods("POST")
	sub.HandleFunc("/{id}", s.Update).Methods("PUT")
	sub.HandleFunc("/{id}", s.Delete).Methods("DELETE")
}

func (s *ProjectAPIService) List(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:view") {
		return
	}

	page, _ := strconv.Atoi(r.URL.Query().Get("page"))
	pageSize, _ := strconv.Atoi(r.URL.Query().Get("pageSize"))
	keyword := r.URL.Query().Get("keyword")

	result, err := s.projectService.List(page, pageSize, keyword)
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

func (s *ProjectAPIService) ListAll(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:view") {
		return
	}

	projects, err := s.projectService.ListAll()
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
		"data": projects,
	})
}

func (s *ProjectAPIService) Get(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:view") {
		return
	}

	id := mux.Vars(r)["id"]
	project, err := s.projectService.GetByID(id)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "项目不存在",
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": project,
	})
}

type projectCreateRequest struct {
	Title       string                        `json:"title"`
	Code        string                        `json:"code"`
	Brief       string                        `json:"brief"`
	Description string                        `json:"description"`
	Devices     []services.ProjectDeviceInput `json:"devices"`
}

func (s *ProjectAPIService) Create(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:manage") {
		return
	}

	var req projectCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	project, err := s.projectService.Create(req.Title, req.Code, req.Brief, req.Description, req.Devices)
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
		"data": project,
	})
}

func (s *ProjectAPIService) Update(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:manage") {
		return
	}

	id := mux.Vars(r)["id"]

	var req projectCreateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误",
		})
		return
	}

	project, err := s.projectService.Update(id, req.Title, req.Code, req.Brief, req.Description, req.Devices)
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
		"data": project,
	})
}

func (s *ProjectAPIService) Delete(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	if !serverauth.RequirePermission(w, r, "projects:manage") {
		return
	}

	id := mux.Vars(r)["id"]
	if err := s.projectService.Delete(id); err != nil {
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

// maintainProjectCreatedProxy 单个已生成代理的信息
type maintainProjectCreatedProxy struct {
	Name       string `json:"name"`
	Type       string `json:"type"`
	LocalIP    string `json:"localIP"`
	LocalPort  int    `json:"localPort"`
	RemotePort int    `json:"remotePort"`
	DeviceCode string `json:"deviceCode"`
	AppName    string `json:"appName"`
}

// MaintainProject 维护项目：为项目下每个设备按部署应用生成代理
// POST /api/clients/{id}/maintain-project  body: { "projectId": "..." }
func (svr *Service) MaintainProject(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "projects:maintain") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	clientID := mux.Vars(r)["id"]

	var req struct {
		ProjectID string `json:"projectId"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil || req.ProjectID == "" {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "项目 ID 不能为空",
		})
		return
	}

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "客户端不存在",
		})
		return
	}

	project, err := svr.projectService.GetByID(req.ProjectID)
	if err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "项目不存在",
		})
		return
	}

	// 收集当前已占用的远程端口
	usedPorts := make(map[int]struct{})
	for _, pxy := range svr.pxyManager.GetPxys() {
		if rp := pxy.GetRemotePort(); rp > 0 {
			usedPorts[rp] = struct{}{}
		}
	}

	var proxies []msg.NewProxy
	var created []maintainProjectCreatedProxy

	for _, device := range project.Devices {
		// 设备内按本地端口去重（多个应用端口冲突时取一个）
		seenPorts := make(map[int]struct{})
		for _, app := range device.Apps {
			for _, port := range app.Ports {
				if _, dup := seenPorts[port.Port]; dup {
					continue
				}
				seenPorts[port.Port] = struct{}{}

				remotePort := 0
				if port.ProxyType == "tcp" || port.ProxyType == "udp" {
					rp, err := svr.portRangeService.GetNextAvailablePort(usedPorts, 0)
					if err != nil {
						continue
					}
					remotePort = rp
					usedPorts[rp] = struct{}{}
				}

				name := services.GenerateProxyName(clientID, device.IP, project.Code, port.Name)
				proxies = append(proxies, msg.NewProxy{
					ProxyName:  name,
					ProxyType:  port.ProxyType,
					LocalIP:    device.IP,
					LocalPort:  port.Port,
					RemotePort: remotePort,
				})
				created = append(created, maintainProjectCreatedProxy{
					Name:       name,
					Type:       port.ProxyType,
					LocalIP:    device.IP,
					LocalPort:  port.Port,
					RemotePort: remotePort,
					DeviceCode: device.Code,
					AppName:    app.Name,
				})
			}
		}
	}

	if len(proxies) == 0 {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "该项目没有可部署的端口",
		})
		return
	}

	syncMsg := &msg.ProxyConfigSync{
		Operation: "add",
		Proxies:   proxies,
	}
	if err := ctl.SendProxyConfigToClient(syncMsg); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "发送代理配置失败: " + err.Error(),
		})
		return
	}

	// 更新上次维护日期
	_ = svr.projectService.TouchMaintained(project.ID)

	// 自动创建今日维护记录（同一天同一项目只生成一条）
	if svr.maintenanceRecordService != nil {
		userCtx, ok := serverauth.GetUserFromContext(r)
		if ok {
			_ = svr.maintenanceRecordService.CreateOrUpdateToday(project.ID, project.Title, userCtx.UserID, userCtx.LoginName)
		}
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "维护完成",
		"data": map[string]interface{}{
			"total":   len(created),
			"proxies": created,
		},
	})
}
