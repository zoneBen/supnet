package web

import (
	"embed"
	"github.com/gin-gonic/gin"
	"net/http"
	"supnet/plugins/client/web/routers"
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
	r.Run(":6081")
}

func JumpIndex(c *gin.Context) {
	c.Redirect(http.StatusFound, "/static")
}
