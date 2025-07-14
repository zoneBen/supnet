package routers

import (
	"github.com/gin-gonic/gin"
	"supnet/plugins/server/web/middlewares"
)

func SetupRouter() *gin.Engine {
	r := gin.Default()
	r.Use(middlewares.Cors())
	return r
}
