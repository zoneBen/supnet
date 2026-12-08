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

package client

import (
	"context"
	"fmt"
	"io"
	"net"
	"os"
	"os/exec"
	"runtime"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/creack/pty"
	"golang.org/x/text/encoding/simplifiedchinese"
	"golang.org/x/text/transform"

	"supnet/client/download"
	"supnet/client/proxy"
	"supnet/client/visitor"
	"supnet/pkg/auth"
	v1 "supnet/pkg/config/v1"
	"supnet/pkg/msg"
	"supnet/pkg/transport"
	"supnet/pkg/util/machine"
	netpkg "supnet/pkg/util/net"
	"supnet/pkg/util/wait"
	"supnet/pkg/util/xlog"
)

type SessionContext struct {
	Common        *v1.ClientCommonConfig
	RunID         string
	Conn          net.Conn
	ConnEncrypted bool
	AuthSetter    auth.Setter
	Connector     Connector
}

type ShellSession struct {
	sessionID string
	cmd       *exec.Cmd
	ptmx      *os.File
	ptmxLock  sync.Mutex

	// Windows 特定的字段
	stdin  io.WriteCloser
	stdout io.ReadCloser
	stderr io.ReadCloser
	isPTY  bool // 是否使用PTY（Unix）或管道（Windows）
}

type Control struct {
	ctx            context.Context
	xl             *xlog.Logger
	sessionCtx     *SessionContext
	pm             *proxy.Manager
	vm             *visitor.Manager
	doneCh         chan struct{}
	lastPong       atomic.Value
	msgTransporter transport.MessageTransporter
	msgDispatcher  *msg.Dispatcher
	shellSessions  sync.Map // map[string]*ShellSession
}

func NewControl(ctx context.Context, sessionCtx *SessionContext) (*Control, error) {
	ctl := &Control{
		ctx:        ctx,
		xl:         xlog.FromContextSafe(ctx),
		sessionCtx: sessionCtx,
		doneCh:     make(chan struct{}),
	}
	ctl.lastPong.Store(time.Now())

	if sessionCtx.ConnEncrypted {
		cryptoRW, err := netpkg.NewCryptoReadWriter(sessionCtx.Conn, []byte(sessionCtx.Common.Auth.Token))
		if err != nil {
			return nil, err
		}
		ctl.msgDispatcher = msg.NewDispatcher(cryptoRW)
	} else {
		ctl.msgDispatcher = msg.NewDispatcher(sessionCtx.Conn)
	}
	ctl.registerMsgHandlers()
	ctl.msgTransporter = transport.NewMessageTransporter(ctl.msgDispatcher.SendChannel())

	ctl.pm = proxy.NewManager(ctl.ctx, sessionCtx.Common, ctl.msgTransporter)
	ctl.vm = visitor.NewManager(ctl.ctx, sessionCtx.RunID, sessionCtx.Common, ctl.connectServer, ctl.msgTransporter)
	return ctl, nil
}

func (ctl *Control) Run(proxyCfgs []v1.ProxyConfigurer, visitorCfgs []v1.VisitorConfigurer) {
	go ctl.worker()
	ctl.pm.UpdateAll(proxyCfgs)
	ctl.vm.UpdateAll(visitorCfgs)
}

func (ctl *Control) SetInWorkConnCallback(cb func(*v1.ProxyBaseConfig, net.Conn, *msg.StartWorkConn) bool) {
	ctl.pm.SetInWorkConnCallback(cb)
}

