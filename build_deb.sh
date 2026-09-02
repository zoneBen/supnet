#!/usr/bin/env bash
set -euo pipefail

# SupNet DEB 包构建脚本
# 为各 Linux 架构构建 supnets 和 supnetc 的 .deb 安装包
# 安装路径: /opt/apps/supnets/  和  /opt/apps/supnetc/

# ============ 配置 ============

PROJECT_NAME="supnet"
_raw_version="${VERSION:-$(git describe --tags --always --dirty 2>/dev/null || echo "0.0.0")}"
# 规范化为 DEB 兼容的版本号：
# - 必须以数字开头
# - 用 ~ 代替 -（~ 在 Debian 版本排序中表示预发布，比后面的版本小）
# - 全小写
VERSION="$(echo "${_raw_version}" | sed 's/^v//; s/-dirty/~dirty/; s/-/+/g' | tr '[:upper:]' '[:lower:]')"
# 确保以数字开头
if [[ ! "${VERSION}" =~ ^[0-9] ]]; then
  VERSION="0.0.0+${VERSION}"
fi
unset _raw_version
BUILD_TIME="$(date +"%Y%m%d%H%M")"
GIT_COMMIT="$(git rev-parse --short HEAD 2>/dev/null || echo "unknown")"
MAINTAINER="mrcong <zh-lei@foxmail.com>"

OUTPUT_DIR="dist/deb"
TMP_DIR="dist/deb_tmp"
FRONTEND_DIR="web/supnets"
ASSETS_DIR="assets/supnets/static"

# 目标架构: "go_arch deb_arch display_arch [goarm]"
PLATFORMS=(
  "amd64 amd64 x64"
  "arm64 arm64 arm64"
  "arm armhf armv7 7"
)

# 要打包的组件
COMPONENTS=("supnets" "supnetc")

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

# ============ 默认配置 ============

write_supnets_config() {
  local cfg_path="$1"
  cat > "${cfg_path}" <<'EOF'
bindAddr = "0.0.0.0"
bindPort = 30001
kcpBindPort = 30002
transport.maxPoolCount = 5

webServer.addr = "0.0.0.0"
webServer.port = 30003
webServer.user = "admin"
webServer.password = "Admin@321"
webServer.pprofEnable = false

log.level = "info"
log.maxDays = 3
log.disablePrintColor = false

detailedErrorsToClient = true

auth.method = "token"
auth.token = "26ca2f3dd56b8846033d755a6b"

allowPorts = [
    { start = 30000, end = 40000 }
]
EOF
}

write_supnetc_config() {
  local cfg_path="$1"
  cat > "${cfg_path}" <<'EOF'
serverAddr = "supnet.mrcong.cn"
serverPort = 30001

auth.method = "token"
auth.token = "26ca2f3dd56b8846033d755a6b"

transport.heartbeatInterval = 60
transport.heartbeatTimeout = 90

transport.tls.enable = true
webServer.addr = "127.0.0.1"
webServer.port = 7600
webServer.user = "admin"
webServer.password = "admin"

EOF
}

# ============ 函数 ============

usage() {
  cat <<EOF
SupNet DEB 包构建脚本

用法:
  ./build_deb.sh [选项]

选项:
  -a, --arch <name>       只构建指定架构 (amd64, arm64, armhf)
  -c, --component <name>  只构建指定组件 (supnets, supnetc)
  --no-frontend           跳过前端构建（使用已有的 dist/）
  --no-clean              不清理临时目录
  -h, --help              显示帮助信息

环境变量:
  VERSION                 覆盖版本号（默认从 git tag 获取）
  SKIP_FRONTEND=1         跳过前端构建

示例:
  ./build_deb.sh                           # 构建全部架构的 supnets 和 supnetc
  ./build_deb.sh -a amd64                  # 只构建 amd64
  ./build_deb.sh -a amd64,arm64            # 构建 amd64 和 arm64
  ./build_deb.sh -c supnetc -a armhf       # 只构建 armhf 的 supnetc
EOF
}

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

  info "同步前端产物到 ${ASSETS_DIR}..."
  rm -rf "${ASSETS_DIR}"
  mkdir -p "${ASSETS_DIR}"
  cp -r "${FRONTEND_DIR}/dist/"* "${ASSETS_DIR}/"
  success "前端资源已同步"
}

is_arch_selected() {
  local arch="$1"
  if [[ -z "${SELECTED_ARCHS:-}" ]]; then
    return 0
  fi
  echo "${SELECTED_ARCHS}" | tr ',' '\n' | grep -qx "${arch}"
}

is_component_selected() {
  local comp="$1"
  if [[ -z "${SELECTED_COMPONENTS:-}" ]]; then
    return 0
  fi
  echo "${SELECTED_COMPONENTS}" | tr ',' '\n' | grep -qx "${comp}"
}

get_go_build_tag() {
  local component="$1"
  case "${component}" in
    supnets) echo "frps sqlite_modernc" ;;
    supnetc) echo "frpc sqlite_modernc" ;;
  esac
}

get_component_description() {
  local component="$1"
  case "${component}" in
    supnets) echo "SupNet server - reverse proxy relay with dashboard" ;;
    supnetc) echo "SupNet client - NAT traversal agent" ;;
  esac
}

