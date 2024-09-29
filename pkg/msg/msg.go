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
	"github.com/shirou/gopsutil/cpu"
	"github.com/shirou/gopsutil/disk"
	mem2 "github.com/shirou/gopsutil/mem"
	net2 "github.com/shirou/gopsutil/net"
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
}

var TypeNameNatHoleResp = reflect.TypeOf(&NatHoleResp{}).Elem().Name()

type CmdGeterReq struct {
	RunID string
}

type CmdGeterRsp struct {
	Status bool
}

// ClientSpec ClientSpec
type ClientSpec struct {
	// Due to the support of VirtualClient, supnets needs to know the client type in order to
	// differentiate the processing logic.
	// Optional values: ssh-tunnel
	Type string `json:"rEHt,omitempty"`
	// If the value is true, the client will not require authentication.
	AlwaysAuthPass bool `json:"FuXOSapMZfmLrPxm,omitempty"`
}

// When supnetc start, client send this message to login to server.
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
	Machine      Machine           `json:"QzqJvwn,omitempty"`
	// Currently only effective for VirtualClient.
	ClientSpec ClientSpec `json:"tPiCzwnTSxT,omitempty"`

	// Some global configures.
	PoolCount int `json:"qvmxFiCMFG,omitempty"`
}

type LoginResp struct {
	Version string `json:"YNFdYtF,omitempty"`
	RunID   string `json:"XxJxrR,omitempty"`
	Error   string `json:"LxycV,omitempty"`
}

// When supnetc login success, send this message to supnets for running a new proxy.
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
	// 小葱新增
	LocalIP   string `json:"HvJzkwe,omitempty"`
	LocalPort int    `json:"KeHDKsvJ,omitempty"`
	// tcp and udp only
	RemotePort int `json:"AdugIFZTLxo,omitempty"`

	// http and https only
	CustomDomains     []string          `json:"qeXEoOiCKhCgXF,omitempty"`
	SubDomain         string            `json:"CysuwNPDx,omitempty"`
	Locations         []string          `json:"foZfLZjbr,omitempty"`
	HTTPUser          string            `json:"bQInoqtro,omitempty"`
	HTTPPwd           string            `json:"pnIUBtIv,omitempty"`
	HostHeaderRewrite string            `json:"LQDSMbNRNcOnCytamPY,omitempty"`
	Headers           map[string]string `json:"lCyeZzL,omitempty"`
	ResponseHeaders   map[string]string `json:"bHfCHaYZPkoSPhxj,omitempty"`
	RouteByHTTPUser   string            `json:"QkyBpYYJBcqkNnZDoD,omitempty"`

	// stcp, sudp, xtcp
	Sk         string   `json:"PD,omitempty"`
	AllowUsers []string `json:"LgpcDttoVza,omitempty"`

	// tcpmux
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
	PrivilegeKey string `json:"KdnkPjIbZcYYx,omitempty"`
	Timestamp    int64  `json:"nFZvrNgSF,omitempty"`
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
	Role              string       `json:"EovQ,omitempty"` // sender or receiver
	Mode              int          `json:"fqbN,omitempty"` // 0, 1, 2...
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

type Machine struct {
	CPU       []cpu.InfoStat
	MEM       *mem2.VirtualMemoryStat
	Disk      []disk.PartitionStat
	Nets      []net2.InterfaceStat
	OS        string
	ARCH      string
	NumCPU    int
	OsVersion string
}
