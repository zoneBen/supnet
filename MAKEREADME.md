# SupNet Makefile 使用指南

## 概述

新的 Makefile 支持两种主要构建方式：

1. **本地构建** - 使用已安装的 Go 和交叉编译工具
2. **Docker 构建** - 使用预配置的 Docker 容器（推荐用于跨平台构建）

## 使用方法

### 本地构建

```bash
# 基本环境检查
make env

# 快速构建当前平台（推荐用于开发）
make quick

# 构建所有本地平台（需要安装交叉编译工具）
make local

# 或者单独构建特定平台
make build-amd64
make build-arm
make build-arm64
```

### Docker 构建（推荐）

```bash
# 1. 构建 Docker 镜像（只需执行一次）
make docker-image

# 2. 在 Docker 中构建所有平台
make docker

# 3. 或者单独构建特定平台
make docker-amd64
make docker-arm
make docker-arm64

# 4. 清理 Docker 镜像（可选）
make docker-clean
```

## 本地构建要求

### 交叉编译工具安装

如果要在本地进行交叉编译，需要安装相应工具链：

```bash
# Ubuntu/Debian 系统
sudo apt install gcc-arm-linux-gnueabi g++-arm-linux-gnueabi -y
sudo apt install gcc-arm-linux-gnueabihf g++-arm-linux-gnueabihf -y
sudo apt install gcc-aarch64-linux-gnu g++-aarch64-linux-gnu -y
```

## Docker 构建的优势

使用 Docker 构建有以下优势：

1. **无需配置环境** - Docker 容器内已包含所有依赖
2. **跨平台兼容性好** - 确保在所有环境下构建一致
3. **易于维护** - 通过 Dockerfile 可以清晰看到所有依赖

## 构建输出位置

构建输出会被放在以下目录：

```
dist/
├── supnets         → amd64 服务器端
├── supnetc         → amd64 客户端
├── supnets-amd64   → amd64 服务器端
├── supnetc-amd64   → amd64 客户端
├── supnets-arm     → ARMv7 服务器端
├── supnetc-arm     → ARMv7 客户端
├── supnets-arm64   → ARM64 服务器端
└── supnetc-arm64   → ARM64 客户端
```

## 发布相关命令

```bash
# 打包为发布版本（包括压缩二进制）
make release

# 仅压缩二进制（需要安装 UPX）
make compress

# 查看构建信息
make info
```

## 测试和检查命令

```bash
# 运行所有 Go 测试
make test

# 代码静态检查
make vet

# 格式化代码
make fmt

# 清理构建产物
make clean
```

## Makefile 变量配置

可以通过环境变量修改默认行为：

```bash
# 自定义输出目录
OUTPUT_DIR=./output make local

# 自定义 Docker 镜像名称
DOCKER_IMAGE=my-supnet-builder make docker-image

# 启用/禁用 CGO
CGO_ENABLED=0 make build
```

## 常见问题

### 1. Docker 挂载问题

如果遇到 `invalid mode: /go/src/supnet` 等问题，新的方案已经修复了！使用 `make docker` 即可。

### 2. 构建速度慢

Docker 镜像构建首次会较慢，但后续使用已构建的镜像会快很多。

### 3. 如何指定不同的 Go 安装位置

修改环境变量 `GOROOT` 即可，或者直接在命令前加：

```bash
GOROOT=/path/to/your/go make local
```

## 快速上手示例

### 开发阶段

```bash
# 快速构建当前平台进行测试
make quick
```

### 生产发布阶段

```bash
# 使用 Docker 确保跨平台一致性
make docker-image  # 构建镜像（第一次）
make docker        # 构建所有平台
make release       # 打包发布
```

### 本地快速测试

```bash
# 只需要本地运行
make build
./bin/supnets -v
./bin/supnetc -v
```

## 兼容性

新的 Makefile 保留了原有 FRP 项目的所有命令，如：
- `make frps` (构建服务端)
- `make frpc` (构建客户端)
- `make build` (同时构建两者)

这些命令现在都可以正常工作，并对应到 `supnets` 和 `supnetc` 二进制文件。