func (ctl *Control) handleReqWorkConn(_ msg.Message) {
	xl := ctl.xl
	workConn, err := ctl.connectServer()
	if err != nil {
		xl.Warnf("start new connection to server error: %v", err)
		return
	}

	m := &msg.NewWorkConn{
		RunID: ctl.sessionCtx.RunID,
	}
	if err = ctl.sessionCtx.AuthSetter.SetNewWorkConn(m); err != nil {
		xl.Warnf("error during NewWorkConn authentication: %v", err)
		workConn.Close()
		return
	}
	if err = msg.WriteMsg(workConn, m); err != nil {
		xl.Warnf("work connection write to server error: %v", err)
		workConn.Close()
		return
	}

	var startMsg msg.StartWorkConn
	if err = msg.ReadMsgInto(workConn, &startMsg); err != nil {
		xl.Tracef("work connection closed before response StartWorkConn message: %v", err)
		workConn.Close()
		return
	}
	if startMsg.Error != "" {
		xl.Errorf("StartWorkConn contains error: %s", startMsg.Error)
		workConn.Close()
		return
	}

	ctl.pm.HandleWorkConn(startMsg.ProxyName, workConn, &startMsg)
}

func (ctl *Control) handleNewProxyResp(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.NewProxyResp)
	err := ctl.pm.StartProxy(inMsg.ProxyName, inMsg.RemoteAddr, inMsg.Error)
	if err != nil {
		xl.Warnf("[%s] start error: %v", inMsg.ProxyName, err)
	} else {
		xl.Infof("[%s] start proxy success", inMsg.ProxyName)
	}
}

func (ctl *Control) handleNatHoleResp(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.NatHoleResp)

	ok := ctl.msgTransporter.DispatchWithType(inMsg, msg.TypeNameNatHoleResp, inMsg.TransactionID)
	if !ok {
		xl.Tracef("dispatch NatHoleResp message to related proxy error")
	}
}

func (ctl *Control) handlePong(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.Pong)

	if inMsg.Error != "" {
		xl.Errorf("Pong message contains error: %s", inMsg.Error)
		ctl.closeSession()
		return
	}
	ctl.lastPong.Store(time.Now())
	xl.Debugf("receive heartbeat from server")
}

func (ctl *Control) handleProxyConfigSync(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ProxyConfigSync)
	xl.Infof("receive proxy config sync, operation: %s", inMsg.Operation)

	switch inMsg.Operation {
	case "add", "update":
		for _, pxyMsg := range inMsg.Proxies {
			cfg := v1.NewProxyConfigurerByType(v1.ProxyType(pxyMsg.ProxyType))
			if cfg == nil {
				xl.Errorf("unsupported proxy type: %s", pxyMsg.ProxyType)
				continue
			}
			cfg.UnmarshalFromMsg(&pxyMsg)

			// update: remove first if exists
			if inMsg.Operation == "update" {
				_ = ctl.pm.RemoveProxy(cfg.GetBaseConfig().Name)
			}

			if err := ctl.pm.AddProxy(cfg); err != nil {
				xl.Errorf("failed to add proxy [%s]: %v", cfg.GetBaseConfig().Name, err)
			}
		}
	case "delete":
		for _, name := range inMsg.DeleteNames {
			if err := ctl.pm.RemoveProxy(name); err != nil {
				xl.Errorf("failed to remove proxy [%s]: %v", name, err)
			}
		}
	default:
		xl.Warnf("unknown proxy config sync operation: %s", inMsg.Operation)
	}
}

func (ctl *Control) closeSession() {
	ctl.sessionCtx.Conn.Close()
	ctl.sessionCtx.Connector.Close()
}

func (ctl *Control) Close() error {
	return ctl.GracefulClose(0)
}

func (ctl *Control) GracefulClose(d time.Duration) error {
	ctl.pm.Close()
	ctl.vm.Close()

	time.Sleep(d)
	ctl.closeSession()
	return nil
}

func (ctl *Control) Done() <-chan struct{} {
	return ctl.doneCh
}

func (ctl *Control) LastPong() time.Time {
	return ctl.lastPong.Load().(time.Time)
}

func (ctl *Control) RunID() string {
	return ctl.sessionCtx.RunID
}

func (ctl *Control) connectServer() (net.Conn, error) {
	return ctl.sessionCtx.Connector.Connect()
}

