#!/bin/bash

# 入口点脚本，确保 Go 环境变量正确设置

set -e

# 检查 Go 环境
if [ ! -d /usr/local/go ]; then
    echo "Error: Go not found in /usr/local/go"
    echo "Please check that Go is properly installed in the container"
    exit 1
fi

# 清理之前的构建产物（可选）
if [ -d /app/dist ]; then
    rm -rf /app/dist/*
fi

# 设置 Go 环境变量（确保覆盖可能的外部设置）
export GOROOT=/usr/local/go
export GOPATH=/root/go
export GO111MODULE=on
export GOPROXY=https://goproxy.cn,direct

# 检查项目是否已复制
if [ ! -f /app/go.mod ]; then
    echo "Warning: Project files not found in /app"
    echo "Make sure to copy the project files into the container"
fi

# 执行命令
exec "$@"
