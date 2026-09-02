# 端口绑定持久化功能实现计划

## 功能概述

实现端口绑定持久化功能，让代理配置在服务器重启后自动恢复。包含：
1. 数据库表存储长期端口绑定配置
2. 客户端上线时自动下发有效的绑定配置
3. 端口分配时避让已占用端口
4. 前端管理界面（独立菜单 + 代理列表增强）

## 数据模型设计

### PortBinding 表结构

```go
type PortBinding struct {
    ID           string         `gorm:"primaryKey" json:"id"`
    MachineCode  string         `gorm:"index;not null" json:"machineCode"`      // 机器码
    ProxyName    string         `gorm:"uniqueIndex;not null" json:"proxyName"`  // 代理名称（全局唯一）
    ProxyType    string         `gorm:"not null" json:"proxyType"`              // 代理类型 (tcp/udp/http/https等)
    LocalIP      string         `gorm:"not null" json:"localIp"`                // 本地IP
    LocalPort    int            `gorm:"not null" json:"localPort"`              // 本地端口
    RemotePort   int            `gorm:"not null" json:"remotePort"`             // 远端端口
    CustomDomains string        `json:"customDomains,omitempty"`                // 自定义域名（HTTP/HTTPS代理）
    Name         string         `gorm:"not null" json:"name"`                   // 显示名称
    Comment      string         `json:"comment"`                                 // 备注
    Enabled      bool           `gorm:"default:true;not null" json:"enabled"`   // 是否启用
    ExpiredAt    int64          `json:"expiredAt"`                              // 有效期（Unix时间戳，0表示永久）
    CreatedAt    int64          `json:"createdAt"`
    UpdatedAt    int64          `json:"updatedAt"`
    DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}
```

**字段说明**：
- `ProxyName`: 全局唯一标识，用于在服务端追踪代理实例
- `ProxyType`: tcp/udp/http/https/stcp/sudp/xtcp/tcpmux
- `CustomDomains`: 仅 HTTP/HTTPS 代理需要，以逗号分隔
- `Enabled`: 布尔字段，控制是否自动下发
- `ExpiredAt`: 0 表示永久有效，>0 表示到期时间

## 后端实现

### 1. 模型层 (pkg/models/port_binding.go)

**文件位置**: `pkg/models/port_binding.go`

- 定义 `PortBinding` 结构体
- 定义请求/响应 DTO：
  - `CreatePortBindingRequest`
  - `UpdatePortBindingRequest`
  - `ListPortBindingsQuery`（分页、过滤参数）
- 实现 GORM 钩子：
  - `BeforeCreate`: 生成 UUID、设置时间戳
  - `BeforeUpdate`: 更新时间戳
- 添加业务方法：
  - `IsValid()`: 检查是否在有效期内
  - `IsActive()`: 检查是否启用且有效

**参考**: `pkg/models/machine_alias.go` 的结构

### 2. 服务层 (pkg/services/port_binding_service.go)

**文件位置**: `pkg/services/port_binding_service.go`

实现 `PortBindingService` 结构体，提供业务逻辑：

**核心方法**：
- `CreateBinding(req)`: 创建绑定
  - 验证 ProxyName 全局唯一性
  - 验证 RemotePort 未被其他启用的绑定占用
  - 检查端口范围合法性
- `UpdateBinding(id, req)`: 更新绑定
  - 检查唯一性约束
- `DeleteBinding(id)`: 软删除绑定
- `GetBindingByID(id)`: 根据 ID 查询
- `GetBindingByProxyName(name)`: 根据代理名称查询
- `ListBindings(query)`: 分页列表
  - 支持按 MachineCode、Enabled、ProxyType 过滤
- `ToggleEnabled(id, enabled)`: 切换启用状态
- `GetActiveBindingsByMachineCode(machineCode)`: 获取指定机器的所有有效绑定
  - 过滤条件：`enabled = true AND (expiredAt = 0 OR expiredAt > now)`
- `GetOccupiedPorts()`: 获取所有已启用绑定占用的远端端口列表
  - 用于端口分配时避让

**参考**: `pkg/services/machine_alias_service.go` 的实现模式

### 3. API 层 (server/port_binding_api.go)

**文件位置**: `server/port_binding_api.go`

实现 RESTful API 端点，挂载到 `/api/port-bindings`：

**路由设计**：
```
GET    /api/port-bindings              - 列表（支持分页、过滤）
POST   /api/port-bindings              - 创建
GET    /api/port-bindings/{id}         - 获取详情
PUT    /api/port-bindings/{id}         - 更新
DELETE /api/port-bindings/{id}         - 删除
PUT    /api/port-bindings/{id}/toggle  - 切换启用/禁用
```

**响应格式**：
```json
{
  "code": 200,
  "msg": "success",
  "data": {...},
  "total": 100,
  "page": 1,
  "pageSize": 20
}
```