func (ctl *Control) handleShellExecReq(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellExecReq)
	xl.Infof("收到 Shell 执行请求: command=%s, args=%v, sessionID=%s", inMsg.Command, inMsg.Args, inMsg.SessionID)

	// 使用服务器发送的sessionID
	sessionID := inMsg.SessionID
	if sessionID == "" {
		sessionID = fmt.Sprintf("%s_%d", ctl.sessionCtx.RunID, time.Now().UnixNano())
	}

	go func() {
		var cmd *exec.Cmd
		var ptmx *os.File
		var err error
		var shellSession *ShellSession

		// 检测操作系统，为Windows提供特殊处理
		if isWindows() {
			// 处理Windows命令
			if inMsg.Command == "bash" || inMsg.Command == "sh" {
				xl.Warnf("Windows 平台不支持 %s，将使用 cmd.exe", inMsg.Command)
				cmd = exec.Command("cmd.exe")
			} else if inMsg.Command == "powershell" || inMsg.Command == "pwsh" {
				cmd = exec.Command(inMsg.Command, inMsg.Args...)
			} else {
				cmd = exec.Command("cmd.exe", "/c", fmt.Sprintf("%s %s", inMsg.Command, strings.Join(inMsg.Args, " ")))
			}

			// 设置UTF-8编码
			if cmd.Env == nil {
				cmd.Env = os.Environ()
			}
			cmd.Env = append(cmd.Env, "PYTHONIOENCODING=utf-8")
			cmd.Env = append(cmd.Env, "LC_ALL=C.UTF-8")
			cmd.Env = append(cmd.Env, "LANG=C.UTF-8")

			// 创建管道用于输入输出
			stdin, err := cmd.StdinPipe()
			if err != nil {
				xl.Errorf("创建标准输入管道失败: %v", err)
				resp := &msg.ShellExecResp{
					Success:   false,
					Error:     err.Error(),
					SessionID: sessionID,
				}
				_ = ctl.msgDispatcher.Send(resp)
				return
			}
			stdout, err := cmd.StdoutPipe()
			if err != nil {
				xl.Errorf("创建标准输出管道失败: %v", err)
				_ = ctl.msgDispatcher.Send(&msg.ShellExecResp{
					Success:   false,
					Error:     err.Error(),
					SessionID: sessionID,
				})
				return
			}
			stderr, err := cmd.StderrPipe()
			if err != nil {
				xl.Errorf("创建标准错误管道失败: %v", err)
				_ = ctl.msgDispatcher.Send(&msg.ShellExecResp{
					Success:   false,
					Error:     err.Error(),
					SessionID: sessionID,
				})
				return
			}

			// 开始执行命令
			if err := cmd.Start(); err != nil {
				xl.Errorf("命令启动失败: %v", err)
				_ = ctl.msgDispatcher.Send(&msg.ShellExecResp{
					Success:   false,
					Error:     err.Error(),
					SessionID: sessionID,
				})
				return
			}

			// 创建会话对象
			shellSession = &ShellSession{
				sessionID: sessionID,
				cmd:       cmd,
				stdin:     stdin,
				stdout:    stdout,
				stderr:    stderr,
				isPTY:     false,
			}

			// 保存会话
			ctl.shellSessions.Store(sessionID, shellSession)
			defer func() {
				ctl.shellSessions.Delete(sessionID)
				if shellSession != nil {
					if shellSession.stdin != nil {
						shellSession.stdin.Close()
					}
					if shellSession.stdout != nil {
						shellSession.stdout.Close()
					}
					if shellSession.stderr != nil {
						shellSession.stderr.Close()
					}
				}
			}()

			// 发送成功响应
			_ = ctl.msgDispatcher.Send(&msg.ShellExecResp{
				Success:   true,
				SessionID: sessionID,
			})

			// 启动读取输出的协程
			go func() {
				buf := make([]byte, 1024)
				for {
					n, err := stdout.Read(buf)
					if err != nil {
						xl.Debugf("从标准输出读取失败: %v", err)
						break
					}
					if n > 0 {
						content := buf[:n]

						// 转换编码 GBK -> UTF-8
						utf8Data, _, errConv := transform.Bytes(simplifiedchinese.GB18030.NewDecoder(), content)
						if errConv != nil {
							outStr := string(content) // 如果转换失败，直接使用原始字节
							_ = ctl.msgDispatcher.Send(&msg.ShellOutput{
								SessionID: sessionID,
								Content:   outStr,
								IsError:   false,
							})
						} else {
							outStr := string(utf8Data)
							_ = ctl.msgDispatcher.Send(&msg.ShellOutput{
								SessionID: sessionID,
								Content:   outStr,
								IsError:   false,
							})
						}
					}
				}
			}()

			// 启动读取标准错误的协程
			go func() {
				buf := make([]byte, 1024)
				for {
					n, err := stderr.Read(buf)
					if err != nil {
						xl.Debugf("从标准错误读取失败: %v", err)
						break
					}
					if n > 0 {
						content := buf[:n]

						// 转换编码 GBK -> UTF-8
						utf8Data, _, errConv := transform.Bytes(simplifiedchinese.GB18030.NewDecoder(), content)
						if errConv != nil {
							errStr := string(content) // 如果转换失败，直接使用原始字节
							_ = ctl.msgDispatcher.Send(&msg.ShellOutput{
								SessionID: sessionID,
								Content:   errStr,
								IsError:   true,
							})
						} else {
							errStr := string(utf8Data)
							_ = ctl.msgDispatcher.Send(&msg.ShellOutput{
								SessionID: sessionID,
								Content:   errStr,
								IsError:   true,
							})
						}
					}
				}
			}()

			// 等待命令完成
			err = cmd.Wait()
			xl.Debugf("Windows 命令执行完成，exitCode: %d, 错误: %v", cmd.ProcessState.ExitCode(), err)

			_ = ctl.msgDispatcher.Send(&msg.ShellClose{
				SessionID: sessionID,
				ExitCode:  cmd.ProcessState.ExitCode(),
			})

		} else {
			// Unix 系统使用 PTY
			cmd = exec.Command(inMsg.Command, inMsg.Args...)
			ptmx, err = pty.Start(cmd)
			if err != nil {
				xl.Errorf("创建伪终端失败: %v", err)
				resp := &msg.ShellExecResp{
					Success:   false,
					Error:     err.Error(),
					SessionID: sessionID,
				}
				_ = ctl.msgDispatcher.Send(resp)
				return
			}

			// 设置终端大小
			cols, rows := 80, 24
			if err := pty.Setsize(ptmx, &pty.Winsize{Cols: uint16(cols), Rows: uint16(rows)}); err != nil {
				xl.Warnf("设置终端大小失败: %v", err)
			}

			// 创建会话对象
			shellSession = &ShellSession{
				sessionID: sessionID,
				cmd:       cmd,
				ptmx:      ptmx,
				isPTY:     true,
			}

			// 保存会话
			ctl.shellSessions.Store(sessionID, shellSession)
			defer func() {
				ctl.shellSessions.Delete(sessionID)
				ptmx.Close()
			}()

			// 发送成功响应
			_ = ctl.msgDispatcher.Send(&msg.ShellExecResp{
				Success:   true,
				SessionID: sessionID,
			})

			// 读取输出
			go func() {
				buf := make([]byte, 1024)
				for {
					n, err := ptmx.Read(buf)
					if err != nil {
						xl.Debugf("读取终端输出失败: %v", err)
						break
					}
					if n > 0 {
						_ = ctl.msgDispatcher.Send(&msg.ShellOutput{
							SessionID: sessionID,
							Content:   string(buf[:n]),
							IsError:   false,
						})
					}
				}
			}()

			// 等待命令完成
			err = cmd.Wait()
			xl.Infof("命令执行完成: %v, exitCode: %d", err, cmd.ProcessState.ExitCode())

			_ = ctl.msgDispatcher.Send(&msg.ShellClose{
				SessionID: sessionID,
				ExitCode:  cmd.ProcessState.ExitCode(),
			})
		}
	}()
}

