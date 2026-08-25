#!/bin/bash

# 参数处理：前两个必填，后三个可选
if [ $# -lt 2 ]; then
    echo "Usage: $0 <app_name> <autostart_apps> [arch] [version] [overfs_path]"
    echo "Example: $0 testapp './app1,./app2' arm64 1.0.0 ./rootfs/"
    echo "Default: arch=arm64, version=1.0.0, overfs_path=(none)"
    exit 1
fi

APP_NAME=$1
AUTOSTART_APPS_CSV=$2

# 后三个参数：使用默认值
ARCH=${3:-arm64}
VERSION=${4:-1.0.0}
OVERFS=${5:-}

# 校验前两个参数
if [ -z "$APP_NAME" ] || [ -z "$AUTOSTART_APPS_CSV" ]; then
    echo "Error: app_name and autostart_apps cannot be empty."
    exit 1
fi

# 工作目录
PACKAGE_DIR="${APP_NAME}_package"
APP_ROOT="${PACKAGE_DIR}/rootfs"
DEBIAN_DIR="${APP_ROOT}/DEBIAN"
SYSTEMD_DIR="${APP_ROOT}/etc/systemd/system"
OPT_APP_DIR="${APP_ROOT}/opt/apps/${APP_NAME}"

# 清理旧构建
rm -rf "${PACKAGE_DIR}"
mkdir -p "${DEBIAN_DIR}" "${SYSTEMD_DIR}" "${OPT_APP_DIR}"

# 复制 overfs 内容（如果指定了且路径存在）
if [ -n "$OVERFS" ] && [ -d "$OVERFS" ]; then
    echo "Copying overfs content from: $OVERFS"
    cp -r "${OVERFS}"/* "${APP_ROOT}/" 2>/dev/null || true
    cp -r "${OVERFS}"/.[^.]* "${APP_ROOT}/" 2>/dev/null || true  # 隐藏文件
else
    if [ -n "$OVERFS" ]; then
        echo "Warning: overfs path '$OVERFS' not found or not a directory. Skipping."
    fi
fi

# 当前时间
CREATEDATE=$(date "+%Y-%m-%d %H:%M:%S")

# ================================
# 生成 README.txt
# ================================
cat << EOF > "${OPT_APP_DIR}/README.txt"
软件名称：${APP_NAME}
软件版本: ${VERSION}
创建日期：${CREATEDATE}
硬件架构：${ARCH}
说明：
此软件包由 pack_deb.sh 自动生成。
包含多个独立运行的服务。
EOF

# ================================
# 生成环境文件（可选）
# ================================
cat << EOF > "${OPT_APP_DIR}/env"
# 示例环境变量（可修改）
# LANG=en_US.UTF-8
EOF

# ================================
# 解析自启动程序列表
# ================================
IFS=',' read -ra APPS <<< "$AUTOSTART_APPS_CSV"
SERVICES=()  # 存储服务名（即文件名）

for app_entry in "${APPS[@]}"; do
    # 去空格
    app_entry=$(echo "$app_entry" | xargs)
    if [ -z "$app_entry" ]; then
        continue
    fi

    base_name=$(basename "$app_entry")
    service_file="${SYSTEMD_DIR}/${base_name}.service"
    dest_path="${OPT_APP_DIR}/${base_name}"

    # 查找源文件：优先使用 overfs 下的，否则生成模拟脚本
    source_path=""
    if [ -n "$OVERFS" ] && [ -d "$OVERFS" ]; then
        if [ -f "${OVERFS}/${app_entry}" ]; then
            source_path="${OVERFS}/${app_entry}"
        elif [ -f "${OVERFS}/${base_name}" ]; then
            source_path="${OVERFS}/${base_name}"
        fi
    fi

    if [ -n "$source_path" ]; then
        cp "$source_path" "$dest_path"
        chmod +x "$dest_path"
    else
        cp $app_entry $dest_path
        chmod +x "$dest_path"
    fi

    # 生成独立 service 文件
    cat << EOF > "$service_file"
[Unit]
Description=Service for ${base_name} (part of ${APP_NAME})
After=network.target
Wants=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/apps/${APP_NAME}
Environment="LD_LIBRARY_PATH=/opt/apps/${APP_NAME}:$LD_LIBRARY_PATH"
EnvironmentFile=-/opt/apps/${APP_NAME}/env
ExecStart=/opt/apps/${APP_NAME}/${base_name}
Restart=always
RestartSec=5
TimeoutStopSec=30
KillMode=process
StandardOutput=journal
StandardError=journal

[Install]
WantedBy=multi-user.target
EOF

    SERVICES+=("$base_name")
done

# 如果没有有效服务，报错退出
if [ ${#SERVICES[@]} -eq 0 ]; then
    echo "Error: No valid autostart apps provided."
    exit 1
fi

# ================================
# 生成 DEBIAN/control
# ================================
cat << EOF > "${DEBIAN_DIR}/control"
Package: ${APP_NAME}
Version: ${VERSION}
Section: utils
Priority: optional
Architecture: ${ARCH}
Maintainer: mrcong <zh-lei@foxmail.com>
Provides: ${APP_NAME}
Description: Multi-service package for ${APP_NAME}
 This package includes ${#SERVICES[@]} systemd services:
 $(printf ' %s\\n' "${SERVICES[@]}")
 Each runs independently and is enabled on install.
EOF

# ================================
# 生成 postinst：启用并启动所有服务
# ================================
cat << EOF > "${DEBIAN_DIR}/postinst"
#!/bin/bash
set -e

echo "Installing ${APP_NAME}..."

# 启动所有服务
services="\\
$(printf '%s.service\\\\\n' "${SERVICES[@]}")"
services=\$(printf '%s\n' "\$services" | sed 's/\\\\\$//')

for svc in \$services; do
    echo "Enabling and starting \$svc"
    systemctl enable "\$svc"
    systemctl restart "\$svc" || echo "Warning: Failed to start \$svc"
done

# 确保权限
chmod -R 755 /opt/apps/${APP_NAME}/

echo "${APP_NAME} installed with $(printf '%s ' "${SERVICES[@]}")"
EOF

# ================================
# 生成 prerm：卸载前停止所有服务
# ================================
cat << EOF > "${DEBIAN_DIR}/prerm"
#!/bin/bash
set -e

echo "Stopping all ${APP_NAME} services..."
services="\\
$(printf '%s.service\\\\\n' "${SERVICES[@]}")"
services=\$(printf '%s\n' "\$services" | sed 's/\\\\\$//')

for svc in \$services; do
    systemctl stop "\$svc" || true
done
EOF

# ================================
# 生成 postrm：卸载后禁用服务，purge时删除数据
# ================================
cat << EOF > "${DEBIAN_DIR}/postrm"
#!/bin/bash
set -e

case "\$1" in
    remove|upgrade|deconfigure)
        echo "Disabling ${APP_NAME} services..."
        services="\\
$(printf '%s.service\\\\\n' "${SERVICES[@]}")"
        services=\$(printf '%s\n' "\$services" | sed 's/\\\\\$//')
        for svc in \$services; do
            systemctl disable "\$svc" || true
        done
        ;;
    purge)
        echo "Purging data for ${APP_NAME}..."
        rm -rf /opt/apps/${APP_NAME}
        ;;
    failed-upgrade|abort-install|abort-upgrade|disappear)
        ;;
esac
EOF

# 设置脚本权限
chmod 755 "${DEBIAN_DIR}/postinst"
chmod 755 "${DEBIAN_DIR}/prerm"
chmod 755 "${DEBIAN_DIR}/postrm"

# 确保目标脚本可执行
find "${APP_ROOT}" -type f -path "${OPT_APP_DIR}/*" -exec chmod +x {} \; 2>/dev/null || true

# ================================
# 构建 .deb 包
# ================================
OUTPUT_DEB="${APP_NAME}_${VERSION}_${ARCH}.deb"

echo "Building DEB package: ${OUTPUT_DEB}"
dpkg-deb -b "${APP_ROOT}" "${OUTPUT_DEB}" >/dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "SUCCESS: Package built -> ${OUTPUT_DEB}"
    echo "Services included: $(printf '%s.service ' "${SERVICES[@]}")"
    echo "Size: $(du -h "${OUTPUT_DEB}" | cut -f1)"
else
    echo "ERROR: Failed to build package."
    exit 1
fi

# 清理临时目录
# rm -rf "${PACKAGE_DIR}"

echo "Done."