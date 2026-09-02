# 数据库性能优化 - 机器别名查询

## 问题描述

界面接口偶尔响应很慢，特别是在有10几台设备时。经分析发现是**数据库N+1查询问题**导致的性能瓶颈。

### 原始问题

1. **N+1查询问题**：每次获取客户端列表时，为每个客户端单独查询数据库获取机器别名
   - 10台设备 = 10次数据库查询
   - 每次API调用都会产生多次串行数据库查询

2. **SQLite锁竞争**：SQLite在高并发下写入和读取会产生数据库锁，导致接口响应变慢

3. **频繁数据库访问**：每次请求都直接查询数据库，没有缓存机制

## 优化方案

### 1. 内存缓存机制

在 `Service` 结构中添加机器别名缓存：

```go
// 机器别名缓存，避免频繁查询数据库
machineAliasCache      map[string]string // machineCode -> alias
machineAliasCacheMutex sync.RWMutex
machineAliasCacheTime  time.Time
```

### 2. 缓存刷新策略

- **初始化时加载**：服务启动时加载所有机器别名到内存
- **定时刷新**：缓存超过1分钟后异步刷新（不阻塞当前请求）
- **写入后刷新**：增删改机器别名后立即异步刷新缓存

### 3. 批量查询优化

将客户端列表接口从N+1查询优化为1次查询：

**优化前：**
```go
// 为每个客户端单独查询数据库
for _, ctl := range ctls {
    clientInfo := ctlToClientInfo(ctl)
    if clientInfo.MachineCode != "" {
        // 每次都查询数据库 - N次查询
        alias := machineAliasService.GetAliasByMachineCode(clientInfo.MachineCode)
    }
}
```

**优化后：**
```go
// 批量查询所有机器别名 - 1次查询
machineCodes := []string{...}
aliasMap := svr.getBatchMachineAliases(machineCodes)

// 从内存Map中获取
for _, ctl := range ctls {
    clientInfo := ctlToClientInfo(ctl)
    clientInfo.MachineAlias = aliasMap[clientInfo.MachineCode]
}
```

## 实现细节

### 新增方法

**`refreshMachineAliasCache()`**
- 从数据库批量加载所有机器别名到内存
- 更新缓存时间戳
- 异步执行，不阻塞业务逻辑

**`getMachineAlias(machineCode string) string`**
- 从缓存获取单个机器别名
- 如果缓存过期（>1分钟），异步触发刷新
- 用于单个客户端详情查询

**`getBatchMachineAliases(machineCodes []string) map[string]string`**
- 批量从缓存获取多个机器别名
- 如果缓存过期，异步触发刷新
- 用于客户端列表查询

### 修改的文件

1. **server/service.go**
   - 添加缓存相关字段
   - 实现缓存刷新和查询方法
   - 初始化时加载缓存

2. **server/dashboard_api.go**
   - `Clients()` 接口：使用批量查询替代N+1查询
   - `ClientDetail()` 接口：使用缓存替代直接查询数据库
   - 移除未使用的 `services` 包导入

3. **server/machine_alias_api.go**
   - `CreateMachineAlias()` 接口：创建后刷新缓存
   - `UpdateMachineAlias()` 接口：更新后刷新缓存
   - `DeleteMachineAlias()` 接口：删除后刷新缓存

## 性能提升

### 优化前
- **客户端列表接口**：10台设备 = 10次数据库查询 = ~50-100ms（取决于数据库负载）
- **并发问题**：多个请求同时访问数据库，SQLite锁竞争严重

### 优化后
- **客户端列表接口**：10台设备 = 0次实时数据库查询，全部从内存缓存读取 = ~1-5ms
- **客户端详情接口**：0次实时数据库查询，从内存缓存读取
- **数据库访问**：每分钟最多刷新1次，异步执行不阻塞请求

### 预期效果

1. **响应时间**：接口响应时间从50-100ms降低到1-5ms（提升10-100倍）
2. **数据库负载**：减少90%以上的查询请求
3. **并发能力**：消除SQLite锁竞争，支持更高并发
4. **缓存一致性**：增删改操作后立即刷新缓存，最多1分钟延迟（对于别名这种低频更新的数据完全可接受）

## 注意事项

1. **内存占用**：假设1000台设备，每个别名平均50字节，总共约50KB内存，可忽略不计
2. **缓存一致性**：通过异步刷新机制保证数据最终一致性，最大延迟1分钟
3. **并发安全**：使用 `sync.RWMutex` 保证缓存的并发读写安全

## 测试建议

1. **功能测试**：验证机器别名的增删改查功能正常
2. **性能测试**：使用10-20个并发请求测试客户端列表接口的响应时间
3. **缓存测试**：验证缓存刷新机制（创建/更新/删除别名后，客户端列表能正确显示）

## 后续优化建议

如果数据量进一步增长，可以考虑：

1. 使用 Redis 替代内存缓存，支持分布式部署
2. 使用 PostgreSQL 替代 SQLite，提升并发性能
3. 添加缓存预热机制，服务启动时批量加载热点数据
