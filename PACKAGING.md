# SupNet 打包规范

本文件定义 SupNet 发布产物的命名、内容、构建与校验要求。`.github/workflows/build.yml` 严格遵循本规范。

## 1. 产物命名

```
supnet_<version>_<os>_<arch>[v7].tar.gz   # linux / darwin
supnet_<version>_<os>_<arch>[v7].zip      # windows
```

| 字段 | 取值 | 说明 |
|------|------|------|
| `version` | 标签去掉前缀 `v`（如 `1.2.0`）；手动构建为 `dev-<短提交>` | 可用 `workflow_dispatch` 的 `version` 覆盖 |
| `os` | `linux` / `windows` / `darwin` | 小写 |
| `arch` | `amd64` / `arm64` / `arm` | 小写 |
| `v7` | 仅 `linux/arm` 带此后缀 | 表示 `GOARM=7` |

示例：`supnet_1.2.0_linux_amd64.tar.gz`、`supnet_1.2.0_linux_armv7.tar.gz`、`supnet_1.2.0_windows_amd64.zip`

## 2. 包内结构

压缩包解压后为**单层目录**，目录名与压缩包 `basename` 一致：

```
supnet_<version>_<os>_<arch>[v7]/
├── supnets[.exe]     # 服务端
├── supnetc[.exe]     # 客户端
├── supnets.toml      # 服务端默认配置
├── supnetc.toml      # 客户端默认配置
├── LICENSE
└── README.md
```

要求：

- `supnets` / `supnetc` 必须为可执行文件（权限 `0755`）
- Windows 平台二进制统一带 `.exe` 扩展名
- 配置模板与二进制同包，开箱可用

## 3. 二进制构建要求

- **supnets（服务端）**：`CGO_ENABLED=1`，使用 cgo 版 SQLite（`mattn/go-sqlite3`）。
  - Linux amd64 使用系统 gcc；arm64/armv7 使用交叉 gcc；Windows 使用 mingw-w64；macOS 在 macOS runner 上用 clang 原生构建。
  - 产物为动态链接，目标系统需具备相应的 C 运行库。
- **supnetc（客户端）**：`CGO_ENABLED=0`，纯 Go 静态编译，不依赖系统 C 库。
- 交叉编译时通过 `CC` 指定目标工具链；无 cgo 的构建会自动使用纯 Go 的 modernc SQLite 驱动。
- `-trimpath`：去除本地路径，避免泄漏构建机路径
- `-buildvcs=false`：不依赖工作区的 VCS 状态，保证 CI 可重复
- `-ldflags "-s -w"`：剥离符号表与调试信息，压缩体积
- 版本注入：`-X supnet/pkg/util/version.version=<version>`
- 构建标签：服务端 `-tags frps`，客户端 `-tags frpc`
- 版本自检：`supnets --version` / `supnetc --version` 应输出 `<version>`

## 4. 平台矩阵

| OS | Arch | 备注 |
|----|------|------|
| linux | amd64 | |
| linux | arm64 | |
| linux | arm | `GOARM=7`，产物名带 `v7` |
| windows | amd64 | `.zip` + `.exe` |
| darwin | amd64 | |
| darwin | arm64 | |

## 5. 可复现与校验

- `tar` 使用 `--sort=name --owner=0 --group=0 --numeric-owner --mtime='UTC 2020-01-01'`，保证同输入同输出
- `zip` 使用 `-X` 去除额外文件属性
- 每个压缩包附带 `<archive>.sha256`（单个文件的校验）
- Release 页面额外提供汇总文件 `SHA256SUMS`（所有产物合并校验）
- 校验方式：`sha256sum -c SHA256SUMS`（或逐个比对 `.sha256`）

## 6. 触发与发布

| 触发方式 | 行为 |
|----------|------|
| 推送 `v*` 标签 | 构建全部平台 → 生成校验 → 创建/更新 GitHub Release 并附加产物与 `SHA256SUMS` |
| 手动 `workflow_dispatch` | 构建全部平台 → 上传为构建产物（Artifacts），不创建 Release |

发布流程：

```bash
git tag v1.2.0
git push github v1.2.0
```

## 7. 检查清单

发布前确认：

- [ ] 版本号与标签一致，`--version` 输出正确
- [ ] 所有矩阵平台构建成功
- [ ] 每个压缩包结构符合第 2 节
- [ ] `SHA256SUMS` 已生成并随 Release 发布
- [ ] 二进制为静态编译且已剥离符号
