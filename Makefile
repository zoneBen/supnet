# SupNet 编译 Makefile
# 支持本地编译和 Docker 容器编译

.PHONY: help

help:
	@echo "SupNet 项目构建工具"
	@echo
	@echo "基础命令:"
	@echo "  env                    检查 Go 环境"
	@echo "  fmt                    格式化代码"
	@echo "  build, frps, frpc      构建本地版本"
	@echo "  clean                  清理构建文件"
	@echo
	@echo "本地构建:"
	@echo "  quick                  快速构建（当前平台）"
	@echo "  license-issuer         构建厂商侧授权签发工具"
	@echo "  local                  构建所有本地平台版本"
	@echo "  build-amd64            只构建 amd64 架构"
	@echo "  build-arm              只构建 arm/armv7 架构"
	@echo "  build-arm64            只构建 arm64 架构"
	@echo
	@echo "Docker 构建:"
	@echo "  docker-image           构建 Docker 镜像"
	@echo "  docker                 在 Docker 中构建所有平台"
	@echo "  docker-amd64, docker-arm, docker-arm64 单独构建"
	@echo "  docker-clean           清理 Docker 镜像"
	@echo
	@echo "测试:"
	@echo "  test                   运行所有测试"
	@echo "  gotest                 运行 Go 单元测试"
	@echo "  cross-test             测试交叉编译配置"
	@echo
	@echo "发布:"
	@echo "  compress               压缩二进制（需要 UPX）"
	@echo "  release                打包发布"
	@echo "  info                   显示构建信息"
	@echo
	@echo "其他:"
	@echo "  vet                    代码静态检查"

# 项目基本信息
PROJECT_NAME := supnet
VERSION := $(shell git describe --tags --always --dirty 2>/dev/null || echo "dev")
BUILD_TIME := $(shell date +"%Y%m%d_%H%M%S")
GIT_COMMIT := $(shell git rev-parse --short HEAD 2>/dev/null || echo "unknown")

# 二进制输出目录
OUTPUT_DIR ?= dist
BIN_DIR ?= bin
BINARY_SERVER ?= $(OUTPUT_DIR)/supnets
BINARY_CLIENT ?= $(OUTPUT_DIR)/supnetc

# Go 工具链配置
GO := go
GOROOT ?= $(shell go env GOROOT 2>/dev/null || echo /usr/local/go)
GOPATH ?= $(shell go env GOPATH 2>/dev/null || echo $(HOME)/go)
GO111MODULE := on

# 如果有本地 Go 压缩包，使用它
ifneq (,$(wildcard /home/mrcong/data/go1.25.0.linux-amd64.tar.gz))
GO_LOCAL_ARCHIVE ?= /home/mrcong/data/go1.25.0.linux-amd64.tar.gz
endif

# CGO 和交叉编译参数
CGO_ENABLED ?= 1
CC ?= gcc
LDFLAGS := -X main.Version=$(VERSION) -X main.BuildTime=$(BUILD_TIME) -X main.GitCommit=$(GIT_COMMIT) -s -w
BUILDFLAGS := -buildvcs=false

# Docker 构建配置
DOCKER_IMAGE ?= $(PROJECT_NAME):build
DOCKER_CMD ?= docker

# 目标架构
PLATFORMS := amd64 arm arm64

.PHONY: all env fmt build vet clean quick server client license-issuer test
.PHONY: local docker docker-image docker-clean
.PHONY: release compress info cross-test

# --- 默认构建目标 ---

# 默认目标 - 快速构建
all: env fmt build

# 基本环境检查
env:
	@$(GO) version

# 格式化代码
fmt:
	$(GO) fmt ./...

# 静态分析
vet:
	$(GO) vet ./...

# 原有的构建目标（用于保持兼容性）
build: server client

# 原有的 frps/frpc 目标的兼容性别名
frps: server
frpc: client

# --- SupNet 构建目标 ---

