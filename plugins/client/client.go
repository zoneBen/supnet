package main

import (
	"fmt"
	"os"
	"os/signal"
	"supnet/plugins/client/web"
	"syscall"
	"time"
)

func main() {
	go web.WebRun()
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	fmt.Println("✅ 程序已启动，等待退出信号...")
	<-quit
	time.Sleep(1 * time.Second)
	fmt.Println("🛑 正在关闭服务，请稍候...")
}
