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
	"bytes"
	"context"
	"crypto/tls"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	fmux "github.com/hashicorp/yamux"
	"github.com/quic-go/quic-go"
	"github.com/samber/lo"
	"supnet/golib/crypto"
	"supnet/golib/net/mux"

	"supnet/pkg/access"
	"supnet/pkg/audit"
	"supnet/pkg/auth"
	v1 "supnet/pkg/config/v1"
	"supnet/pkg/database"
	"supnet/pkg/license"
	modelmetrics "supnet/pkg/metrics"
	"supnet/pkg/models"
	"supnet/pkg/msg"
	"supnet/pkg/nathole"
	plugin "supnet/pkg/plugin/server"
	"supnet/pkg/services"
	"supnet/pkg/ssh"
	"supnet/pkg/transport"
	"supnet/pkg/transport/sm"
	"supnet/pkg/util/cert"
	httppkg "supnet/pkg/util/http"
	"supnet/pkg/util/log"
	"supnet/pkg/util/machine"
	netpkg "supnet/pkg/util/net"
	"supnet/pkg/util/tcpmux"
	"supnet/pkg/util/util"
	"supnet/pkg/util/version"
	"supnet/pkg/util/vhost"
	"supnet/pkg/util/xlog"
	serverauth "supnet/server/auth"
	"supnet/server/controller"
	"supnet/server/group"
	"supnet/server/metrics"
	"supnet/server/ports"
	"supnet/server/proxy"
	"supnet/server/visitor"

	"gorm.io/gorm"
)

const (
	connReadTimeout       = 10 * time.Second
	vhostReadWriteTimeout = 30 * time.Second
)

func init() {
	crypto.DefaultSalt = "supnet"
	// Disable quic-go's receive buffer warning.
	os.Setenv("QUIC_GO_DISABLE_RECEIVE_BUFFER_WARNING", "true")
	// Disable quic-go's ECN support by default. It may cause issues on certain operating systems.
	if os.Getenv("QUIC_GO_DISABLE_ECN") == "" {
		os.Setenv("QUIC_GO_DISABLE_ECN", "true")
	}
}

// Server service
type Service struct {
	// Dispatch connections to different handlers listen on same port
	muxer *mux.Mux

	// Accept connections from client
	listener net.Listener

	// Accept connections using kcp
	kcpListener net.Listener

	// Accept connections using quic
	quicListener *quic.Listener

	// Accept connections using websocket
	websocketListener net.Listener

	// Accept supnet tls connections
	tlsListener net.Listener

	// Accept pipe connections from ssh tunnel gateway
	sshTunnelListener *netpkg.InternalListener

	// Manage all controllers
	ctlManager *ControlManager

	// Manage all proxies
	pxyManager *proxy.Manager

	// Manage all plugins
	pluginManager *plugin.Manager

	// HTTP vhost router
	httpVhostRouter *vhost.Routers

	// All resource managers and controllers
	rc *controller.ResourceController

	// web server for dashboard UI and apis
	webServer *httppkg.Server

	// 区域 / IP 段访问控制
	accessCtrl *access.Controller
	// 访问控制配置持久化
	accessSettingService *services.AccessSettingService
	// 授权配置与许可证记录
	licenseService *services.LicenseService

	// 客户端准入记录（以机器码为计数凭证）
	clientAccessService *services.ClientAccessService
	// 串行化客户端准入与注册，避免并发登录同时通过额度校验
	loginMu sync.Mutex

	// 登录与连接审计
	auditRecorder *audit.Recorder

	// 数据库连接
	db *gorm.DB

	// 用户服务
	userService *services.UserService

	// 用户 API 服务
	userAPIService *UserAPIService

	// 端口段服务
	portRangeService    *services.PortRangeService
	portRangeAPIService *PortRangeAPIService

	// 应用服务
	appService    *services.AppService
	appAPIService *AppAPIService

	// 项目服务
	projectService    *services.ProjectService
	projectAPIService *ProjectAPIService

	// 维护记录服务
	maintenanceRecordService    *services.MaintenanceRecordService
	maintenanceRecordAPIService *MaintenanceRecordAPIService

	// 端口绑定服务
	portBindingService *services.PortBindingService

	// 认证 API 服务
	authAPIService *AuthAPIService

	sshTunnelGateway *ssh.Gateway

	// Verifies authentication based on selected method
	authVerifier auth.Verifier

	tlsConfig *tls.Config

	cfg *v1.ServerConfig

	// service context
	ctx context.Context
	// call cancel to stop service
	cancel context.CancelFunc

	// Shell 会话管理
	shellSessions sync.Map // key: clientID+sessionID, value: *ShellSession

	// 下载任务管理
	downloadMu    sync.Mutex
	downloadTasks map[string]*DownloadTask

	// 服务端授权（全局限制客户端数与转发数）
	licenseMu      sync.Mutex
	licenseSetting *models.LicenseSetting
	activeLicense  *models.License

	// 机器别名缓存，避免频繁查询数据库
	machineAliasCache      map[string]string // machineCode -> alias
	machineAliasCacheMutex sync.RWMutex
	machineAliasCacheTime  time.Time
}