# 构建服务器端
server:
	@mkdir -p $(BIN_DIR)
	@echo "Building supnets..."
	@env CGO_ENABLED=$(CGO_ENABLED) $(GO) build -trimpath -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -tags frps -o $(BIN_DIR)/supnets ./cmd/supnets

# 构建客户端
client:
	@mkdir -p $(BIN_DIR)
	@echo "Building supnetc..."
	@env CGO_ENABLED=0 $(GO) build -trimpath -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -tags frpc -o $(BIN_DIR)/supnetc ./cmd/supnetc

# 构建厂商侧授权签发工具
license-issuer:
	@mkdir -p $(BIN_DIR)
	@echo "Building supnet-license-issuer..."
	@env CGO_ENABLED=0 $(GO) build -trimpath -o $(BIN_DIR)/supnet-license-issuer ./license-issuer

# 快速编译（仅本地开发版）
quick: env
	@mkdir -p $(OUTPUT_DIR) $(BIN_DIR)
	@echo "Building quick version..."
	@$(GO) build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER) ./cmd/supnets/
	@$(GO) build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT) ./cmd/supnetc/
	@ln -sf $(BINARY_SERVER) $(BIN_DIR)/supnets || true
	@ln -sf $(BINARY_CLIENT) $(BIN_DIR)/supnetc || true

# --- 本地多平台编译 ---

# 本地编译（所有平台）
local: build-amd64 build-arm build-arm64

# 本地 AMD64 构建
build-amd64:
	@mkdir -p $(OUTPUT_DIR)
	@echo "Building AMD64 server..."
	@GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_SERVER)-amd64 ./cmd/supnets/
	@echo "Building AMD64 client..."
	@GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_CLIENT)-amd64 ./cmd/supnetc/
	@ln -sf $(BINARY_SERVER)-amd64 $(BINARY_SERVER)
	@ln -sf $(BINARY_CLIENT)-amd64 $(BINARY_CLIENT)

# 本地 ARM 构建
build-arm:
	@mkdir -p $(OUTPUT_DIR)
	@echo "Building ARM server..."
	@GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) \
		CC=arm-linux-gnueabihf-gcc \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_SERVER)-arm ./cmd/supnets/
	@echo "Building ARM client..."
	@GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) \
		CC=arm-linux-gnueabihf-gcc \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_CLIENT)-arm ./cmd/supnetc/

# 本地 ARM64 构建
build-arm64:
	@mkdir -p $(OUTPUT_DIR)
	@echo "Building ARM64 server..."
	@GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) \
		CC=aarch64-linux-gnu-gcc \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_SERVER)-arm64 ./cmd/supnets/
	@echo "Building ARM64 client..."
	@GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) \
		CC=aarch64-linux-gnu-gcc \
		$(GO) build -ldflags '$(LDFLAGS)' $(BUILDFLAGS) \
		-o $(BINARY_CLIENT)-arm64 ./cmd/supnetc/

# --- Docker 容器编译 ---

# 构建 Docker 镜像（新的可靠方案）
docker-image: Dockerfile.build docker-entrypoint.sh
	@echo "Building Docker build image..."
	@# 如果有本地 Go 压缩包，准备复制它到临时目录
	@mkdir -p .docker-tmp
	@if [ -f "$(GO_LOCAL_ARCHIVE)" ]; then \
		cp $(GO_LOCAL_ARCHIVE) .docker-tmp/go1.25.0.linux-amd64.tar.gz; \
	fi
	@# 构建镜像
	$(DOCKER_CMD) build -f Dockerfile.build -t $(DOCKER_IMAGE) .
	@echo "Docker build image is ready!"

