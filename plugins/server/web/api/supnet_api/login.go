package supnet_api

import (
	"fmt"
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/global"
)

func insertUser(name, runID string, metas map[string]string) (int, error) {
	r := global.DB.Exec("INSERT INTO users (name, run_id, meta_key, meta_value) VALUES (?, ?, ?, ?)", name, runID, "", "")
	if r.Error != nil {
		return 0, r.Error
	}
	return int(1), nil
}

func HandleLogin(c *gin.Context) {

	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if apiToken, ok := req.Content.Metas["token"]; ok {
		fmt.Printf("登录token%s\n", apiToken)
	}

	userID, err := insertUser(req.Content.User.User, req.Content.RunID, req.Content.Metas)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	r := global.DB.Exec(`INSERT INTO logins (
        user_id, version, hostname, os, arch, timestamp, 
        privilege_key, pool_count, client_address
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		userID,
		req.Content.Version,
		req.Content.Hostname,
		req.Content.Os,
		req.Content.Arch,
		req.Content.Timestamp,
		req.Content.PrivilegeKey,
		req.Content.PoolCount,
		req.Content.ClientAddress,
	)

	if r.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save login data"})
		return
	}

	c.JSON(http.StatusOK, PluginResponse{Unchange: true})
}