func NewService(cfg *v1.ServerConfig) (*Service, error) {
	// Reuse a persisted transport certificate when one was initialized at
	// install time; otherwise fall back to the in-memory random certificate.
	if cfg.Transport.TLS.CertFile == "" && cert.Exists(cert.DefaultTransportCert, cert.DefaultTransportKey) {
		cfg.Transport.TLS.CertFile = cert.DefaultTransportCert
		cfg.Transport.TLS.KeyFile = cert.DefaultTransportKey
	}

	tlsConfig, err := transport.NewServerTLSConfig(
		cfg.Transport.TLS.CertFile,
		cfg.Transport.TLS.KeyFile,
		cfg.Transport.TLS.TrustedCaFile)
	if err != nil {
		return nil, err
	}

	var webServer *httppkg.Server
	if cfg.WebServer.Port > 0 {
		// HTTPS is on by default: generate a self-signed certificate on first
		// start unless the operator explicitly disabled TLS.
		if !cfg.WebServer.DisableTLS {
			if cfg.WebServer.TLS == nil {
				cfg.WebServer.TLS = &v1.TLSConfig{}
			}
			if cfg.WebServer.TLS.CertFile == "" {
				cfg.WebServer.TLS.CertFile = cert.DefaultWebCert
			}
			if cfg.WebServer.TLS.KeyFile == "" {
				cfg.WebServer.TLS.KeyFile = cert.DefaultWebKey
			}
			hosts := []string{cfg.WebServer.Addr, cfg.BindAddr}
			if err := cert.EnsureSelfSigned(cfg.WebServer.TLS.CertFile, cfg.WebServer.TLS.KeyFile, hosts); err != nil {
				return nil, err
			}
		}
		ws, err := httppkg.NewServer(cfg.WebServer)
		if err != nil {
			return nil, err
		}
		webServer = ws

		modelmetrics.EnableMem()
		if cfg.EnablePrometheus {
			modelmetrics.EnablePrometheus()
		}
	}

	// 初始化数据库
	db, err := database.OpenSQLite("supnet.db")
	if err != nil {
		return nil, err
	}

	// 初始化数据库表和默认数据
	if err := database.InitDatabase(db); err != nil {
		return nil, err
	}

	// 创建用户服务
	userService := services.NewUserService(db)

	// 创建用户 API 服务
	userAPIService := NewUserAPIService(db, userService)

	// 创建端口段服务
	portRangeService := services.NewPortRangeService(db)
	portRangeAPIService := NewPortRangeAPIService(portRangeService)

	// 创建应用服务
	appService := services.NewAppService(db)
	appAPIService := NewAppAPIService(appService)

	// 创建项目服务
	projectService := services.NewProjectService(db)
	projectAPIService := NewProjectAPIService(projectService)

	// 创建维护记录服务
	maintenanceRecordService := services.NewMaintenanceRecordService(db)
	maintenanceRecordAPIService := NewMaintenanceRecordAPIService(maintenanceRecordService)

	// 创建端口绑定服务
	portBindingService := services.NewPortBindingService(db)

	// 审计记录器（全局默认，供代理数据面使用）
	var auditRecorder *audit.Recorder
	if !cfg.AuditDisabled {
		auditRecorder = audit.New(db)
		auditRecorder.MarkInterrupted()
		auditRecorder.SetDefault()
	}

	// 创建认证 API 服务
	authAPIService := NewAuthAPIService(userService, auditRecorder)

	// 初始化 JWT 密钥
	serverauth.InitJWT(cfg.WebServer.Password)

	accessSettingService := services.NewAccessSettingService(db)
	licenseService := services.NewLicenseService(db)
	clientAccessService := services.NewClientAccessService(db)

	// 访问控制配置优先使用数据库中的持久化值，首次启动时写入默认配置。
	accessCfg := cfg.AccessControl
	if saved, ok, loadErr := accessSettingService.Load(); loadErr != nil {
		return nil, loadErr
	} else if ok {
		accessCfg = saved
	} else if saveErr := accessSettingService.Save(accessCfg); saveErr != nil {
		return nil, saveErr
	}
	accessCtrl, err := access.New(accessCfg)
	if err != nil {
		return nil, err
	}

	svr := &Service{
		ctlManager:    NewControlManager(),
		pxyManager:    proxy.NewManager(),
		pluginManager: plugin.NewManager(),
		rc: &controller.ResourceController{
			VisitorManager: visitor.NewManager(),
			TCPPortManager: ports.NewManager("tcp", cfg.ProxyBindAddr, cfg.AllowPorts),
			UDPPortManager: ports.NewManager("udp", cfg.ProxyBindAddr, cfg.AllowPorts),
		},
		sshTunnelListener:           netpkg.NewInternalListener(),
		httpVhostRouter:             vhost.NewRouters(),
		authVerifier:                auth.NewAuthVerifier(cfg.Auth),
		webServer:                   webServer,
		accessCtrl:                  accessCtrl,
		accessSettingService:        accessSettingService,
		licenseService:              licenseService,
		clientAccessService:         clientAccessService,
		auditRecorder:               auditRecorder,
		tlsConfig:                   tlsConfig,
		cfg:                         cfg,
		ctx:                         context.Background(),
		db:                          db,
		userService:                 userService,
		userAPIService:              userAPIService,
		portRangeService:            portRangeService,
		portRangeAPIService:         portRangeAPIService,
		appService:                  appService,
		appAPIService:               appAPIService,
		projectService:              projectService,
		projectAPIService:           projectAPIService,
		maintenanceRecordService:    maintenanceRecordService,
		maintenanceRecordAPIService: maintenanceRecordAPIService,
		portBindingService:          portBindingService,
		authAPIService:              authAPIService,
		machineAliasCache:           make(map[string]string),
		downloadTasks:               make(map[string]*DownloadTask),
	}

	// 初始化机器别名缓存
	svr.refreshMachineAliasCache()
	if err := svr.applyLicenseConfig(cfg); err != nil {
		return nil, err
	}
	if err := svr.reloadLicense(); err != nil {
		return nil, err
	}
	if err := svr.loadLicenseFile(cfg.LicenseFile); err != nil {
		return nil, err
	}
	if webServer != nil {
		webServer.RouteRegister(svr.registerRouteHandlers)
	}

	// Create tcpmux httpconnect multiplexer.
	if cfg.TCPMuxHTTPConnectPort > 0 {
		var l net.Listener
		address := net.JoinHostPort(cfg.ProxyBindAddr, strconv.Itoa(cfg.TCPMuxHTTPConnectPort))
		l, err = net.Listen("tcp", address)
		if err != nil {
			return nil, fmt.Errorf("create server listener error, %v", err)
		}

		svr.rc.TCPMuxHTTPConnectMuxer, err = tcpmux.NewHTTPConnectTCPMuxer(l, cfg.TCPMuxPassthrough, vhostReadWriteTimeout)
		if err != nil {
			return nil, fmt.Errorf("create vhost tcpMuxer error, %v", err)
		}
		log.Infof("tcpmux httpconnect multiplexer listen on %s, passthough: %v", address, cfg.TCPMuxPassthrough)
	}

	// Init all plugins
	for _, p := range cfg.HTTPPlugins {
		svr.pluginManager.Register(plugin.NewHTTPPluginOptions(p))
		log.Infof("plugin [%s] has been registered", p.Name)
	}
	svr.rc.PluginManager = svr.pluginManager

	// Init group controller
	svr.rc.TCPGroupCtl = group.NewTCPGroupCtl(svr.rc.TCPPortManager)

	// Init HTTP group controller
	svr.rc.HTTPGroupCtl = group.NewHTTPGroupController(svr.httpVhostRouter)

	// Init TCP mux group controller
	svr.rc.TCPMuxGroupCtl = group.NewTCPMuxGroupCtl(svr.rc.TCPMuxHTTPConnectMuxer)

	// Init 404 not found page
	vhost.NotFoundPagePath = cfg.Custom404Page

	var (
		httpMuxOn  bool
		httpsMuxOn bool
	)
	if cfg.BindAddr == cfg.ProxyBindAddr {
		if cfg.BindPort == cfg.VhostHTTPPort {
			httpMuxOn = true
		}
		if cfg.BindPort == cfg.VhostHTTPSPort {
			httpsMuxOn = true
		}
	}

	// Listen for accepting connections from client.
	address := net.JoinHostPort(cfg.BindAddr, strconv.Itoa(cfg.BindPort))
	ln, err := net.Listen("tcp", address)
	if err != nil {
		return nil, fmt.Errorf("create server listener error, %v", err)
	}

	svr.muxer = mux.NewMux(ln)
	svr.muxer.SetKeepAlive(time.Duration(cfg.Transport.TCPKeepAlive) * time.Second)
	go func() {
		_ = svr.muxer.Serve()
	}()
	ln = svr.muxer.DefaultListener()

	svr.listener = ln
	log.Infof("supnets tcp listen on %s", address)

	// Listen for accepting connections from client using kcp protocol.
	if cfg.KCPBindPort > 0 {
		address := net.JoinHostPort(cfg.BindAddr, strconv.Itoa(cfg.KCPBindPort))
		svr.kcpListener, err = netpkg.ListenKcp(address)
		if err != nil {
			return nil, fmt.Errorf("listen on kcp udp address %s error: %v", address, err)
		}
		log.Infof("supnets kcp listen on udp %s", address)
	}

	if cfg.QUICBindPort > 0 {
		address := net.JoinHostPort(cfg.BindAddr, strconv.Itoa(cfg.QUICBindPort))
		quicTLSCfg := tlsConfig.Clone()
		quicTLSCfg.NextProtos = []string{"supnet"}
		svr.quicListener, err = quic.ListenAddr(address, quicTLSCfg, &quic.Config{
			MaxIdleTimeout:     time.Duration(cfg.Transport.QUIC.MaxIdleTimeout) * time.Second,
			MaxIncomingStreams: int64(cfg.Transport.QUIC.MaxIncomingStreams),
			KeepAlivePeriod:    time.Duration(cfg.Transport.QUIC.KeepalivePeriod) * time.Second,
		})
		if err != nil {
			return nil, fmt.Errorf("listen on quic udp address %s error: %v", address, err)
		}
		log.Infof("supnets quic listen on %s", address)
	}

	if cfg.SSHTunnelGateway.BindPort > 0 {
		sshGateway, err := ssh.NewGateway(cfg.SSHTunnelGateway, cfg.ProxyBindAddr, svr.sshTunnelListener)
		if err != nil {
			return nil, fmt.Errorf("create ssh gateway error: %v", err)
		}
		svr.sshTunnelGateway = sshGateway
		log.Infof("supnets sshTunnelGateway listen on port %d", cfg.SSHTunnelGateway.BindPort)
	}

	// Listen for accepting connections from client using websocket protocol.
	websocketPrefix := []byte("GET " + netpkg.FrpWebsocketPath)
	websocketLn := svr.muxer.Listen(0, uint32(len(websocketPrefix)), func(data []byte) bool {
		return bytes.Equal(data, websocketPrefix)
	})
	svr.websocketListener = netpkg.NewWebsocketListener(websocketLn)

	// Create http vhost muxer.
	if cfg.VhostHTTPPort > 0 {
		rp := vhost.NewHTTPReverseProxy(vhost.HTTPReverseProxyOptions{
			ResponseHeaderTimeoutS: cfg.VhostHTTPTimeout,
		}, svr.httpVhostRouter)
		svr.rc.HTTPReverseProxy = rp

		address := net.JoinHostPort(cfg.ProxyBindAddr, strconv.Itoa(cfg.VhostHTTPPort))
		server := &http.Server{
			Addr:              address,
			Handler:           rp,
			ReadHeaderTimeout: 60 * time.Second,
		}
		var l net.Listener
		if httpMuxOn {
			l = svr.muxer.ListenHTTP(1)
		} else {
			l, err = net.Listen("tcp", address)
			if err != nil {
				return nil, fmt.Errorf("create vhost http listener error, %v", err)
			}
		}
		go func() {
			_ = server.Serve(l)
		}()
		log.Infof("http service listen on %s", address)
	}

	// Create https vhost muxer.
	if cfg.VhostHTTPSPort > 0 {
		var l net.Listener
		if httpsMuxOn {
			l = svr.muxer.ListenHTTPS(1)
		} else {
			address := net.JoinHostPort(cfg.ProxyBindAddr, strconv.Itoa(cfg.VhostHTTPSPort))
			l, err = net.Listen("tcp", address)
			if err != nil {
				return nil, fmt.Errorf("create server listener error, %v", err)
			}
			log.Infof("https service listen on %s", address)
		}

		svr.rc.VhostHTTPSMuxer, err = vhost.NewHTTPSMuxer(l, vhostReadWriteTimeout)
		if err != nil {
			return nil, fmt.Errorf("create vhost httpsMuxer error, %v", err)
		}
	}

	// supnet tls listener
	svr.tlsListener = svr.muxer.Listen(2, 1, func(data []byte) bool {
		// tls first byte can be 0x16 only when vhost https port is not same with bind port
		return int(data[0]) == netpkg.FRPTLSHeadByte || int(data[0]) == 0x16
	})

	// Create nat hole controller.
	nc, err := nathole.NewController(time.Duration(cfg.NatHoleAnalysisDataReserveHours) * time.Hour)
	if err != nil {
		return nil, fmt.Errorf("create nat hole controller error, %v", err)
	}
	svr.rc.NatHoleController = nc
	return svr, nil
}

