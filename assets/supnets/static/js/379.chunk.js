"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[379],{

/***/ 9101
(module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1354);
/* harmony import */ var _node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6314);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_sourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `
.audit-page[data-v-735a03c2] {
  padding: 24px;
}
.page-head[data-v-735a03c2] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
}
.eyebrow[data-v-735a03c2] {
  font-size: 11px;
  letter-spacing: 0.18em;
  color: rgba(15, 23, 42, 0.45);
  font-weight: 600;
}
.page-head h1[data-v-735a03c2] {
  margin: 4px 0 6px;
  font-size: 24px;
  font-weight: 650;
  color: #0f172a;
}
.page-head p[data-v-735a03c2] {
  margin: 0;
  color: rgba(15, 23, 42, 0.55);
  font-size: 13px;
}
.audit-tabs[data-v-735a03c2] .ant-tabs-nav {
  margin-bottom: 16px;
}
.tab-label[data-v-735a03c2] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.audit-card[data-v-735a03c2] {
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
}
.filters[data-v-735a03c2] {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}
.strong[data-v-735a03c2] {
  font-weight: 600;
  color: #0f172a;
}
.muted[data-v-735a03c2] {
  font-size: 12px;
  color: rgba(15, 23, 42, 0.45);
}
.mono[data-v-735a03c2] {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
}
.ellipsis[data-v-735a03c2] {
  display: inline-block;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
}
.traffic-label[data-v-735a03c2] {
  display: inline-block;
  min-width: 18px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 600;
}
.traffic-label.out[data-v-735a03c2] {
  color: #b45309;
}
`, "",{"version":3,"sources":["webpack://./src/pages/audit/AuditLog.vue"],"names":[],"mappings":";AA+gBA;EACE,aAAa;AACf;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,uBAAuB;EACvB,SAAS;EACT,mBAAmB;AACrB;AAEA;EACE,eAAe;EACf,sBAAsB;EACtB,6BAA6B;EAC7B,gBAAgB;AAClB;AAEA;EACE,iBAAiB;EACjB,eAAe;EACf,gBAAgB;EAChB,cAAc;AAChB;AAEA;EACE,SAAS;EACT,6BAA6B;EAC7B,eAAe;AACjB;AAEA;EACE,mBAAmB;AACrB;AAEA;EACE,oBAAoB;EACpB,mBAAmB;EACnB,QAAQ;AACV;AAEA;EACE,mBAAmB;EACnB,4CAA4C;AAC9C;AAEA;EACE,aAAa;EACb,eAAe;EACf,SAAS;EACT,mBAAmB;AACrB;AAEA;EACE,gBAAgB;EAChB,cAAc;AAChB;AAEA;EACE,eAAe;EACf,6BAA6B;AAC/B;AAEA;EACE,qEAAqE;AACvE;AAEA;EACE,qBAAqB;EACrB,gBAAgB;EAChB,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;EACnB,sBAAsB;AACxB;AAEA;EACE,qBAAqB;EACrB,eAAe;EACf,cAAc;EACd,eAAe;EACf,gBAAgB;AAClB;AAEA;EACE,cAAc;AAChB","sourcesContent":["<template>\n  <div class=\"audit-page\">\n    <div class=\"page-head\">\n      <div>\n        <div class=\"eyebrow\">SECURITY LEDGER</div>\n        <h1>审计日志</h1>\n        <p>记录所有登录系统的用户，以及经 supnets 中转后与目标设备建立的连接。</p>\n      </div>\n      <a-button :loading=\"loginLoading || connectionLoading\" @click=\"refreshAll\">\n        <template #icon><ReloadOutlined /></template>\n        刷新\n      </a-button>\n    </div>\n\n    <a-tabs v-model:activeKey=\"activeTab\" class=\"audit-tabs\" @change=\"onTabChange\">\n      <a-tab-pane key=\"logins\">\n        <template #tab>\n          <span class=\"tab-label\"><LoginOutlined /> 登录审计</span>\n        </template>\n\n        <a-card :bordered=\"false\" class=\"audit-card\">\n          <div class=\"filters\">\n            <a-input v-model:value=\"loginQuery.loginName\" placeholder=\"用户名\" allow-clear style=\"width: 150px\" @press-enter=\"searchLogins\" />\n            <a-input v-model:value=\"loginQuery.ip\" placeholder=\"IP 地址\" allow-clear style=\"width: 160px\" @press-enter=\"searchLogins\" />\n            <a-select v-model:value=\"loginQuery.status\" placeholder=\"结果\" allow-clear style=\"width: 120px\" @change=\"searchLogins\">\n              <a-select-option :value=\"1\">成功</a-select-option>\n              <a-select-option :value=\"2\">失败</a-select-option>\n            </a-select>\n            <a-range-picker v-model:value=\"loginQuery.range\" style=\"width: 250px\" @change=\"searchLogins\" />\n            <a-button type=\"primary\" @click=\"searchLogins\">查询</a-button>\n            <a-button @click=\"resetLogins\">重置</a-button>\n          </div>\n\n          <a-table\n            :columns=\"loginColumns\"\n            :data-source=\"loginRows\"\n            :loading=\"loginLoading\"\n            :row-key=\"(r) => r.id\"\n            :pagination=\"loginPagination\"\n            size=\"middle\"\n            @change=\"onLoginTableChange\"\n          >\n            <template #bodyCell=\"{ column, record }\">\n              <template v-if=\"column.key === 'time'\">{{ formatTime(record.loginAt) }}</template>\n              <template v-else-if=\"column.key === 'user'\">\n                <div class=\"strong\">{{ record.loginName || '-' }}</div>\n                <div class=\"muted\">{{ record.userId ? shortId(record.userId) : '未匹配用户' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'ip'\">\n                <div class=\"mono\">{{ record.ip || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'location'\">{{ record.location || '-' }}</template>\n              <template v-else-if=\"column.key === 'status'\">\n                <a-tag :color=\"record.status === 1 ? 'green' : 'red'\">\n                  {{ record.status === 1 ? '成功' : '失败' }}\n                </a-tag>\n              </template>\n              <template v-else-if=\"column.key === 'agent'\">\n                <a-tooltip :title=\"record.userAgent\">\n                  <span class=\"ellipsis\">{{ record.userAgent || '-' }}</span>\n                </a-tooltip>\n              </template>\n            </template>\n          </a-table>\n        </a-card>\n      </a-tab-pane>\n\n      <a-tab-pane key=\"connections\">\n        <template #tab>\n          <span class=\"tab-label\"><SwapOutlined /> 连接审计</span>\n        </template>\n\n        <a-card :bordered=\"false\" class=\"audit-card\">\n          <div class=\"filters\">\n            <a-input v-model:value=\"connQuery.sourceIp\" placeholder=\"来源 IP\" allow-clear style=\"width: 150px\" @press-enter=\"searchConns\" />\n            <a-input v-model:value=\"connQuery.targetIp\" placeholder=\"目标 IP\" allow-clear style=\"width: 150px\" @press-enter=\"searchConns\" />\n            <a-input v-model:value=\"connQuery.proxyName\" placeholder=\"代理名称\" allow-clear style=\"width: 150px\" @press-enter=\"searchConns\" />\n            <a-select v-model:value=\"connQuery.proxyType\" placeholder=\"协议\" allow-clear style=\"width: 120px\" @change=\"searchConns\">\n              <a-select-option value=\"tcp\">TCP</a-select-option>\n              <a-select-option value=\"udp\">UDP</a-select-option>\n              <a-select-option value=\"http\">HTTP</a-select-option>\n              <a-select-option value=\"https\">HTTPS</a-select-option>\n              <a-select-option value=\"stcp\">STCP</a-select-option>\n              <a-select-option value=\"tcpmux\">TCPMux</a-select-option>\n            </a-select>\n            <a-select v-model:value=\"connQuery.status\" placeholder=\"状态\" allow-clear style=\"width: 120px\" @change=\"searchConns\">\n              <a-select-option value=\"active\">进行中</a-select-option>\n              <a-select-option value=\"closed\">已关闭</a-select-option>\n              <a-select-option value=\"interrupted\">异常中断</a-select-option>\n            </a-select>\n            <a-range-picker v-model:value=\"connQuery.range\" style=\"width: 250px\" @change=\"searchConns\" />\n            <a-button type=\"primary\" @click=\"searchConns\">查询</a-button>\n            <a-button @click=\"resetConns\">重置</a-button>\n          </div>\n\n          <a-table\n            :columns=\"connColumns\"\n            :data-source=\"connRows\"\n            :loading=\"connectionLoading\"\n            :row-key=\"(r) => r.id\"\n            :pagination=\"connPagination\"\n            :scroll=\"{ x: 1500 }\"\n            size=\"middle\"\n            @change=\"onConnTableChange\"\n          >\n            <template #bodyCell=\"{ column, record }\">\n              <template v-if=\"column.key === 'time'\">\n                <div>{{ formatTime(record.startedAt) }}</div>\n                <div class=\"muted\">{{ formatDuration(record) }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'source'\">\n                <div class=\"mono\">{{ record.sourceIp || record.sourceAddr || '-' }}</div>\n                <div class=\"muted\">{{ record.sourceLocation || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'relay'\">\n                <div class=\"strong\">{{ record.clientName || record.runId || '-' }}</div>\n                <div class=\"muted mono\">{{ record.machineCode || record.runId || '-' }}</div>\n                <div class=\"muted mono\">{{ record.clientAddr || '-' }}</div>\n                <div class=\"muted\">{{ record.clientLocation || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'target'\">\n                <div class=\"mono\">{{ targetText(record) }}</div>\n                <div class=\"muted\">{{ record.targetLocation || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'protocol'\">\n                <a-tag>{{ (record.proxyType || '-').toUpperCase() }}</a-tag>\n              </template>\n              <template v-else-if=\"column.key === 'proxy'\">\n                <span class=\"mono\">{{ record.proxyName || '-' }}</span>\n              </template>\n              <template v-else-if=\"column.key === 'traffic'\">\n                <div><span class=\"traffic-label\">入</span> {{ formatBytes(record.trafficIn) }}</div>\n                <div><span class=\"traffic-label out\">出</span> {{ formatBytes(record.trafficOut) }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'status'\">\n                <a-tooltip v-if=\"record.error\" :title=\"record.error\">\n                  <a-tag :color=\"connStatusColor(record.status)\">{{ connStatusText(record.status) }}</a-tag>\n                </a-tooltip>\n                <a-tag v-else :color=\"connStatusColor(record.status)\">{{ connStatusText(record.status) }}</a-tag>\n              </template>\n            </template>\n          </a-table>\n        </a-card>\n      </a-tab-pane>\n\n      <a-tab-pane key=\"clientAccess\">\n        <template #tab>\n          <span class=\"tab-label\"><SafetyCertificateOutlined /> 准入审计</span>\n        </template>\n\n        <a-card :bordered=\"false\" class=\"audit-card\">\n          <div class=\"filters\">\n            <a-input v-model:value=\"accessQuery.machineCode\" placeholder=\"机器码\" allow-clear style=\"width: 220px\" @press-enter=\"searchAccess\" />\n            <a-input v-model:value=\"accessQuery.ip\" placeholder=\"客户端 IP\" allow-clear style=\"width: 160px\" @press-enter=\"searchAccess\" />\n            <a-select v-model:value=\"accessQuery.category\" placeholder=\"限制类型\" allow-clear style=\"width: 150px\" @change=\"searchAccess\">\n              <a-select-option value=\"ip-access\">访问控制</a-select-option>\n              <a-select-option value=\"blacklist\">黑名单</a-select-option>\n              <a-select-option value=\"quota\">客户端额度</a-select-option>\n              <a-select-option value=\"license\">授权校验</a-select-option>\n              <a-select-option value=\"user-access\">用户访问</a-select-option>\n            </a-select>\n            <a-range-picker v-model:value=\"accessQuery.range\" style=\"width: 250px\" @change=\"searchAccess\" />\n            <a-button type=\"primary\" @click=\"searchAccess\">查询</a-button>\n            <a-button @click=\"resetAccess\">重置</a-button>\n          </div>\n\n          <a-table\n            :columns=\"accessColumns\"\n            :data-source=\"accessRows\"\n            :loading=\"accessLoading\"\n            :row-key=\"(r) => r.id\"\n            :pagination=\"accessPagination\"\n            :scroll=\"{ x: 1200 }\"\n            size=\"middle\"\n            @change=\"onAccessTableChange\"\n          >\n            <template #bodyCell=\"{ column, record }\">\n              <template v-if=\"column.key === 'time'\">{{ formatTime(record.createdAt) }}</template>\n              <template v-else-if=\"column.key === 'identity'\">\n                <div class=\"mono\">{{ record.machineCode || record.proxyName || '-' }}</div>\n                <div class=\"muted\">{{ record.hostname || (record.proxyType ? record.proxyType.toUpperCase() : '-') }}</div>\n                <div class=\"muted mono\">{{ record.runId || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'ip'\">\n                <div class=\"mono\">{{ record.ip || '-' }}</div>\n                <div class=\"muted\">{{ record.location || '-' }}</div>\n              </template>\n              <template v-else-if=\"column.key === 'category'\">\n                <a-tag :color=\"accessCategoryColor(record.category)\">{{ accessCategoryText(record.category) }}</a-tag>\n              </template>\n              <template v-else-if=\"column.key === 'result'\">\n                <a-tag :color=\"record.result === 1 ? 'green' : 'red'\">\n                  {{ record.result === 1 ? '允许' : '拒绝' }}\n                </a-tag>\n              </template>\n              <template v-else-if=\"column.key === 'reason'\">\n                <span class=\"muted\">{{ record.reason || '-' }}</span>\n              </template>\n            </template>\n          </a-table>\n        </a-card>\n      </a-tab-pane>\n    </a-tabs>\n  </div>\n</template>\n\n<script setup>\nimport { ref, reactive, computed, onMounted } from 'vue';\nimport { message } from 'ant-design-vue';\nimport {\n  ReloadOutlined,\n  LoginOutlined,\n  SwapOutlined,\n  SafetyCertificateOutlined\n} from '@ant-design/icons-vue';\nimport { listLoginAudits, listConnectionAudits, listClientAccessAudits } from '@/api/audit';\n\nconst activeTab = ref('logins');\nconst loginLoading = ref(false);\nconst connectionLoading = ref(false);\nconst accessLoading = ref(false);\nconst loginRows = ref([]);\nconst connRows = ref([]);\nconst accessRows = ref([]);\nconst loginTotal = ref(0);\nconst connTotal = ref(0);\nconst accessTotal = ref(0);\n\nconst loginQuery = reactive({\n  page: 1,\n  pageSize: 20,\n  loginName: '',\n  ip: '',\n  status: undefined,\n  range: null\n});\n\nconst connQuery = reactive({\n  page: 1,\n  pageSize: 20,\n  sourceIp: '',\n  targetIp: '',\n  proxyName: '',\n  proxyType: undefined,\n  status: undefined,\n  range: null\n});\n\nconst accessQuery = reactive({\n  page: 1,\n  pageSize: 20,\n  machineCode: '',\n  ip: '',\n  category: undefined,\n  range: null\n});\n\nconst loginColumns = [\n  { title: '时间', key: 'time', width: 180 },\n  { title: '用户', key: 'user', width: 170 },\n  { title: 'IP', key: 'ip', width: 150 },\n  { title: '归属地', key: 'location', width: 180 },\n  { title: '结果', key: 'status', width: 90 },\n  { title: '说明', dataIndex: 'message', key: 'message', ellipsis: true },\n  { title: '终端', key: 'agent', width: 240 }\n];\n\nconst connColumns = [\n  { title: '开始时间 / 时长', key: 'time', width: 180, fixed: 'left' },\n  { title: '来源', key: 'source', width: 190 },\n  { title: '中转客户端', key: 'relay', width: 220 },\n  { title: '目标设备', key: 'target', width: 190 },\n  { title: '协议', key: 'protocol', width: 100 },\n  { title: '代理', key: 'proxy', width: 160 },\n  { title: '流量（入 / 出）', key: 'traffic', width: 150 },\n  { title: '状态', key: 'status', width: 110 }\n];\n\nconst accessColumns = [\n  { title: '时间', key: 'time', width: 180, fixed: 'left' },\n  { title: '客户端', key: 'identity', width: 280 },\n  { title: 'IP / 归属地', key: 'ip', width: 190 },\n  { title: '限制类型', key: 'category', width: 130 },\n  { title: '结果', key: 'result', width: 90 },\n  { title: '原因', key: 'reason' }\n];\n\nconst loginPagination = computed(() => ({\n  current: loginQuery.page,\n  pageSize: loginQuery.pageSize,\n  total: loginTotal.value,\n  showSizeChanger: true,\n  showTotal: (total) => `共 ${total} 条`\n}));\n\nconst connPagination = computed(() => ({\n  current: connQuery.page,\n  pageSize: connQuery.pageSize,\n  total: connTotal.value,\n  showSizeChanger: true,\n  showTotal: (total) => `共 ${total} 条`\n}));\n\nconst accessPagination = computed(() => ({\n  current: accessQuery.page,\n  pageSize: accessQuery.pageSize,\n  total: accessTotal.value,\n  showSizeChanger: true,\n  showTotal: (total) => `共 ${total} 条`\n}));\n\nfunction rangeParams(range) {\n  if (!range || range.length !== 2) return {};\n  return {\n    start: Math.floor(range[0].valueOf() / 1000),\n    end: Math.floor(range[1].valueOf() / 1000) + 86399\n  };\n}\n\nasync function loadLogins() {\n  loginLoading.value = true;\n  try {\n    const data = await listLoginAudits({\n      page: loginQuery.page,\n      pageSize: loginQuery.pageSize,\n      loginName: loginQuery.loginName || undefined,\n      ip: loginQuery.ip || undefined,\n      status: loginQuery.status,\n      ...rangeParams(loginQuery.range)\n    });\n    loginRows.value = data.list || [];\n    loginTotal.value = data.total || 0;\n  } catch (err) {\n    message.error(err.message || '加载登录审计失败');\n  } finally {\n    loginLoading.value = false;\n  }\n}\n\nasync function loadConnections() {\n  connectionLoading.value = true;\n  try {\n    const data = await listConnectionAudits({\n      page: connQuery.page,\n      pageSize: connQuery.pageSize,\n      sourceIp: connQuery.sourceIp || undefined,\n      targetIp: connQuery.targetIp || undefined,\n      proxyName: connQuery.proxyName || undefined,\n      proxyType: connQuery.proxyType,\n      status: connQuery.status,\n      ...rangeParams(connQuery.range)\n    });\n    connRows.value = data.list || [];\n    connTotal.value = data.total || 0;\n  } catch (err) {\n    message.error(err.message || '加载连接审计失败');\n  } finally {\n    connectionLoading.value = false;\n  }\n}\n\nasync function loadClientAccess() {\n  accessLoading.value = true;\n  try {\n    const data = await listClientAccessAudits({\n      page: accessQuery.page,\n      pageSize: accessQuery.pageSize,\n      machineCode: accessQuery.machineCode || undefined,\n      ip: accessQuery.ip || undefined,\n      category: accessQuery.category,\n      ...rangeParams(accessQuery.range)\n    });\n    accessRows.value = data.list || [];\n    accessTotal.value = data.total || 0;\n  } catch (err) {\n    message.error(err.message || '加载准入审计失败');\n  } finally {\n    accessLoading.value = false;\n  }\n}\n\nfunction searchLogins() {\n  loginQuery.page = 1;\n  loadLogins();\n}\n\nfunction searchConns() {\n  connQuery.page = 1;\n  loadConnections();\n}\n\nfunction searchAccess() {\n  accessQuery.page = 1;\n  loadClientAccess();\n}\n\nfunction resetLogins() {\n  loginQuery.loginName = '';\n  loginQuery.ip = '';\n  loginQuery.status = undefined;\n  loginQuery.range = null;\n  searchLogins();\n}\n\nfunction resetConns() {\n  connQuery.sourceIp = '';\n  connQuery.targetIp = '';\n  connQuery.proxyName = '';\n  connQuery.proxyType = undefined;\n  connQuery.status = undefined;\n  connQuery.range = null;\n  searchConns();\n}\n\nfunction resetAccess() {\n  accessQuery.machineCode = '';\n  accessQuery.ip = '';\n  accessQuery.category = undefined;\n  accessQuery.range = null;\n  searchAccess();\n}\n\nfunction onLoginTableChange(pagination) {\n  loginQuery.page = pagination.current;\n  loginQuery.pageSize = pagination.pageSize;\n  loadLogins();\n}\n\nfunction onConnTableChange(pagination) {\n  connQuery.page = pagination.current;\n  connQuery.pageSize = pagination.pageSize;\n  loadConnections();\n}\n\nfunction onAccessTableChange(pagination) {\n  accessQuery.page = pagination.current;\n  accessQuery.pageSize = pagination.pageSize;\n  loadClientAccess();\n}\n\nfunction refreshAll() {\n  if (activeTab.value === 'logins') {\n    loadLogins();\n  } else if (activeTab.value === 'connections') {\n    loadConnections();\n  } else {\n    loadClientAccess();\n  }\n}\n\nfunction onTabChange(key) {\n  if (key === 'connections' && connRows.value.length === 0) {\n    loadConnections();\n  } else if (key === 'logins' && loginRows.value.length === 0) {\n    loadLogins();\n  } else if (key === 'clientAccess' && accessRows.value.length === 0) {\n    loadClientAccess();\n  }\n}\n\nfunction formatTime(ts) {\n  if (!ts) return '-';\n  return new Date(ts * 1000).toLocaleString();\n}\n\nfunction formatDuration(record) {\n  const end = record.endedAt || Math.floor(Date.now() / 1000);\n  const seconds = Math.max(0, end - (record.startedAt || end));\n  if (seconds < 60) return `${seconds} 秒`;\n  if (seconds < 3600) return `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;\n  return `${Math.floor(seconds / 3600)} 时 ${Math.floor((seconds % 3600) / 60)} 分`;\n}\n\nfunction formatBytes(value) {\n  const n = Number(value || 0);\n  if (n <= 0) return '0 B';\n  const units = ['B', 'KB', 'MB', 'GB', 'TB'];\n  let size = n;\n  let index = 0;\n  while (size >= 1024 && index < units.length - 1) {\n    size /= 1024;\n    index += 1;\n  }\n  return `${size.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;\n}\n\nfunction targetText(record) {\n  const ip = record.targetIp || record.targetAddr || '-';\n  return record.targetPort ? `${ip}:${record.targetPort}` : ip;\n}\n\nfunction shortId(id) {\n  return id ? `${id.slice(0, 8)}…` : '-';\n}\n\nfunction connStatusText(status) {\n  return { active: '进行中', closed: '已关闭', interrupted: '异常中断' }[status] || status || '-';\n}\n\nfunction connStatusColor(status) {\n  return { active: 'processing', closed: 'green', interrupted: 'red' }[status] || 'default';\n}\n\nfunction accessCategoryText(category) {\n  return {\n    'ip-access': '访问控制',\n    blacklist: '黑名单',\n    quota: '客户端额度',\n    license: '授权校验',\n    'user-access': '用户访问'\n  }[category] || category || '-';\n}\n\nfunction accessCategoryColor(category) {\n  return {\n    'ip-access': 'orange',\n    blacklist: 'red',\n    quota: 'gold',\n    license: 'purple',\n    'user-access': 'volcano'\n  }[category] || 'default';\n}\n\nonMounted(loadLogins);\n</script>\n\n<style scoped>\n.audit-page {\n  padding: 24px;\n}\n\n.page-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.eyebrow {\n  font-size: 11px;\n  letter-spacing: 0.18em;\n  color: rgba(15, 23, 42, 0.45);\n  font-weight: 600;\n}\n\n.page-head h1 {\n  margin: 4px 0 6px;\n  font-size: 24px;\n  font-weight: 650;\n  color: #0f172a;\n}\n\n.page-head p {\n  margin: 0;\n  color: rgba(15, 23, 42, 0.55);\n  font-size: 13px;\n}\n\n.audit-tabs :deep(.ant-tabs-nav) {\n  margin-bottom: 16px;\n}\n\n.tab-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.audit-card {\n  border-radius: 14px;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);\n}\n\n.filters {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-bottom: 16px;\n}\n\n.strong {\n  font-weight: 600;\n  color: #0f172a;\n}\n\n.muted {\n  font-size: 12px;\n  color: rgba(15, 23, 42, 0.45);\n}\n\n.mono {\n  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\n}\n\n.ellipsis {\n  display: inline-block;\n  max-width: 220px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  vertical-align: bottom;\n}\n\n.traffic-label {\n  display: inline-block;\n  min-width: 18px;\n  color: #0f766e;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.traffic-label.out {\n  color: #b45309;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 1379
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ AuditLog)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
;// ./node_modules/@ant-design/icons-svg/es/asn/LoginOutlined.js
// This icon file is generated automatically.
var LoginOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "defs", "attrs": {}, "children": [{ "tag": "style", "attrs": {} }] }, { "tag": "path", "attrs": { "d": "M521.7 82c-152.5-.4-286.7 78.5-363.4 197.7-3.4 5.3.4 12.3 6.7 12.3h70.3c4.8 0 9.3-2.1 12.3-5.8 7-8.5 14.5-16.7 22.4-24.5 32.6-32.5 70.5-58.1 112.7-75.9 43.6-18.4 90-27.8 137.9-27.8 47.9 0 94.3 9.3 137.9 27.8 42.2 17.8 80.1 43.4 112.7 75.9 32.6 32.5 58.1 70.4 76 112.5C865.7 417.8 875 464.1 875 512c0 47.9-9.4 94.2-27.8 137.8-17.8 42.1-43.4 80-76 112.5s-70.5 58.1-112.7 75.9A352.8 352.8 0 01520.6 866c-47.9 0-94.3-9.4-137.9-27.8A353.84 353.84 0 01270 762.3c-7.9-7.9-15.3-16.1-22.4-24.5-3-3.7-7.6-5.8-12.3-5.8H165c-6.3 0-10.2 7-6.7 12.3C234.9 863.2 368.5 942 520.6 942c236.2 0 428-190.1 430.4-425.6C953.4 277.1 761.3 82.6 521.7 82zM395.02 624v-76h-314c-4.4 0-8-3.6-8-8v-56c0-4.4 3.6-8 8-8h314v-76c0-6.7 7.8-10.5 13-6.3l141.9 112a8 8 0 010 12.6l-141.9 112c-5.2 4.1-13 .4-13-6.3z" } }] }, "name": "login", "theme": "outlined" };
/* harmony default export */ const asn_LoginOutlined = (LoginOutlined);

// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/components/AntdIcon.js + 6 modules
var AntdIcon = __webpack_require__(2961);
;// ./node_modules/@ant-design/icons-vue/es/icons/LoginOutlined.js


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? Object(arguments[i]) : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY



var LoginOutlined_LoginOutlined = function LoginOutlined(props, context) {
  var p = _objectSpread({}, props, context.attrs);

  return (0,vue_esm_bundler/* createVNode */.bF)(AntdIcon/* default */.A, _objectSpread({}, p, {
    "icon": asn_LoginOutlined
  }), null);
};

LoginOutlined_LoginOutlined.displayName = 'LoginOutlined';
LoginOutlined_LoginOutlined.inheritAttrs = false;
/* harmony default export */ const icons_LoginOutlined = (LoginOutlined_LoginOutlined);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SwapOutlined.js + 1 modules
var SwapOutlined = __webpack_require__(668);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SafetyCertificateOutlined.js + 1 modules
var SafetyCertificateOutlined = __webpack_require__(7144);
// EXTERNAL MODULE: ./src/utils/request.js
var request = __webpack_require__(8070);
;// ./src/api/audit.js
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

function listLoginAudits() {
  return _listLoginAudits.apply(this, arguments);
}
function _listLoginAudits() {
  _listLoginAudits = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var params,
      res,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          _context.n = 1;
          return request/* default */.A.get('/audit/logins', {
            params: params
          });
        case 1:
          res = _context.v;
          return _context.a(2, res.data || {
            list: [],
            total: 0,
            page: 1,
            pageSize: 20
          });
      }
    }, _callee);
  }));
  return _listLoginAudits.apply(this, arguments);
}
function listConnectionAudits() {
  return _listConnectionAudits.apply(this, arguments);
}
function _listConnectionAudits() {
  _listConnectionAudits = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var params,
      res,
      _args2 = arguments;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          params = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : {};
          _context2.n = 1;
          return request/* default */.A.get('/audit/connections', {
            params: params
          });
        case 1:
          res = _context2.v;
          return _context2.a(2, res.data || {
            list: [],
            total: 0,
            page: 1,
            pageSize: 20
          });
      }
    }, _callee2);
  }));
  return _listConnectionAudits.apply(this, arguments);
}
function listClientAccessAudits() {
  return _listClientAccessAudits.apply(this, arguments);
}
function _listClientAccessAudits() {
  _listClientAccessAudits = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var params,
      res,
      _args3 = arguments;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          params = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : {};
          _context3.n = 1;
          return request/* default */.A.get('/audit/client-access', {
            params: params
          });
        case 1:
          res = _context3.v;
          return _context3.a(2, res.data || {
            list: [],
            total: 0,
            page: 1,
            pageSize: 20
          });
      }
    }, _callee3);
  }));
  return _listClientAccessAudits.apply(this, arguments);
}
/* harmony default export */ const audit = ({
  listLoginAudits: listLoginAudits,
  listConnectionAudits: listConnectionAudits,
  listClientAccessAudits: listClientAccessAudits
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/audit/AuditLog.vue?vue&type=script&setup=true&lang=js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function AuditLogvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u), AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (AuditLogvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, AuditLogvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function AuditLogvue_type_script_setup_true_lang_js_objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { AuditLogvue_type_script_setup_true_lang_js_defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function AuditLogvue_type_script_setup_true_lang_js_defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function AuditLogvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function AuditLogvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { AuditLogvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { AuditLogvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "audit-page"
};
var _hoisted_2 = {
  "class": "page-head"
};
var _hoisted_3 = {
  "class": "tab-label"
};
var _hoisted_4 = {
  "class": "filters"
};
var _hoisted_5 = {
  "class": "strong"
};
var _hoisted_6 = {
  "class": "muted"
};
var _hoisted_7 = {
  key: 2,
  "class": "mono"
};
var _hoisted_8 = {
  "class": "ellipsis"
};
var _hoisted_9 = {
  "class": "tab-label"
};
var _hoisted_10 = {
  "class": "filters"
};
var _hoisted_11 = {
  "class": "muted"
};
var _hoisted_12 = {
  "class": "mono"
};
var _hoisted_13 = {
  "class": "muted"
};
var _hoisted_14 = {
  "class": "strong"
};
var _hoisted_15 = {
  "class": "muted mono"
};
var _hoisted_16 = {
  "class": "muted mono"
};
var _hoisted_17 = {
  "class": "muted"
};
var _hoisted_18 = {
  "class": "mono"
};
var _hoisted_19 = {
  "class": "muted"
};
var _hoisted_20 = {
  key: 5,
  "class": "mono"
};
var _hoisted_21 = {
  "class": "tab-label"
};
var _hoisted_22 = {
  "class": "filters"
};
var _hoisted_23 = {
  "class": "mono"
};
var _hoisted_24 = {
  "class": "muted"
};
var _hoisted_25 = {
  "class": "muted mono"
};
var _hoisted_26 = {
  "class": "mono"
};
var _hoisted_27 = {
  "class": "muted"
};
var _hoisted_28 = {
  key: 5,
  "class": "muted"
};




/* harmony default export */ const AuditLogvue_type_script_setup_true_lang_js = ({
  __name: 'AuditLog',
  setup: function setup(__props) {
    var activeTab = (0,vue_esm_bundler/* ref */.KR)('logins');
    var loginLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var connectionLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var accessLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var loginRows = (0,vue_esm_bundler/* ref */.KR)([]);
    var connRows = (0,vue_esm_bundler/* ref */.KR)([]);
    var accessRows = (0,vue_esm_bundler/* ref */.KR)([]);
    var loginTotal = (0,vue_esm_bundler/* ref */.KR)(0);
    var connTotal = (0,vue_esm_bundler/* ref */.KR)(0);
    var accessTotal = (0,vue_esm_bundler/* ref */.KR)(0);
    var loginQuery = (0,vue_esm_bundler/* reactive */.Kh)({
      page: 1,
      pageSize: 20,
      loginName: '',
      ip: '',
      status: undefined,
      range: null
    });
    var connQuery = (0,vue_esm_bundler/* reactive */.Kh)({
      page: 1,
      pageSize: 20,
      sourceIp: '',
      targetIp: '',
      proxyName: '',
      proxyType: undefined,
      status: undefined,
      range: null
    });
    var accessQuery = (0,vue_esm_bundler/* reactive */.Kh)({
      page: 1,
      pageSize: 20,
      machineCode: '',
      ip: '',
      category: undefined,
      range: null
    });
    var loginColumns = [{
      title: '时间',
      key: 'time',
      width: 180
    }, {
      title: '用户',
      key: 'user',
      width: 170
    }, {
      title: 'IP',
      key: 'ip',
      width: 150
    }, {
      title: '归属地',
      key: 'location',
      width: 180
    }, {
      title: '结果',
      key: 'status',
      width: 90
    }, {
      title: '说明',
      dataIndex: 'message',
      key: 'message',
      ellipsis: true
    }, {
      title: '终端',
      key: 'agent',
      width: 240
    }];
    var connColumns = [{
      title: '开始时间 / 时长',
      key: 'time',
      width: 180,
      fixed: 'left'
    }, {
      title: '来源',
      key: 'source',
      width: 190
    }, {
      title: '中转客户端',
      key: 'relay',
      width: 220
    }, {
      title: '目标设备',
      key: 'target',
      width: 190
    }, {
      title: '协议',
      key: 'protocol',
      width: 100
    }, {
      title: '代理',
      key: 'proxy',
      width: 160
    }, {
      title: '流量（入 / 出）',
      key: 'traffic',
      width: 150
    }, {
      title: '状态',
      key: 'status',
      width: 110
    }];
    var accessColumns = [{
      title: '时间',
      key: 'time',
      width: 180,
      fixed: 'left'
    }, {
      title: '客户端',
      key: 'identity',
      width: 280
    }, {
      title: 'IP / 归属地',
      key: 'ip',
      width: 190
    }, {
      title: '限制类型',
      key: 'category',
      width: 130
    }, {
      title: '结果',
      key: 'result',
      width: 90
    }, {
      title: '原因',
      key: 'reason'
    }];
    var loginPagination = (0,vue_esm_bundler/* computed */.EW)(function () {
      return {
        current: loginQuery.page,
        pageSize: loginQuery.pageSize,
        total: loginTotal.value,
        showSizeChanger: true,
        showTotal: function showTotal(total) {
          return "\u5171 ".concat(total, " \u6761");
        }
      };
    });
    var connPagination = (0,vue_esm_bundler/* computed */.EW)(function () {
      return {
        current: connQuery.page,
        pageSize: connQuery.pageSize,
        total: connTotal.value,
        showSizeChanger: true,
        showTotal: function showTotal(total) {
          return "\u5171 ".concat(total, " \u6761");
        }
      };
    });
    var accessPagination = (0,vue_esm_bundler/* computed */.EW)(function () {
      return {
        current: accessQuery.page,
        pageSize: accessQuery.pageSize,
        total: accessTotal.value,
        showSizeChanger: true,
        showTotal: function showTotal(total) {
          return "\u5171 ".concat(total, " \u6761");
        }
      };
    });
    function rangeParams(range) {
      if (!range || range.length !== 2) return {};
      return {
        start: Math.floor(range[0].valueOf() / 1000),
        end: Math.floor(range[1].valueOf() / 1000) + 86399
      };
    }
    function loadLogins() {
      return _loadLogins.apply(this, arguments);
    }
    function _loadLogins() {
      _loadLogins = AuditLogvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AuditLogvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
        var data, _t;
        return AuditLogvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loginLoading.value = true;
              _context.p = 1;
              _context.n = 2;
              return listLoginAudits(AuditLogvue_type_script_setup_true_lang_js_objectSpread({
                page: loginQuery.page,
                pageSize: loginQuery.pageSize,
                loginName: loginQuery.loginName || undefined,
                ip: loginQuery.ip || undefined,
                status: loginQuery.status
              }, rangeParams(loginQuery.range)));
            case 2:
              data = _context.v;
              loginRows.value = data.list || [];
              loginTotal.value = data.total || 0;
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error(_t.message || '加载登录审计失败');
            case 4:
              _context.p = 4;
              loginLoading.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return _loadLogins.apply(this, arguments);
    }
    function loadConnections() {
      return _loadConnections.apply(this, arguments);
    }
    function _loadConnections() {
      _loadConnections = AuditLogvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AuditLogvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var data, _t2;
        return AuditLogvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              connectionLoading.value = true;
              _context2.p = 1;
              _context2.n = 2;
              return listConnectionAudits(AuditLogvue_type_script_setup_true_lang_js_objectSpread({
                page: connQuery.page,
                pageSize: connQuery.pageSize,
                sourceIp: connQuery.sourceIp || undefined,
                targetIp: connQuery.targetIp || undefined,
                proxyName: connQuery.proxyName || undefined,
                proxyType: connQuery.proxyType,
                status: connQuery.status
              }, rangeParams(connQuery.range)));
            case 2:
              data = _context2.v;
              connRows.value = data.list || [];
              connTotal.value = data.total || 0;
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '加载连接审计失败');
            case 4:
              _context2.p = 4;
              connectionLoading.value = false;
              return _context2.f(4);
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3, 4, 5]]);
      }));
      return _loadConnections.apply(this, arguments);
    }
    function loadClientAccess() {
      return _loadClientAccess.apply(this, arguments);
    }
    function _loadClientAccess() {
      _loadClientAccess = AuditLogvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AuditLogvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var data, _t3;
        return AuditLogvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              accessLoading.value = true;
              _context3.p = 1;
              _context3.n = 2;
              return listClientAccessAudits(AuditLogvue_type_script_setup_true_lang_js_objectSpread({
                page: accessQuery.page,
                pageSize: accessQuery.pageSize,
                machineCode: accessQuery.machineCode || undefined,
                ip: accessQuery.ip || undefined,
                category: accessQuery.category
              }, rangeParams(accessQuery.range)));
            case 2:
              data = _context3.v;
              accessRows.value = data.list || [];
              accessTotal.value = data.total || 0;
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t3 = _context3.v;
              message/* default */.Ay.error(_t3.message || '加载准入审计失败');
            case 4:
              _context3.p = 4;
              accessLoading.value = false;
              return _context3.f(4);
            case 5:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3, 4, 5]]);
      }));
      return _loadClientAccess.apply(this, arguments);
    }
    function searchLogins() {
      loginQuery.page = 1;
      loadLogins();
    }
    function searchConns() {
      connQuery.page = 1;
      loadConnections();
    }
    function searchAccess() {
      accessQuery.page = 1;
      loadClientAccess();
    }
    function resetLogins() {
      loginQuery.loginName = '';
      loginQuery.ip = '';
      loginQuery.status = undefined;
      loginQuery.range = null;
      searchLogins();
    }
    function resetConns() {
      connQuery.sourceIp = '';
      connQuery.targetIp = '';
      connQuery.proxyName = '';
      connQuery.proxyType = undefined;
      connQuery.status = undefined;
      connQuery.range = null;
      searchConns();
    }
    function resetAccess() {
      accessQuery.machineCode = '';
      accessQuery.ip = '';
      accessQuery.category = undefined;
      accessQuery.range = null;
      searchAccess();
    }
    function onLoginTableChange(pagination) {
      loginQuery.page = pagination.current;
      loginQuery.pageSize = pagination.pageSize;
      loadLogins();
    }
    function onConnTableChange(pagination) {
      connQuery.page = pagination.current;
      connQuery.pageSize = pagination.pageSize;
      loadConnections();
    }
    function onAccessTableChange(pagination) {
      accessQuery.page = pagination.current;
      accessQuery.pageSize = pagination.pageSize;
      loadClientAccess();
    }
    function refreshAll() {
      if (activeTab.value === 'logins') {
        loadLogins();
      } else if (activeTab.value === 'connections') {
        loadConnections();
      } else {
        loadClientAccess();
      }
    }
    function onTabChange(key) {
      if (key === 'connections' && connRows.value.length === 0) {
        loadConnections();
      } else if (key === 'logins' && loginRows.value.length === 0) {
        loadLogins();
      } else if (key === 'clientAccess' && accessRows.value.length === 0) {
        loadClientAccess();
      }
    }
    function formatTime(ts) {
      if (!ts) return '-';
      return new Date(ts * 1000).toLocaleString();
    }
    function formatDuration(record) {
      var end = record.endedAt || Math.floor(Date.now() / 1000);
      var seconds = Math.max(0, end - (record.startedAt || end));
      if (seconds < 60) return "".concat(seconds, " \u79D2");
      if (seconds < 3600) return "".concat(Math.floor(seconds / 60), " \u5206 ").concat(seconds % 60, " \u79D2");
      return "".concat(Math.floor(seconds / 3600), " \u65F6 ").concat(Math.floor(seconds % 3600 / 60), " \u5206");
    }
    function formatBytes(value) {
      var n = Number(value || 0);
      if (n <= 0) return '0 B';
      var units = ['B', 'KB', 'MB', 'GB', 'TB'];
      var size = n;
      var index = 0;
      while (size >= 1024 && index < units.length - 1) {
        size /= 1024;
        index += 1;
      }
      return "".concat(size.toFixed(index === 0 ? 0 : 1), " ").concat(units[index]);
    }
    function targetText(record) {
      var ip = record.targetIp || record.targetAddr || '-';
      return record.targetPort ? "".concat(ip, ":").concat(record.targetPort) : ip;
    }
    function shortId(id) {
      return id ? "".concat(id.slice(0, 8), "\u2026") : '-';
    }
    function connStatusText(status) {
      return {
        active: '进行中',
        closed: '已关闭',
        interrupted: '异常中断'
      }[status] || status || '-';
    }
    function connStatusColor(status) {
      return {
        active: 'processing',
        closed: 'green',
        interrupted: 'red'
      }[status] || 'default';
    }
    function accessCategoryText(category) {
      return {
        'ip-access': '访问控制',
        blacklist: '黑名单',
        quota: '客户端额度',
        license: '授权校验',
        'user-access': '用户访问'
      }[category] || category || '-';
    }
    function accessCategoryColor(category) {
      return {
        'ip-access': 'orange',
        blacklist: 'red',
        quota: 'gold',
        license: 'purple',
        'user-access': 'volcano'
      }[category] || 'default';
    }
    (0,vue_esm_bundler/* onMounted */.sV)(loadLogins);
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_range_picker = (0,vue_esm_bundler/* resolveComponent */.g2)("a-range-picker");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_tooltip = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tooltip");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_tab_pane = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tab-pane");
      var _component_a_tabs = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tabs");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [_cache[16] || (_cache[16] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "eyebrow"
      }, "SECURITY LEDGER"), (0,vue_esm_bundler/* createElementVNode */.Lk)("h1", null, "审计日志"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", null, "记录所有登录系统的用户，以及经 supnets 中转后与目标设备建立的连接。")], -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        loading: loginLoading.value || connectionLoading.value,
        onClick: refreshAll
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[15] || (_cache[15] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["loading"])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tabs, {
        activeKey: activeTab.value,
        "onUpdate:activeKey": _cache[14] || (_cache[14] = function ($event) {
          return activeTab.value = $event;
        }),
        "class": "audit-tabs",
        onChange: onTabChange
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tab_pane, {
            key: "logins"
          }, {
            tab: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_3, [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(icons_LoginOutlined)), _cache[17] || (_cache[17] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 登录审计", -1 /* CACHED */))])];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                bordered: false,
                "class": "audit-card"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: loginQuery.loginName,
                    "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                      return loginQuery.loginName = $event;
                    }),
                    placeholder: "用户名",
                    "allow-clear": "",
                    style: {
                      "width": "150px"
                    },
                    onPressEnter: searchLogins
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: loginQuery.ip,
                    "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                      return loginQuery.ip = $event;
                    }),
                    placeholder: "IP 地址",
                    "allow-clear": "",
                    style: {
                      "width": "160px"
                    },
                    onPressEnter: searchLogins
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: loginQuery.status,
                    "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                      return loginQuery.status = $event;
                    }),
                    placeholder: "结果",
                    "allow-clear": "",
                    style: {
                      "width": "120px"
                    },
                    onChange: searchLogins
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: 1
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)("成功", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: 2
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createTextVNode */.eW)("失败", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_range_picker, {
                    value: loginQuery.range,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return loginQuery.range = $event;
                    }),
                    style: {
                      "width": "250px"
                    },
                    onChange: searchLogins
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "primary",
                    onClick: searchLogins
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查询", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    onClick: resetLogins
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("重置", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                    columns: loginColumns,
                    "data-source": loginRows.value,
                    loading: loginLoading.value,
                    "row-key": function rowKey(r) {
                      return r.id;
                    },
                    pagination: loginPagination.value,
                    size: "middle",
                    onChange: onLoginTableChange
                  }, {
                    bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref) {
                      var column = _ref.column,
                        record = _ref.record;
                      return [column.key === 'time' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 0
                      }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTime(record.loginAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'user' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 1
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.loginName || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, (0,vue_esm_bundler/* toDisplayString */.v_)(record.userId ? shortId(record.userId) : '未匹配用户'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'ip' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_7, (0,vue_esm_bundler/* toDisplayString */.v_)(record.ip || '-'), 1 /* TEXT */)) : column.key === 'location' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 3
                      }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.location || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 4,
                        color: record.status === 1 ? 'green' : 'red'
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.status === 1 ? '成功' : '失败'), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'agent' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tooltip, {
                        key: 5,
                        title: record.userAgent
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_8, (0,vue_esm_bundler/* toDisplayString */.v_)(record.userAgent || '-'), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["title"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["data-source", "loading", "row-key", "pagination"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tab_pane, {
            key: "connections"
          }, {
            tab: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_9, [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(SwapOutlined/* default */.A)), _cache[22] || (_cache[22] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 连接审计", -1 /* CACHED */))])];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                bordered: false,
                "class": "audit-card"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: connQuery.sourceIp,
                    "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                      return connQuery.sourceIp = $event;
                    }),
                    placeholder: "来源 IP",
                    "allow-clear": "",
                    style: {
                      "width": "150px"
                    },
                    onPressEnter: searchConns
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: connQuery.targetIp,
                    "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                      return connQuery.targetIp = $event;
                    }),
                    placeholder: "目标 IP",
                    "allow-clear": "",
                    style: {
                      "width": "150px"
                    },
                    onPressEnter: searchConns
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: connQuery.proxyName,
                    "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                      return connQuery.proxyName = $event;
                    }),
                    placeholder: "代理名称",
                    "allow-clear": "",
                    style: {
                      "width": "150px"
                    },
                    onPressEnter: searchConns
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: connQuery.proxyType,
                    "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                      return connQuery.proxyType = $event;
                    }),
                    placeholder: "协议",
                    "allow-clear": "",
                    style: {
                      "width": "120px"
                    },
                    onChange: searchConns
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "tcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "udp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[24] || (_cache[24] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "http"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[25] || (_cache[25] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "https"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[26] || (_cache[26] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "stcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[27] || (_cache[27] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "tcpmux"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[28] || (_cache[28] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCPMux", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: connQuery.status,
                    "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                      return connQuery.status = $event;
                    }),
                    placeholder: "状态",
                    "allow-clear": "",
                    style: {
                      "width": "120px"
                    },
                    onChange: searchConns
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "active"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[29] || (_cache[29] = [(0,vue_esm_bundler/* createTextVNode */.eW)("进行中", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "closed"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[30] || (_cache[30] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已关闭", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "interrupted"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[31] || (_cache[31] = [(0,vue_esm_bundler/* createTextVNode */.eW)("异常中断", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_range_picker, {
                    value: connQuery.range,
                    "onUpdate:value": _cache[9] || (_cache[9] = function ($event) {
                      return connQuery.range = $event;
                    }),
                    style: {
                      "width": "250px"
                    },
                    onChange: searchConns
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "primary",
                    onClick: searchConns
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[32] || (_cache[32] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查询", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    onClick: resetConns
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[33] || (_cache[33] = [(0,vue_esm_bundler/* createTextVNode */.eW)("重置", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                    columns: connColumns,
                    "data-source": connRows.value,
                    loading: connectionLoading.value,
                    "row-key": function rowKey(r) {
                      return r.id;
                    },
                    pagination: connPagination.value,
                    scroll: {
                      x: 1500
                    },
                    size: "middle",
                    onChange: onConnTableChange
                  }, {
                    bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref2) {
                      var column = _ref2.column,
                        record = _ref2.record;
                      return [column.key === 'time' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 0
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, (0,vue_esm_bundler/* toDisplayString */.v_)(formatTime(record.startedAt)), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, (0,vue_esm_bundler/* toDisplayString */.v_)(formatDuration(record)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'source' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 1
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_12, (0,vue_esm_bundler/* toDisplayString */.v_)(record.sourceIp || record.sourceAddr || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, (0,vue_esm_bundler/* toDisplayString */.v_)(record.sourceLocation || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'relay' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 2
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_14, (0,vue_esm_bundler/* toDisplayString */.v_)(record.clientName || record.runId || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_15, (0,vue_esm_bundler/* toDisplayString */.v_)(record.machineCode || record.runId || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_16, (0,vue_esm_bundler/* toDisplayString */.v_)(record.clientAddr || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, (0,vue_esm_bundler/* toDisplayString */.v_)(record.clientLocation || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'target' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 3
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_18, (0,vue_esm_bundler/* toDisplayString */.v_)(targetText(record)), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_19, (0,vue_esm_bundler/* toDisplayString */.v_)(record.targetLocation || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'protocol' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 4
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((record.proxyType || '-').toUpperCase()), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'proxy' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_20, (0,vue_esm_bundler/* toDisplayString */.v_)(record.proxyName || '-'), 1 /* TEXT */)) : column.key === 'traffic' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 6
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, [_cache[34] || (_cache[34] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "traffic-label"
                      }, "入", -1 /* CACHED */)), (0,vue_esm_bundler/* createTextVNode */.eW)(" " + (0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.trafficIn)), 1 /* TEXT */)]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, [_cache[35] || (_cache[35] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "traffic-label out"
                      }, "出", -1 /* CACHED */)), (0,vue_esm_bundler/* createTextVNode */.eW)(" " + (0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.trafficOut)), 1 /* TEXT */)])], 64 /* STABLE_FRAGMENT */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 7
                      }, [record.error ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tooltip, {
                        key: 0,
                        title: record.error
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                            color: connStatusColor(record.status)
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(connStatusText(record.status)), 1 /* TEXT */)];
                            }),
                            _: 2 /* DYNAMIC */
                          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["title"])) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 1,
                        color: connStatusColor(record.status)
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(connStatusText(record.status)), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"]))], 64 /* STABLE_FRAGMENT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["data-source", "loading", "row-key", "pagination"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tab_pane, {
            key: "clientAccess"
          }, {
            tab: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_21, [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(SafetyCertificateOutlined/* default */.A)), _cache[36] || (_cache[36] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 准入审计", -1 /* CACHED */))])];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                bordered: false,
                "class": "audit-card"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_22, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: accessQuery.machineCode,
                    "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
                      return accessQuery.machineCode = $event;
                    }),
                    placeholder: "机器码",
                    "allow-clear": "",
                    style: {
                      "width": "220px"
                    },
                    onPressEnter: searchAccess
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: accessQuery.ip,
                    "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
                      return accessQuery.ip = $event;
                    }),
                    placeholder: "客户端 IP",
                    "allow-clear": "",
                    style: {
                      "width": "160px"
                    },
                    onPressEnter: searchAccess
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: accessQuery.category,
                    "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
                      return accessQuery.category = $event;
                    }),
                    placeholder: "限制类型",
                    "allow-clear": "",
                    style: {
                      "width": "150px"
                    },
                    onChange: searchAccess
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "ip-access"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[37] || (_cache[37] = [(0,vue_esm_bundler/* createTextVNode */.eW)("访问控制", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "blacklist"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[38] || (_cache[38] = [(0,vue_esm_bundler/* createTextVNode */.eW)("黑名单", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "quota"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[39] || (_cache[39] = [(0,vue_esm_bundler/* createTextVNode */.eW)("客户端额度", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "license"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[40] || (_cache[40] = [(0,vue_esm_bundler/* createTextVNode */.eW)("授权校验", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "user-access"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[41] || (_cache[41] = [(0,vue_esm_bundler/* createTextVNode */.eW)("用户访问", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_range_picker, {
                    value: accessQuery.range,
                    "onUpdate:value": _cache[13] || (_cache[13] = function ($event) {
                      return accessQuery.range = $event;
                    }),
                    style: {
                      "width": "250px"
                    },
                    onChange: searchAccess
                  }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "primary",
                    onClick: searchAccess
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[42] || (_cache[42] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查询", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    onClick: resetAccess
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[43] || (_cache[43] = [(0,vue_esm_bundler/* createTextVNode */.eW)("重置", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                    columns: accessColumns,
                    "data-source": accessRows.value,
                    loading: accessLoading.value,
                    "row-key": function rowKey(r) {
                      return r.id;
                    },
                    pagination: accessPagination.value,
                    scroll: {
                      x: 1200
                    },
                    size: "middle",
                    onChange: onAccessTableChange
                  }, {
                    bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref3) {
                      var column = _ref3.column,
                        record = _ref3.record;
                      return [column.key === 'time' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 0
                      }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTime(record.createdAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'identity' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 1
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_23, (0,vue_esm_bundler/* toDisplayString */.v_)(record.machineCode || record.proxyName || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_24, (0,vue_esm_bundler/* toDisplayString */.v_)(record.hostname || (record.proxyType ? record.proxyType.toUpperCase() : '-')), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_25, (0,vue_esm_bundler/* toDisplayString */.v_)(record.runId || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'ip' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                        key: 2
                      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_26, (0,vue_esm_bundler/* toDisplayString */.v_)(record.ip || '-'), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_27, (0,vue_esm_bundler/* toDisplayString */.v_)(record.location || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'category' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 3,
                        color: accessCategoryColor(record.category)
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(accessCategoryText(record.category)), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'result' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 4,
                        color: record.result === 1 ? 'green' : 'red'
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.result === 1 ? '允许' : '拒绝'), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'reason' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_28, (0,vue_esm_bundler/* toDisplayString */.v_)(record.reason || '-'), 1 /* TEXT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["data-source", "loading", "row-key", "pagination"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["activeKey"])]);
    };
  }
});
;// ./src/pages/audit/AuditLog.vue?vue&type=script&setup=true&lang=js
 
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(5072);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(7825);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(7659);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(5056);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(540);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ./node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(1113);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/audit/AuditLog.vue?vue&type=style&index=0&id=735a03c2&scoped=true&lang=css
var AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css = __webpack_require__(9101);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/audit/AuditLog.vue?vue&type=style&index=0&id=735a03c2&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const audit_AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css = (AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css/* default */.A && AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css/* default */.A.locals ? AuditLogvue_type_style_index_0_id_735a03c2_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/audit/AuditLog.vue?vue&type=style&index=0&id=735a03c2&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/audit/AuditLog.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(AuditLogvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-735a03c2"]])

/* harmony default export */ const AuditLog = (__exports__);

/***/ }

}]);
//# sourceMappingURL=379.chunk.js.map