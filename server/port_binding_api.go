package server

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/gorilla/mux"
	"supnet/pkg/models"
	"supnet/pkg/services"
	serverauth "supnet/server/auth"
	"supnet/pkg/util/log"
)

// ListPortBindings 获取端口绑定列表
func (svr *Service) ListPortBindings(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:view") {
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

	// 解析查询参数
	query := &models.ListPortBindingsQuery{
		MachineCode: r.URL.Query().Get("machineCode"),
		ProxyType:   r.URL.Query().Get("proxyType"),
	}

	// 解析 enabled 参数
	if enabledStr := r.URL.Query().Get("enabled"); enabledStr != "" {
		enabled := enabledStr == "true"
		query.Enabled = &enabled
	}

	// 解析分页参数
	if pageStr := r.URL.Query().Get("page"); pageStr != "" {
		if page, err := strconv.Atoi(pageStr); err == nil {
			query.Page = page
		}
	}
	if pageSizeStr := r.URL.Query().Get("pageSize"); pageSizeStr != "" {
		if pageSize, err := strconv.Atoi(pageSizeStr); err == nil {
			query.PageSize = pageSize
		}
	}

	// 查询数据
	bindings, total, err := svr.portBindingService.ListBindings(query)
	if err != nil {
		res.Code = 500
		res.Msg = err.Error()
		return
	}

	type Response struct {
		Code     int                    `json:"code"`
		Msg      string                 `json:"msg"`
		Data     []*models.PortBinding  `json:"data"`
		Total    int64                  `json:"total"`
		Page     int                    `json:"page"`
		PageSize int                    `json:"pageSize"`
	}

	page := query.Page
	if page < 1 {
		page = 1
	}
	pageSize := query.PageSize
	if pageSize < 1 {
		pageSize = 20
	}

	resp := Response{
		Code:     200,
		Msg:      "success",
		Data:     bindings,
		Total:    total,
		Page:     page,
		PageSize: pageSize,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// CreatePortBinding 创建端口绑定
func (svr *Service) CreatePortBinding(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:manage") {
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
	var req models.CreatePortBindingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 创建绑定
	binding, err := svr.portBindingService.CreateBinding(&req)
	if err != nil {
		res.Code = 400
		res.Msg = err.Error()
		return
	}

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.PortBinding  `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "创建成功",
		Data: binding,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// GetPortBinding 获取端口绑定详情
func (svr *Service) GetPortBinding(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:view") {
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

	// 解析路径参数
	params := mux.Vars(r)
	id := params["id"]

	// 查询绑定
	binding, err := svr.portBindingService.GetBindingByID(id)
	if err != nil {
		if err == services.ErrPortBindingNotFound {
			res.Code = 404
			res.Msg = "端口绑定不存在"
		} else {
			res.Code = 500
			res.Msg = err.Error()
		}
		return
	}

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.PortBinding  `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "success",
		Data: binding,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// UpdatePortBinding 更新端口绑定
func (svr *Service) UpdatePortBinding(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:manage") {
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

	// 解析路径参数
	params := mux.Vars(r)
	id := params["id"]

	// 解析请求参数
	var req models.UpdatePortBindingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 更新绑定
	binding, err := svr.portBindingService.UpdateBinding(id, &req)
	if err != nil {
		if err == services.ErrPortBindingNotFound {
			res.Code = 404
			res.Msg = "端口绑定不存在"
		} else {
			res.Code = 400
			res.Msg = err.Error()
		}
		return
	}

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.PortBinding  `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "更新成功",
		Data: binding,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}

// DeletePortBinding 删除端口绑定
func (svr *Service) DeletePortBinding(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:manage") {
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

	// 解析路径参数
	params := mux.Vars(r)
	id := params["id"]

	// 删除绑定
	err := svr.portBindingService.DeleteBinding(id)
	if err != nil {
		if err == services.ErrPortBindingNotFound {
			res.Code = 404
			res.Msg = "端口绑定不存在"
		} else {
			res.Code = 500
			res.Msg = err.Error()
		}
		return
	}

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

// TogglePortBinding 切换端口绑定启用状态
func (svr *Service) TogglePortBinding(w http.ResponseWriter, r *http.Request) {
	if !serverauth.RequirePermission(w, r, "port-bindings:manage") {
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

	// 解析路径参数
	params := mux.Vars(r)
	id := params["id"]

	// 解析请求参数
	var req struct {
		Enabled bool `json:"enabled"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		res.Code = 400
		res.Msg = "无效的请求参数"
		return
	}
	defer r.Body.Close()

	// 切换状态
	binding, err := svr.portBindingService.ToggleEnabled(id, req.Enabled)
	if err != nil {
		if err == services.ErrPortBindingNotFound {
			res.Code = 404
			res.Msg = "端口绑定不存在"
		} else {
			res.Code = 400
			res.Msg = err.Error()
		}
		return
	}

	type Response struct {
		Code int                  `json:"code"`
		Msg  string               `json:"msg"`
		Data *models.PortBinding  `json:"data"`
	}

	resp := Response{
		Code: 200,
		Msg:  "操作成功",
		Data: binding,
	}

	buf, _ := json.Marshal(resp)
	res.Msg = string(buf)
}