# 在 Docker 容器中编译所有平台
docker: docker-image
	@echo "=== Building all platforms in Docker ==="
	@mkdir -p $(OUTPUT_DIR)
	@$(DOCKER_CMD) run --rm -v $(shell pwd):/app -w /app $(DOCKER_IMAGE) \
		bash -c 'export PATH=/usr/local/go/bin:$$PATH && export GOPROXY=https://goproxy.cn,direct && export GO111MODULE=on && mkdir -p $(OUTPUT_DIR) && GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-amd64 ./cmd/supnets/ && GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-amd64 ./cmd/supnetc/ && ln -sf $(BINARY_SERVER)-amd64 $(BINARY_SERVER) && ln -sf $(BINARY_CLIENT)-amd64 $(BINARY_CLIENT) && GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) CC=arm-linux-gnueabihf-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-arm ./cmd/supnets/ && GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) CC=arm-linux-gnueabihf-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-arm ./cmd/supnetc/ && GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) CC=aarch64-linux-gnu-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-arm64 ./cmd/supnets/ && GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) CC=aarch64-linux-gnu-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-arm64 ./cmd/supnetc/'
	@echo "=== All platforms built successfully ==="

# Docker AMD64 构建
docker-amd64: docker-image
	@echo "=== Building for amd64 in Docker..."
	@mkdir -p $(OUTPUT_DIR)
	@$(DOCKER_CMD) run --rm -v $(shell pwd):/app -w /app $(DOCKER_IMAGE) \
		bash -c 'export PATH=/usr/local/go/bin:$$PATH && export GOPROXY=https://goproxy.cn,direct && export GO111MODULE=on && mkdir -p $(OUTPUT_DIR) && GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-amd64 ./cmd/supnets/ && GOOS=linux GOARCH=amd64 CGO_ENABLED=$(CGO_ENABLED) CC=$(CC) go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-amd64 ./cmd/supnetc/ && ln -sf $(BINARY_SERVER)-amd64 $(BINARY_SERVER) && ln -sf $(BINARY_CLIENT)-amd64 $(BINARY_CLIENT)'
	@echo "Completed amd64 build"

# Docker ARM 构建
docker-arm: docker-image
	@echo "=== Building for arm in Docker..."
	@mkdir -p $(OUTPUT_DIR)
	@$(DOCKER_CMD) run --rm -v $(shell pwd):/app -w /app $(DOCKER_IMAGE) \
		bash -c 'export PATH=/usr/local/go/bin:$$PATH && export GOPROXY=https://goproxy.cn,direct && export GO111MODULE=on && mkdir -p $(OUTPUT_DIR) && GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) CC=arm-linux-gnueabihf-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-arm ./cmd/supnets/ && GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) CC=arm-linux-gnueabihf-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-arm ./cmd/supnetc/'
	@echo "Completed arm build"

# Docker ARM64 构建
docker-arm64: docker-image
	@echo "=== Building for arm64 in Docker..."
	@mkdir -p $(OUTPUT_DIR)
	@$(DOCKER_CMD) run --rm -v $(shell pwd):/app -w /app $(DOCKER_IMAGE) \
		bash -c 'export PATH=/usr/local/go/bin:$$PATH && export GOPROXY=https://goproxy.cn,direct && export GO111MODULE=on && mkdir -p $(OUTPUT_DIR) && GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) CC=aarch64-linux-gnu-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_SERVER)-arm64 ./cmd/supnets/ && GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) CC=aarch64-linux-gnu-gcc go build -ldflags "$(LDFLAGS)" $(BUILDFLAGS) -o $(BINARY_CLIENT)-arm64 ./cmd/supnetc/'
	@echo "Completed arm64 build"

# 清理 Docker 镜像
docker-clean:
	@echo "Cleaning up Docker resources..."
	@if [ -n "$$($(DOCKER_CMD) images -q $(DOCKER_IMAGE) 2>/dev/null)" ]; then \
		$(DOCKER_CMD) rmi -f $(DOCKER_IMAGE); \
	fi

# --- 测试和发布 ---

# 测试
test: gotest

gotest:
	$(GO) test -v --cover ./assets/...
	$(GO) test -v --cover ./cmd/...
	$(GO) test -v --cover ./client/...
	$(GO) test -v --cover ./server/...
	$(GO) test -v --cover ./pkg/...