// idleReaperWorker periodically reclaims the ports of proxies that have had no
// user connection for longer than ProxyIdleTimeout.
func (svr *Service) idleReaperWorker(ctx context.Context) {
	timeout := time.Duration(svr.cfg.ProxyIdleTimeout) * time.Second
	if timeout <= 0 {
		return
	}
	ticker := time.NewTicker(30 * time.Second)
	defer ticker.Stop()
	for {
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
			for name, pxy := range svr.pxyManager.GetPxys() {
				if pxy.GetUsedPortsNum() <= 0 || !pxy.IsIdle(timeout) {
					continue
				}
				var runID string
				if lm := pxy.GetLoginMsg(); lm != nil {
					runID = lm.RunID
				}
				ctl, ok := svr.ctlManager.GetByID(runID)
				if !ok {
					continue
				}
				if err := ctl.CloseProxy(&msg.CloseProxy{ProxyName: name}); err != nil {
					log.Warnf("reclaim idle proxy [%s] failed: %v", name, err)
					continue
				}
				log.Infof("reclaimed idle proxy [%s] after %s without user connections", name, timeout)
			}
		}
	}
}

// applyLicenseConfig lets a deployment pin the issuer public key from config
// instead of the value seeded in the database. This is the recommended way for
// vendors to ship supnets with their own signing key.
func (svr *Service) applyLicenseConfig(cfg *v1.ServerConfig) error {
	if svr.licenseService == nil || cfg == nil {
		return nil
	}
	publicKey := strings.TrimSpace(cfg.LicensePublicKey)
	keyID := strings.TrimSpace(cfg.LicenseKeyID)
	if publicKey == "" && keyID == "" && !cfg.LicenseRequire {
		return nil
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		return err
	}
	if setting == nil {
		setting = &models.LicenseSetting{Key: "default", Enabled: true}
	}
	changed := false
	if publicKey != "" && setting.TrustedPublicKey != publicKey {
		setting.TrustedPublicKey = publicKey
		changed = true
	}
	if keyID != "" && setting.TrustedKeyID != keyID {
		setting.TrustedKeyID = keyID
		changed = true
	}
	if cfg.LicenseRequire && !setting.RequireLicense {
		setting.RequireLicense = true
		changed = true
	}
	if !changed {
		return nil
	}
	return svr.licenseService.SaveSetting(setting)
}

