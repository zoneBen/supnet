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
	"context"
	"fmt"
	"net"
	"runtime/debug"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/samber/lo"

	"supnet/pkg/auth"
	"supnet/pkg/config"
	v1 "supnet/pkg/config/v1"
	pkgerr "supnet/pkg/errors"
	"supnet/pkg/msg"
	plugin "supnet/pkg/plugin/server"
	"supnet/pkg/transport"
	netpkg "supnet/pkg/util/net"
	"supnet/pkg/util/util"
	"supnet/pkg/util/version"
	"supnet/pkg/util/wait"
	"supnet/pkg/util/xlog"
	"supnet/server/controller"
	"supnet/server/metrics"
	"supnet/server/proxy"
)

type ControlManager struct {
	// controls indexed by run id
	ctlsByRunID map[string]*Control

	mu sync.RWMutex
}

func NewControlManager() *ControlManager {
	return &ControlManager{
		ctlsByRunID: make(map[string]*Control),
	}
}

func (cm *ControlManager) Add(runID string, ctl *Control) (old *Control) {
	cm.mu.Lock()
	defer cm.mu.Unlock()

	var ok bool
	old, ok = cm.ctlsByRunID[runID]
	if ok {
		old.Replaced(ctl)
	}
	cm.ctlsByRunID[runID] = ctl
	return
}

// we should make sure if it's the same control to prevent delete a new one
func (cm *ControlManager) Del(runID string, ctl *Control) {
	cm.mu.Lock()
	defer cm.mu.Unlock()
	if c, ok := cm.ctlsByRunID[runID]; ok && c == ctl {
		delete(cm.ctlsByRunID, runID)
	}
}

func (cm *ControlManager) GetByID(runID string) (ctl *Control, ok bool) {
	cm.mu.RLock()
	defer cm.mu.RUnlock()
	ctl, ok = cm.ctlsByRunID[runID]
	return
}

// GetAllControls returns all controls for all clients
func (cm *ControlManager) GetAllControls() []*Control {
	cm.mu.RLock()
	defer cm.mu.RUnlock()

	ctls := make([]*Control, 0, len(cm.ctlsByRunID))
	for _, ctl := range cm.ctlsByRunID {
		ctls = append(ctls, ctl)
	}
	return ctls
}

// SendProxyConfigToClient sends proxy config to a specific client by run id
func (cm *ControlManager) SendProxyConfigToClient(runID string, syncMsg *msg.ProxyConfigSync) error {
	ctl, ok := cm.GetByID(runID)
	if !ok {
		return fmt.Errorf("client with run id %s not found", runID)
	}
	return ctl.SendProxyConfigToClient(syncMsg)
}

func (cm *ControlManager) Close() error {
	cm.mu.Lock()
	defer cm.mu.Unlock()
	for _, ctl := range cm.ctlsByRunID {
		ctl.Close()
	}
	cm.ctlsByRunID = make(map[string]*Control)
	return nil
}

type Control struct {
	rc             *controller.ResourceController
	pxyManager     *proxy.Manager
	pluginManager  *plugin.Manager
	authVerifier   auth.Verifier
	msgTransporter transport.MessageTransporter
	msgDispatcher  *msg.Dispatcher
	loginMsg       *msg.Login
	conn           net.Conn
	workConnCh     chan net.Conn
	proxies        map[string]proxy.Proxy
	poolCount      int
	portsUsedNum   int
	lastPing       atomic.Value
	lastActive     atomic.Value
	connectTime    time.Time
	runID          string
	mu             sync.RWMutex
	serverCfg      *v1.ServerConfig
	xl             *xlog.Logger
	ctx            context.Context
	doneCh         chan struct{}
	// Shell会话管理
	shellSessions sync.Map // key: sessionID, value: chan struct{} (用于取消会话)
	// Service 引用，用于访问全局状态
	service *Service
}