// 检测是否为Windows平台
func isWindows() bool {
	return runtime.GOOS == "windows"
}

// 处理ShellInput消息
func (ctl *Control) handleShellInput(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellInput)
	xl.Debugf("收到 Shell 输入: sessionID=%s, content=%q", inMsg.SessionID, inMsg.Content)

	// 查找会话
	value, ok := ctl.shellSessions.Load(inMsg.SessionID)
	if !ok {
		xl.Warnf("会话不存在: %s", inMsg.SessionID)
		return
	}

	session := value.(*ShellSession)

	if session.isPTY {
		// Unix PTY 输入
		session.ptmxLock.Lock()
		defer session.ptmxLock.Unlock()

		// 写入输入
		if _, err := session.ptmx.Write([]byte(inMsg.Content)); err != nil {
			xl.Errorf("写入终端输入失败: %v", err)
		}
	} else {
		// Windows 管道输入
		session.ptmxLock.Lock()
		defer session.ptmxLock.Unlock()

		if session.stdin != nil {
			if _, err := session.stdin.Write([]byte(inMsg.Content)); err != nil {
				xl.Errorf("写入Windows输入失败: %v", err)
			}
		} else {
			xl.Warnf("Windows 会话没有有效的标准输入通道")
		}
	}
}

// 处理ShellResize消息
func (ctl *Control) handleShellResize(m msg.Message) {
	xl := ctl.xl
	inMsg := m.(*msg.ShellResize)
	xl.Debugf("收到 Shell 调整大小: sessionID=%s, rows=%d, cols=%d", inMsg.SessionID, inMsg.Rows, inMsg.Cols)

	if isWindows() {
		xl.Debugf("Windows 平台不支持终端大小调整，忽略该操作")
		return
	}

	// 查找会话
	value, ok := ctl.shellSessions.Load(inMsg.SessionID)
	if !ok {
		xl.Warnf("会话不存在: %s", inMsg.SessionID)
		return
	}

	session := value.(*ShellSession)
	session.ptmxLock.Lock()
	defer session.ptmxLock.Unlock()

	if session.isPTY && session.ptmx != nil {
		// 调整终端大小
		if err := pty.Setsize(session.ptmx, &pty.Winsize{
			Cols: uint16(inMsg.Cols),
			Rows: uint16(inMsg.Rows),
		}); err != nil {
			xl.Errorf("调整终端大小失败: %v", err)
		}
	}
}

