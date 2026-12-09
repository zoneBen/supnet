// Copyright 2017 fatedier, fatedier@gmail.com
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

package server

import (
	"cmp"
	"encoding/json"
	"fmt"
	"net"
	"net/http"
	"slices"
	"strconv"
	"strings"
	"time"

	"github.com/gorilla/mux"
	"github.com/prometheus/client_golang/prometheus/promhttp"

	"supnet/pkg/config/types"
	v1 "supnet/pkg/config/v1"
	pkgmetrics "supnet/pkg/metrics/mem"
	"supnet/pkg/msg"
	httppkg "supnet/pkg/util/http"
	"supnet/pkg/util/log"
	"supnet/pkg/util/version"
	serverauth "supnet/server/auth"
)

// captureResponseWriter 用于捕获响应状态码
type captureResponseWriter struct {
	w      http.ResponseWriter
	status int
}

func (crw *captureResponseWriter) Header() http.Header {
	return crw.w.Header()
}

func (crw *captureResponseWriter) Write(b []byte) (int, error) {
	if crw.status == 0 {
		crw.status = http.StatusOK
	}
	return crw.w.Write(b)
}

func (crw *captureResponseWriter) WriteHeader(status int) {
	crw.status = status
	crw.w.WriteHeader(status)
}

type GeneralResponse struct {
	Code int
	Msg  string
}

