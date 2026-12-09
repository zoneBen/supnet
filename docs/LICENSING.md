# 服务端授权与限额（Sigil）

SupNet 的授权**只作用于服务端 supnets**，supnetc 不需要许可证。服务端加载并校验 `.sigil` 授权后，按授权中的额度对**整个服务端**做全局限制：

- **最大客户端数**（`max_clients`）：同时接入的 supnetc 达到上限后，后续客户端登录被拒绝。例如授权 5 个客户端，第 6 个会报错。
- **最大转发数**（`max_proxies`）：服务端已注册的代理/端口转发达到上限后，新建代理被拒绝。例如授权 50 个转发，第 51 个会报错。
- **机器码绑定**：授权可以绑定一台 supnets 的机器码，换机或更换关键硬件后授权失效。

授权文件为 SM2 签名、SM3 派生 Key ID，包含有效期、产品、额度与可选机器码。服务端使用可信签发公钥验签，失败即拒绝导入。

## 1. 签发授权

厂商使用仓库内的独立签发工具 [`license-issuer/`](../license-issuer/README.md)：

```bash
cd /path/to/supnet
go run ./license-issuer -key-file /secure/issuer.key
```

打开工具后：

1. 在「签发设置」确认 Key ID 与公钥；推荐通过 `-key-file` 加载私钥。
2. 在「签发授权」填写客户、`max_clients`、`max_proxies`、有效期。
3. 导入客户 supnets 导出的 `.supm` 机器码（可选；留空则为通用授权）。
4. 生成并下载 `.sigil`。

工具会把客户、额度、机器码与授权文件记录在本机台账，方便续期与备份。

## 2. 导出机器码并激活授权

在 supnets 控制台进入「许可证」页面：

1. 点击「导出机器码」，得到加密的 `supnets-machine-*.supm`（AES-256-GCM，不暴露明文），交给授权签发方。
2. 收到 `.sigil` 后点击「导入授权文件」，选择文件即可验签、入库并设为当前授权。
3. 页面会显示当前授权额度、有效期、绑定机器码，以及本机已用客户端/转发数量。

`.supm` 文件格式为 `SUPM` 魔数 + 版本 + 12 字节随机 nonce + AES-256-GCM 密文。默认密钥只能避免明文展示；生产环境应在 `supnets.toml` 配置 `machineCodeKey`，并在签发工具启动时传入相同的 `-machine-key`。签发工具仍兼容旧的明文 JSON 与纯机器码文本。

也可以把授权文件放到服务器上，在 `supnets.toml` 中配置启动时自动导入：

```toml
licenseFile = "/etc/supnet/supnets.sigil"
```

## 3. 配置可信签发公钥

服务端必须信任签发工具的公钥。推荐在 `supnets.toml` 中配置（会覆盖数据库中的默认值）：

```toml
licensePublicKey = "04..."   # 签发工具显示的 SEC1 未压缩公钥 hex
licenseKeyId = "..."         # 可选，SM3 派生 Key ID
licenseRequire = true        # 无有效授权时拒绝所有客户端

# 导出的机器码文件加密密钥，必须与签发工具 -machine-key 一致。
# 留空时使用内置兼容密钥（仅隐藏明文，不提供真正的保密性）。
machineCodeKey = "your-deployment-secret"
```

首次启动会写入默认 `license_settings`。如果未配置 `licensePublicKey`，服务端使用内置默认公钥；该默认值仅适合开发测试，生产环境应替换为自己的签发密钥。

## 4. 数据库持久化

| 表 | 说明 |
|----|------|
| `license_settings` | 单例配置：启用、强制、当前授权 ID、可信公钥/Key ID、默认额度 |
| `licenses` | 许可证记录：ID、产品、模块、`max_clients`、`max_proxies`、生效/过期时间、绑定机器码、状态 |
| `access_control_settings` | 区域与 IP 段黑白名单配置（JSON） |
| `audit_logins` | 登录审计：用户、时间、IP、归属地、结果 |
| `audit_connections` | 连接审计：来源、目标、协议、中转客户端、流量、时间 |

相关接口（需 `licenses:view` / `licenses:manage`）：

- `GET /api/license/status` — 机器码、当前授权、额度使用量
- `GET /api/license/machine-code` — 导出机器码
- `GET/PUT /api/license/config` — 读取/保存授权配置
- `GET/POST /api/licenses` — 许可证列表/新增
- `GET/PUT/DELETE /api/licenses/{id}` — 详情/修改/删除
- `PUT /api/licenses/{id}/activate` — 设为当前授权
- `POST /api/licenses/import` — 提交 base64/hex `.sigil`，验签后入库

## 5. 额度语义

- `max_clients`：服务端当前并发客户端数（`ControlManager`）达到该值后拒绝新客户端。
- `max_proxies`：服务端当前代理数（`proxy.Manager`，含所有客户端的所有代理）达到该值后拒绝新代理。
- `0` 或缺省表示该维度不限。
- 记录中的额度优先；记录为 0 时回退到「授权配置」里的默认额度。
- `requireLicense` 为真时，未激活有效授权的服务端将拒绝所有客户端登录。
- 客户端断开后其客户端/代理计数会随之下降，额度可被后续连接使用。
- 绑定了机器码的授权只在本机机器码匹配时生效。

## 6. 签发格式

`.sigil` 布局：

```text
"SIGIL1" (6) | version=1 (1) | flags (2, LE) | payload_len (4, LE) |
payload JSON | SM2 signature r||s (64) | key_id (8)
```

`key_id` 为 `SM3(public_key)[:8]`。签名覆盖 payload 的原始 JSON 字节，因此签发工具与验签端必须使用完全相同的字节序列。仓库内的 `license-issuer` 直接复用 `pkg/license.Issue`，避免跨语言签名差异。

Payload 示例见 [license-payload.example.json](license-payload.example.json)。

## 7. 安全要求

- 签发私钥不得进入代码仓库或安装包。
- 生产环境使用独立离线机器或 `-key-file` 加载私钥。
- 更换密钥后需要更新服务端 `licensePublicKey`；如使用内置 Sigil Core 验签，还需用同一密钥重建 `sigil_core.wasm` 并替换 `pkg/license/assets/sigil_core.wasm`。
- 授权文件、签发记录与数据库需一起备份。

## 8. 当前限制

- 额度检查基于当前客户端/代理数量，极端并发下可能短暂超出 1 个（随后新的请求会被拒绝）。
- `max_proxies` 统计所有已注册代理（包括 HTTP/HTTPS 等无端口代理）。
- XTCP 为端到端直连，服务端无法统计其实际流量；连接审计不包含 XTCP 数据面。
