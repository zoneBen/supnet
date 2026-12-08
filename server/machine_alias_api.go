package server

import (
	"encoding/json"
	"errors"
	"net/http"
	"time"

	"github.com/gorilla/mux"
	"supnet/pkg/models"
	"supnet/pkg/services"
	"supnet/pkg/util/log"
	serverauth "supnet/server/auth"
)

// ListMachineAliases 获取机器码别名列表
func (svr *Service) ListMachineAliases(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "machine-aliases:view") {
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

	// 优化：优先从缓存获取，缓存过期时异步刷新
	// 如果缓存为空或过期超过5分钟，同步查询一次
	svr.machineAliasCacheMutex.RLock()
	cacheAge := time.Since(svr.machineAliasCacheTime)
	needSyncRefresh := len(svr.machineAliasCache) == 0 || cacheAge > 5*time.Minute
	svr.machineAliasCacheMutex.RUnlock()

	if needSyncRefresh {
		// 同步刷新一次
		svr.refreshMachineAliasCache()
	}

	// 创建服务实例直接查询（因为需要完整的模型数据，不只是 map）
	machineAliasService := services.NewMachineAliasService(svr.db)

	// 获取所有别名
	aliases, err := machineAliasService.GetAllAliases()
	if err != nil {
		res.Code = 500
		res.Msg = err.Error()
		return
	}

	type Response struct {
		Code int                    `json:"code"`
		Msg  string                 `json:"msg"`
		Data []*models.MachineAlias `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "success",
		Data: aliases,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// CreateMachineAlias 创建机器码别名
func (svr *Service) CreateMachineAlias(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "machine-aliases:manage") {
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

	// 解析请求参数
	var req models.CreateMachineAliasRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 创建服务实例
	machineAliasService := services.NewMachineAliasService(svr.db)

	// 创建别名
	machineAlias, err := machineAliasService.CreateAlias(req.MachineCode, req.Alias, req.Description)
	if err != nil {
		res.Code = 400
		res.Msg = err.Error()
		return
	}

	// 立即刷新缓存
	go svr.refreshMachineAliasCache()

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.MachineAlias `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "创建成功",
		Data: machineAlias,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// UpdateMachineAlias 更新机器码别名
func (svr *Service) UpdateMachineAlias(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "machine-aliases:manage") {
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

	// 解析请求参数
	params := mux.Vars(r)
	id := params["id"]

	var req models.UpdateMachineAliasRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 创建服务实例
	machineAliasService := services.NewMachineAliasService(svr.db)

	// 更新别名
	machineAlias, err := machineAliasService.UpdateAlias(id, req.Alias, req.Description)
	if err != nil {
		if errors.Is(err, services.ErrUserNotFound) {
			res.Code = 404
			res.Msg = "机器码别名不存在"
		} else {
			res.Code = 400
			res.Msg = err.Error()
		}
		return
	}

	// 立即刷新缓存
	go svr.refreshMachineAliasCache()

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.MachineAlias `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "更新成功",
		Data: machineAlias,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// DeleteMachineAlias 删除机器码别名
func (svr *Service) DeleteMachineAlias(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "machine-aliases:manage") {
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

	// 解析请求参数
	params := mux.Vars(r)
	id := params["id"]

	// 创建服务实例
	machineAliasService := services.NewMachineAliasService(svr.db)

	// 删除别名
	err := machineAliasService.DeleteAlias(id)
	if err != nil {
		res.Code = 400
		res.Msg = err.Error()
		return
	}

	// 立即刷新缓存
	go svr.refreshMachineAliasCache()

	type Response struct {
		Code int    `json:"code"`
		Msg  string `json:"msg"`
	}

	resp := Response{
		Code: 200,
		Msg:  "删除成功",
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// GetMachineAliasByMachineCode 根据机器码获取别名
func (svr *Service) GetMachineAliasByMachineCode(machineCode string) string {
	if machineCode == "" {
		return machineCode
	}

	// 创建服务实例
	machineAliasService := services.NewMachineAliasService(svr.db)

	// 获取别名
	alias, err := machineAliasService.GetAliasByMachineCode(machineCode)
	if err != nil || alias == nil {
		return machineCode
	}

	return alias.Alias
}

// AddMachineAliasToProxyInfo 在代理信息中添加机器码别名
func (svr *Service) AddMachineAliasToProxyInfo(proxyInfos []*ProxyStatsInfo) {
	if proxyInfos == nil || len(proxyInfos) == 0 {
		return
	}
}
