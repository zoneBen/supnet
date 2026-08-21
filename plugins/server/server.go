package main

import (
	"fmt"
	"log"
	"os"
	"os/signal"
	"supnet/pkg/database"
	"supnet/plugins/server/global"
	"supnet/plugins/server/web"
	"syscall"
	"time"
)

func main() {
	var err error
	global.DB, err = database.OpenSQLite("gorm.db")
	if err != nil {
		log.Fatal(err)
	}
	go web.WebRun()
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	fmt.Println("✅ 程序已启动，等待退出信号...")
	<-quit
	time.Sleep(1 * time.Second)
	fmt.Println("🛑 正在关闭服务，请稍候...")
}