// reloadLicense refreshes the cached server license from the database.
func (svr *Service) reloadLicense() error {
	if svr.licenseService == nil {
		return nil
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		return err
	}
	var active *models.License
	if setting != nil && setting.Enabled && setting.ActiveLicenseID != "" {
		l, getErr := svr.licenseService.Get(setting.ActiveLicenseID)
		if getErr != nil {
			return getErr
		}
		if l != nil && l.IsValid(time.Now().Unix()) && licenseMatchesMachine(l) {
			active = l
		}
	}
	svr.licenseMu.Lock()
	svr.licenseSetting = setting
	svr.activeLicense = active
	svr.licenseMu.Unlock()
	return nil
}

// licenseMatchesMachine reports whether a persisted license is bound to this
// host. Unbound licenses (empty machine code) are accepted.
func licenseMatchesMachine(l *models.License) bool {
	if l == nil || l.MachineCode == "" {
		return true
	}
	return strings.EqualFold(strings.TrimSpace(l.MachineCode), machine.GenerateServerMachineCode())
}

func (svr *Service) licenseSnapshot() (*models.LicenseSetting, *models.License) {
	svr.licenseMu.Lock()
	defer svr.licenseMu.Unlock()
	return svr.licenseSetting, svr.activeLicense
}

// effectiveLicenseLimits returns the enforced client and proxy quotas together
// with whether the license configuration is enabled. A deployment without an
// imported authorization falls back to the product defaults (20 clients and
// 100 proxies) instead of being unlimited.
func (svr *Service) effectiveLicenseLimits() (maxClients, maxProxies int, requireLicense, enabled bool) {
	setting, active := svr.licenseSnapshot()
	if setting == nil {
		return models.DefaultMaxClients, models.DefaultMaxProxies, false, true
	}
	if !setting.Enabled {
		return 0, 0, false, false
	}
	enabled = true
	requireLicense = setting.RequireLicense
	if active != nil {
		maxClients = active.MaxClients
		maxProxies = active.MaxProxies
	}
	if maxClients <= 0 {
		maxClients = setting.MaxClientsDefault
	}
	if maxProxies <= 0 {
		maxProxies = setting.MaxProxiesDefault
	}
	if maxClients <= 0 {
		maxClients = models.DefaultMaxClients
	}
	if maxProxies <= 0 {
		maxProxies = models.DefaultMaxProxies
	}
	return
}