func (svr *Service) registerRouteHandlers(helper *httppkg.RouterRegisterHelper) {
	helper.Router.HandleFunc("/healthz", svr.healthz)

	// 认证相关接口（不需要鉴权）
	svr.authAPIService.RegisterRoutes(helper)

	// 需要鉴权的 API 路由（/api 前缀）
	subRouter := helper.Router.PathPrefix("/api").Subrouter()
	subRouter.Use(serverauth.Middleware)

	// 用户/角色管理接口
	svr.userAPIService.RegisterRoutes(subRouter)

	// 端口段管理接口
	svr.portRangeAPIService.RegisterRoutes(subRouter)

	// 应用管理接口
	svr.appAPIService.RegisterRoutes(subRouter)

	// 项目管理接口
	svr.projectAPIService.RegisterRoutes(subRouter)
	subRouter.HandleFunc("/clients/{id}/maintain-project", svr.MaintainProject).Methods("POST")

	// 维护记录接口
	svr.maintenanceRecordAPIService.RegisterRoutes(subRouter)

	// 机器码别名接口
	subRouter.HandleFunc("/machine-aliases", svr.ListMachineAliases).Methods("GET")
	subRouter.HandleFunc("/machine-aliases", svr.CreateMachineAlias).Methods("POST")
	subRouter.HandleFunc("/machine-aliases/{id}", svr.UpdateMachineAlias).Methods("PUT")
	subRouter.HandleFunc("/machine-aliases/{id}", svr.DeleteMachineAlias).Methods("DELETE")

	// 端口绑定接口
	subRouter.HandleFunc("/port-bindings", svr.ListPortBindings).Methods("GET")
	subRouter.HandleFunc("/port-bindings", svr.CreatePortBinding).Methods("POST")
	subRouter.HandleFunc("/port-bindings/{id}", svr.GetPortBinding).Methods("GET")
	subRouter.HandleFunc("/port-bindings/{id}", svr.UpdatePortBinding).Methods("PUT")
	subRouter.HandleFunc("/port-bindings/{id}", svr.DeletePortBinding).Methods("DELETE")
	subRouter.HandleFunc("/port-bindings/{id}/toggle", svr.TogglePortBinding).Methods("PUT")

	// 区域 / IP 段访问控制
	subRouter.HandleFunc("/access/control", svr.GetAccessControl).Methods("GET")
	subRouter.HandleFunc("/access/control", svr.UpdateAccessControl).Methods("PUT")
	subRouter.HandleFunc("/access/lookup", svr.LookupIP).Methods("GET")
	subRouter.HandleFunc("/access/clients", svr.ListClientAccess).Methods("GET")
	subRouter.HandleFunc("/access/clients", svr.CreateClientAccess).Methods("POST")
	subRouter.HandleFunc("/access/clients/{id}", svr.UpdateClientAccess).Methods("PUT")
	subRouter.HandleFunc("/access/clients/{id}", svr.DeleteClientAccess).Methods("DELETE")

	// 登录与连接审计
	subRouter.HandleFunc("/audit/logins", svr.ListAuditLogins).Methods("GET")
	subRouter.HandleFunc("/audit/connections", svr.ListAuditConnections).Methods("GET")
	subRouter.HandleFunc("/audit/client-access", svr.ListAuditClientAccess).Methods("GET")

	// 授权配置与许可证管理
	subRouter.HandleFunc("/license/status", svr.GetLicenseStatus).Methods("GET")
	subRouter.HandleFunc("/license/machine-code", svr.GetMachineCode).Methods("GET")
	subRouter.HandleFunc("/license/machine-code/export", svr.ExportMachineCode).Methods("GET")
	subRouter.HandleFunc("/license/config", svr.GetLicenseConfig).Methods("GET")
	subRouter.HandleFunc("/license/config", svr.UpdateLicenseConfig).Methods("PUT")
	subRouter.HandleFunc("/licenses", svr.ListLicenses).Methods("GET")
	subRouter.HandleFunc("/licenses", svr.CreateLicense).Methods("POST")
	subRouter.HandleFunc("/licenses/import", svr.ImportLicense).Methods("POST")
	subRouter.HandleFunc("/licenses/{id}/activate", svr.ActivateLicense).Methods("PUT")
	subRouter.HandleFunc("/licenses/{id}", svr.GetLicense).Methods("GET")
	subRouter.HandleFunc("/licenses/{id}", svr.UpdateLicense).Methods("PUT")
	subRouter.HandleFunc("/licenses/{id}", svr.DeleteLicense).Methods("DELETE")

	// metrics
	if svr.cfg.EnablePrometheus {
		subRouter.Handle("/metrics", promhttp.Handler())
	}

	// apis
	subRouter.HandleFunc("/serverinfo", svr.apiServerInfo).Methods("GET")
	subRouter.HandleFunc("/system/metrics", svr.apiSystemMetrics).Methods("GET")
	subRouter.HandleFunc("/proxies", svr.apiAllProxies).Methods("GET")
	subRouter.HandleFunc("/proxy/{type}", svr.apiProxyByType).Methods("GET")
	subRouter.HandleFunc("/proxy/{type}/{name}", svr.apiProxyByTypeAndName).Methods("GET")
	subRouter.HandleFunc("/traffic/{name}", svr.apiProxyTraffic).Methods("GET")
	subRouter.HandleFunc("/proxies", svr.deleteProxies).Methods("DELETE")
	subRouter.HandleFunc("/clients", svr.Clients).Methods("GET")
	subRouter.HandleFunc("/clients/{id}", svr.ClientDetail).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/proxies", svr.ClientProxies).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/proxies/next-port", svr.GetNextAvailablePort).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/proxies", svr.AddClientProxy).Methods("POST")
	subRouter.HandleFunc("/clients/{id}/proxies/{name}", svr.DeleteClientProxy).Methods("DELETE")
	subRouter.HandleFunc("/clients/{id}/disconnect", svr.DisconnectClient).Methods("POST")
	subRouter.HandleFunc("/getProxsByRunId", svr.GetProxsByRunId).Methods("GET")

	// Shell 执行接口
	subRouter.HandleFunc("/clients/{id}/shell/exec", svr.ExecShellCmd).Methods("POST")
	subRouter.HandleFunc("/clients/{id}/shell/output", svr.GetShellOutput).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/shell/sessions", svr.GetShellSessions).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/shell/input", svr.SendShellInput).Methods("POST")
	subRouter.HandleFunc("/clients/{id}/shell/resize", svr.ResizeShell).Methods("POST")

	// 内置下载引擎接口
	subRouter.HandleFunc("/downloads", svr.ListDownloads).Methods("GET")
	subRouter.HandleFunc("/downloads/{taskId}", svr.GetDownload).Methods("GET")
	subRouter.HandleFunc("/clients/{id}/download", svr.StartDownload).Methods("POST")

	// 静态文件和视图（不需要鉴权，登录页也在这里加载）
	helper.Router.Handle("/favicon.ico", http.FileServer(helper.AssetsFS))

	// 处理所有路径的函数（静态文件 + SPA 回退）
	helper.Router.PathPrefix("/").HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// API 请求路径交给 subRouter 处理（如果到这里说明没匹配到 API 路由）
		if strings.HasPrefix(r.URL.Path, "/api/") {
			w.Header().Set("Content-Type", "application/json")
			w.WriteHeader(http.StatusNotFound)
			_ = json.NewEncoder(w).Encode(map[string]interface{}{
				"code": 404,
				"msg":  "API not found",
			})
			return
		}

		// 如果是根路径，重定向到 /static/
		if r.URL.Path == "/" {
			http.Redirect(w, r, "/static/", http.StatusMovedPermanently)
			return
		}

		// 如果不是以 /static/ 开头，也重定向到 /static/
		if !strings.HasPrefix(r.URL.Path, "/static/") {
			http.Redirect(w, r, "/static/", http.StatusMovedPermanently)
			return
		}

		// 处理 /static/ 下的路径
		originalPath := r.URL.Path[len("/static/"):]
		fs := http.FileServer(helper.AssetsFS)
		w.Header().Set("X-Content-Type-Options", "nosniff")

		if originalPath == "" || originalPath == "/" {
			r.URL.Path = ""
			fs.ServeHTTP(w, r)
			return
		}

		isStaticResource := false
		if strings.Contains(originalPath, ".") || strings.HasPrefix(originalPath, "js/") ||
			strings.HasPrefix(originalPath, "css/") || strings.HasPrefix(originalPath, "assets/") {
			isStaticResource = true
		}

		if isStaticResource {
			if _, err := helper.AssetsFS.Open(originalPath); err == nil {
				r.URL.Path = originalPath
				fs.ServeHTTP(w, r)
			} else {
				r.URL.Path = ""
				fs.ServeHTTP(w, r)
			}
		} else {
			r.URL.Path = ""
			fs.ServeHTTP(w, r)
		}
	})
}

type serverInfoResp struct {
	Version               string `json:"version"`
	BindPort              int    `json:"bindPort"`
	VhostHTTPPort         int    `json:"vhostHTTPPort"`
	VhostHTTPSPort        int    `json:"vhostHTTPSPort"`
	TCPMuxHTTPConnectPort int    `json:"tcpmuxHTTPConnectPort"`
	KCPBindPort           int    `json:"kcpBindPort"`
	QUICBindPort          int    `json:"quicBindPort"`
	SubDomainHost         string `json:"subdomainHost"`
	MaxPoolCount          int64  `json:"maxPoolCount"`
	MaxPortsPerClient     int64  `json:"maxPortsPerClient"`
	HeartbeatTimeout      int64  `json:"heartbeatTimeout"`
	AllowPortsStr         string `json:"allowPortsStr,omitempty"`
	TLSForce              bool   `json:"tlsForce,omitempty"`

	TotalTrafficIn  int64            `json:"totalTrafficIn"`
	TotalTrafficOut int64            `json:"totalTrafficOut"`
	CurConns        int64            `json:"curConns"`
	ClientCounts    int64            `json:"clientCounts"`
	ProxyTypeCounts map[string]int64 `json:"proxyTypeCount"`
}