get_component_section() {
  local component="$1"
  case "${component}" in
    supnets) echo "net" ;;
    supnetc) echo "net" ;;
  esac
}

# 构建单个架构 + 组件的 deb 包
build_deb() {
  local go_arch="$1"
  local deb_arch="$2"
  local display_arch="$3"
  local goarm="${4:-}"
  local component="$5"

  local pkg_name="${component}_${VERSION}_${deb_arch}"
  local pkg_dir="${TMP_DIR}/${pkg_name}"
  local app_dir="/opt/apps/${component}"
  local rootfs_dir="${pkg_dir}/rootfs"
  local debian_dir="${rootfs_dir}/DEBIAN"
  local systemd_dir="${rootfs_dir}/etc/systemd/system"
  local target_app_dir="${rootfs_dir}${app_dir}"

  info "=========================================="
  info "构建 DEB: ${component} (${deb_arch})"
  info "=========================================="

  # 清理并创建目录结构
  rm -rf "${pkg_dir}"
  mkdir -p "${debian_dir}" "${systemd_dir}" "${target_app_dir}"

  # 编译二进制
  info "编译 ${component} (${go_arch})..."
  local build_tags
  build_tags="$(get_go_build_tag "${component}")"

  local -a build_env=(CGO_ENABLED=0 GOOS=linux GOARCH="${go_arch}")
  if [[ -n "${goarm}" ]]; then
    build_env+=("GOARM=${goarm}")
  fi

  env "${build_env[@]}" \
    go build ${BUILDFLAGS} -ldflags "${LDFLAGS}" -tags "${build_tags}" \
    -o "${target_app_dir}/${component}" ./cmd/${component}/

  chmod 755 "${target_app_dir}/${component}"

  # 写入默认配置
  info "生成默认配置文件..."
  local cfg_file="${target_app_dir}/${component}.toml"
  if [[ "${component}" == "supnets" ]]; then
    write_supnets_config "${cfg_file}"
  else
    write_supnetc_config "${cfg_file}"
  fi
  chmod 644 "${cfg_file}"

  # 运行时目录（日志、PID 等）
  mkdir -p "${target_app_dir}/logs"
  mkdir -p "${target_app_dir}/run"

  # README
  local createdate
  createdate="$(date "+%Y-%m-%d %H:%M:%S")"
  cat > "${target_app_dir}/README.txt" <<EOF
软件名称：${component}
软件版本：${VERSION}
创建日期：${createdate}
硬件架构：${deb_arch}
Git Commit：${GIT_COMMIT}
说明：
安装路径：${app_dir}
配置文件：${app_dir}/${component}.toml
日志目录：${app_dir}/logs/
服务名：${component}.service
管理命令：systemctl {start|stop|restart|status} ${component}
EOF
  chmod 644 "${target_app_dir}/README.txt"

  # systemd service 文件
  info "生成 systemd service..."
  cat > "${systemd_dir}/${component}.service" <<EOF
[Unit]
Description=SupNet ${component} service
After=network.target
Wants=network.target

[Service]
Type=simple
User=root
WorkingDirectory=${app_dir}
ExecStart=${app_dir}/${component} -c ${app_dir}/${component}.toml
Restart=always
RestartSec=5
TimeoutStopSec=30
KillMode=process
StandardOutput=append:${app_dir}/logs/${component}.log
StandardError=append:${app_dir}/logs/${component}.err.log

[Install]
WantedBy=multi-user.target
EOF
  chmod 644 "${systemd_dir}/${component}.service"

  # DEBIAN/control
  local desc
  desc="$(get_component_description "${component}")"
  local section
  section="$(get_component_section "${component}")"

  cat > "${debian_dir}/control" <<EOF
Package: ${component}
Version: ${VERSION}
Section: ${section}
Priority: optional
Architecture: ${deb_arch}
Maintainer: ${MAINTAINER}
Provides: ${component}
Description: ${desc}
 SupNet is a reverse proxy / NAT-traversal tool (fork of frp).
 This package installs the ${component} binary under ${app_dir}
 with a systemd service that starts on boot.
 .
 Config: ${app_dir}/${component}.toml
 Logs:   ${app_dir}/logs/
EOF

  # DEBIAN/conffiles - 标记为配置文件，升级时保留
  cat > "${debian_dir}/conffiles" <<EOF
${app_dir}/${component}.toml
EOF
  chmod 644 "${debian_dir}/conffiles"

  # DEBIAN/postinst
  cat > "${debian_dir}/postinst" <<'POSTINST_EOF'
#!/bin/bash
set -e

APP_NAME="__APP_NAME__"
APP_DIR="/opt/apps/__APP_NAME__"

case "$1" in
  configure)
    echo "Configuring ${APP_NAME}..."

    # 确保目录权限
    mkdir -p "${APP_DIR}/logs"
    mkdir -p "${APP_DIR}/run"
    chmod 755 "${APP_DIR}"
    chmod 755 "${APP_DIR}/logs"
    chmod 755 "${APP_DIR}/run"

    # 启用并启动服务
    if command -v systemctl >/dev/null 2>&1; then
      systemctl daemon-reload || true
      systemctl enable "${APP_NAME}.service" || true
      if systemctl is-active --quiet "${APP_NAME}.service" 2>/dev/null; then
        systemctl restart "${APP_NAME}.service" || echo "Warning: Failed to restart ${APP_NAME}.service"
      else
        systemctl start "${APP_NAME}.service" || echo "Warning: Failed to start ${APP_NAME}.service"
      fi
    fi

    echo "${APP_NAME} installed successfully."
    echo "  Config: ${APP_DIR}/${APP_NAME}.toml"
    echo "  Logs:   ${APP_DIR}/logs/"
    echo "  Manage: systemctl {start|stop|restart|status} ${APP_NAME}"
    ;;
  abort-upgrade|abort-remove|abort-deconfigure)
    ;;
  *)
    echo "postinst called with unknown argument: $1" >&2
    ;;
