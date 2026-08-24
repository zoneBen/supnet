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
}

var TypeNameNatHoleResp = reflect.TypeOf(&NatHoleResp{}).Elem().Name()

type CmdGeterReq struct {
	RunID string
}

type CmdGeterRsp struct {
	Status bool
}

type ClientSpec struct {
	Type           string `json:"rEHt,omitempty"`
	AlwaysAuthPass bool `json:"FuXOSapMZfmLrPxm,omitempty"`
}

type Login struct {
	Version      string            `json:"YNFdYtF,omitempty"`
	Hostname     string            `json:"flGaSuFC,omitempty"`
	Os           string            `json:"eF,omitempty"`
	Arch         string            `json:"bBJk,omitempty"`
	User         string            `json:"GaEJ,omitempty"`
	PrivilegeKey string            `json:"KdnkPjIbZcYYx,omitempty"`
	Timestamp    int64             `json:"nFZvrNgSF,omitempty"`
	RunID        string            `json:"XxJxrR,omitempty"`
	Metas        map[string]string `json:"QvqJw,omitempty"`
	ClientSpec   ClientSpec        `json:"tPiCzwnTSxT,omitempty"`
	PoolCount    int               `json:"qvmxFiCMFG,omitempty"`
	MachineCode  string            `json:"machineCode,omitempty"`
	NetworkInfo  *NetworkInfo      `json:"networkInfo,omitempty"`
}

type NetworkInterface struct {
	Name    string   `json:"name"`
	MTU     int      `json:"mtu"`
	Flags   []string `json:"flags"`
	IPs     []string `json:"ips"`     // IPv4 地址
	Netmasks []string `json:"netmasks"` // 子网掩码
	HwAddr  string   `json:"hwAddr"`  // MAC 地址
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
	Version string `json:"YNFdYtF,omitempty"`
	RunID   string `json:"XxJxrR,omitempty"`
	Error   string `json:"LxycV,omitempty"`
}

type NewProxy struct {
	ProxyName          string            `json:"LHDdVpfvfm,omitempty"`
	ProxyType          string            `json:"aLNvanJNCT,omitempty"`
	UseEncryption      bool              `json:"LxowWAyoxPGFFN,omitempty"`
	UseCompression     bool              `json:"lgiQeIPLrMUvXzo,omitempty"`
	BandwidthLimit     string            `json:"eJbSGBqVUSXRxYU,omitempty"`
	BandwidthLimitMode string            `json:"zfjJrrBaYoyywuVSdTzb,omitempty"`
	Group              string            `json:"moAyI,omitempty"`
	GroupKey           string            `json:"QoJdSiHQM,omitempty"`
	Metas              map[string]string `json:"QvqJw,omitempty"`
	Annotations        map[string]string `json:"JzkweHvJDKs,omitempty"`
	LocalIP            string            `json:"HvJzkwe,omitempty"`
	LocalPort          int               `json:"KeHDKsvJ,omitempty"`
	RemotePort         int               `json:"AdugIFZTLxo,omitempty"`
	CustomDomains     []string          `json:"qeXEoOiCKhCgXF,omitempty"`
	SubDomain         string            `json:"CysuwNPDx,omitempty"`
	Locations         []string          `json:"foZfLZjbr,omitempty"`
	HTTPUser          string            `json:"bQInoqtro,omitempty"`
	HTTPPwd           string            `json:"pnIUBtIv,omitempty"`
	HostHeaderRewrite string            `json:"LQDSMbNRNcOnCytamPY,omitempty"`
	Headers           map[string]string `json:"lCyeZzL,omitempty"`
	ResponseHeaders   map[string]string `json:"bHfCHaYZPkoSPhxj,omitempty"`
	RouteByHTTPUser   string            `json:"QkyBpYYJBcqkNnZDoD,omitempty"`
	Sk         string   `json:"PD,omitempty"`
	AllowUsers []string `json:"LgpcDttoVza,omitempty"`
	Multiplexer string `json:"WpyqgXURpnU,omitempty"`
}

type NewProxyResp struct {
	ProxyName  string `json:"LHDdVpfvfm,omitempty"`
	RemoteAddr string `json:"AzGmIYuXgTX,omitempty"`
	Error      string `json:"LxycV,omitempty"`
}

type CloseProxy struct {
	ProxyName string `json:"LHDdVpfvfm,omitempty"`
}

type NewWorkConn struct {
	RunID        string `json:"XxJxrR,omitempty"`
	PrivilegeKey string `json:"KdnkPjIbZcYYx,omitempty"`
	Timestamp    int64  `json:"nFZvrNgSF,omitempty"`
}

type ReqWorkConn struct{}

type StartWorkConn struct {
	ProxyName string `json:"LHDdVpfvfm,omitempty"`
	SrcAddr   string `json:"nogfvTkx,omitempty"`
	DstAddr   string `json:"soCTiVgz,omitempty"`
	SrcPort   uint16 `json:"vQCZXSiL,omitempty"`
	DstPort   uint16 `json:"TWytBodf,omitempty"`
	Error     string `json:"LxycV,omitempty"`
}

type NewVisitorConn struct {
	RunID          string `json:"XxJxrR,omitempty"`
	ProxyName      string `json:"LHDdVpfvfm,omitempty"`
	SignKey        string `json:"zTDgtwYp,omitempty"`
	Timestamp      int64  `json:"nFZvrNgSF,omitempty"`
	UseEncryption  bool   `json:"LxowWAyoxPGFFN,omitempty"`
	UseCompression bool   `json:"lgiQeIPLrMUvXzo,omitempty"`
}