// proxyLimitExceeded reports an error when the server does not allow another
// proxy/port forward. Re-registering an existing proxy name is not a new
// forward and is allowed through (it will be rejected by the duplicate name
// check if applicable).
func (svr *Service) proxyLimitExceeded(name string) error {
	maxProxies, _, requireLicense, enabled := svr.effectiveLicenseLimits()
	if !enabled {
		return nil
	}
	if requireLicense {
		if _, active := svr.licenseSnapshot(); active == nil {
			return fmt.Errorf("server license is required but not active")
		}
	}
	if name != "" && svr.pxyManager.Exist(name) {
		return nil
	}
	if maxProxies > 0 && svr.pxyManager.Count() >= maxProxies {
		return fmt.Errorf("server allows at most %d proxies", maxProxies)
	}
	return nil
}

// loadLicenseFile verifies a .sigil file, stores it and marks it active.
func (svr *Service) loadLicenseFile(path string) error {
	if path == "" || svr.licenseService == nil {
		return nil
	}
	data, err := os.ReadFile(path)
	if err != nil {
		return fmt.Errorf("read license file: %w", err)
	}
	setting, err := svr.licenseService.GetSetting()
	if err != nil {
		return err
	}
	if setting == nil || setting.TrustedPublicKey == "" {
		return fmt.Errorf("trusted issuer public key is not configured")
	}
	info, err := license.VerifyBytes(data, setting.TrustedPublicKey)
	if err != nil {
		return fmt.Errorf("verify license: %w", err)
	}
	if info.Product != "" && !strings.EqualFold(info.Product, "supnet") {
		return fmt.Errorf("license product %q is not supnet", info.Product)
	}
	if len(info.Modules) > 0 && !containsFold(info.Modules, "supnet") {
		return fmt.Errorf("license does not include the supnet module")
	}
	if err := checkLicenseMachine(info); err != nil {
		return err
	}
	l := &models.License{
		ID:          info.LicenseID,
		Product:     info.Product,
		Modules:     strings.Join(info.Modules, ","),
		MaxClients:  info.MaxClients,
		MaxProxies:  info.MaxProxies,
		NotBefore:   info.NotBefore,
		ExpiresAt:   info.ExpiresAt,
		MachineCode: info.MachineCode,
		Status:      1,
	}
	if err := svr.licenseService.Upsert(l); err != nil {
		return err
	}
	setting.ActiveLicenseID = l.ID
	if err := svr.licenseService.SaveSetting(setting); err != nil {
		return err
	}
	return svr.reloadLicense()
}

// BroadcastProxyConfig sends proxy config to all connected clients
func (svr *Service) BroadcastProxyConfig(syncMsg *msg.ProxyConfigSync) {
	ctls := svr.ctlManager.GetAllControls()
	for _, ctl := range ctls {
		_ = ctl.SendProxyConfigToClient(syncMsg)
	}
}

// SendProxyConfigToClient sends proxy config to a specific client
func (svr *Service) SendProxyConfigToClient(runID string, syncMsg *msg.ProxyConfigSync) error {
	return svr.ctlManager.SendProxyConfigToClient(runID, syncMsg)
}

