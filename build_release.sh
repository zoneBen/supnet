#!/usr/bin/env bash
set -euo pipefail

# SupNet 一键编译打包脚本
# 支持多系统、多架构交叉编译，包含前端资源，输出命名规范的 zip 包

# ============ 配置 ============

PROJECT_NAME="supnet"
VERSION="${VERSION:-$(git describe --tags --always --dirty 2>/dev/null || echo "v0.0.0")}"
BUILD_TIME="$(date +"%Y%m%d%H%M")"
GIT_COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")"

OUTPUT_DIR="dist/release"
TMP_DIR="dist/build_tmp"
FRONTEND_DIR="web/supnets"
ASSETS_DIR="assets/supnets/static"

# 目标平台: "os arch arch_display_name"
# arch_display_name 用于包名（x64 / x86 / arm64 / armv7）
PLATFORMS=(
  # "linux amd64 x64"
  # "linux arm64 arm64"
  # "linux arm armv7"
  "windows amd64 x64"
  # "windows arm64 arm64"
  # "windows 386 x86"
  # "darwin amd64 x64"
  # "darwin arm64 arm64"
)

LDFLAGS="-X main.Version=${VERSION} -X main.BuildTime=${BUILD_TIME} -X main.GitCommit=${GIT_COMMIT} -s -w"
BUILDFLAGS="-buildvcs=false -trimpath"

# ============ 颜色输出 ============

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

info()    { echo -e "${CYAN}[INFO]${NC} $*"; }
success() { echo -e "${GREEN}[OK]${NC} $*"; }
warn()    { echo -e "${YELLOW}[WARN]${NC} $*"; }
error()   { echo -e "${RED}[ERR]${NC} $*" >&2; }

# ============ 函数 ============

usage() {
  cat <<EOF
SupNet 一键编译打包脚本

用法:
  ./build_release.sh [选项]

选项:
  -p, --platform <name>   只构建指定平台（如 linux_amd64, windows_amd64）
                          可用: linux_x64, linux_arm64, linux_armv7,
                                windows_x64, windows_arm64, windows_x86,
                                darwin_x64, darwin_arm64
  --no-frontend           跳过前端构建（使用已有的 dist/）
  --no-clean              不清理临时目录
  -h, --help              显示帮助信息

环境变量:
  VERSION                 覆盖版本号（默认从 git tag 获取）
  SKIP_FRONTEND=1         跳过前端构建

示例:
  ./build_release.sh                          # 构建全部平台
  ./build_release.sh -p windows_x64           # 只构建 Windows x64
  ./build_release.sh -p linux_x64,linux_arm64 # 构建两个平台
EOF
}

# 构建前端
build_frontend() {
  if [[ "${SKIP_FRONTEND:-0}" == "1" ]]; then
    info "跳过前端构建（SKIP_FRONTEND=1）"
    return 0
  fi

  info "构建前端..."
  if [[ ! -d "${FRONTEND_DIR}/node_modules" ]]; then
    info "安装前端依赖..."
    (cd "${FRONTEND_DIR}" && npm install)
  fi

  (cd "${FRONTEND_DIR}" && npm run build)
  success "前端构建完成"

  # 同步到 assets 目录，供 Go embed 打包
  info "同步前端产物到 ${ASSETS_DIR}..."
  rm -rf "${ASSETS_DIR}"
  mkdir -p "${ASSETS_DIR}"
  cp -r "${FRONTEND_DIR}/dist/"* "${ASSETS_DIR}/"
  success "前端资源已同步"
}

