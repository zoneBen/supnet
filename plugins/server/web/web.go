package web

import (
	"embed"
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/server/web/api/supnet_api"
	"supnet/plugins/server/web/routers"
)

var (
	//go:embed static
	staticFs embed.FS
)

func WebRun() {
	r := routers.SetupRouter()
	r.Any("/static/*filepath", func(c *gin.Context) {
		staticServer := http.FileServer(http.FS(staticFs))
		staticServer.ServeHTTP(c.Writer, c.Request)
	})
	r.GET("/", JumpIndex)
	r.POST("/handler", func(c *gin.Context) {
		op := c.Query("op")

		switch op {
		case "Login":
			supnet_api.HandleLogin(c)
		case "NewProxy":
			supnet_api.HandleNewProxy(c)
		case "CloseProxy":
			supnet_api.HandleCloseProxy(c)
		case "Ping":
			supnet_api.HandlePing(c)
		case "NewWorkConn":
			supnet_api.HandleNewWorkConn(c)
		case "NewUserConn":
			supnet_api.HandleNewUserConn(c)
		default:
			c.JSON(http.StatusNotFound, gin.H{"error": "unknown operation"})
		}
	})
	r.Run(":6080")
}

func JumpIndex(c *gin.Context) {
	c.Redirect(http.StatusFound, "/static")
}
