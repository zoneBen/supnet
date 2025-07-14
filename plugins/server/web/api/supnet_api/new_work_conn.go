package supnet_api

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/global"
)

func HandleNewWorkConn(c *gin.Context) {
	var req NewWorkConnRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, err := insertUser(req.Content.User.User, req.Content.User.RunID, req.Content.User.Metas)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save user"})
		return
	}

	r := global.DB.Exec("INSERT INTO work_conns (user_id, run_id, timestamp, privilege_key) VALUES (?, ?, ?, ?)",
		userID, req.Content.RunID, req.Content.Timestamp, req.Content.PrivilegeKey)
	if r.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save work_conn data"})
		return
	}

	c.JSON(http.StatusOK, PluginResponse{Unchange: true})
}
