package supnet_api

import (
	"encoding/json"
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/global"
)

func HandleNewProxy(c *gin.Context) {
	var req NewProxyRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, err := insertUser(req.Content.User.User, req.Content.User.RunID, req.Content.User.Metas)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save user"})
		return
	}

	customDomains, _ := json.Marshal(req.Content.CustomDomains)
	locations, _ := json.Marshal(req.Content.Locations)
	meta, _ := json.Marshal(req.Content.Metas)

	r := global.DB.Exec(`INSERT INTO new_proxies (
        user_id, proxy_name, proxy_type, use_encryption, use_compression,
        bandwidth_limit, bandwidth_limit_mode, group_name, group_key,
        remote_port,local_ip,local_port, custom_domains, subdomain, locations,
        http_user, http_pwd, host_header_rewrite, sk, multiplexer, meta
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		userID,
		req.Content.ProxyName,
		req.Content.ProxyType,
		req.Content.UseEncryption,
		req.Content.UseCompression,
		req.Content.BandwidthLimit,
		req.Content.BandwidthLimitMode,
		req.Content.Group,
		req.Content.GroupKey,
		req.Content.RemotePort,
		req.Content.LocalIP,
		req.Content.LocalPort,
		string(customDomains),
		req.Content.SubDomain,
		string(locations),
		req.Content.HTTPUser,
		req.Content.HTTPUser,
		req.Content.HostHeaderRewrite,
		req.Content.Sk,
		req.Content.Multiplexer,
		string(meta),
	)

	if r.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save new_proxy data"})
		return
	}

	c.JSON(http.StatusOK, PluginResponse{Unchange: true})
}
