# 授权与限额（Sigil）

SupNet 使用 [Sigil](https://github.com/zoneBen/Sigil) 格式的 `.sigil` 授权文件，在 `supnetc` 启动时进行 SM2/SM3 验签，并据此限制：

- **接入客户端数**：服务端按 `license_id` 统计并发连接的 `supnetc`，超过 `max_clients` 拒绝登录。
- **端口转发数**：客户端启动时检查配置的 `proxies` 数量，超过 `max_proxies` 拒绝启动。

## 1. 客户端配置

```toml
[license]
enable = true                     # 默认在 file 非空时启用
file = "./supnetc.sigil"
issuerPublicKey = "04..."         # 签发方 SEC1 未压缩公钥（Go 验签路径）
# 可选：Sigil Core 验签路径（需用你的公钥重编 sigil_core.wasm）
useCore = false
coreFile = ""
coreSM3 = ""
# 可选：Core 状态文件（配额引擎）
stateFile = "./sigil.state"
anchorFile = "./sigil.anchor"
secretFile = "./device.secret"
# strict / flexible 硬件绑定许可证需要
machineId = ""
```

## 2. 授权 Payload

`.sigil` 的 Payload 是标准 Sigil JSON，SupNet 额外读取以下字段（均为可选）：

```json
{
  "fmt": 1,
  "license_id": "SUPNET-2026-0001",
  "product": "supnet",
  "modules": ["supnet"],
  "not_before": 1765000000,
  "expires_at": 1796536000,
  "machine": { "mode": "none" },
  "max_clients": 10,
  "max_proxies": 5,
  "metadata": {
    "supnet": { "max_clients": 10, "max_proxies": 5 }
  }
}
```

`max_clients` / `max_proxies` 也可放在 `metadata.supnet` 中。省略或为 `0` 表示不限制。

## 3. 参考签发

仓库内置参考签发器 `cmd/license-issuer`（与 Sigil 格式兼容）：

```bash
# 查看公钥与 key id
go run ./cmd/license-issuer -key <issuer.key hex> -print-key

# 签发
go run ./cmd/license-issuer \
  -key <issuer.key hex> \
  -payload payload.json \
  -out supnetc.sigil
```

生产签发推荐使用 [StockForge license-issuer](https://github.com/zoneBen/StockForge/tree/main/license-issuer)，并确保其使用的签发公钥与客户端 `issuerPublicKey` 一致。

> 仓库中的开发私钥（`3945...`）来自 Sigil 公开测试向量，**禁止用于生产**。

## 4. 验签方式

| 方式 | 配置 | 说明 |
| --- | --- | --- |
| Go 验签（默认） | `issuerPublicKey` | 纯 Go SM2/SM3 验签，无需 wasm，适合大多数部署 |
| Sigil Core | `useCore = true` + `coreFile` | 通过 `sigil_core.wasm` 验签并支持配额状态机 |

`pkg/license/assets/sigil_core.wasm` 为 Sigil v0.1.0 发布版，内置的是上游生产公钥。若要用 Core 验签，必须使用自己的 `SIGIL_TRUSTED_PUBKEYS` 重新构建 Core 并替换该文件。

## 5. 限制语义

- `license_id` 参与服务端计数；同一许可证的并发客户端超过 `max_clients` 时，新登录返回 `license ... has reached its client limit`。
- 客户端退出/断开后自动释放计数。
- `max_proxies` 在 `supnetc` 启动时校验静态配置的代理数量。运行时通过 `ProxyConfigSync` 动态新增的代理暂不重复校验。
- 许可证过期或未生效时，`supnetc` 拒绝启动。

## 6. 安全建议

- 私钥只保存在签发端，权限 `0600`，不得入库。
- `device.secret` 与 `sigil.state` / `sigil.anchor` 需一起备份，丢失后配额状态不可恢复。
- 生产环境应固定 Core 的 SM3（`coreSM3`）并在构建时固定可信公钥。