func (svr *Service) Run(ctx context.Context) {
	ctx, cancel := context.WithCancel(ctx)
	svr.ctx = ctx
	svr.cancel = cancel

	// run dashboard web server.
	if svr.webServer != nil {
		go func() {
			log.Infof("dashboard listen on %s", svr.webServer.Address())
			if err := svr.webServer.Run(); err != nil {
				log.Warnf("dashboard server exit with error: %v", err)
			}
		}()
	}

	go svr.idleReaperWorker(ctx)

	go svr.HandleListener(svr.sshTunnelListener, true)

	if svr.kcpListener != nil {
		go svr.HandleListener(svr.kcpListener, false)
	}
	if svr.quicListener != nil {
		go svr.HandleQUICListener(svr.quicListener)
	}
	go svr.HandleListener(svr.websocketListener, false)
	go svr.HandleListener(svr.tlsListener, false)

	if svr.rc.NatHoleController != nil {
		go svr.rc.NatHoleController.CleanWorker(svr.ctx)
	}

	if svr.sshTunnelGateway != nil {
		go svr.sshTunnelGateway.Run()
	}

	svr.HandleListener(svr.listener, false)

	<-svr.ctx.Done()
	// service context may not be canceled by svr.Close(), we should call it here to release resources
	if svr.listener != nil {
		svr.Close()
	}
}

func (svr *Service) Close() error {
	if svr.kcpListener != nil {
		svr.kcpListener.Close()
		svr.kcpListener = nil
	}
	if svr.quicListener != nil {
		svr.quicListener.Close()
		svr.quicListener = nil
	}
	if svr.websocketListener != nil {
		svr.websocketListener.Close()
		svr.websocketListener = nil
	}
	if svr.tlsListener != nil {
		svr.tlsListener.Close()
		svr.tlsConfig = nil
	}
	if svr.listener != nil {
		svr.listener.Close()
		svr.listener = nil
	}
	svr.ctlManager.Close()
	if svr.auditRecorder != nil {
		svr.auditRecorder.Flush()
	}
	if svr.cancel != nil {
		svr.cancel()
	}
	return nil
}

func (svr *Service) handleConnection(ctx context.Context, conn net.Conn, internal bool) {
	xl := xlog.FromContextSafe(ctx)

	var (
		rawMsg msg.Message
		err    error
	)

	_ = conn.SetReadDeadline(time.Now().Add(connReadTimeout))
	if rawMsg, err = msg.ReadMsg(conn); err != nil {
		log.Tracef("Failed to read message: %v", err)
		conn.Close()
		return
	}
	_ = conn.SetReadDeadline(time.Time{})
	// TODO 流量处理入口
	switch m := rawMsg.(type) {
	case *msg.Login:
		if svr.accessCtrl != nil {
			remoteAddr := conn.RemoteAddr().String()
			if ok, reason := svr.accessCtrl.Allowed(remoteAddr); !ok {
				xl.Warnf("reject client %s: %s", remoteAddr, reason)
				svr.observeClient(m, remoteAddr)
				svr.recordClientAccessDenied(m, remoteAddr, models.AuditAccessCategoryIP, reason)
				_ = msg.WriteMsg(conn, &msg.LoginResp{
					Version: version.Full(),
					Error:   "access denied: " + reason,
				})
				conn.Close()
				return
			}
		}
		// server plugin hook
		content := &plugin.LoginContent{
			Login:         *m,
			ClientAddress: conn.RemoteAddr().String(),
		}
		retContent, err := svr.pluginManager.Login(content)
		if err == nil {
			m = &retContent.Login
			err = svr.RegisterControl(conn, m, internal)
		}

		// If login failed, send error message there.
		// Otherwise send success message in control's work goroutine.
		if err != nil {
			xl.Warnf("register control error: %v", err)
			_ = msg.WriteMsg(conn, &msg.LoginResp{
				Version: version.Full(),
				Error:   util.GenerateResponseErrorString("register control error", err, lo.FromPtr(svr.cfg.DetailedErrorsToClient)),
			})
			conn.Close()
		}
	case *msg.NewWorkConn:
		if err := svr.RegisterWorkConn(conn, m); err != nil {
			conn.Close()
		}
	case *msg.NewVisitorConn:
		if err = svr.RegisterVisitorConn(conn, m); err != nil {
			xl.Warnf("register visitor conn error: %v", err)
			_ = msg.WriteMsg(conn, &msg.NewVisitorConnResp{
				ProxyName: m.ProxyName,
				Error:     util.GenerateResponseErrorString("register visitor conn error", err, lo.FromPtr(svr.cfg.DetailedErrorsToClient)),
			})
			conn.Close()
		} else {
			_ = msg.WriteMsg(conn, &msg.NewVisitorConnResp{
				ProxyName: m.ProxyName,
				Error:     "",
			})
		}
	case *msg.CmdGeterReq:
		{
			err = msg.WriteMsg(conn, &msg.CmdGeterRsp{
				Status: true,
			})
		}
	default:
		log.Warnf("Error message type for the new connection [%s]", conn.RemoteAddr().String())
		conn.Close()
	}
}

