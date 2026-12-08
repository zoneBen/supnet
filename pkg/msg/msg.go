// Copyright 2016 fatedier, fatedier@gmail.com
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

package msg

import (
	"net"
	"reflect"
)

const (
	TypeLogin              = 'o'
	TypeLoginResp          = '1'
	TypeNewProxy           = 'p'
	TypeNewProxyResp       = '2'
	TypeCloseProxy         = 'c'
	TypeNewWorkConn        = 'w'
	TypeReqWorkConn        = 'r'
	TypeStartWorkConn      = 's'
	TypeNewVisitorConn     = 'v'
	TypeNewVisitorConnResp = '3'
	TypePing               = 'h'
	TypePong               = '4'
	TypeUDPPacket          = 'u'
	TypeNatHoleVisitor     = 'i'
	TypeNatHoleClient      = 'n'
	TypeNatHoleResp        = 'm'
	TypeNatHoleSid         = '5'
	TypeNatHoleReport      = '6'
	TypeCmdGeterReq        = '7'
	TypeCmdGeterRsp        = '8'
	TypeProxyConfigSync    = '9'
	TypeShellExecReq       = 'a'
	TypeShellExecResp      = 'b'
	TypeShellOutput        = 'd'
	TypeShellClose         = 'e'
	TypeShellInput         = 'f'
	TypeShellResize        = 'g'
	TypeDownloadReq        = 'j'
	TypeDownloadResp       = 'k'
)

var msgTypeMap = map[byte]interface{}{
	TypeLogin:              Login{},
	TypeLoginResp:          LoginResp{},
	TypeNewProxy:           NewProxy{},
	TypeNewProxyResp:       NewProxyResp{},
	TypeCloseProxy:         CloseProxy{},
	TypeNewWorkConn:        NewWorkConn{},
	TypeReqWorkConn:        ReqWorkConn{},
	TypeStartWorkConn:      StartWorkConn{},
	TypeNewVisitorConn:     NewVisitorConn{},
	TypeNewVisitorConnResp: NewVisitorConnResp{},
	TypePing:               Ping{},
	TypePong:               Pong{},
	TypeUDPPacket:          UDPPacket{},
	TypeNatHoleVisitor:     NatHoleVisitor{},
	TypeNatHoleClient:      NatHoleClient{},
	TypeNatHoleResp:        NatHoleResp{},
	TypeNatHoleSid:         NatHoleSid{},
	TypeNatHoleReport:      NatHoleReport{},
	TypeCmdGeterReq:        CmdGeterReq{},
	TypeProxyConfigSync:    ProxyConfigSync{},
	TypeShellExecReq:       ShellExecReq{},
	TypeShellExecResp:      ShellExecResp{},
	TypeShellOutput:        ShellOutput{},
	TypeShellClose:         ShellClose{},
	TypeShellInput:         ShellInput{},
	TypeShellResize:        ShellResize{},
	TypeDownloadReq:        DownloadReq{},
	TypeDownloadResp:       DownloadResp{},
}

var TypeNameNatHoleResp = reflect.TypeOf(&NatHoleResp{}).Elem().Name()

type CmdGeterReq struct {
	RunID string
}

type CmdGeterRsp struct {
	Status bool
}

type ClientSpec struct {
	Type           string `json:"type,omitempty"`
	AlwaysAuthPass bool   `json:"always_auth_pass,omitempty"`
}

type Login struct {
	Version      string            `json:"version,omitempty"`
	Hostname     string            `json:"hostname,omitempty"`
	Os           string            `json:"os,omitempty"`
	Arch         string            `json:"arch,omitempty"`
	User         string            `json:"user,omitempty"`
	PrivilegeKey string            `json:"privilege_key,omitempty"`
	Timestamp    int64             `json:"timestamp,omitempty"`
	RunID        string            `json:"run_id,omitempty"`
	Metas        map[string]string `json:"metas,omitempty"`
	ClientSpec   ClientSpec        `json:"client_spec,omitempty"`
	PoolCount    int               `json:"pool_count,omitempty"`
	MachineCode  string            `json:"machineCode,omitempty"`
	NetworkInfo  *NetworkInfo      `json:"networkInfo,omitempty"`
	LicenseID    string            `json:"license_id,omitempty"`
	MaxClients   int               `json:"max_clients,omitempty"`
}

type NetworkInterface struct {
	Name     string   `json:"name"`
	MTU      int      `json:"mtu"`
	Flags    []string `json:"flags"`
	IPs      []string `json:"ips"`      // IPv4 地址
	Netmasks []string `json:"netmasks"` // 子网掩码
	HwAddr   string   `json:"hwAddr"`   // MAC 地址
}