// TODO(fatedier): Referencing the implementation of supnetc, encapsulate the input parameters as SessionContext.
func NewControl(
	ctx context.Context,
	rc *controller.ResourceController,
	pxyManager *proxy.Manager,
	pluginManager *plugin.Manager,
	authVerifier auth.Verifier,
	ctlConn net.Conn,
	ctlConnEncrypted bool,
	loginMsg *msg.Login,
	serverCfg *v1.ServerConfig,
	service *Service,
) (*Control, error) {
	poolCount := loginMsg.PoolCount
	if poolCount > int(serverCfg.Transport.MaxPoolCount) {
		poolCount = int(serverCfg.Transport.MaxPoolCount)
	}
	now := time.Now()
	ctl := &Control{
		rc:            rc,
		pxyManager:    pxyManager,
		pluginManager: pluginManager,
		authVerifier:  authVerifier,
		conn:          ctlConn,
		loginMsg:      loginMsg,
		workConnCh:    make(chan net.Conn, poolCount+10),
		proxies:       make(map[string]proxy.Proxy),
		poolCount:     poolCount,
		portsUsedNum:  0,
		connectTime:   now,
		runID:         loginMsg.RunID,
		serverCfg:     serverCfg,
		xl:            xlog.FromContextSafe(ctx),
		ctx:           ctx,
		doneCh:        make(chan struct{}),
		service:       service,
	}
	ctl.lastPing.Store(time.Now())

	if ctlConnEncrypted {
		cryptoRW, err := netpkg.NewCryptoReadWriter(ctl.conn, []byte(ctl.serverCfg.Auth.Token))
		if err != nil {
			return nil, err
		}
		ctl.msgDispatcher = msg.NewDispatcher(cryptoRW)
	} else {
		ctl.msgDispatcher = msg.NewDispatcher(ctl.conn)
	}
	ctl.registerMsgHandlers()
	ctl.msgTransporter = transport.NewMessageTransporter(ctl.msgDispatcher.SendChannel())
	return ctl, nil
}

// Start send a login success message to client and start working.
func (ctl *Control) Start() {
	loginRespMsg := &msg.LoginResp{
		Version: version.Full(),
		RunID:   ctl.runID,
		Error:   "",
	}
	_ = msg.WriteMsg(ctl.conn, loginRespMsg)

	go func() {
		for i := 0; i < ctl.poolCount; i++ {
			// ignore error here, that means that this control is closed
			_ = ctl.msgDispatcher.Send(&msg.ReqWorkConn{})
		}
	}()

	// 自动下发端口绑定配置
	go ctl.autoDeployPortBindings()

	go ctl.worker()
}

func (ctl *Control) Close() error {
	ctl.conn.Close()
	return nil
}

func (ctl *Control) Replaced(newCtl *Control) {
	xl := ctl.xl
	xl.Infof("Replaced by client [%s]", newCtl.runID)
	ctl.runID = ""
	ctl.conn.Close()
}

func (ctl *Control) RegisterWorkConn(conn net.Conn) error {
	xl := ctl.xl
	defer func() {
		if err := recover(); err != nil {
			xl.Errorf("panic error: %v", err)
			xl.Errorf(string(debug.Stack()))
		}
	}()

	select {
	case ctl.workConnCh <- conn:
		xl.Debugf("new work connection registered")
		return nil
	default:
		xl.Debugf("work connection pool is full, discarding")
		return fmt.Errorf("work connection pool is full, discarding")
	}
}

// When supnets get one user connection, we get one work connection from the pool and return it.
// If no workConn available in the pool, send message to supnetc to get one or more
// and wait until it is available.
// return an error if wait timeout
func (ctl *Control) GetWorkConn() (workConn net.Conn, err error) {
	xl := ctl.xl
	defer func() {
		if err := recover(); err != nil {
			xl.Errorf("panic error: %v", err)
			xl.Errorf(string(debug.Stack()))
		}
	}()

	var ok bool
	// get a work connection from the pool
	select {
	case workConn, ok = <-ctl.workConnCh:
		if !ok {
			err = pkgerr.ErrCtlClosed
			return
		}
		xl.Debugf("get work connection from pool")
	default:
		// no work connections available in the poll, send message to supnetc to get more
		if err := ctl.msgDispatcher.Send(&msg.ReqWorkConn{}); err != nil {
			return nil, fmt.Errorf("control is already closed")
		}

		select {
		case workConn, ok = <-ctl.workConnCh:
			if !ok {
				err = pkgerr.ErrCtlClosed
				xl.Warnf("no work connections available, %v", err)
				return
			}

		case <-time.After(time.Duration(ctl.serverCfg.UserConnTimeout) * time.Second):
			err = fmt.Errorf("timeout trying to get work connection")
			xl.Warnf("%v", err)
			return
		}
	}

	// When we get a work connection from pool, replace it with a new one.
	_ = ctl.msgDispatcher.Send(&msg.ReqWorkConn{})
	return
}