// /healthz
func (svr *Service) healthz(w http.ResponseWriter, _ *http.Request) {
	w.WriteHeader(200)
}

// /api/serverinfo
func (svr *Service) apiServerInfo(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "dashboard:view") {
		return
	}
	res := GeneralResponse{Code: 200}
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	log.Infof("Http request: [%s]", r.URL.Path)
	serverStats := pkgmetrics.StatsCollector.GetServer()
	svrResp := serverInfoResp{
		Version:               version.Full(),
		BindPort:              svr.cfg.BindPort,
		VhostHTTPPort:         svr.cfg.VhostHTTPPort,
		VhostHTTPSPort:        svr.cfg.VhostHTTPSPort,
		TCPMuxHTTPConnectPort: svr.cfg.TCPMuxHTTPConnectPort,
		KCPBindPort:           svr.cfg.KCPBindPort,
		QUICBindPort:          svr.cfg.QUICBindPort,
		SubDomainHost:         svr.cfg.SubDomainHost,
		MaxPoolCount:          svr.cfg.Transport.MaxPoolCount,
		MaxPortsPerClient:     svr.cfg.MaxPortsPerClient,
		HeartbeatTimeout:      svr.cfg.Transport.HeartbeatTimeout,
		AllowPortsStr:         types.PortsRangeSlice(svr.cfg.AllowPorts).String(),
		TLSForce:              svr.cfg.Transport.TLS.Force,

		TotalTrafficIn:  serverStats.TotalTrafficIn,
		TotalTrafficOut: serverStats.TotalTrafficOut,
		CurConns:        serverStats.CurConns,
		ClientCounts:    serverStats.ClientCounts,
		ProxyTypeCounts: serverStats.ProxyTypeCounts,
	}

	buf, _ := json.Marshal(&svrResp)
	res.Msg = string(buf)
}

type BaseOutConf struct {
	v1.ProxyBaseConfig
}

type TCPOutConf struct {
	BaseOutConf
	RemotePort int `json:"remotePort"`
}

type TCPMuxOutConf struct {
	BaseOutConf
	v1.DomainConfig
	Multiplexer     string `json:"multiplexer"`
	RouteByHTTPUser string `json:"routeByHTTPUser"`
}

type UDPOutConf struct {
	BaseOutConf
	RemotePort int `json:"remotePort"`
}

type HTTPOutConf struct {
	BaseOutConf
	v1.DomainConfig
	Locations         []string `json:"locations"`
	HostHeaderRewrite string   `json:"hostHeaderRewrite"`
}

type HTTPSOutConf struct {
	BaseOutConf
	v1.DomainConfig
}

type STCPOutConf struct {
	BaseOutConf
}

type XTCPOutConf struct {
	BaseOutConf
}

func getConfByType(proxyType string) any {
	switch v1.ProxyType(proxyType) {
	case v1.ProxyTypeTCP:
		return &TCPOutConf{}
	case v1.ProxyTypeTCPMUX:
		return &TCPMuxOutConf{}
	case v1.ProxyTypeUDP:
		return &UDPOutConf{}
	case v1.ProxyTypeHTTP:
		return &HTTPOutConf{}
	case v1.ProxyTypeHTTPS:
		return &HTTPSOutConf{}
	case v1.ProxyTypeSTCP:
		return &STCPOutConf{}
	case v1.ProxyTypeXTCP:
		return &XTCPOutConf{}
	default:
		return nil
	}
}

// Get proxy info.
type ProxyStatsInfo struct {
	Name            string      `json:"name"`
	Type            string      `json:"type,omitempty"`
	Conf            interface{} `json:"conf"`
	ClientVersion   string      `json:"clientVersion,omitempty"`
	TodayTrafficIn  int64       `json:"todayTrafficIn"`
	TodayTrafficOut int64       `json:"todayTrafficOut"`
	CurConns        int64       `json:"curConns"`
	LastStartTime   string      `json:"lastStartTime"`
	LastCloseTime   string      `json:"lastCloseTime"`
	Status          string      `json:"status"`
	LocalIP         string      `json:"localIP,omitempty"`
	LocalPort       int         `json:"localPort,omitempty"`
	RemotePort      int         `json:"remotePort,omitempty"`
	User            string      `json:"user"`
	RunId           string      `json:"runId"`
}

type GetProxyInfoResp struct {
	Proxies []*ProxyStatsInfo `json:"proxies"`
}

// /api/proxy/:type
func (svr *Service) apiProxyByType(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	proxyType := params["type"]

	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
	log.Infof("Http request: [%s]", r.URL.Path)

	proxyInfoResp := GetProxyInfoResp{}
	proxyInfoResp.Proxies = svr.getProxyStatsByType(proxyType)
	slices.SortFunc(proxyInfoResp.Proxies, func(a, b *ProxyStatsInfo) int {
		return cmp.Compare(a.Name, b.Name)
	})

	buf, _ := json.Marshal(&proxyInfoResp)
	res.Msg = string(buf)
}