**权限要求**：
- 查看: `port-bindings:view`
- 管理: `port-bindings:manage`

**参考**: `server/machine_alias_api.go` 的响应风格

### 4. 数据库迁移 (pkg/database/init.go)

**修改点**：
1. 在 `AutoMigrate` 中添加 `&models.PortBinding{}`
2. 在 `seedPermissions` 中添加权限：
   - `port-bindings:view` - 查看端口绑定
   - `port-bindings:manage` - 管理端口绑定
3. 在 `assignRolePermissions` 中分配权限：
   - admin: view + manage
   - support: view + manage
   - on_site: view（只读）

### 5. 自动下发逻辑 (server/control.go)

**修改位置**: `server/control.go` 中的客户端登录处理逻辑

**实现步骤**：
1. 在 `Control` 结构体中添加字段：
   ```go
   portBindingService *services.PortBindingService
   ```

2. 在客户端 Login 成功后（`handleLogin` 或等效方法）：
   ```go
   // 1. 获取该客户端的有效绑定列表
   bindings := portBindingService.GetActiveBindingsByMachineCode(machineCode)
   
   // 2. 为每个绑定构造 ProxyConfigSync 消息
   for _, binding := range bindings {
       syncMsg := &msg.ProxyConfigSync{
           Action: "add",
           ProxyName: binding.ProxyName,
           ProxyType: binding.ProxyType,
           LocalIP: binding.LocalIP,
           LocalPort: binding.LocalPort,
           RemotePort: binding.RemotePort,
           CustomDomains: parseCustomDomains(binding.CustomDomains),
       }
       
       // 3. 发送给客户端
       ctl.SendProxyConfigToClient(syncMsg)
   }
   ```

3. 标记代理来源：
   - 在 `Control.proxies` map 中记录代理是否来自 PortBinding
   - 或在 `ProxyStatsInfo` 中添加 `IsPersistent bool` 字段

**参考点**：
- 现有的 `SendProxyConfigToClient` 方法
- `msg.ProxyConfigSync` 消息结构

### 6. 端口冲突避免 (server/ports/ports.go)

**修改位置**: `server/ports/ports.go` 中的 `Manager`

**实现方案**：

1. 在 `NewManager` 初始化时接收 `portBindingService` 参数：
   ```go
   func NewManager(
       netType string, 
       bindAddr string, 
       allowPorts []types.PortsRange,
       portBindingService *services.PortBindingService,
   ) *Manager
   ```

2. 初始化时从数据库加载已占用端口：
   ```go
   // 获取所有启用的绑定占用的端口
   occupiedPorts := portBindingService.GetOccupiedPorts()
   
   // 从 freePorts 中移除这些端口
   for _, port := range occupiedPorts {
       delete(pm.freePorts, port)
   }
   ```

3. 在 `Acquire` 方法中检查：
   - 如果指定端口被 PortBinding 占用，返回 `ErrPortAlreadyUsed`
   - 随机分配时跳过已占用端口（已通过从 freePorts 移除实现）

4. 添加方法支持动态更新：
   ```go
   func (pm *Manager) RefreshOccupiedPorts(portBindingService *services.PortBindingService) {
       // 重新加载并更新 freePorts
   }
   ```

**注意**：
- 需要在 `Service` 初始化时传递 `portBindingService` 到各个 `PortManager`
- 当 PortBinding 的 `enabled` 状态改变时，需要刷新端口管理器

### 7. 路由注册 (server/dashboard_api.go)

**修改位置**: `server/dashboard_api.go` 的 `registerRouteHandlers` 方法

添加路由：
```go
// 端口绑定接口
subRouter.HandleFunc("/port-bindings", svr.ListPortBindings).Methods("GET")
subRouter.HandleFunc("/port-bindings", svr.CreatePortBinding).Methods("POST")
subRouter.HandleFunc("/port-bindings/{id}", svr.GetPortBinding).Methods("GET")
subRouter.HandleFunc("/port-bindings/{id}", svr.UpdatePortBinding).Methods("PUT")
subRouter.HandleFunc("/port-bindings/{id}", svr.DeletePortBinding).Methods("DELETE")
subRouter.HandleFunc("/port-bindings/{id}/toggle", svr.TogglePortBinding).Methods("PUT")
```

### 8. Service 结构体修改 (server/service.go)

在 `Service` 结构体中添加字段：
```go
portBindingService *services.PortBindingService
```

在 `NewService` 中初始化：
```go
portBindingService := services.NewPortBindingService(db)
```

## 前端实现

### 1. API 模块 (web/supnets/src/api/portBinding.js)

**文件位置**: `web/supnets/src/api/portBinding.js`

