package main

import (
	"fmt"
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"log"
	_ "modernc.org/sqlite"
	"os"
	"os/signal"
	"supnet/plugins/server/global"
	"supnet/plugins/server/web"
	"syscall"
	"time"
)

func main() {
	var err error
	global.DB, err = gorm.Open(sqlite.Open("gorm.db"), &gorm.Config{})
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