func (ctl *Control) heartbeatWorker() {
	if ctl.serverCfg.Transport.HeartbeatTimeout <= 0 {
		return
	}

	xl := ctl.xl
	go wait.Until(func() {
		if time.Since(ctl.lastPing.Load().(time.Time)) > time.Duration(ctl.serverCfg.Transport.HeartbeatTimeout)*time.Second {
			xl.Warnf("heartbeat timeout")
			ctl.conn.Close()
			return
		}
	}, time.Second, ctl.doneCh)
}

// block until Control closed
func (ctl *Control) WaitClosed() {
	<-ctl.doneCh
}

func (ctl *Control) worker() {
	xl := ctl.xl

	go ctl.heartbeatWorker()
	go ctl.msgDispatcher.Run()

	<-ctl.msgDispatcher.Done()
	ctl.conn.Close()

	ctl.mu.Lock()
	defer ctl.mu.Unlock()

	close(ctl.workConnCh)
	for workConn := range ctl.workConnCh {
		workConn.Close()
	}

	for _, pxy := range ctl.proxies {
		pxy.Close()
		ctl.pxyManager.Del(pxy.GetName())
		metrics.Server.CloseProxy(pxy.GetName(), pxy.GetConfigurer().GetBaseConfig().Type)

		notifyContent := &plugin.CloseProxyContent{
			User: plugin.UserInfo{
				User:  ctl.loginMsg.User,
				Metas: ctl.loginMsg.Metas,
				RunID: ctl.loginMsg.RunID,
			},
			CloseProxy: msg.CloseProxy{
				ProxyName: pxy.GetName(),
			},
		}
		go func() {
			_ = ctl.pluginManager.CloseProxy(notifyContent)
		}()
	}

	metrics.Server.CloseClient()
	xl.Infof("client exit success")
	// TODO 退出处理
	close(ctl.doneCh)
}

func (ctl *Control) registerMsgHandlers() {
	ctl.msgDispatcher.RegisterHandler(&msg.NewProxy{}, ctl.handleNewProxy)
	ctl.msgDispatcher.RegisterHandler(&msg.Ping{}, ctl.handlePing)
	ctl.msgDispatcher.RegisterHandler(&msg.NatHoleVisitor{}, msg.AsyncHandler(ctl.handleNatHoleVisitor))
	ctl.msgDispatcher.RegisterHandler(&msg.NatHoleClient{}, msg.AsyncHandler(ctl.handleNatHoleClient))
	ctl.msgDispatcher.RegisterHandler(&msg.NatHoleReport{}, msg.AsyncHandler(ctl.handleNatHoleReport))
	ctl.msgDispatcher.RegisterHandler(&msg.CloseProxy{}, ctl.handleCloseProxy)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellExecResp{}, ctl.handleShellExecResp)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellOutput{}, ctl.handleShellOutput)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellClose{}, ctl.handleShellClose)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellInput{}, ctl.handleShellInput)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellResize{}, ctl.handleShellResize)
	ctl.msgDispatcher.RegisterHandler(&msg.DownloadResp{}, msg.AsyncHandler(ctl.handleDownloadResp))
}

