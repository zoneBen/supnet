# SupNet 授权签发台

厂商侧离线授权签发工具，参照 [StockForge license-issuer](https://github.com/zoneBen/StockForge/tree/main/license-issuer) 的工作流实现，但把 SM2 签名放在本地 Go 进程中完成，因此：

- 签名格式与 `supnet/pkg/license` 的服务端验签完全一致；
- 私钥不进入浏览器，也不会写入授权记录文件（除非通过 `-key-file` 由进程加载）；
- 单个二进制即可运行，内嵌离线 UI，不依赖 Node、Rust 或网络。

## 功能

- 签发绑定机器码的 `.sigil` 授权：限制 supnets 可接入的 supnetc 数量与端口转发数量。
- 导入 `.supm` 机器码文件，或直接粘贴机器码。
- 本机授权台账：客户、额度、有效期、机器码、签发文件，支持再次下载与删除。
- 离线校验 `.sigil` 的 SM2 签名、有效期与机器码绑定信息。
- 启动参数或环境变量加载签发私钥。

## 运行

```bash
# 在仓库根目录
go run ./license-issuer

# 推荐：从文件加载私钥，避免在界面输入
go run ./license-issuer -key-file /secure/issuer.key

# 只监听本机、不自动打开浏览器
go run ./license-issuer -addr 127.0.0.1:8787 -open=false
```

默认地址为 `http://127.0.0.1:8787`，授权记录默认写入：

| 平台 | 路径 |
| --- | --- |
| Linux | `~/.config/supnet-license-issuer/records.json` |
| macOS | `~/Library/Application Support/supnet-license-issuer/records.json` |
| Windows | `%AppData%\supnet-license-issuer\records.json` |

可用 `-data /path/to/records.json` 指定位置。请与 `issuer.key` 一起备份。

## 命令行参数

| 参数 | 说明 |
| --- | --- |
| `-addr` | 本地监听地址，默认 `127.0.0.1:8787` |
| `-data` | 授权记录 JSON 路径 |
| `-key-file` | 签发私钥文件（32 字节 hex，64 个字符） |
| `-machine-key` | 机器码文件加密密钥，需与 supnets 的 `machineCodeKey` 一致 |
| `-open` | 启动后是否打开浏览器，默认 `true` |

也可以通过环境变量 `SUPNET_ISSUER_KEY` 提供私钥，`SUPNET_MACHINE_KEY` 提供机器码文件密钥。

生成一份新的签发密钥（仅示例，请在离线环境执行并妥善备份）：

```bash
openssl rand -hex 32 > issuer.key
go run ./cmd/license-issuer -key "$(cat issuer.key)" -print-key
```

## 机器码

supnets 的「许可证」页面提供「导出机器码」，生成 `supnets-machine-*.supm`。文件使用 **AES-256-GCM** 加密，不会以明文暴露机器码、主机名等字段；签发工具导入时自动解密。

默认使用内置兼容密钥，只能避免一眼读出内容。若需要真正的保密性，请在两边配置同一个密钥：

```bash
# supnets.toml
machineCodeKey = "your-deployment-secret"

# 签发工具
go run ./license-issuer -machine-key "your-deployment-secret"
```

签发时导入该文件即可把授权绑定到这台 supnets。更换主板、网卡或系统标识后机器码会变化，需要重新签发。

## 与服务端配对

服务端必须信任本工具的公钥。推荐在 `supnets.toml` 中配置：

```toml
licensePublicKey = "04..."   # 本工具「签发设置」页面显示的公钥
licenseKeyId = "..."         # 可选，SM3 派生 Key ID
licenseRequire = true        # 无有效授权时拒绝所有客户端
licenseFile = "/etc/supnet/supnets.sigil"
```

导入授权后，服务端按授权中的 `max_clients` / `max_proxies` 做全局限制：

- `max_clients`：同时接入的 supnetc 客户端上限；
- `max_proxies`：整个服务端已注册的端口转发上限；
- `0` 表示该维度不限。

## 开发

`web/` 下的静态文件通过 `//go:embed` 内嵌，修改后直接重新构建即可：

```bash
gofmt -w license-issuer/main.go
go build ./license-issuer
go test ./pkg/license ./server
```

## 安全要求

- 签发私钥不得进入代码仓库、安装包或聊天记录。
- 生产环境建议使用独立的离线机器保存私钥，并只通过 `-key-file` 加载。
- 更换签发密钥后，旧服务端需要更新 `licensePublicKey`；使用内置 Sigil Core 验签时还需用同一密钥重建 Core。
