package supnet_api

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/global"
)

func HandleNewUserConn(c *gin.Context) {
	var req NewUserConnRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, err := insertUser(req.Content.User.User, req.Content.User.RunID, req.Content.User.Metas)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save user"})
		return
	}

	r := global.DB.Exec("INSERT INTO user_conns (user_id, proxy_name, proxy_type, remote_addr) VALUES (?, ?, ?, ?)",
		userID, req.Content.ProxyName, req.Content.ProxyType, req.Content.RemoteAddr)
	if r.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save user_conn data"})
		return
	}

	c.JSON(http.StatusOK, PluginResponse{Unchange: true})
}