func (ctl *Control) handleNewProxy(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.NewProxy)

	if ctl.service != nil {
		if err := ctl.service.proxyLimitExceeded(inMsg.ProxyName); err != nil {
			xl.Warnf("reject new proxy [%s]: %v", inMsg.ProxyName, err)
			_ = ctl.msgDispatcher.Send(&msg.NewProxyResp{
				ProxyName: inMsg.ProxyName,
				Error: util.GenerateResponseErrorString(fmt.Sprintf("new proxy [%s] error", inMsg.ProxyName),
					err, lo.FromPtr(ctl.serverCfg.DetailedErrorsToClient)),
			})
			return
		}
	}

	content := &plugin.NewProxyContent{
		User: plugin.UserInfo{
			User:  ctl.loginMsg.User,
			Metas: ctl.loginMsg.Metas,
			RunID: ctl.loginMsg.RunID,
		},
		NewProxy: *inMsg,
	}
	var remoteAddr string
	retContent, err := ctl.pluginManager.NewProxy(content)
	if err == nil {
		inMsg = &retContent.NewProxy
		remoteAddr, err = ctl.RegisterProxy(inMsg)
	}

	// register proxy in this control
	resp := &msg.NewProxyResp{
		ProxyName: inMsg.ProxyName,
	}
	if err != nil {
		xl.Warnf("new proxy [%s] type [%s] error: %v", inMsg.ProxyName, inMsg.ProxyType, err)
		resp.Error = util.GenerateResponseErrorString(fmt.Sprintf("new proxy [%s] error", inMsg.ProxyName),
			err, lo.FromPtr(ctl.serverCfg.DetailedErrorsToClient))
	} else {
		resp.RemoteAddr = remoteAddr
		xl.Infof("new proxy [%s] type [%s] success", inMsg.ProxyName, inMsg.ProxyType)
		metrics.Server.NewProxy(inMsg.ProxyName, inMsg.ProxyType)
	}
	// TODO 新建连接处理
	_ = ctl.msgDispatcher.Send(resp)
}

func (ctl *Control) handlePing(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.Ping)

	content := &plugin.PingContent{
		User: plugin.UserInfo{
			User:  ctl.loginMsg.User,
			Metas: ctl.loginMsg.Metas,
			RunID: ctl.loginMsg.RunID,
		},
		Ping: *inMsg,
	}
	retContent, err := ctl.pluginManager.Ping(content)
	if err == nil {
		inMsg = &retContent.Ping
		err = ctl.authVerifier.VerifyPing(inMsg)
	}
	if err != nil {
		xl.Warnf("received invalid ping: %v", err)
		_ = ctl.msgDispatcher.Send(&msg.Pong{
			Error: util.GenerateResponseErrorString("invalid ping", err, lo.FromPtr(ctl.serverCfg.DetailedErrorsToClient)),
		})
		return
	}
	now := time.Now()
	ctl.lastPing.Store(now)
	ctl.lastActive.Store(now)
	xl.Debugf("receive heartbeat")
	_ = ctl.msgDispatcher.Send(&msg.Pong{})
}

// SendProxyConfigToClient 向客户端发送代理配置
func (ctl *Control) SendProxyConfigToClient(syncMsg *msg.ProxyConfigSync) error {
	xl := ctl.xl
	xl.Infof("send proxy config to client, operation: %s", syncMsg.Operation)
	return ctl.msgDispatcher.Send(syncMsg)
}

func (ctl *Control) handleNatHoleVisitor(m msg.Message) {
	inMsg := m.(*msg.NatHoleVisitor)
	ctl.rc.NatHoleController.HandleVisitor(inMsg, ctl.msgTransporter, ctl.loginMsg.User)
}

func (ctl *Control) handleNatHoleClient(m msg.Message) {
	inMsg := m.(*msg.NatHoleClient)
	ctl.rc.NatHoleController.HandleClient(inMsg, ctl.msgTransporter)
}

func (ctl *Control) handleShellExecResp(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellExecResp)
	xl.Infof("收到 Shell 执行响应: sessionID=%s, success=%v, error=%s", inMsg.SessionID, inMsg.Success, inMsg.Error)

	if !inMsg.Success {
		xl.Errorf("Shell 执行失败: %s", inMsg.Error)
	}
}