func (svr *Service) getProxyStatsByType(proxyType string) (proxyInfos []*ProxyStatsInfo) {
	proxyStats := pkgmetrics.StatsCollector.GetProxiesByType(proxyType)
	proxyInfos = make([]*ProxyStatsInfo, 0, len(proxyStats))
	for _, ps := range proxyStats {
		proxyInfo := &ProxyStatsInfo{}
		if pxy, ok := svr.pxyManager.GetByName(ps.Name); ok {
			content, err := json.Marshal(pxy.GetConfigurer())
			if err != nil {
				log.Warnf("marshal proxy [%s] conf info error: %v", ps.Name, err)
				continue
			}
			proxyInfo.LocalIP = pxy.GetLocalIP()
			proxyInfo.LocalPort = pxy.GetLocalPort()
			proxyInfo.User = pxy.GetUserInfo().User
			proxyInfo.RunId = pxy.GetUserInfo().RunID
			proxyInfo.RemotePort = pxy.GetRemotePort()
			proxyInfo.Conf = getConfByType(ps.Type)
			if err = json.Unmarshal(content, &proxyInfo.Conf); err != nil {
				log.Warnf("unmarshal proxy [%s] conf info error: %v", ps.Name, err)
				continue
			}
			proxyInfo.Status = "online"
			if pxy.GetLoginMsg() != nil {
				proxyInfo.ClientVersion = pxy.GetLoginMsg().Version
			}
		} else {
			proxyInfo.Status = "offline"
		}
		proxyInfo.Name = ps.Name
		proxyInfo.Type = ps.Type
		proxyInfo.TodayTrafficIn = ps.TodayTrafficIn
		proxyInfo.TodayTrafficOut = ps.TodayTrafficOut
		proxyInfo.CurConns = ps.CurConns
		proxyInfo.LastStartTime = ps.LastStartTime
		proxyInfo.LastCloseTime = ps.LastCloseTime
		proxyInfos = append(proxyInfos, proxyInfo)
	}
	return
}

// Get proxy info by name.
type GetProxyStatsResp struct {
	Name            string      `json:"name"`
	Conf            interface{} `json:"conf"`
	TodayTrafficIn  int64       `json:"todayTrafficIn"`
	TodayTrafficOut int64       `json:"todayTrafficOut"`
	CurConns        int64       `json:"curConns"`
	LastStartTime   string      `json:"lastStartTime"`
	LastCloseTime   string      `json:"lastCloseTime"`
	Status          string      `json:"status"`
}

// /api/proxy/{type}/{name}
func (svr *Service) apiProxyByTypeAndName(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	proxyType := params["type"]
	name := params["name"]

	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
	log.Infof("Http request: [%s]", r.URL.Path)

	var proxyStatsResp GetProxyStatsResp
	proxyStatsResp, res.Code, res.Msg = svr.getProxyStatsByTypeAndName(proxyType, name)
	if res.Code != 200 {
		return
	}

	buf, _ := json.Marshal(&proxyStatsResp)
	res.Msg = string(buf)
}

func (svr *Service) getProxyStatsByTypeAndName(proxyType string, proxyName string) (proxyInfo GetProxyStatsResp, code int, msg string) {
	proxyInfo.Name = proxyName
	ps := pkgmetrics.StatsCollector.GetProxiesByTypeAndName(proxyType, proxyName)
	if ps == nil {
		code = 404
		msg = "no proxy info found"
	} else {
		if pxy, ok := svr.pxyManager.GetByName(proxyName); ok {
			content, err := json.Marshal(pxy.GetConfigurer())
			if err != nil {
				log.Warnf("marshal proxy [%s] conf info error: %v", ps.Name, err)
				code = 400
				msg = "parse conf error"
				return
			}
			proxyInfo.Conf = getConfByType(ps.Type)
			if err = json.Unmarshal(content, &proxyInfo.Conf); err != nil {
				log.Warnf("unmarshal proxy [%s] conf info error: %v", ps.Name, err)
				code = 400
				msg = "parse conf error"
				return
			}
			proxyInfo.Status = "online"
		} else {
			proxyInfo.Status = "offline"
		}
		proxyInfo.TodayTrafficIn = ps.TodayTrafficIn
		proxyInfo.TodayTrafficOut = ps.TodayTrafficOut
		proxyInfo.CurConns = ps.CurConns
		proxyInfo.LastStartTime = ps.LastStartTime
		proxyInfo.LastCloseTime = ps.LastCloseTime
		code = 200
	}

	return
}

// /api/traffic/{name}
type GetProxyTrafficResp struct {
	Name       string  `json:"name"`
	TrafficIn  []int64 `json:"trafficIn"`
	TrafficOut []int64 `json:"trafficOut"`
}

func (svr *Service) apiProxyTraffic(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	name := params["name"]

	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
	log.Infof("Http request: [%s]", r.URL.Path)

	trafficResp := GetProxyTrafficResp{}
	trafficResp.Name = name
	proxyTrafficInfo := pkgmetrics.StatsCollector.GetProxyTraffic(name)

	if proxyTrafficInfo == nil {
		res.Code = 404
		res.Msg = "no proxy info found"
		return
	}
	trafficResp.TrafficIn = proxyTrafficInfo.TrafficIn
	trafficResp.TrafficOut = proxyTrafficInfo.TrafficOut

	buf, _ := json.Marshal(&trafficResp)
	res.Msg = string(buf)
}

// ClientInfo 包含详细的客户端信息
type ClientInfo struct {
	ID              string           `json:"id"`
	Name            string           `json:"name"`
	User            string           `json:"user"`
	IP              string           `json:"ip"`
	Version         string           `json:"version"`
	Hostname        string           `json:"hostname"`
	OS              string           `json:"os"`
	Arch            string           `json:"arch"`
	Status          string           `json:"status"`
	TrafficIn       int64            `json:"trafficIn"`
	TrafficOut      int64            `json:"trafficOut"`
	LastHeartbeatMs int64            `json:"lastHeartbeatMs"`
	ConnectTime     string           `json:"connectTime"`
	LastActive      string           `json:"lastActive"`
	ProxyCount      int              `json:"proxyCount"`
	ConnectionCount int              `json:"connectionCount"`
	MachineCode     string           `json:"machineCode"`
	MachineAlias    string           `json:"machineAlias"`
	NetworkInfo     *msg.NetworkInfo `json:"networkInfo,omitempty"`
}