// HandleListener accepts connections from client and call handleConnection to handle them.
// If internal is true, it means that this listener is used for internal communication like ssh tunnel gateway.
// TODO(fatedier): Pass some parameters of listener/connection through context to avoid passing too many parameters.
func (svr *Service) HandleListener(l net.Listener, internal bool) {
	// Listen for incoming connections from client.
	for {
		c, err := l.Accept()
		if err != nil {
			log.Warnf("Listener for incoming connections from client closed")
			return
		}
		// inject xlog object into net.Conn context
		xl := xlog.New()
		ctx := context.Background()

		c = netpkg.NewContextConn(xlog.NewContext(ctx, xl), c)

		if !internal {
			log.Tracef("start check TLS connection...")
			originConn := c
			forceTLS := svr.cfg.Transport.TLS.Force
			var isTLS, custom bool
			c, isTLS, custom, err = netpkg.CheckAndEnableTLSServerConnWithTimeout(c, svr.tlsConfig, forceTLS, connReadTimeout)
			if err != nil {
				log.Warnf("CheckAndEnableTLSServerConnWithTimeout error: %v", err)
				originConn.Close()
				continue
			}
			log.Tracef("check TLS connection success, isTLS: %v custom: %v internal: %v", isTLS, custom, internal)
		}

		if !internal && lo.FromPtr(svr.cfg.Transport.SM.Enable) {
			secret := svr.cfg.Transport.SM.Secret
			if secret == "" {
				secret = svr.cfg.Auth.Token
			}
			secured, serr := sm.Server(c, []byte(secret), true)
			if serr != nil {
				log.Warnf("SM handshake error from %s: %v", c.RemoteAddr().String(), serr)
				c.Close()
				continue
			}
			c = secured
		}

		// Start a new goroutine to handle connection.
		go func(ctx context.Context, supnetconn net.Conn) {
			if lo.FromPtr(svr.cfg.Transport.TCPMux) && !internal {
				fmuxCfg := fmux.DefaultConfig()
				fmuxCfg.KeepAliveInterval = time.Duration(svr.cfg.Transport.TCPMuxKeepaliveInterval) * time.Second
				fmuxCfg.LogOutput = io.Discard
				fmuxCfg.MaxStreamWindowSize = 6 * 1024 * 1024
				session, err := fmux.Server(supnetconn, fmuxCfg)
				if err != nil {
					log.Warnf("Failed to create mux connection: %v", err)
					supnetconn.Close()
					return
				}

				for {
					stream, err := session.AcceptStream()
					if err != nil {
						log.Debugf("Accept new mux stream error: %v", err)
						session.Close()
						return
					}
					go svr.handleConnection(ctx, stream, internal)
				}
			} else {
				svr.handleConnection(ctx, supnetconn, internal)
			}
		}(ctx, c)
	}
}

func (svr *Service) HandleQUICListener(l *quic.Listener) {
	// Listen for incoming connections from client.
	for {
		c, err := l.Accept(context.Background())
		if err != nil {
			log.Warnf("QUICListener for incoming connections from client closed")
			return
		}
		// Start a new goroutine to handle connection.
		go func(ctx context.Context, supnetconn quic.Connection) {
			for {
				stream, err := supnetconn.AcceptStream(context.Background())
				if err != nil {
					log.Debugf("Accept new quic mux stream error: %v", err)
					_ = supnetconn.CloseWithError(0, "")
					return
				}
				conn := netpkg.QuicStreamToNetConn(stream, supnetconn)
				if lo.FromPtr(svr.cfg.Transport.SM.Enable) {
					secret := svr.cfg.Transport.SM.Secret
					if secret == "" {
						secret = svr.cfg.Auth.Token
					}
					secured, serr := sm.Server(conn, []byte(secret), true)
					if serr != nil {
						log.Warnf("SM handshake error on QUIC stream: %v", serr)
						conn.Close()
						continue
					}
					conn = secured
				}
				go svr.handleConnection(ctx, conn, false)
			}
		}(context.Background(), c)
	}
}

func (svr *Service) RegisterControl(ctlConn net.Conn, loginMsg *msg.Login, internal bool) error {
	// If client's RunID is empty, it's a new client, we just create a new controller.
	// Otherwise, we check if there is one controller has the same run id. If so, we release previous controller and start new one.
	var err error
	if loginMsg.RunID == "" {
		loginMsg.RunID, err = util.RandID()
		if err != nil {
			return err
		}
	}
	// TODO 登录处理
	ctx := netpkg.NewContextFromConn(ctlConn)
	xl := xlog.FromContextSafe(ctx)
	xl.AppendPrefix(loginMsg.RunID)
	ctx = xlog.NewContext(ctx, xl)
	xl.Infof("client login info: ip [%s] version [%s] hostname [%s] os [%s] arch [%s]",
		ctlConn.RemoteAddr().String(), loginMsg.Version, loginMsg.Hostname, loginMsg.Os, loginMsg.Arch)

	// Check auth.
	authVerifier := svr.authVerifier
	if internal && loginMsg.ClientSpec.AlwaysAuthPass {
		authVerifier = auth.AlwaysPassVerifier
	}
	if err := authVerifier.VerifyLogin(loginMsg); err != nil {
		return err
	}

	// Serialize admission and registration so concurrent logins cannot both
	// pass the quota check and exceed the limit.
	svr.loginMu.Lock()
	if !internal {
		remoteAddr := ctlConn.RemoteAddr().String()
		if _, admissionErr := svr.admitClient(loginMsg, remoteAddr); admissionErr != nil {
			svr.loginMu.Unlock()
			svr.recordClientAccessDenied(loginMsg, remoteAddr, clientAdmissionCategory(admissionErr), admissionErr.Error())
			xl.Warnf("reject client %s: %v", remoteAddr, admissionErr)
			return admissionErr
		}
	}

	// TODO(fatedier): use SessionContext
	ctl, err := NewControl(ctx, svr.rc, svr.pxyManager, svr.pluginManager, authVerifier, ctlConn, !internal, loginMsg, svr.cfg, svr)
	if err != nil {
		svr.loginMu.Unlock()
		xl.Warnf("create new controller error: %v", err)
		// don't return detailed errors to client
		return fmt.Errorf("unexpected error when creating new controller")
	}
	oldCtl := svr.ctlManager.Add(loginMsg.RunID, ctl)
	svr.loginMu.Unlock()
	if oldCtl != nil {
		oldCtl.WaitClosed()
	}

	ctl.Start()

	// for statistics
	metrics.Server.NewClient()

	go func() {
		// block until control closed
		ctl.WaitClosed()
		svr.ctlManager.Del(loginMsg.RunID, ctl)
	}()
	return nil
}