func (ctl *Control) registerMsgHandlers() {
	ctl.msgDispatcher.RegisterHandler(&msg.ReqWorkConn{}, msg.AsyncHandler(ctl.handleReqWorkConn))
	ctl.msgDispatcher.RegisterHandler(&msg.NewProxyResp{}, ctl.handleNewProxyResp)
	ctl.msgDispatcher.RegisterHandler(&msg.NatHoleResp{}, ctl.handleNatHoleResp)
	ctl.msgDispatcher.RegisterHandler(&msg.Pong{}, ctl.handlePong)
	ctl.msgDispatcher.RegisterHandler(&msg.ProxyConfigSync{}, ctl.handleProxyConfigSync)
	ctl.msgDispatcher.RegisterHandler(&msg.ShellExecReq{}, msg.AsyncHandler(ctl.handleShellExecReq))
	ctl.msgDispatcher.RegisterHandler(&msg.ShellInput{}, msg.AsyncHandler(ctl.handleShellInput))
	ctl.msgDispatcher.RegisterHandler(&msg.ShellResize{}, msg.AsyncHandler(ctl.handleShellResize))
	ctl.msgDispatcher.RegisterHandler(&msg.DownloadReq{}, msg.AsyncHandler(ctl.handleDownloadReq))
}

// handleDownloadReq performs a server-issued file download and reports progress.
func (ctl *Control) handleDownloadReq(m msg.Message) {
	in := m.(*msg.DownloadReq)
	xl := ctl.xl
	taskID := in.TaskID
	if taskID == "" {
		taskID = fmt.Sprintf("%s_%d", ctl.sessionCtx.RunID, time.Now().UnixNano())
	}
	xl.Infof("收到下载请求: taskID=%s url=%s path=%s", taskID, in.URL, in.SavePath)

	timeout := time.Duration(in.Timeout) * time.Second
	if timeout <= 0 {
		timeout = 10 * time.Minute
	}
	ctx, cancel := context.WithTimeout(ctl.ctx, timeout)
	defer cancel()

	send := func(resp *msg.DownloadResp) {
		resp.TaskID = taskID
		if err := ctl.msgDispatcher.Send(resp); err != nil {
			xl.Warnf("发送下载状态失败: %v", err)
		}
	}

	send(&msg.DownloadResp{Status: "running"})
	lastSent := time.Now()
	res, err := download.Run(ctx, download.Options{
		URL:      in.URL,
		SavePath: in.SavePath,
		SHA256:   in.SHA256,
		Progress: func(received, total int64) {
			now := time.Now()
			if now.Sub(lastSent) < 500*time.Millisecond && (total <= 0 || received < total) {
				return
			}
			lastSent = now
			progress := 0
			if total > 0 {
				progress = int(received * 100 / total)
			}
			send(&msg.DownloadResp{
				Status:   "running",
				Progress: progress,
				Received: received,
				Total:    total,
			})
		},
	})
	if err != nil {
		xl.Warnf("下载失败: taskID=%s err=%v", taskID, err)
		send(&msg.DownloadResp{Status: "failed", Error: err.Error()})
		return
	}
	xl.Infof("下载完成: taskID=%s size=%d", taskID, res.Size)
	send(&msg.DownloadResp{
		Status:   "success",
		Progress: 100,
		Received: res.Size,
		Total:    res.Size,
		Path:     in.SavePath,
		SHA256:   res.SHA256,
	})
}

