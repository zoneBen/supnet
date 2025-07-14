package supnet_api

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/global"
)

func HandleCloseProxy(c *gin.Context) {
	var req CloseProxyRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, err := insertUser(req.Content.User.User, req.Content.User.RunID, req.Content.User.Metas)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save user"})
		return
	}

	r := global.DB.Exec("INSERT INTO close_proxies (user_id, proxy_name) VALUES (?, ?)", userID, req.Content.ProxyName)
	if r.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save close_proxy data"})
		return
	}

	c.JSON(http.StatusOK, PluginResponse{Unchange: true})
}