// Clients 获取客户端列表
func (svr *Service) Clients(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "clients:view") {
		return
	}
	res := GeneralResponse{Code: 200}
	log.Infof("Http request: [%s]", r.URL.Path)

	// 获取所有的 Control
	ctls := svr.ctlManager.GetAllControls()
	clients := make([]ClientInfo, 0, len(ctls))

	// 收集所有机器码，准备批量查询别名
	machineCodes := make([]string, 0, len(ctls))
	for _, ctl := range ctls {
		if ctl.loginMsg.MachineCode != "" {
			machineCodes = append(machineCodes, ctl.loginMsg.MachineCode)
		}
	}

	// 批量获取所有机器别名（一次查询替代N次查询）
	aliasMap := svr.getBatchMachineAliases(machineCodes)

	// 为每个 Control 构造 ClientInfo
	for _, ctl := range ctls {
		clientInfo := ctlToClientInfo(ctl)
		// 从批量查询的结果中获取别名
		if clientInfo.MachineCode != "" {
			if alias, ok := aliasMap[clientInfo.MachineCode]; ok {
				clientInfo.MachineAlias = alias
			}
		}
		clients = append(clients, clientInfo)
	}

	// 按照连接时间降序排序（最新连接的排在最上面）
	slices.SortFunc(clients, func(a, b ClientInfo) int {
		return cmp.Compare(b.ConnectTime, a.ConnectTime)
	})

	// 分页参数
	pageStr := r.URL.Query().Get("page")
	pageSizeStr := r.URL.Query().Get("pageSize")

	if pageStr != "" && pageSizeStr != "" {
		page := 1
		pageSize := 20
		if p, err := strconv.Atoi(pageStr); err == nil && p > 0 {
			page = p
		}
		if ps, err := strconv.Atoi(pageSizeStr); err == nil && ps > 0 {
			pageSize = ps
		}
		total := len(clients)
		start := (page - 1) * pageSize
		end := start + pageSize
		if start > total {
			start = total
		}
		if end > total {
			end = total
		}
		pagedClients := clients[start:end]
		paginatedResp := map[string]interface{}{
			"data":     pagedClients,
			"total":    total,
			"page":     page,
			"pageSize": pageSize,
		}
		content, err := json.Marshal(paginatedResp)
		if err != nil {
			log.Errorf("marshal clients error: %v", err)
			res.Msg = "{}"
		} else {
			res.Msg = string(content)
		}
	} else {
		content, err := json.Marshal(clients)
		if err != nil {
			log.Errorf("marshal clients error: %v", err)
			res.Msg = "[]"
		} else {
			res.Msg = string(content)
		}
	}

	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
}

// ClientDetail 获取单个客户端详情
func (svr *Service) ClientDetail(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "clients:detail") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	params := mux.Vars(r)
	clientID := params["id"]

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "客户端不存在",
		})
		return
	}

	clientInfo := ctlToClientInfo(ctl)

	// 从缓存查找机器码别名（避免每次都查数据库）
	if clientInfo.MachineCode != "" {
		clientInfo.MachineAlias = svr.getMachineAlias(clientInfo.MachineCode)
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": clientInfo,
	})
}

// GetNextAvailablePort 获取下一个可用的远程端口
func (svr *Service) GetNextAvailablePort(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	startPort := 0
	if sp, err := strconv.Atoi(r.URL.Query().Get("start")); err == nil && sp > 0 && sp < 65535 {
		startPort = sp
	}

	// 收集所有已使用的端口
	usedPorts := make(map[int]struct{})
	for _, pxy := range svr.pxyManager.GetPxys() {
		rp := pxy.GetRemotePort()
		if rp > 0 {
			usedPorts[rp] = struct{}{}
		}
	}

	// 使用端口段服务查找可用端口
	var port int
	var err error
	if svr.portRangeService != nil {
		port, err = svr.portRangeService.GetNextAvailablePort(usedPorts, startPort)
	} else {
		// 没有端口段服务时，从 startPort 开始找
		start := startPort
		if start == 0 {
			start = 6000
		}
		for p := start; p <= 65535; p++ {
			if _, used := usedPorts[p]; !used {
				port = p
				break
			}
		}
		if port == 0 {
			err = fmt.Errorf("没有可用端口")
		}
	}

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
		"data": map[string]interface{}{
			"port":      port,
			"startPort": startPort,
		},
	})
}

// ClientProxies 获取指定客户端的代理列表（分页）
func (svr *Service) ClientProxies(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:view") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	params := mux.Vars(r)
	clientID := params["id"]

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "客户端不存在",
		})
		return
	}

	// 收集该客户端的所有代理信息
	ctl.mu.RLock()
	proxies := make([]ProxyStatsInfo, 0, len(ctl.proxies))
	for name, pxy := range ctl.proxies {
		cfg := pxy.GetConfigurer()
		baseCfg := cfg.GetBaseConfig()
		ps := pkgmetrics.StatsCollector.GetProxiesByTypeAndName(baseCfg.Type, name)

		proxyInfo := ProxyStatsInfo{
			Name:       name,
			Type:       baseCfg.Type,
			User:       ctl.loginMsg.User,
			RunId:      ctl.loginMsg.RunID,
			LocalIP:    pxy.GetLocalIP(),
			LocalPort:  pxy.GetLocalPort(),
			RemotePort: pxy.GetRemotePort(),
			Status:     "online",
		}
		if ps != nil {
			proxyInfo.CurConns = ps.CurConns
			proxyInfo.TodayTrafficIn = ps.TodayTrafficIn
			proxyInfo.TodayTrafficOut = ps.TodayTrafficOut
			proxyInfo.LastStartTime = ps.LastStartTime
			proxyInfo.LastCloseTime = ps.LastCloseTime
		}
		proxies = append(proxies, proxyInfo)
	}
	ctl.mu.RUnlock()

	total := len(proxies)

	// 分页参数
	page := 1
	pageSize := 20
	if p, err := strconv.Atoi(r.URL.Query().Get("page")); err == nil && p > 0 {
		page = p
	}
	if ps, err := strconv.Atoi(r.URL.Query().Get("pageSize")); err == nil && ps > 0 {
		pageSize = ps
	}

	start := (page - 1) * pageSize
	end := start + pageSize
	if start > total {
		start = total
	}
	if end > total {
		end = total
	}
	pagedProxies := proxies[start:end]

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code":     200,
		"msg":      "success",
		"data":     pagedProxies,
		"total":    total,
		"page":     page,
		"pageSize": pageSize,
	})
}