// RegisterWorkConn register a new work connection to control and proxies need it.
func (svr *Service) RegisterWorkConn(workConn net.Conn, newMsg *msg.NewWorkConn) error {
	xl := netpkg.NewLogFromConn(workConn)
	ctl, exist := svr.ctlManager.GetByID(newMsg.RunID)
	if !exist {
		xl.Warnf("No client control found for run id [%s]", newMsg.RunID)
		return fmt.Errorf("no client control found for run id [%s]", newMsg.RunID)
	}
	// server plugin hook
	content := &plugin.NewWorkConnContent{
		User: plugin.UserInfo{
			User:  ctl.loginMsg.User,
			Metas: ctl.loginMsg.Metas,
			RunID: ctl.loginMsg.RunID,
		},
		NewWorkConn: *newMsg,
	}
	retContent, err := svr.pluginManager.NewWorkConn(content)
	if err == nil {
		newMsg = &retContent.NewWorkConn
		// Check auth.
		err = ctl.authVerifier.VerifyNewWorkConn(newMsg)
	}
	if err != nil {
		xl.Warnf("invalid NewWorkConn with run id [%s]", newMsg.RunID)
		_ = msg.WriteMsg(workConn, &msg.StartWorkConn{
			Error: util.GenerateResponseErrorString("invalid NewWorkConn", err, lo.FromPtr(svr.cfg.DetailedErrorsToClient)),
		})
		return fmt.Errorf("invalid NewWorkConn with run id [%s]", newMsg.RunID)
	}
	return ctl.RegisterWorkConn(workConn)
}

func (svr *Service) RegisterVisitorConn(visitorConn net.Conn, newMsg *msg.NewVisitorConn) error {
	visitorUser := ""
	// TODO(deprecation): Compatible with old versions, can be without runID, user is empty. In later versions, it will be mandatory to include runID.
	// If runID is required, it is not compatible with versions prior to v0.50.0.
	if newMsg.RunID != "" {
		ctl, exist := svr.ctlManager.GetByID(newMsg.RunID)
		if !exist {
			return fmt.Errorf("no client control found for run id [%s]", newMsg.RunID)
		}
		visitorUser = ctl.loginMsg.User
	}
	return svr.rc.VisitorManager.NewConn(newMsg.ProxyName, visitorConn, newMsg.Timestamp, newMsg.SignKey,
		newMsg.UseEncryption, newMsg.UseCompression, visitorUser)
}

// refreshMachineAliasCache 刷新机器别名缓存
func (svr *Service) refreshMachineAliasCache() {
	if svr.db == nil {
		return
	}

	machineAliasService := services.NewMachineAliasService(svr.db)
	aliasMap, err := machineAliasService.GetAliasMap()
	if err != nil {
		log.Warnf("failed to refresh machine alias cache: %v", err)
		return
	}

	svr.machineAliasCacheMutex.Lock()
	svr.machineAliasCache = aliasMap
	svr.machineAliasCacheTime = time.Now()
	svr.machineAliasCacheMutex.Unlock()

	log.Debugf("refreshed machine alias cache, %d entries", len(aliasMap))
}

// getMachineAlias 从缓存获取机器别名，缓存过期时自动刷新
func (svr *Service) getMachineAlias(machineCode string) string {
	if machineCode == "" {
		return ""
	}

	svr.machineAliasCacheMutex.RLock()
	// 如果缓存超过1分钟，需要刷新
	needRefresh := time.Since(svr.machineAliasCacheTime) > time.Minute
	alias := svr.machineAliasCache[machineCode]
	svr.machineAliasCacheMutex.RUnlock()

	// 异步刷新缓存，不阻塞当前请求
	if needRefresh {
		go svr.refreshMachineAliasCache()
	}

	return alias
}

// getBatchMachineAliases 批量获取机器别名（用于客户端列表）
func (svr *Service) getBatchMachineAliases(machineCodes []string) map[string]string {
	if len(machineCodes) == 0 {
		return make(map[string]string)
	}

	svr.machineAliasCacheMutex.RLock()
	needRefresh := time.Since(svr.machineAliasCacheTime) > time.Minute
	result := make(map[string]string, len(machineCodes))
	for _, code := range machineCodes {
		if alias, ok := svr.machineAliasCache[code]; ok {
			result[code] = alias
		}
	}
	svr.machineAliasCacheMutex.RUnlock()

	// 异步刷新缓存
	if needRefresh {
		go svr.refreshMachineAliasCache()
	}

	return result
}