func (ctl *Control) handleShellOutput(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellOutput)
	xl.Debugf("收到 Shell 输出: sessionID=%s, isError=%v", inMsg.SessionID, inMsg.IsError)

	// 查找会话
	if ctl.service != nil {
		value, ok := ctl.service.shellSessions.Load(inMsg.SessionID)
		if ok {
			session := value.(*ShellSession)
			session.Output = append(session.Output, inMsg.Content)
		}
	}
}

func (ctl *Control) handleShellClose(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellClose)
	xl.Infof("收到 Shell 会话关闭: sessionID=%s, exitCode=%d", inMsg.SessionID, inMsg.ExitCode)

	// 更新会话状态
	if ctl.service != nil {
		value, ok := ctl.service.shellSessions.Load(inMsg.SessionID)
		if ok {
			session := value.(*ShellSession)
			session.IsRunning = false
			session.EndTime = time.Now().Unix()
			session.ExitCode = inMsg.ExitCode
		}
	}
}

func (ctl *Control) handleNatHoleReport(m msg.Message) {
	inMsg := m.(*msg.NatHoleReport)
	ctl.rc.NatHoleController.HandleReport(inMsg)
}

func (ctl *Control) handleCloseProxy(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.CloseProxy)
	_ = ctl.CloseProxy(inMsg)
	xl.Infof("close proxy [%s] success", inMsg.ProxyName)
}

func (ctl *Control) RegisterProxy(pxyMsg *msg.NewProxy) (remoteAddr string, err error) {
	var pxyConf v1.ProxyConfigurer
	// Load configures from NewProxy message and validate.
	pxyConf, err = config.NewProxyConfigurerFromMsg(pxyMsg, ctl.serverCfg)
	if err != nil {
		return
	}

	// User info
	userInfo := plugin.UserInfo{
		User:  ctl.loginMsg.User,
		Metas: ctl.loginMsg.Metas,
		RunID: ctl.runID,
	}

	// Reuse the same region/IP rules for incoming end-user connections.
	var accessCtrl proxy.UserAccessController
	if ctl.service != nil && ctl.service.accessCtrl != nil {
		accessCtrl = ctl.service.accessCtrl
	}

	// NewProxy will return an interface Proxy.
	// In fact, it creates different proxies based on the proxy type. We just call run() here.
	pxy, err := proxy.NewProxy(ctl.ctx, &proxy.Options{
		UserInfo:           userInfo,
		LoginMsg:           ctl.loginMsg,
		PoolCount:          ctl.poolCount,
		ResourceController: ctl.rc,
		GetWorkConnFn:      ctl.GetWorkConn,
		Configurer:         pxyConf,
		ServerCfg:          ctl.serverCfg,
		LocalIP:            pxyMsg.LocalIP,
		LocalPort:          pxyMsg.LocalPort,
		RemotePort:         pxyMsg.RemotePort,
		ClientAddr:         ctl.conn.RemoteAddr().String(),
		AccessController:   accessCtrl,
	})
	if err != nil {
		return remoteAddr, err
	}

	// Check ports used number in each client
	if ctl.serverCfg.MaxPortsPerClient > 0 {
		ctl.mu.Lock()
		if ctl.portsUsedNum+pxy.GetUsedPortsNum() > int(ctl.serverCfg.MaxPortsPerClient) {
			ctl.mu.Unlock()
			err = fmt.Errorf("exceed the max_ports_per_client")
			return
		}
		ctl.portsUsedNum += pxy.GetUsedPortsNum()
		ctl.mu.Unlock()

		defer func() {
			if err != nil {
				ctl.mu.Lock()
				ctl.portsUsedNum -= pxy.GetUsedPortsNum()
				ctl.mu.Unlock()
			}
		}()
	}

	if ctl.pxyManager.Exist(pxyMsg.ProxyName) {
		err = fmt.Errorf("proxy [%s] already exists", pxyMsg.ProxyName)
		return
	}

	remoteAddr, err = pxy.Run()
	if err != nil {
		return
	}
	defer func() {
		if err != nil {
			pxy.Close()
		}
	}()

	err = ctl.pxyManager.Add(pxyMsg.ProxyName, pxy)
	if err != nil {
		return
	}

	ctl.mu.Lock()
	ctl.proxies[pxy.GetName()] = pxy
	ctl.mu.Unlock()
	return
}