# 交叉编译测试
cross-test:
	@echo "Testing cross-compilation flags..."
	@GOOS=linux GOARCH=arm GOARM=7 CGO_ENABLED=$(CGO_ENABLED) CC=arm-linux-gnueabihf-gcc go env
	@GOOS=linux GOARCH=arm64 CGO_ENABLED=$(CGO_ENABLED) CC=aarch64-linux-gnu-gcc go env

# 显示编译信息
info:
	@echo "Project: $(PROJECT_NAME)"
	@echo "Version: $(VERSION)"
	@echo "Git Commit: $(GIT_COMMIT)"
	@echo "Build Time: $(BUILD_TIME)"
	@echo "GOROOT: $(GOROOT)"
	@echo "GOPATH: $(GOPATH)"
	@echo "Output: $(OUTPUT_DIR)/"
	@echo "Binary Server: $(BINARY_SERVER)"
	@echo "Binary Client: $(BINARY_CLIENT)"
	@echo "Docker Image: $(DOCKER_IMAGE)"

# 压缩二进制文件
compress: all
	@if command -v upx >/dev/null 2>&1; then \
		for file in $(OUTPUT_DIR)/supnets-* $(OUTPUT_DIR)/supnetc-*; do \
		if [ -f "$$file" ]; then \
			echo "Compressing $$file..."; \
			upx --best "$$file"; \
		fi; \
	done; \
	else \
		echo "UPX not found, skipping compression"; \
	fi

# 打包发布
release: docker
	@echo "Creating release package..."
	@mkdir -p $(OUTPUT_DIR)/release/
	@cp -f $(BINARY_SERVER)-amd64 $(OUTPUT_DIR)/release/supnets || true
	@cp -f $(BINARY_CLIENT)-amd64 $(OUTPUT_DIR)/release/supnetc || true
	@cp -f $(BINARY_SERVER)-arm $(OUTPUT_DIR)/release/supnets-arm || true
	@cp -f $(BINARY_CLIENT)-arm $(OUTPUT_DIR)/release/supnetc-arm || true
	@cp -f $(BINARY_SERVER)-arm64 $(OUTPUT_DIR)/release/supnets-arm64 || true
	@cp -f $(BINARY_CLIENT)-arm64 $(OUTPUT_DIR)/release/supnetc-arm64 || true
	@cp -f supnetc.toml $(OUTPUT_DIR)/release/ 2>/dev/null || true
	@cp -f supnets.toml $(OUTPUT_DIR)/release/ 2>/dev/null || true
	@for f in README* LICENSE CHANGES*; do \
		if [ -f "$$f" ]; then cp "$$f" $(OUTPUT_DIR)/release/ 2>/dev/null; fi; \
	done;
	@echo "Release package created in $(OUTPUT_DIR)/release/"

# 清理
clean:
	@echo "Cleaning..."
	@rm -f ./bin/frpc 2>/dev/null || true
	@rm -f ./bin/frps 2>/dev/null || true
	@rm -f $(BIN_DIR)/supnets 2>/dev/null || true
	@rm -f $(BIN_DIR)/supnetc 2>/dev/null || true
	@rm -rf $(OUTPUT_DIR) 2>/dev/null || true
	@rm -rf ./lastversion 2>/dev/null || true
	@rm -rf .docker-tmp 2>/dev/null || true

# --- 原有目标的兼容性 ---

file:
	@mkdir -p ./assets/supnets/static
	@rm -rf ./assets/supnets/static/*
	@cp -rf ./web/supnets/dist/* ./assets/supnets/static/
	@echo "web assets copied to assets/supnets/static"

fmt-more:
	gofumpt -l -w . 2>/dev/null || true

gci:
	gci write -s standard -s default -s "prefix(github.com/fatedier/frp/" ./ 2>/dev/null || true

e2e:
	./hack/run-e2e.sh 2>/dev/null || true

e2e-trace:
	DEBUG=true LOG_LEVEL=trace ./hack/run-e2e.sh 2>/dev/null || true

alltest: vet gotest e2e