// AddClientProxyRequest 添加代理请求
type AddClientProxyRequest struct {
	Name          string   `json:"name"`
	Type          string   `json:"type"`
	LocalIP       string   `json:"localIP"`
	LocalPort     int      `json:"localPort"`
	RemotePort    int      `json:"remotePort,omitempty"`
	CustomDomains []string `json:"customDomains,omitempty"`
	SubDomain     string   `json:"subDomain,omitempty"`
	Sk            string   `json:"sk,omitempty"`
	UseEncryption bool     `json:"useEncryption,omitempty"`
}

// AddClientProxy 动态添加代理
func (svr *Service) AddClientProxy(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	params := mux.Vars(r)
	clientID := params["id"]

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "客户端不存在",
		})
		return
	}

	var req AddClientProxyRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "请求参数错误: " + err.Error(),
		})
		return
	}

	if req.Name == "" || req.Type == "" || req.LocalPort == 0 {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 400,
			"msg":  "代理名称、类型、本地端口不能为空",
		})
		return
	}

	newProxy := msg.NewProxy{
		ProxyName:     req.Name,
		ProxyType:     req.Type,
		LocalIP:       req.LocalIP,
		LocalPort:     req.LocalPort,
		RemotePort:    req.RemotePort,
		CustomDomains: req.CustomDomains,
		SubDomain:     req.SubDomain,
		Sk:            req.Sk,
		UseEncryption: req.UseEncryption,
	}

	syncMsg := &msg.ProxyConfigSync{
		Operation: "add",
		Proxies:   []msg.NewProxy{newProxy},
	}

	if err := ctl.SendProxyConfigToClient(syncMsg); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "发送代理配置失败: " + err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "代理添加指令已发送",
		"data": map[string]interface{}{
			"name": req.Name,
			"type": req.Type,
		},
	})
}

// DeleteClientProxy 动态删除代理
func (svr *Service) DeleteClientProxy(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:manage") {
		return
	}
	w.Header().Set("Content-Type", "application/json")

	params := mux.Vars(r)
	clientID := params["id"]
	proxyName := params["name"]

	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 404,
			"msg":  "客户端不存在",
		})
		return
	}

	syncMsg := &msg.ProxyConfigSync{
		Operation:   "delete",
		DeleteNames: []string{proxyName},
	}

	if err := ctl.SendProxyConfigToClient(syncMsg); err != nil {
		_ = json.NewEncoder(w).Encode(map[string]interface{}{
			"code": 500,
			"msg":  "发送删除指令失败: " + err.Error(),
		})
		return
	}

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "删除指令已发送",
		"data": map[string]interface{}{
			"name": proxyName,
		},
	})
}

// ctlToClientInfo 将 Control 转换为 ClientInfo
func ctlToClientInfo(ctl *Control) ClientInfo {
	loginMsg := ctl.loginMsg

	// 计算流量统计
	var trafficIn, trafficOut int64 = 0, 0
	var connCount int64 = 0
	var proxyCount int = 0

	// 获取该客户端的所有代理
	ctl.mu.RLock()
	for _, pxy := range ctl.proxies {
		proxyCount++
		if ps := pkgmetrics.StatsCollector.GetProxiesByTypeAndName(
			pxy.GetConfigurer().GetBaseConfig().Type,
			pxy.GetName()); ps != nil {
			trafficIn += ps.TodayTrafficIn
			trafficOut += ps.TodayTrafficOut
			connCount += ps.CurConns
		}
	}
	ctl.mu.RUnlock()

	// 获取 IP 地址
	var clientIP string
	if ctl.conn != nil {
		if remoteAddr := ctl.conn.RemoteAddr(); remoteAddr != nil {
			if host, _, err := net.SplitHostPort(remoteAddr.String()); err == nil {
				clientIP = host
			} else {
				clientIP = remoteAddr.String()
			}
		}
	}

	// 计算距离上次心跳的时间（毫秒）
	var lastHeartbeatMs int64
	if lastPing, ok := ctl.lastPing.Load().(time.Time); ok {
		lastHeartbeatMs = int64(time.Since(lastPing).Milliseconds())
		if lastHeartbeatMs < 0 {
			lastHeartbeatMs = 0
		}
	}

	// 获取最后活跃时间，如果未设置（第一次连接尚未收到心跳），则使用连接时间
	var lastActive time.Time
	if activeTime, ok := ctl.lastActive.Load().(time.Time); ok {
		lastActive = activeTime
	} else {
		lastActive = ctl.connectTime
	}

	// 使用 Hostname 作为 Name，如果为空则使用 RunID
	name := loginMsg.Hostname
	if name == "" {
		name = loginMsg.RunID
	}

	return ClientInfo{
		ID:              loginMsg.RunID,
		Name:            name,
		User:            loginMsg.User,
		IP:              clientIP,
		Version:         loginMsg.Version,
		Hostname:        loginMsg.Hostname,
		OS:              loginMsg.Os,
		Arch:            loginMsg.Arch,
		Status:          "online",
		TrafficIn:       trafficIn,
		TrafficOut:      trafficOut,
		LastHeartbeatMs: lastHeartbeatMs,
		ConnectTime:     ctl.connectTime.Format(time.RFC3339),
		LastActive:      lastActive.Format(time.RFC3339),
		ProxyCount:      proxyCount,
		ConnectionCount: int(connCount),
		MachineCode:     loginMsg.MachineCode,
		NetworkInfo:     loginMsg.NetworkInfo,
	}
}