esac

exit 0
POSTINST_EOF
  # 替换占位符
  sed -i "s/__APP_NAME__/${component}/g" "${debian_dir}/postinst"
  chmod 755 "${debian_dir}/postinst"

  # DEBIAN/prerm
  cat > "${debian_dir}/prerm" <<'PRERM_EOF'
#!/bin/bash
set -e

APP_NAME="__APP_NAME__"

case "$1" in
  remove|deconfigure)
    echo "Stopping ${APP_NAME} service..."
    if command -v systemctl >/dev/null 2>&1; then
      systemctl stop "${APP_NAME}.service" 2>/dev/null || true
      systemctl disable "${APP_NAME}.service" 2>/dev/null || true
    fi
    ;;
  upgrade|failed-upgrade)
    ;;
  *)
    echo "prerm called with unknown argument: $1" >&2
    ;;
esac

exit 0
PRERM_EOF
  sed -i "s/__APP_NAME__/${component}/g" "${debian_dir}/prerm"
  chmod 755 "${debian_dir}/prerm"

  # DEBIAN/postrm
  cat > "${debian_dir}/postrm" <<'POSTRM_EOF'
#!/bin/bash
set -e

APP_NAME="__APP_NAME__"
APP_DIR="/opt/apps/__APP_NAME__"

case "$1" in
  remove|upgrade|deconfigure)
    if command -v systemctl >/dev/null 2>&1; then
      systemctl daemon-reload || true
    fi
    ;;
  purge)
    echo "Purging ${APP_NAME} data..."
    # 彻底删除整个应用目录（含日志、数据库等）
    rm -rf "${APP_DIR}"
    # 清理 /opt/apps 空目录
    rmdir "/opt/apps" 2>/dev/null || true
    ;;
  failed-upgrade|abort-install|abort-upgrade|disappear)
    ;;
  *)
    echo "postrm called with unknown argument: $1" >&2
    ;;
esac

exit 0
POSTRM_EOF
  sed -i "s/__APP_NAME__/${component}/g" "${debian_dir}/postrm"
  chmod 755 "${debian_dir}/postrm"

  # 构建 .deb
  info "打包 ${pkg_name}.deb ..."
  mkdir -p "${OUTPUT_DIR}"
  local output_file="${OUTPUT_DIR}/${pkg_name}.deb"
  dpkg-deb --build --root-owner-group "${rootfs_dir}" "${output_file}" >/dev/null

  local size
  size="$(du -h "${output_file}" | cut -f1)"
  success "完成: ${pkg_name}.deb (${size})"
}

# ============ 主流程 ============

SELECTED_ARCHS=""
SELECTED_COMPONENTS=""
SKIP_FRONTEND="${SKIP_FRONTEND:-0}"
NO_CLEAN=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    -a|--arch)
      SELECTED_ARCHS="$2"
      shift 2
      ;;
    -c|--component)
      SELECTED_COMPONENTS="$2"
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

if ! command -v dpkg-deb &>/dev/null; then
  error "未找到 dpkg-deb，请先安装: apt install dpkg-dev"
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

# 构建前端（supnets 需要，supnetc 不需要，但只构建一次不影响）
build_frontend

# 构建各架构各组件
built_count=0
for platform in "${PLATFORMS[@]}"; do
  read -r go_arch deb_arch display_arch goarm <<<"${platform}"

  if ! is_arch_selected "${deb_arch}"; then
    continue
  fi

  for component in "${COMPONENTS[@]}"; do
    if ! is_component_selected "${component}"; then
      continue
    fi

    if ! build_deb "${go_arch}" "${deb_arch}" "${display_arch}" "${goarm:-}" "${component}"; then
      error "构建失败: ${component} ${deb_arch}"
      exit 1
    fi
    built_count=$((built_count + 1))
  done
done

# 清理临时目录
if [[ "${NO_CLEAN}" -eq 0 ]]; then
  rm -rf "${TMP_DIR}"
fi

# 汇总
echo
success "=========================================="
success "全部 DEB 包构建完成! 共 ${built_count} 个"
success "=========================================="
echo
info "输出目录: ${OUTPUT_DIR}/"
ls -lh "${OUTPUT_DIR}/" | tail -n +2
echo
