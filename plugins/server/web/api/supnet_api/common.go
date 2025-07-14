package supnet_api

import "supnet/pkg/msg"

// PluginResponse 插件响应格式
type PluginResponse struct {
	Reject       bool   `json:"reject,omitempty"`
	RejectReason string `json:"reject_reason,omitempty"`
	Unchange     bool   `json:"unchange,omitempty"`
	Content      any    `json:"content,omitempty"`
}

// NewProxyRequest represents the structure of a NewProxy request
type NewProxyRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		msg.NewProxy
	} `json:"content"`
}

// CloseProxyRequest
type CloseProxyRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		msg.CloseProxy
	} `json:"content"`
}

// PingRequest
type PingRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		msg.Ping
	} `json:"content"`
}

// NewWorkConnRequest
type NewWorkConnRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		msg.NewWorkConn
	} `json:"content"`
}

// NewUserConnRequest
type NewUserConnRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		ProxyName  string `json:"proxy_name"`
		ProxyType  string `json:"proxy_type"`
		RemoteAddr string `json:"remote_addr"`
	} `json:"content"`
}

type LoginRequest struct {
	Content struct {
		User struct {
			User  string            `json:"user"`
			Metas map[string]string `json:"metas"`
			RunID string            `json:"run_id"`
		} `json:"user"`
		msg.Login
		ClientAddress string `json:"client_address"`
	} `json:"content"`
}
