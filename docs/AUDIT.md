# 审计日志

SupNet 在服务端记录两类审计事件，数据写入 SQLite 的 `audit_logins` 与 `audit_connections` 表，并在控制台「审计日志」页面展示。

审计默认开启。如确需关闭（不推荐），可在 `supnets.toml` 中设置：

```toml
auditDisabled = true
```

## 登录审计

每次调用 `/api/auth/login` 都会记录一条登录审计，包括成功与失败：

| 字段 | 说明 |
| --- | --- |
| `loginName` | 登录名 |
| `userId` | 匹配到的用户 ID（失败时可能为空） |
| `ip` | 客户端 IP，优先使用 `X-Forwarded-For` / `X-Real-IP`（仅在可信反向代理后部署时可靠） |
| `location` | 使用内置 qqwry 库解析的归属地 |
| `status` | `1` 成功，`2` 失败 |
| `message` | 失败原因或“登录成功” |
| `userAgent` | 浏览器 User-Agent |
| `loginAt` | 登录时间（Unix 秒） |

查询接口：

```text
GET /api/audit/logins?page=1&pageSize=20&loginName=&ip=&status=&start=&end=
```

需要 `audit:view` 权限。

## 连接审计

当用户连接 supnets 暴露的端口并成功取得工作连接后，服务端创建一条连接审计；连接关闭时更新结束时间与流量。覆盖：

- TCP / HTTPS / STCP / TCPMux（公共 TCP 数据面）
- HTTP（每个请求一条记录）
- UDP（按来源地址聚合，代理关闭时落账）

| 字段 | 说明 |
| --- | --- |
| `sourceIp` / `sourceAddr` | 发起连接的客户端 IP/地址 |
| `sourceLocation` | 来源 IP 的 qqwry 归属地 |
| `runId` / `clientName` / `machineCode` | 中转 supnetc 的 RunID、主机名、机器码 |
| `clientAddr` / `clientLocation` | 中转 supnetc 控制连接地址与归属地 |
| `proxyName` / `proxyType` | 代理名称与协议 |
| `targetIp` / `targetPort` | supnetc 侧的目标 IP 与端口 |
| `targetLocation` | 目标 IP 的 qqwry 归属地 |
| `trafficIn` / `trafficOut` | 入流量（用户→目标）与出流量（目标→用户），单位字节 |
| `startedAt` / `endedAt` | 开始/结束时间（Unix 秒） |
| `status` | `active`、`closed`、`interrupted` |
| `error` | 数据面错误信息（如有） |

查询接口：

```text
GET /api/audit/connections?page=1&pageSize=20&sourceIp=&targetIp=&proxyName=&proxyType=&status=&start=&end=
```

服务端启动时会把上次进程遗留的 `active` 记录标记为 `interrupted`。

### 流量方向

- `trafficIn`：用户发送到目标设备的字节数（用户上行）。
- `trafficOut`：目标设备返回给用户的字节数（用户下行）。

### 限制

- XTCP 为端到端直连，服务端不参与数据面，无法记录实际流量。
- UDP 无连接语义，审计记录按来源地址聚合，在代理关闭时完成。
- 审计写入通过有界队列异步落库，不阻塞数据转发；极端队列溢出时可能丢弃个别事件。