封装 axios 请求：
```javascript
import client from './client'

export default {
  // 获取列表（支持分页、过滤）
  list(params) {
    return client.get('/api/port-bindings', { params })
  },
  
  // 创建
  create(data) {
    return client.post('/api/port-bindings', data)
  },
  
  // 获取详情
  get(id) {
    return client.get(`/api/port-bindings/${id}`)
  },
  
  // 更新
  update(id, data) {
    return client.put(`/api/port-bindings/${id}`, data)
  },
  
  // 删除
  delete(id) {
    return client.delete(`/api/port-bindings/${id}`)
  },
  
  // 切换启用状态
  toggle(id, enabled) {
    return client.put(`/api/port-bindings/${id}/toggle`, { enabled })
  }
}
```

**参考**: `web/supnets/src/api/machineAlias.js`

### 2. 长期端口管理页面 (web/supnets/src/pages/port-bindings/PortBindingList.vue)

**文件位置**: `web/supnets/src/pages/port-bindings/PortBindingList.vue`

**功能要求**：
- 表格展示所有 PortBinding 记录
- 列：机器码/别名、代理名称、类型、本地地址、远端端口、名称、状态（启用/禁用）、有效期、操作
- 支持分页
- 支持按机器码、启用状态、代理类型筛选
- 操作按钮：
  - 新增绑定（打开表单弹窗）
  - 编辑（打开表单弹窗）
  - 启用/禁用（开关）
  - 删除（确认弹窗）

**表单字段**：
- 机器码（下拉选择，从客户端列表加载）
- 代理名称（输入框，全局唯一）
- 代理类型（下拉：TCP/UDP/HTTP/HTTPS/STCP/SUDP/XTCP）
- 本地IP（输入框）
- 本地端口（数字输入）
- 远端端口（数字输入）
- 自定义域名（输入框，仅 HTTP/HTTPS 显示）
- 显示名称（输入框）
- 备注（文本域）
- 有效期（日期选择器，可选"永久"）
- 启用状态（开关，默认启用）

**技术栈**：
- Ant Design Vue 表格、表单、弹窗、日期选择器
- 使用 `a-table`、`a-modal`、`a-form`、`a-switch`、`a-select`
- 数据加载使用 `loading` 状态
- 表单验证使用 Ant Design Vue 验证规则

**参考**: `web/supnets/src/pages/machine-aliases/MachineAliasList.vue`

### 3. 代理列表增强 (web/supnets/src/pages/proxies/ProxyList.vue)

**修改位置**: `web/supnets/src/pages/proxies/ProxyList.vue`

**需求**：
1. 在代理列表中标识来自 PortBinding 的代理：
   - 添加列：来源（临时/长期）
   - 或在代理名称旁显示徽章 `<a-tag color="blue">长期</a-tag>`

2. 为长期代理添加"暂停/启用"按钮：
   - 检查代理是否有对应的 PortBinding 记录（通过 ProxyName 匹配）
   - 如果有，显示"暂停/启用"开关
   - 点击时调用 `portBindingApi.toggle(id, enabled)`
   - 更新成功后：
     - 如果禁用，向服务端发送删除代理请求
     - 如果启用，等待客户端重连时自动下发

**实现步骤**：
1. 在组件 `data()` 中添加 `portBindingsMap: {}`
2. 在 `mounted()` 中加载所有 PortBinding，建立 `proxyName -> binding` 映射
3. 在表格列中添加判断：
   ```javascript
   const binding = this.portBindingsMap[proxy.name]
   if (binding) {
     // 显示开关
   }
   ```

**参考**: 现有的代理删除操作

### 4. 路由配置 (web/supnets/src/router/index.js)

添加路由：
```javascript
{
  path: 'port-bindings',
  name: 'PortBindings',
  component: () => import('@/pages/port-bindings/PortBindingList.vue'),
  meta: { requiresAuth: true, permissions: ['port-bindings:view'] }
}
```

### 5. 菜单配置 (web/supnets/src/layouts/MainLayout.vue)

在侧边栏菜单中添加"长期端口管理"项：
```javascript
{
  key: 'port-bindings',
  icon: 'LinkOutlined',
  label: '长期端口管理',
  path: '/port-bindings',
  permission: 'port-bindings:view'
}
```

**位置**：在"端口段配置"或"机器码别名"附近

## 测试计划

### 单元测试

**文件位置**: `pkg/services/port_binding_service_test.go`

测试用例：
1. `TestCreateBinding_Success`: 创建成功
2. `TestCreateBinding_DuplicateProxyName`: 重复代理名称
3. `TestCreateBinding_DuplicatePort`: 端口冲突
4. `TestGetActiveBindings_FilterByMachineCode`: 按机器码过滤
5. `TestGetActiveBindings_FilterByEnabled`: 过滤禁用项
6. `TestGetActiveBindings_FilterByExpired`: 过滤过期项
7. `TestToggleEnabled`: 切换启用状态
8. `TestGetOccupiedPorts`: 获取已占用端口