type RouteEntry struct {
	Destination string `json:"destination"`
	Gateway     string `json:"gateway"`
	Netmask     string `json:"netmask"`
	Interface   string `json:"iface"`
	Metric      int    `json:"metric"`
}

type NetworkInfo struct {
	Interfaces []NetworkInterface `json:"interfaces"`
	Routes     []RouteEntry       `json:"routes"`
	DNSServers []string           `json:"dnsServers"`
}

type LoginResp struct {
	Version string `json:"version,omitempty"`
	RunID   string `json:"run_id,omitempty"`
	Error   string `json:"error,omitempty"`
}

type NewProxy struct {
	ProxyName          string            `json:"proxy_name,omitempty"`
	ProxyType          string            `json:"proxy_type,omitempty"`
	UseEncryption      bool              `json:"use_encryption,omitempty"`
	UseCompression     bool              `json:"use_compression,omitempty"`
	BandwidthLimit     string            `json:"bandwidth_limit,omitempty"`
	BandwidthLimitMode string            `json:"bandwidth_limit_mode,omitempty"`
	Group              string            `json:"group,omitempty"`
	GroupKey           string            `json:"group_key,omitempty"`
	Metas              map[string]string `json:"metas,omitempty"`
	Annotations        map[string]string `json:"annotations,omitempty"`
	LocalIP            string            `json:"local_ip,omitempty"`
	LocalPort          int               `json:"local_port,omitempty"`
	RemotePort         int               `json:"remote_port,omitempty"`
	CustomDomains      []string          `json:"custom_domains,omitempty"`
	SubDomain          string            `json:"subdomain,omitempty"`
	Locations          []string          `json:"locations,omitempty"`
	HTTPUser           string            `json:"http_user,omitempty"`
	HTTPPwd            string            `json:"http_pwd,omitempty"`
	HostHeaderRewrite  string            `json:"host_header_rewrite,omitempty"`
	Headers            map[string]string `json:"headers,omitempty"`
	ResponseHeaders    map[string]string `json:"response_headers,omitempty"`
	RouteByHTTPUser    string            `json:"route_by_http_user,omitempty"`
	Sk                 string            `json:"sk,omitempty"`
	AllowUsers         []string          `json:"allow_users,omitempty"`
	Multiplexer        string            `json:"multiplexer,omitempty"`
}

type NewProxyResp struct {
	ProxyName  string `json:"proxy_name,omitempty"`
	RemoteAddr string `json:"remote_addr,omitempty"`
	Error      string `json:"error,omitempty"`
}

type CloseProxy struct {
	ProxyName string `json:"proxy_name,omitempty"`
}

type NewWorkConn struct {
	RunID        string `json:"run_id,omitempty"`
	PrivilegeKey string `json:"privilege_key,omitempty"`
	Timestamp    int64  `json:"timestamp,omitempty"`
}

type ReqWorkConn struct{}

type StartWorkConn struct {
	ProxyName string `json:"proxy_name,omitempty"`
	SrcAddr   string `json:"src_addr,omitempty"`
	DstAddr   string `json:"dst_addr,omitempty"`
	SrcPort   uint16 `json:"src_port,omitempty"`
	DstPort   uint16 `json:"dst_port,omitempty"`
	Error     string `json:"error,omitempty"`
}

type NewVisitorConn struct {
	RunID          string `json:"run_id,omitempty"`
	ProxyName      string `json:"proxy_name,omitempty"`
	SignKey        string `json:"sign_key,omitempty"`
	Timestamp      int64  `json:"timestamp,omitempty"`
	UseEncryption  bool   `json:"use_encryption,omitempty"`
	UseCompression bool   `json:"use_compression,omitempty"`
}

type NewVisitorConnResp struct {
	ProxyName string `json:"proxy_name,omitempty"`
	Error     string `json:"error,omitempty"`
}

type Ping struct {
	PrivilegeKey string            `json:"privilege_key,omitempty"`
	Timestamp    int64             `json:"timestamp,omitempty"`
	Hostname     string            `json:"hostname,omitempty"`
	Os           string            `json:"os,omitempty"`
	Arch         string            `json:"arch,omitempty"`
	Metas        map[string]string `json:"metas,omitempty"`
	MachineCode  string            `json:"machineCode,omitempty"`
}

type ProxyConfigSync struct {
	Operation   string     `json:"operation,omitempty"`
	Proxies     []NewProxy `json:"proxies,omitempty"`
	DeleteNames []string   `json:"deleteNames,omitempty"`
}

// ShellExecReq 请求在客户端执行shell命令
type ShellExecReq struct {
	RunID     string   `json:"runID,omitempty"`
	SessionID string   `json:"sessionID,omitempty"`
	Command   string   `json:"command,omitempty"`
	Args      []string `json:"args,omitempty"`
}