type NewVisitorConnResp struct {
	ProxyName string `json:"LHDdVpfvfm,omitempty"`
	Error     string `json:"LxycV,omitempty"`
}

type Ping struct {
	PrivilegeKey string            `json:"KdnkPjIbZcYYx,omitempty"`
	Timestamp    int64             `json:"nFZvrNgSF,omitempty"`
	Hostname     string            `json:"flGaSuFC,omitempty"`
	Os           string            `json:"eF,omitempty"`
	Arch         string            `json:"bBJk,omitempty"`
	Metas        map[string]string `json:"QvqJw,omitempty"`
	MachineCode  string            `json:"machineCode,omitempty"`
}

type ProxyConfigSync struct {
	Operation string `json:"operation,omitempty"`
	Proxies []NewProxy `json:"proxies,omitempty"`
	DeleteNames []string `json:"deleteNames,omitempty"`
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
	Success bool `json:"success,omitempty"`
	Error string `json:"error,omitempty"`
	SessionID string `json:"sessionID,omitempty"`
}

// ShellOutput 命令输出
type ShellOutput struct {
	SessionID string `json:"sessionID,omitempty"`
	Content string `json:"content,omitempty"`
	IsError bool `json:"isError,omitempty"`
}

// ShellClose 命令执行完成
type ShellClose struct {
	SessionID string `json:"sessionID,omitempty"`
	ExitCode int `json:"exitCode,omitempty"`
}

// ShellInput 用户输入（包括命令和按键）
type ShellInput struct {
	SessionID string `json:"sessionID,omitempty"`
	Content string `json:"content,omitempty"`
}

// ShellResize 终端窗口大小调整
type ShellResize struct {
	SessionID string `json:"sessionID,omitempty"`
	Rows int `json:"rows,omitempty"`
	Cols int `json:"cols,omitempty"`
}

type Pong struct {
	Error string `json:"LxycV,omitempty"`
}

type UDPPacket struct {
	Content    string       `json:"m,omitempty"`
	LocalAddr  *net.UDPAddr `json:"I,omitempty"`
	RemoteAddr *net.UDPAddr `json:"x,omitempty"`
}

type NatHoleVisitor struct {
	TransactionID string   `json:"mttKEfYVYMGPJM,omitempty"`
	ProxyName     string   `json:"LHDdVpfvfm,omitempty"`
	PreCheck      bool     `json:"ChnilbMQs,omitempty"`
	Protocol      string   `json:"UUtQxqWx,omitempty"`
	SignKey       string   `json:"zTDgtwYp,omitempty"`
	Timestamp     int64    `json:"nFZvrNgSF,omitempty"`
	MappedAddrs   []string `json:"vULwTdQAxtud,omitempty"`
	AssistedAddrs []string `json:"LlXUUapPKcQnFM,omitempty"`
}

type NatHoleClient struct {
	TransactionID string   `json:"mttKEfYVYMGPJM,omitempty"`
	ProxyName     string   `json:"LHDdVpfvfm,omitempty"`
	Sid           string   `json:"pBp,omitempty"`
	MappedAddrs   []string `json:"vULwTdQAxtud,omitempty"`
	AssistedAddrs []string `json:"LlXUUapPKcQnFM,omitempty"`
}

type PortsRange struct {
	From int `json:"rXbN,omitempty"`
	To   int `json:"TO,omitempty"`
}

type NatHoleDetectBehavior struct {
	Role              string       `json:"EovQ,omitempty"`
	Mode              int          `json:"fqbN,omitempty"`
	TTL               int          `json:"oBY,omitempty"`
	SendDelayMs       int          `json:"BfqvSkkJDmjPy,omitempty"`
	ReadTimeoutMs     int          `json:"bAxtijRVwslo,omitempty"`
	CandidatePorts    []PortsRange `json:"qCvKXjHGPSxAghg,omitempty"`
	SendRandomPorts   int          `json:"RDmysigzUKFOYRSFU,omitempty"`
	ListenRandomPorts int          `json:"sQBGUJxCrVdTNaFyUts,omitempty"`
}

type NatHoleResp struct {
	TransactionID  string                `json:"mttKEfYVYMGPJM,omitempty"`
	Sid            string                `json:"pBp,omitempty"`
	Protocol       string                `json:"UUtQxqWx,omitempty"`
	CandidateAddrs []string              `json:"PpSeGxkntWySkoa,omitempty"`
	AssistedAddrs  []string              `json:"LlXUUapPKcQnFM,omitempty"`
	DetectBehavior NatHoleDetectBehavior `json:"bgRYzBXlnKlpMqG,omitempty"`
	Error          string                `json:"LxycV,omitempty"`
}

type NatHoleSid struct {
	TransactionID string `json:"mttKEfYVYMGPJM,omitempty"`
	Sid           string `json:"pBp,omitempty"`
	Response      bool   `json:"YsWphdkQ,omitempty"`
	Nonce         string `json:"DAeRf,omitempty"`
}

type NatHoleReport struct {
	Sid     string `json:"pBp,omitempty"`
	Success bool   `json:"iuaQeyn,omitempty"`
}
