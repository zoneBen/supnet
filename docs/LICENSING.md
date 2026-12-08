# 服务端授权与限额（Sigil）

SupNet 的授权**只作用于服务端 supnets**，supnetc 不需要许可证。服务端加载并校验 `.sigil` 授权后，按授权中的额度对**整个服务端**做全局限制：

- **最大客户端数**（`max_clients`）：同时接入的客户端达到上限后，后续客户端登录被拒绝。例如授权 5 个客户端，第 6 个会报错。
- **最大转发数**（`max_proxies`）：服务端已注册的代理/端口转发达到上限后，新建代理被拒绝。例如授权 50 个转发，第 51 个会报错。

授权文件为 SM2 签名、SM3 派生 Key ID，包含有效期、产品、额度。服务端使用内置可信公钥验签，失败即拒绝导入。

## 1. 激活授权

### 方式一：配置文件（推荐部署）

在 `supnets.toml` 中指定授权文件，服务端启动时验签、写入数据库并自动设为当前授权：

```toml
licenseFile = "/etc/supnet/supnets.sigil"
```

### 方式二：控制台导入

进入「许可证」页面：

1. 在「授权配置」中确认启用授权、可信签发公钥（默认已内置发布版 Core 的可信公钥）；
2. 点击「导入 .sigil」，粘贴 `.sigil` 文件的 base64 或 hex 内容；
3. 勾选「导入后设为当前授权」或稍后在列表中点击「设为当前」。

服务端会用可信公钥验签，成功后写入 `licenses` 表并激活。

## 2. 数据库持久化

| 表 | 说明 |
|----|------|
| `license_settings` | 单例配置：启用、强制、当前授权 ID、可信公钥/Key ID、默认额度 |
| `licenses` | 许可证记录：ID、产品、模块、`max_clients`、`max_proxies`、生效/过期时间、状态 |
| `access_control_settings` | 区域与 IP 段黑白名单配置（JSON） |

首次启动会写入默认 `license_settings`，可信 Key ID 为 `429ad1bcd6cfa1c3`（与发布版 `sigil_core.wasm` 一致）。

相关接口（需 `licenses:view` / `licenses:manage`）：

- `GET/PUT /api/license/config` — 读取/保存授权配置
- `GET/POST /api/licenses` — 许可证列表/新增
- `GET/PUT/DELETE /api/licenses/{id}` — 详情/修改/删除
- `PUT /api/licenses/{id}/activate` — 设为当前授权
- `POST /api/licenses/import` — 提交 base64/hex `.sigil`，验签后入库

## 3. 额度语义

- `max_clients`：服务端当前并发客户端数（`ControlManager`）达到该值后拒绝新客户端。
- `max_proxies`：服务端当前代理数（`proxy.Manager`，含所有客户端的所有代理）达到该值后拒绝新代理。
- `0` 或缺省表示该维度不限。
- 记录中的额度优先；记录为 0 时回退到「授权配置」里的默认额度。
- `requireLicense` 为真时，未激活有效授权的服务端将拒绝所有客户端登录。

客户端断开后其客户端/代理计数会随之下降，额度可被后续连接使用。

## 4. 签发

推荐使用 StockForge 的 license-issuer；仓库也提供参考签发器：

```bash
# 查看公钥与 Key ID
go run ./cmd/license-issuer -key <issuer.key> -print-key

# 签发
go run ./cmd/license-issuer -key <issuer.key> \
  -payload docs/license-payload.example.json \
  -out supnets.sigil
```

Payload 示例见 [license-payload.example.json](license-payload.example.json)，其中的 `max_clients` / `max_proxies` 决定服务端额度（也可放在 `metadata.supnet` 下）。

## 5. 安全要求

- 签发私钥不得进入代码仓库或安装包。
- 生产环境建议用自己的密钥重建 `sigil_core.wasm`（`SIGIL_TRUSTED_PUBKEYS`），并替换 `pkg/license/assets/sigil_core.wasm`。
- 导入时使用 Go 侧 SM2/SM3 验签；如需 Sigil Core 的配额状态机，可扩展为 wasm 验签路径。
- 授权文件与数据库需一起备份。

## 6. 当前限制

- 额度检查基于当前客户端/代理数量，极端并发下可能短暂超出 1 个（随后新的请求会被拒绝）。
- `max_proxies` 统计所有已注册代理（包括 HTTP/HTTPS 等无端口代理）。