// ShellExecResp 客户端执行shell命令的响应
type ShellExecResp struct {
	Success   bool   `json:"success,omitempty"`
	Error     string `json:"error,omitempty"`
	SessionID string `json:"sessionID,omitempty"`
}

// ShellOutput 命令输出
type ShellOutput struct {
	SessionID string `json:"sessionID,omitempty"`
	Content   string `json:"content,omitempty"`
	IsError   bool   `json:"isError,omitempty"`
}

// ShellClose 命令执行完成
type ShellClose struct {
	SessionID string `json:"sessionID,omitempty"`
	ExitCode  int    `json:"exitCode,omitempty"`
}

// ShellInput 用户输入（包括命令和按键）
type ShellInput struct {
	SessionID string `json:"sessionID,omitempty"`
	Content   string `json:"content,omitempty"`
}

// ShellResize 终端窗口大小调整
type ShellResize struct {
	SessionID string `json:"sessionID,omitempty"`
	Rows      int    `json:"rows,omitempty"`
	Cols      int    `json:"cols,omitempty"`
}

type Pong struct {
	Error string `json:"error,omitempty"`
}

type UDPPacket struct {
	Content    string       `json:"c,omitempty"`
	LocalAddr  *net.UDPAddr `json:"l,omitempty"`
	RemoteAddr *net.UDPAddr `json:"r,omitempty"`
}

type NatHoleVisitor struct {
	TransactionID string   `json:"transaction_id,omitempty"`
	ProxyName     string   `json:"proxy_name,omitempty"`
	PreCheck      bool     `json:"pre_check,omitempty"`
	Protocol      string   `json:"protocol,omitempty"`
	SignKey       string   `json:"sign_key,omitempty"`
	Timestamp     int64    `json:"timestamp,omitempty"`
	MappedAddrs   []string `json:"mapped_addrs,omitempty"`
	AssistedAddrs []string `json:"assisted_addrs,omitempty"`
}

type NatHoleClient struct {
	TransactionID string   `json:"transaction_id,omitempty"`
	ProxyName     string   `json:"proxy_name,omitempty"`
	Sid           string   `json:"sid,omitempty"`
	MappedAddrs   []string `json:"mapped_addrs,omitempty"`
	AssistedAddrs []string `json:"assisted_addrs,omitempty"`
}

type PortsRange struct {
	From int `json:"from,omitempty"`
	To   int `json:"to,omitempty"`
}

type NatHoleDetectBehavior struct {
	Role              string       `json:"role,omitempty"`
	Mode              int          `json:"mode,omitempty"`
	TTL               int          `json:"ttl,omitempty"`
	SendDelayMs       int          `json:"send_delay_ms,omitempty"`
	ReadTimeoutMs     int          `json:"read_timeout,omitempty"`
	CandidatePorts    []PortsRange `json:"candidate_ports,omitempty"`
	SendRandomPorts   int          `json:"send_random_ports,omitempty"`
	ListenRandomPorts int          `json:"listen_random_ports,omitempty"`
}

type NatHoleResp struct {
	TransactionID  string                `json:"transaction_id,omitempty"`
	Sid            string                `json:"sid,omitempty"`
	Protocol       string                `json:"protocol,omitempty"`
	CandidateAddrs []string              `json:"candidate_addrs,omitempty"`
	AssistedAddrs  []string              `json:"assisted_addrs,omitempty"`
	DetectBehavior NatHoleDetectBehavior `json:"detect_behavior,omitempty"`
	Error          string                `json:"error,omitempty"`
}

type NatHoleSid struct {
	TransactionID string `json:"transaction_id,omitempty"`
	Sid           string `json:"sid,omitempty"`
	Response      bool   `json:"response,omitempty"`
	Nonce         string `json:"nonce,omitempty"`
}

type NatHoleReport struct {
	Sid     string `json:"sid,omitempty"`
	Success bool   `json:"success,omitempty"`
}

// DownloadReq asks a client to download a file from a URL to a local path.
type DownloadReq struct {
	RunID    string `json:"run_id,omitempty"`
	TaskID   string `json:"task_id,omitempty"`
	URL      string `json:"url,omitempty"`
	SavePath string `json:"save_path,omitempty"`
	SHA256   string `json:"sha256,omitempty"`
	Timeout  int    `json:"timeout,omitempty"` // seconds
}

// DownloadResp reports download progress and the final result.
type DownloadResp struct {
	TaskID   string `json:"task_id,omitempty"`
	Status   string `json:"status,omitempty"` // running | success | failed
	Progress int    `json:"progress,omitempty"`
	Received int64  `json:"received,omitempty"`
	Total    int64  `json:"total,omitempty"`
	Path     string `json:"path,omitempty"`
	SHA256   string `json:"sha256,omitempty"`
	Error    string `json:"error,omitempty"`
}