func (ctl *Control) heartbeatWorker() {
	xl := ctl.xl

	if ctl.sessionCtx.Common.Transport.HeartbeatInterval > 0 {
		sendHeartBeat := func() (bool, error) {
			xl.Debugf("send heartbeat to server")
			pingMsg := &msg.Ping{
				MachineCode: machine.GenerateMachineCode(),
			}
			if err := ctl.sessionCtx.AuthSetter.SetPing(pingMsg); err != nil {
				xl.Warnf("error during ping authentication: %v, skip sending ping message", err)
				return false, err
			}
			_ = ctl.msgDispatcher.Send(pingMsg)
			return false, nil
		}

		go wait.BackoffUntil(sendHeartBeat,
			wait.NewFastBackoffManager(wait.FastBackoffOptions{
				Duration:           time.Duration(ctl.sessionCtx.Common.Transport.HeartbeatInterval) * time.Second,
				InitDurationIfFail: time.Second,
				Factor:             2.0,
				Jitter:             0.1,
				MaxDuration:        time.Duration(ctl.sessionCtx.Common.Transport.HeartbeatInterval) * time.Second,
			}),
			true, ctl.doneCh,
		)
	}

	if ctl.sessionCtx.Common.Transport.HeartbeatInterval > 0 && ctl.sessionCtx.Common.Transport.HeartbeatTimeout > 0 {
		go wait.Until(func() {
			if time.Since(ctl.lastPong.Load().(time.Time)) > time.Duration(ctl.sessionCtx.Common.Transport.HeartbeatTimeout)*time.Second {
				xl.Warnf("heartbeat timeout")
				ctl.closeSession()
				return
			}
		}, time.Second, ctl.doneCh)
	}
}

func (ctl *Control) worker() {
	go ctl.heartbeatWorker()
	go ctl.msgDispatcher.Run()

	<-ctl.msgDispatcher.Done()
	ctl.closeSession()
	ctl.pm.Close()
	ctl.vm.Close()
	close(ctl.doneCh)
}

func (ctl *Control) UpdateAllConfigurer(proxyCfgs []v1.ProxyConfigurer, visitorCfgs []v1.VisitorConfigurer) error {
	ctl.vm.UpdateAll(visitorCfgs)
	ctl.pm.UpdateAll(proxyCfgs)
	return nil
}