# 构建单个平台
build_platform() {
  local os="$1"
  local arch="$2"
  local arch_display="$3"

  local platform_tag="${os}_${arch_display}"
  local pkg_name="${PROJECT_NAME}_${os}_${arch_display}_${VERSION}_${BUILD_TIME}"
  local pkg_dir="${TMP_DIR}/${pkg_name}"
  local server_bin="supnets"
  local client_bin="supnetc"

  if [[ "${os}" == "windows" ]]; then
    server_bin="supnets.exe"
    client_bin="supnetc.exe"
  fi

  info "=========================================="
  info "构建: ${os}/${arch} (${arch_display})"
  info "=========================================="

  # 准备包目录
  rm -rf "${pkg_dir}"
  mkdir -p "${pkg_dir}"

  # 构建服务端（sqlite_modernc: 纯Go SQLite，无需CGO）
  info "编译服务端 (supnets)..."
  CGO_ENABLED=0 GOOS="${os}" GOARCH="${arch}" GOARM=7 \
    go build ${BUILDFLAGS} -ldflags "${LDFLAGS}" -tags "frps sqlite_modernc" \
    -o "${pkg_dir}/${server_bin}" ./cmd/supnets/

  # 构建客户端（sqlite_modernc: 纯Go SQLite，无需CGO）
  info "编译客户端 (supnetc)..."
  CGO_ENABLED=0 GOOS="${os}" GOARCH="${arch}" GOARM=7 \
    go build ${BUILDFLAGS} -ldflags "${LDFLAGS}" -tags "frpc sqlite_modernc" \
    -o "${pkg_dir}/${client_bin}" ./cmd/supnetc/

  # 复制配置文件
  info "复制配置文件..."
  if [[ -f "conf/supnets.toml" ]]; then
    cp "conf/supnets.toml" "${pkg_dir}/supnets.toml"
  elif [[ -f "supnets.toml" ]]; then
    cp "supnets.toml" "${pkg_dir}/supnets.toml"
  fi

  if [[ -f "conf/supnetc.toml" ]]; then
    cp "conf/supnetc.toml" "${pkg_dir}/supnetc.toml"
  elif [[ -f "supnetc.toml" ]]; then
    cp "supnetc.toml" "${pkg_dir}/supnetc.toml"
  fi

  # 打包
  info "打包 ${pkg_name}.zip ..."
  mkdir -p "${OUTPUT_DIR}"
  local output_abs
  output_abs="$(cd "${OUTPUT_DIR}" && pwd)"
  (cd "${TMP_DIR}" && zip -r -q "${output_abs}/${pkg_name}.zip" "${pkg_name}/")

  local size
  size=$(du -h "${OUTPUT_DIR}/${pkg_name}.zip" | cut -f1)
  success "完成: ${pkg_name}.zip (${size})"
}

# 检查是否为选中的平台
is_selected() {
  local platform_tag="$1"
  if [[ -z "${SELECTED_PLATFORMS:-}" ]]; then
    return 0
  fi
  echo "${SELECTED_PLATFORMS}" | tr ',' '\n' | grep -qx "${platform_tag}"
}

# ============ 主流程 ============

SELECTED_PLATFORMS=""
SKIP_FRONTEND="${SKIP_FRONTEND:-0}"
NO_CLEAN=0

# 解析参数
while [[ $# -gt 0 ]]; do
  case "$1" in
    -p|--platform)
      SELECTED_PLATFORMS="$2"
      shift 2
      ;;
    --no-frontend)
      SKIP_FRONTEND=1
      shift
      ;;
    --no-clean)
      NO_CLEAN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      error "未知参数: $1"
      usage
      exit 1
      ;;
  esac
done

# 前置检查
if ! command -v go &>/dev/null; then
  error "未找到 go，请先安装 Go 工具链"
  exit 1
fi

if ! command -v zip &>/dev/null; then
  error "未找到 zip，请先安装: apt install zip / yum install zip"
  exit 1
fi

cd "$(dirname "$0")"

info "项目: ${PROJECT_NAME}"
info "版本: ${VERSION}"
info "构建时间: ${BUILD_TIME}"
info "提交: ${GIT_COMMIT}"
info "输出目录: ${OUTPUT_DIR}/"
echo

# 清理旧的构建产物
if [[ "${NO_CLEAN}" -eq 0 ]]; then
  rm -rf "${TMP_DIR}"
fi
mkdir -p "${OUTPUT_DIR}" "${TMP_DIR}"

# 构建前端（一次即可，所有平台共享同一份 embed 资源）
build_frontend

# 构建各平台
built_count=0
for platform in "${PLATFORMS[@]}"; do
  read -r os arch arch_display <<<"${platform}"
  platform_tag="${os}_${arch_display}"

  if ! is_selected "${platform_tag}"; then
    continue
  fi

  if ! build_platform "${os}" "${arch}" "${arch_display}"; then
    error "构建失败: ${platform_tag}"
    exit 1
  fi
  built_count=$((built_count + 1))
done

# 清理临时目录
if [[ "${NO_CLEAN}" -eq 0 ]]; then
  rm -rf "${TMP_DIR}"
fi

# 汇总
echo
success "=========================================="
success "全部构建完成! 共 ${built_count} 个包"
success "=========================================="
echo
info "输出目录: ${OUTPUT_DIR}/"
ls -lh "${OUTPUT_DIR}/" | tail -n +2
echo