// DisconnectClient 断开指定客户端连接
func (svr *Service) DisconnectClient(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "clients:disconnect") {
		return
	}
	res := GeneralResponse{Code: 200}
	log.Infof("Http request: [%s]", r.URL.Path)

	params := mux.Vars(r)
	clientID := params["id"]

	if ctl, ok := svr.ctlManager.GetByID(clientID); ok {
		ctl.Close()
		res.Msg = `{"success":true,"message":"Client disconnected successfully"}`
	} else {
		res.Code = 404
		res.Msg = `{"success":false,"message":"Client not found"}`
	}

	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
}

// GetProxsByRunId 获取客户端代理列表
func (svr *Service) GetProxsByRunId(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
	qeryParams := r.URL.Query()
	var runId string
	if v, ok := qeryParams["runId"]; ok {
		runId = v[0]
	} else {
		return
	}
	log.Infof("Http request: [%s]", r.URL.Path)
	var Proxies []ProxyStatsInfo
	pyxs := svr.pxyManager.GetPxys()
	for _, pxy := range pyxs {
		if pxy.GetUserInfo().RunID == runId {
			ps := pkgmetrics.StatsCollector.GetProxiesByTypeAndName(pxy.GetConfigurer().GetBaseConfig().Type, pxy.GetName())
			var proxyStatsInfo ProxyStatsInfo
			proxyStatsInfo.Name = pxy.GetName()
			proxyStatsInfo.User = pxy.GetUserInfo().User
			proxyStatsInfo.RunId = pxy.GetUserInfo().RunID
			proxyStatsInfo.LocalIP = pxy.GetLocalIP()
			proxyStatsInfo.LocalPort = pxy.GetLocalPort()
			proxyStatsInfo.RemotePort = pxy.GetRemotePort()
			if ps != nil {
				proxyStatsInfo.CurConns = ps.CurConns
				proxyStatsInfo.TodayTrafficIn = ps.TodayTrafficIn
				proxyStatsInfo.TodayTrafficOut = ps.TodayTrafficOut
				proxyStatsInfo.LastStartTime = ps.LastStartTime
				proxyStatsInfo.LastCloseTime = ps.LastCloseTime
			}
			if _, ok := svr.pxyManager.GetByName(pxy.GetName()); ok {
				proxyStatsInfo.Status = "online"
			} else {
				proxyStatsInfo.Status = "offline"
			}
			Proxies = append(Proxies, proxyStatsInfo)
		}
	}
	content, err := json.Marshal(Proxies)
	if err != nil {
		log.Errorf("marshal proxies error: %v", err)
		res.Msg = "[]"
	} else {
		res.Msg = string(content)
	}
}

// DELETE /api/proxies?status=offline
func (svr *Service) apiAllProxies(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:view") {
		return
	}
	res := GeneralResponse{Code: 200}
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()
	log.Infof("Http request: [%s]", r.URL.Path)

	allProxyInfos := []*ProxyStatsInfo{}
	for _, proxyType := range []string{"tcp", "udp", "http", "https", "tcpmux", "stcp", "xtcp"} {
		proxyInfos := svr.getProxyStatsByType(proxyType)
		allProxyInfos = append(allProxyInfos, proxyInfos...)
	}

	// 排序
	slices.SortFunc(allProxyInfos, func(a, b *ProxyStatsInfo) int {
		if a.Status == b.Status {
			return cmp.Compare(a.Name, b.Name)
		}
		if a.Status == "online" {
			return -1
		}
		return 1
	})

	type Response struct {
		Proxies []*ProxyStatsInfo `json:"proxies"`
	}
	buf, _ := json.Marshal(&Response{
		Proxies: allProxyInfos,
	})
	res.Msg = string(buf)
}

func (svr *Service) deleteProxies(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "proxies:delete") {
		return
	}
	res := GeneralResponse{Code: 200}

	log.Infof("Http request: [%s]", r.URL.Path)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	status := r.URL.Query().Get("status")
	if status != "offline" {
		res.Code = 400
		res.Msg = "status only support offline"
		return
	}
	cleared, total := pkgmetrics.StatsCollector.ClearOfflineProxies()
	log.Infof("cleared [%d] offline proxies, total [%d] proxies", cleared, total)
}

// ShellSession represents a shell session
type ShellSession struct {
	SessionID string   `json:"sessionID"`
	ClientID  string   `json:"clientID"`
	Command   string   `json:"command"`
	Args      []string `json:"args"`
	StartTime int64    `json:"startTime"`
	EndTime   int64    `json:"endTime"`
	ExitCode  int      `json:"exitCode"`
	IsRunning bool     `json:"isRunning"`
	Output    []string `json:"output"`
	Error     string   `json:"error"`
}

