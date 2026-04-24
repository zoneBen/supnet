# SupNet 构建指南

本文档介绍如何使用本地环境或 Docker 环境来构建 SupNet 项目的多个平台版本。

## 目录

- [项目概述](#项目概述)
- [前置要求](#前置要求)
- [本地构建](#本地构建)
- [Docker 构建](#docker-构建)
- [常用命令](#常用命令)
- [架构说明](#架构说明)

## 项目概述

SupNet 支持多种平台的构建，包括：
- **amd64** - 常见的 x86_64 架构 (Intel/AMD)
- **arm** - ARMv7 架构 (32位 ARM, 例如 Raspberry Pi 2/3)
- **arm64** - ARM64 架构 (64位 ARM, 例如 Raspberry Pi 4, ARM 服务器)

## 前置要求

### 本地构建要求

1. **Go 1.25+** - 推荐使用 Go 1.25 或更高版本
   ```bash
   # 检查 Go 版本
   go version
   ```

2. **交叉编译工具链** - 如需构建 ARM 版本
   ```bash
   # 安装工具链 (Ubuntu/Debian)
   sudo apt install gcc-arm-linux-gnueabi g++-arm-linux-gnueabi -y
   sudo apt install gcc-arm-linux-gnueabihf g++-arm-linux-gnueabihf -y
   sudo apt install gcc-aarch64-linux-gnu g++-aarch64-linux-gnu -y
   ```

3. **设置 Go 代理** (可选但推荐)
   ```bash
   go env -w GOPROXY=https://goproxy.cn,direct
   ```

### Docker 构建要求

1. **Docker** - Docker 19.03+
   ```bash
   # 检查 Docker 版本
   docker version
   ```

2. **Go 压缩包** (可选但推荐)
   - 放置位置：`/home/mrcong/data/go1.25.0.linux-amd64.tar.gz`
   - 如果没有，会自动从网络下载

## 本地构建

### 快速构建（仅本地平台）

```bash
# 快速构建当前平台版本
make quick

# 或者使用原有命令
make build
make server
make client
```

### 本地多平台构建

```bash
# 一次构建所有平台版本
make local

# 单独构建特定平台
make build-amd64
make build-arm
make build-arm64
```

### 本地构建输出

- **二进制文件** - 在 `dist/` 目录
- **文件命名** - `supnets-{arch}` 和 `supnetc-{arch}`
- **符号链接** - `dist/supnets` 和 `dist/supnetc` 指向 amd64 版本

## Docker 构建

### 使用 Docker 构建（推荐）

```bash
# 1. 准备 Docker 构建环境（会自动下载所需工具链）
make docker-prepare

# 2. 在 Docker 中构建所有平台版本
make docker

# 3. 或者单独构建特定平台
make docker-amd64
make docker-arm
make docker-arm64
```

### 清理 Docker 环境

```bash
make docker-clean
```

### 自定义 Docker 镜像

项目也提供了独立的 Dockerfile.build 文件：

```bash
# 构建镜像
docker build -f Dockerfile.build -t supnet-build .

# 使用镜像构建
docker run --rm -v $(pwd):/go/src/supnet supnet-build make local
```

## 常用命令

### 基本命令

```bash
# 检查环境
make env

# 格式化代码
make fmt

# 代码检查
make vet

# 运行测试
make test
```

### 发布相关

```bash
# 构建并打包发布版本
make release

# 压缩二进制文件（需要 UPX）
make compress

# 显示构建信息
make info
```

### 清理命令

```bash
# 清理所有构建输出
make clean

# 清理 Docker 相关资源
make docker-clean
```

### 原有兼容命令

为了保持与旧版 FRP Makefile 的兼容性，也可以使用：

```bash
# 原有命令（同样有效）
make frps
make frpc
make build
```

## 架构说明

### 构建架构对比

| 架构 | GOARCH | CGO CC 编译器 | 说明 |
|------|--------|---------------|------|
| amd64 | amd64 | gcc | 主流 x86_64 平台 |
| arm | arm | arm-linux-gnueabihf-gcc | ARMv7 32位，硬浮点 |
| arm64 | arm64 | aarch64-linux-gnu-gcc | ARM64 64位平台 |

### 输出文件位置

```
dist/
├── supnets         → 指向 supnets-amd64 (符号链接)
├── supnetc         → 指向 supnetc-amd64 (符号链接)
├── supnets-amd64   → x86_64 服务器端
├── supnetc-amd64   → x86_64 客户端
├── supnets-arm     → ARMv7 服务器端
├── supnetc-arm     → ARMv7 客户端
├── supnets-arm64   → ARM64 服务器端
└── supnetc-arm64   → ARM64 客户端
```

### 变量配置

可以通过环境变量自定义构建行为：

```bash
# 自定义 Go 工具链路径
export GOROOT=/path/to/go

# 自定义输出目录
export OUTPUT_DIR=./release

# 使用特定的 Go 代理
export GOPROXY=https://proxy.golang.org,direct

# 然后运行构建命令
make local
```

## 常见问题

### 问题：找不到交叉编译工具

确保已安装正确的工具链：
```bash
which arm-linux-gnueabihf-gcc
which aarch64-linux-gnu-gcc
```

### 问题：Docker 构建速度慢

可以先构建好镜像，然后重复使用：
```bash
make docker-prepare  # 只需一次
make docker-amd64    # 可以多次使用
```

### 问题：找不到 Go 工具链

Makefile 会优先使用系统路径的 Go，也可以指定：
```bash
export GOROOT=/home/mrcong/data/go
make env
```

## 示例流程

### 完整示例：本地构建所有版本

```bash
# 1. 准备环境
go version

# 2. 安装交叉编译工具链
sudo apt install gcc-arm-linux-gnueabihf gcc-aarch64-linux-gnu -y

# 3. 设置 Go 代理
go env -w GOPROXY=https://goproxy.cn,direct

# 4. 构建所有版本
make local

# 5. 检查输出
ls -la dist/
```

### 完整示例：Docker 构建

```bash
# 1. 准备 Docker
docker version

# 2. 准备 Docker 环境
make docker-prepare

# 3. 在 Docker 中构建
make docker

# 4. 清理容器
make docker-clean
```

## 更多信息

- 查看 Makefile 文件获取更多细节
- 查看 go.mod 了解项目依赖
- 查看架构特定的配置选项