**参考**: `pkg/services/project_service_test.go`

### 集成测试

手动测试流程：
1. 创建 PortBinding 记录
2. 启动客户端（对应的 MachineCode）
3. 验证服务端自动下发代理配置
4. 验证代理正常工作
5. 在前端禁用 PortBinding
6. 验证代理被删除
7. 重新启用 PortBinding
8. 重启客户端，验证代理恢复
9. 创建新的临时代理，验证端口不冲突

### E2E 测试

前端测试流程：
1. 登录后访问"长期端口管理"菜单
2. 创建新的端口绑定
3. 编辑已有绑定
4. 切换启用/禁用状态
5. 删除绑定
6. 访问代理列表，验证长期代理标识显示
7. 在代理列表中暂停/启用长期代理

## 实现顺序

### Phase 1: 后端基础设施
1. 创建 `pkg/models/port_binding.go` - 数据模型
2. 更新 `pkg/database/init.go` - 数据库迁移 + 权限
3. 创建 `pkg/services/port_binding_service.go` - 服务层
4. 编写单元测试 `pkg/services/port_binding_service_test.go`

### Phase 2: 后端 API
5. 创建 `server/port_binding_api.go` - API 端点
6. 更新 `server/dashboard_api.go` - 路由注册
7. 更新 `server/service.go` - Service 初始化

### Phase 3: 自动下发
8. 修改 `server/control.go` - 客户端登录时下发绑定
9. 修改 `server/ports/ports.go` - 端口冲突避免

### Phase 4: 前端页面
10. 创建 `web/supnets/src/api/portBinding.js` - API 封装
11. 创建 `web/supnets/src/pages/port-bindings/PortBindingList.vue` - 管理页面
12. 更新 `web/supnets/src/router/index.js` - 路由
13. 更新 `web/supnets/src/layouts/MainLayout.vue` - 菜单

### Phase 5: 代理列表增强
14. 修改 `web/supnets/src/pages/proxies/ProxyList.vue` - 添加暂停/启用功能

### Phase 6: 测试与优化
15. 运行单元测试
16. 手动集成测试
17. 前端 E2E 测试
18. 性能优化（如有需要）

## 潜在问题与解决方案

### 1. 端口冲突处理
**问题**: 如果 PortBinding 配置的端口已被其他服务占用？
**解决**: 
- 在自动下发时捕获端口占用错误
- 记录日志，通知用户该绑定未能生效
- 前端显示"配置失败"状态

### 2. 客户端重连频繁下发
**问题**: 客户端频繁断开重连会反复下发配置
**解决**: 
- 在 `Control` 中记录已下发的绑定列表
- 重连时对比差异，只下发新增/变更的绑定

### 3. 绑定配置与客户端实际能力不匹配
**问题**: 配置的本地端口在客户端不存在
**解决**: 
- 客户端验证本地端口可达性，失败时返回错误
- 服务端记录错误状态，前端显示警告

### 4. 数据库迁移兼容性
**问题**: 老版本升级到新版本时表结构变化
**解决**: 
- GORM AutoMigrate 自动处理新表创建
- 不影响现有数据

### 5. 前端权限控制
**问题**: 不同角色权限不同
**解决**: 
- 使用 `RequirePermission` 中间件验证
- 前端根据权限隐藏/禁用按钮

## 验收标准

### 后端
- [ ] PortBinding 表创建成功，支持 CRUD
- [ ] 权限点正确配置并分配给各角色
- [ ] API 端点响应正确，支持分页和过滤
- [ ] 客户端上线时自动下发有效绑定
- [ ] 端口分配时正确避让已占用端口
- [ ] 单元测试覆盖率 > 80%

### 前端
- [ ] 长期端口管理页面正常显示和操作
- [ ] 表单验证正确，错误提示友好
- [ ] 代理列表正确标识长期代理
- [ ] 暂停/启用操作立即生效
- [ ] 权限控制正确（按钮显示/隐藏）

### 集成
- [ ] 创建绑定后客户端上线自动应用
- [ ] 禁用绑定后代理被移除
- [ ] 重启服务端后配置不丢失
- [ ] 端口冲突正确检测和阻止

## 时间估算

- Phase 1: 4 小时
- Phase 2: 3 小时
- Phase 3: 4 小时
- Phase 4: 5 小时
- Phase 5: 3 小时
- Phase 6: 3 小时

**总计**: 约 22 小时（3 个工作日）

## 备注

- 代码风格遵循项目现有规范（Go: gofmt + golangci-lint，JS: Vue Options API）
- 提交消息遵循 Conventional Commits 格式
- 完成后需要更新 README 或文档说明新功能
- 前端国际化可后续考虑（当前以中文为主）