// ExecShellCmd executes a shell command on the client
func (svr *Service) ExecShellCmd(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "clients:shell") {
		return
	}
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	clientID := params["id"]

	log.Infof("Http request: [%s] - clientID: %s", r.URL.Path, clientID)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	// 解析请求
	var req struct {
		Command string   `json:"command"`
		Args    []string `json:"args"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 验证参数
	if req.Command == "" {
		res.Code = 400
		res.Msg = "命令不能为空"
		return
	}

	// 查找客户端
	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		res.Code = 404
		res.Msg = "客户端未找到"
		return
	}

	// 创建会话记录
	sessionID := fmt.Sprintf("%s_%d", clientID, time.Now().UnixNano())
	session := &ShellSession{
		SessionID: sessionID,
		ClientID:  clientID,
		Command:   req.Command,
		Args:      req.Args,
		StartTime: time.Now().Unix(),
		IsRunning: true,
		Output:    []string{},
	}

	// 保存会话
	svr.shellSessions.Store(sessionID, session)

	// 发送执行请求
	shellReq := &msg.ShellExecReq{
		RunID:     clientID,
		Command:   req.Command,
		Args:      req.Args,
		SessionID: sessionID,
	}

	if err := ctl.msgDispatcher.Send(shellReq); err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("发送命令失败: %v", err)
		svr.shellSessions.Delete(sessionID)
		return
	}

	// 保存会话
	svr.shellSessions.Store(sessionID, session)

	// 返回响应
	type Response struct {
		SessionID string `json:"sessionID"`
	}

	resp := Response{SessionID: sessionID}
	buf, err := json.Marshal(resp)
	if err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("响应格式化失败: %v", err)
		return
	}
	res.Msg = string(buf)
}

// GetShellOutput gets the output of a shell command
func (svr *Service) GetShellOutput(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	clientID := params["id"]
	sessionID := r.URL.Query().Get("sessionID")

	log.Infof("Http request: [%s] - clientID: %s, sessionID: %s", r.URL.Path, clientID, sessionID)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	if sessionID == "" {
		res.Code = 400
		res.Msg = "sessionID 不能为空"
		return
	}

	// 查找会话
	value, ok := svr.shellSessions.Load(sessionID)
	if !ok {
		res.Code = 404
		res.Msg = "会话未找到"
		return
	}

	session := value.(*ShellSession)

	// 返回输出
	type Response struct {
		SessionID string   `json:"sessionID"`
		Output    []string `json:"output"`
		IsRunning bool     `json:"isRunning"`
		ExitCode  int      `json:"exitCode"`
		Error     string   `json:"error"`
	}

	resp := Response{
		SessionID: sessionID,
		Output:    session.Output,
		IsRunning: session.IsRunning,
		ExitCode:  session.ExitCode,
		Error:     session.Error,
	}

	buf, err := json.Marshal(resp)
	if err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("响应格式化失败: %v", err)
		return
	}
	res.Msg = string(buf)
}

// SendShellInput sends input to a shell session
func (svr *Service) SendShellInput(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	clientID := params["id"]

	log.Infof("Http request: [%s] - clientID: %s", r.URL.Path, clientID)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	// 解析请求
	var req struct {
		SessionID string `json:"sessionID"`
		Input     string `json:"input"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 验证参数
	if req.SessionID == "" {
		res.Code = 400
		res.Msg = "sessionID 不能为空"
		return
	}

	// 查找客户端
	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		res.Code = 404
		res.Msg = "客户端未找到"
		return
	}

	// 发送输入
	shellInput := &msg.ShellInput{
		SessionID: req.SessionID,
		Content:   req.Input,
	}

	if err := ctl.msgDispatcher.Send(shellInput); err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("发送输入失败: %v", err)
		return
	}

	// 返回响应
	type Response struct {
		Success bool `json:"success"`
	}

	resp := Response{Success: true}
	buf, err := json.Marshal(resp)
	if err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("响应格式化失败: %v", err)
		return
	}
	res.Msg = string(buf)
}

// ResizeShell resizes the terminal window
func (svr *Service) ResizeShell(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	clientID := params["id"]

	log.Infof("Http request: [%s] - clientID: %s", r.URL.Path, clientID)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	// 解析请求
	var req struct {
		SessionID string `json:"sessionID"`
		Rows      int    `json:"rows"`
		Cols      int    `json:"cols"`
	}

	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 验证参数
	if req.SessionID == "" {
		res.Code = 400
		res.Msg = "sessionID 不能为空"
		return
	}

	// 查找客户端
	ctl, ok := svr.ctlManager.GetByID(clientID)
	if !ok {
		res.Code = 404
		res.Msg = "客户端未找到"
		return
	}

	// 发送调整大小请求
	shellResize := &msg.ShellResize{
		SessionID: req.SessionID,
		Rows:      req.Rows,
		Cols:      req.Cols,
	}

	if err := ctl.msgDispatcher.Send(shellResize); err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("发送调整大小失败: %v", err)
		return
	}

	// 返回响应
	type Response struct {
		Success bool `json:"success"`
	}

	resp := Response{Success: true}
	buf, err := json.Marshal(resp)
	if err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("响应格式化失败: %v", err)
		return
	}
	res.Msg = string(buf)
}

// GetShellSessions gets all active shell sessions for a client
func (svr *Service) GetShellSessions(w http.ResponseWriter, r *http.Request) {
	res := GeneralResponse{Code: 200}
	params := mux.Vars(r)
	clientID := params["id"]

	log.Infof("Http request: [%s] - clientID: %s", r.URL.Path, clientID)
	defer func() {
		log.Infof("Http response [%s]: code [%d]", r.URL.Path, res.Code)
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.WriteHeader(res.Code)
		if len(res.Msg) > 0 {
			_, _ = w.Write([]byte(res.Msg))
		}
	}()

	// 收集客户端的所有会话
	var sessions []*ShellSession
	svr.shellSessions.Range(func(key, value interface{}) bool {
		session := value.(*ShellSession)
		if session.ClientID == clientID {
			sessions = append(sessions, session)
		}
		return true
	})

	// 按时间倒序排序
	slices.SortFunc(sessions, func(a, b *ShellSession) int {
		return cmp.Compare(b.StartTime, a.StartTime)
	})

	// 格式化响应
	type Response struct {
		Sessions []*ShellSession `json:"sessions"`
	}

	resp := Response{Sessions: sessions}
	buf, err := json.Marshal(resp)
	if err != nil {
		res.Code = 500
		res.Msg = fmt.Sprintf("响应格式化失败: %v", err)
		return
	}
	res.Msg = string(buf)
}