func (ctl *Control) CloseProxy(closeMsg *msg.CloseProxy) (err error) {
	ctl.mu.Lock()
	pxy, ok := ctl.proxies[closeMsg.ProxyName]
	if !ok {
		ctl.mu.Unlock()
		return
	}

	if ctl.serverCfg.MaxPortsPerClient > 0 {
		ctl.portsUsedNum -= pxy.GetUsedPortsNum()
	}
	pxy.Close()
	ctl.pxyManager.Del(pxy.GetName())
	delete(ctl.proxies, closeMsg.ProxyName)
	ctl.mu.Unlock()

	metrics.Server.CloseProxy(pxy.GetName(), pxy.GetConfigurer().GetBaseConfig().Type)

	notifyContent := &plugin.CloseProxyContent{
		User: plugin.UserInfo{
			User:  ctl.loginMsg.User,
			Metas: ctl.loginMsg.Metas,
			RunID: ctl.loginMsg.RunID,
		},
		CloseProxy: msg.CloseProxy{
			ProxyName: pxy.GetName(),
		},
	}
	go func() {
		_ = ctl.pluginManager.CloseProxy(notifyContent)
	}()
	return
}

func (ctl *Control) handleShellInput(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellInput)
	xl.Debugf("收到 Shell 输入: sessionID=%s, content=%s", inMsg.SessionID, inMsg.Content)
}

func (ctl *Control) handleShellResize(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellResize)
	xl.Debugf("收到 Shell 调整大小: sessionID=%s, rows=%d, cols=%d", inMsg.SessionID, inMsg.Rows, inMsg.Cols)
}

// autoDeployPortBindings 自动下发端口绑定配置
func (ctl *Control) autoDeployPortBindings() {
	xl := ctl.xl

	// 检查 service 和 portBindingService 是否可用
	if ctl.service == nil || ctl.service.portBindingService == nil {
		xl.Warnf("portBindingService not available, skip auto deploy")
		return
	}

	// 获取客户端的机器码
	machineCode := ctl.loginMsg.MachineCode
	if machineCode == "" {
		xl.Warnf("client machine code is empty, skip auto deploy")
		return
	}

	// 等待一小段时间，确保客户端完全就绪
	time.Sleep(500 * time.Millisecond)

	// 获取该机器的所有有效绑定
	bindings, err := ctl.service.portBindingService.GetActiveBindingsByMachineCode(machineCode)
	if err != nil {
		xl.Errorf("failed to get active bindings for machine %s: %v", machineCode, err)
		return
	}

	if len(bindings) == 0 {
		xl.Infof("no active port bindings for machine %s", machineCode)
		return
	}

	xl.Infof("auto deploying %d port bindings for machine %s", len(bindings), machineCode)

	// 构造代理列表
	var proxies []msg.NewProxy
	for _, binding := range bindings {
		newProxy := msg.NewProxy{
			ProxyName:  binding.ProxyName,
			ProxyType:  binding.ProxyType,
			LocalIP:    binding.LocalIP,
			LocalPort:  binding.LocalPort,
			RemotePort: binding.RemotePort,
		}

		// 对于 HTTP/HTTPS 代理，添加自定义域名
		if (binding.ProxyType == "http" || binding.ProxyType == "https") && binding.CustomDomains != "" {
			domains := strings.Split(binding.CustomDomains, ",")
			for i := range domains {
				domains[i] = strings.TrimSpace(domains[i])
			}
			newProxy.CustomDomains = domains
		}

		proxies = append(proxies, newProxy)
		xl.Infof("prepared port binding %s (type: %s, remote port: %d)",
			binding.ProxyName, binding.ProxyType, binding.RemotePort)
	}

	// 批量下发所有代理配置
	syncMsg := &msg.ProxyConfigSync{
		Operation: "add",
		Proxies:   proxies,
	}

	err = ctl.SendProxyConfigToClient(syncMsg)
	if err != nil {
		xl.Errorf("failed to send port bindings to client: %v", err)
	} else {
		xl.Infof("successfully sent %d port bindings to client %s", len(proxies), machineCode)
	}
}
