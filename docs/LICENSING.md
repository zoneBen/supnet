# 授权与限额（Sigil）

SupNet 使用 [Sigil](https://github.com/zoneBen/Sigil) 的 `.sigil` 授权格式对 supnetc 进行离线授权，并据此限制：

- **接入客户端数**：同一许可证 ID 允许同时连接的 supnetc 数量（服务端强制）。
- **端口转发数**：supnetc 启动时注册的代理数量上限（客户端强制）。

授权文件为 SM2 签名、SM3 派生 Key ID，包含有效期、模块、硬件绑定与自定义限额。

## 1. 启用

在 `supnetc.toml` 中配置：

```toml
[license]
enable = true
file = "/etc/supnet/supnetc.sigil"
```

默认使用内置的 `sigil_core.wasm` 验签。可选参数：

| 字段 | 说明 |
|------|------|
| `useCore` | 强制使用内置 Core（默认在未配置 `issuerPublicKey` 时启用） |
| `coreFile` | 使用自定义编译的 `sigil_core.wasm` |
| `coreSM3` | 固定 Core 的 SM3（推荐生产设置） |
| `issuerPublicKey` | 配置后改用 Go 侧 SM2 验签（SEC1 未压缩公钥 hex） |
| `stateFile` / `anchorFile` / `secretFile` | Core 配额状态文件，默认与授权文件同目录 |
| `machineId` | strict/flexible 硬件绑定所需的机器码 |

> 内置 wasm 由发布版构建，信任的签发 Key ID 为 `429ad1bcd6cfa1c3`。生产环境应使用自己的密钥重建 Core（`SIGIL_TRUSTED_PUBKEYS`）并设置 `coreFile` / `coreSM3`。

## 2. 签发

推荐使用 StockForge 的 license-issuer 签发。仓库也提供参考签发器：

```bash
# 查看公钥与 Key ID
go run ./cmd/license-issuer -key <issuer.key> -print-key

# 签发
go run ./cmd/license-issuer -key <issuer.key> \
  -payload docs/license-payload.example.json \
  -out supnetc.sigil
```

Payload 示例见 [license-payload.example.json](license-payload.example.json)。

### 限额字段

SupNet 在标准 Sigil Payload 上扩展了两个字段（也可放在 `metadata.supnet` 下）：

```json
{
  "max_clients": 10,
  "max_proxies": 20
}
```

- `max_clients`：同一 `license_id` 允许同时接入的客户端数量；缺省或 0 表示不限。
- `max_proxies`：supnetc 允许注册的代理数量；缺省或 0 表示不限。

扩展字段位于签名覆盖的 Payload 内，Sigil Core 会忽略未知字段，但签名仍保证其不可篡改。

## 3. 验签与失败策略

supnetc 启动时验签；失败（签名错误、过期、未生效、机器码不匹配、Key ID 不受信）将**拒绝启动**并输出原因。这是失败关闭（fail-closed）策略。

## 4. 服务端持久化（数据库）

服务端将授权配置、许可证记录与访问控制配置持久化到 SQLite：

| 表 | 说明 |
|----|------|
| `license_settings` | 单例配置：启用开关、是否强制、可信签发公钥 / Key ID、Core SM3、默认限额 |
| `licenses` | 已签发许可证：ID、产品、模块、`max_clients`、`max_proxies`、生效/过期时间、机器码、状态 |
| `access_control_settings` | 区域与 IP 段黑白名单配置（JSON） |

首次启动会写入默认 `license_settings`，其中可信公钥/Key ID 与发布版 `sigil_core.wasm` 一致（Key ID `429ad1bcd6cfa1c3`）。

相关接口（需 `licenses:view` / `licenses:manage` 权限）：

- `GET/PUT /api/license/config` — 读取/保存授权配置
- `GET/POST /api/licenses` — 许可证列表/新增
- `GET/PUT/DELETE /api/licenses/{id}` — 许可证详情/修改/删除
- `POST /api/licenses/import` — 提交 base64/hex 的 `.sigil`，服务端用可信公钥验签后入库

登录时，服务端按 DB 中的许可证记录校验（存在性、状态、有效期），并以记录中的 `max_clients` 限制同一许可证的并发客户端数；客户端上报的 `max_clients` 不作为依据。`requireLicense` 为真时，未携带许可证的客户端将被拒绝。

访问控制在「访问控制」页面保存时会同步写入 `access_control_settings`，重启后自动恢复。

## 5. 安全要求

- 签发私钥不得进入代码仓库或客户端安装包。
- 生产环境固定 `coreSM3`，并使用自己的 `SIGIL_TRUSTED_PUBKEYS` 重建 Core。
- `device.secret` 与 `sigil.state` 必须一起备份；丢失后配额状态不可恢复。
- 使用率为按次/配额计费时，请通过 Go API 的 `Status` 定期推进状态。

## 6. 当前限制

- `max_proxies` 在客户端启动时校验配置中的代理数量；运行时通过 `ProxyConfigSync` 动态追加的代理暂未计入。
- Go 验签路径只校验签名、有效期与限额字段，不包含 Sigil Core 的配额状态机；需要配额计费时请使用 `useCore`。
