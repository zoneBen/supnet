"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[212],{

/***/ 1902
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony exports listPortRanges, getPortRange, createPortRange, updatePortRange, deletePortRange, getNextAvailablePort, portRangeApi */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


// 获取端口段列表
function listPortRanges() {
  return _listPortRanges.apply(this, arguments);
}

// 获取端口段详情
function _listPortRanges() {
  _listPortRanges = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var params,
      res,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          _context.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/port-ranges', {
            params: params
          });
        case 1:
          res = _context.v;
          return _context.a(2, res);
      }
    }, _callee);
  }));
  return _listPortRanges.apply(this, arguments);
}
function getPortRange(_x) {
  return _getPortRange.apply(this, arguments);
}

// 创建端口段
function _getPortRange() {
  _getPortRange = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/port-ranges/".concat(id));
        case 1:
          res = _context2.v;
          return _context2.a(2, res);
      }
    }, _callee2);
  }));
  return _getPortRange.apply(this, arguments);
}
function createPortRange(_x2) {
  return _createPortRange.apply(this, arguments);
}

// 更新端口段
function _createPortRange() {
  _createPortRange = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(data) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/port-ranges', data);
        case 1:
          res = _context3.v;
          return _context3.a(2, res);
      }
    }, _callee3);
  }));
  return _createPortRange.apply(this, arguments);
}
function updatePortRange(_x3, _x4) {
  return _updatePortRange.apply(this, arguments);
}

// 删除端口段
function _updatePortRange() {
  _updatePortRange = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, data) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/port-ranges/".concat(id), data);
        case 1:
          res = _context4.v;
          return _context4.a(2, res);
      }
    }, _callee4);
  }));
  return _updatePortRange.apply(this, arguments);
}
function deletePortRange(_x5) {
  return _deletePortRange.apply(this, arguments);
}

// 获取下一个可用端口
function _deletePortRange() {
  _deletePortRange = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/port-ranges/".concat(id));
        case 1:
          res = _context5.v;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return _deletePortRange.apply(this, arguments);
}
function getNextAvailablePort(_x6, _x7) {
  return _getNextAvailablePort.apply(this, arguments);
}
function _getNextAvailablePort() {
  _getNextAvailablePort = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(clientId, startPort) {
    var params, res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          params = {};
          if (startPort) params.start = startPort;
          _context6.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/clients/".concat(clientId, "/proxies/next-port"), {
            params: params
          });
        case 1:
          res = _context6.v;
          return _context6.a(2, res);
      }
    }, _callee6);
  }));
  return _getNextAvailablePort.apply(this, arguments);
}
var portRangeApi = {
  list: listPortRanges,
  get: getPortRange,
  create: createPortRange,
  update: updatePortRange,
  "delete": deletePortRange,
  getNextAvailablePort: getNextAvailablePort
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (portRangeApi);

/***/ },

/***/ 4804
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
.client-detail-page[data-v-141163f1] {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-header[data-v-141163f1] {
  background: #fff;
  margin: -24px -24px 0;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.info-card {
.ant-card-head[data-v-141163f1] {
    min-height: 48px;
}
}
.proxy-card {
.ant-card-head[data-v-141163f1] {
    min-height: 48px;
}
}
`, "",{"version":3,"sources":["webpack://./src/pages/clients/ClientDetail.vue"],"names":[],"mappings":";AAiaA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;EACE,gBAAgB;EAChB,qBAAqB;EACrB,kBAAkB;EAClB,4CAA4C;AAC9C;AAEA;AACE;IACE,gBAAgB;AAClB;AACF;AAEA;AACE;IACE,gBAAgB;AAClB;AACF","sourcesContent":["<template>\n  <div class=\"client-detail-page\">\n    <!-- 面包屑 -->\n    <a-page-header\n      class=\"page-header\"\n      :title=\"'客户端详情'\"\n      :sub-title=\"clientInfo.name || '加载中...'\"\n      @back=\"goBack\"\n    >\n      <template #extra>\n        <a-space>\n          <a-tag :color=\"clientInfo.status === 'online' ? 'green' : 'red'\">\n            {{ clientInfo.status === 'online' ? '在线' : '离线' }}\n          </a-tag>\n          <a-button @click=\"goBack\">返回列表</a-button>\n        </a-space>\n      </template>\n    </a-page-header>\n\n    <!-- 基础信息卡片 -->\n    <a-card class=\"info-card\" title=\"基础信息\">\n      <a-descriptions bordered :column=\"3\" size=\"default\">\n        <a-descriptions-item label=\"客户端名称\">{{ clientInfo.name || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"IP 地址\">{{ clientInfo.ip || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"状态\">\n          <a-tag :color=\"clientInfo.status === 'online' ? 'green' : 'red'\">\n            {{ clientInfo.status === 'online' ? '在线' : '离线' }}\n          </a-tag>\n        </a-descriptions-item>\n        <a-descriptions-item label=\"版本\">{{ clientInfo.version || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"机器码\">\n          <a-text copyable>{{ clientInfo.machineCode || '-' }}</a-text>\n        </a-descriptions-item>\n        <a-descriptions-item label=\"别名\">{{ clientInfo.machineAlias || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"上次心跳\">{{ formatLastHeartbeat(clientInfo.lastHeartbeatMs) }}</a-descriptions-item>\n        <a-descriptions-item label=\"连接时间\">{{ clientInfo.connectTime || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"最后活跃\">{{ clientInfo.lastActive || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"上行流量\">{{ formatTraffic(clientInfo.trafficOut) }}</a-descriptions-item>\n        <a-descriptions-item label=\"下行流量\">{{ formatTraffic(clientInfo.trafficIn) }}</a-descriptions-item>\n        <a-descriptions-item label=\"当前连接数\">{{ clientInfo.connectionCount || 0 }}</a-descriptions-item>\n        <a-descriptions-item label=\"转发端口数\">{{ clientInfo.proxyCount || 0 }}</a-descriptions-item>\n        <a-descriptions-item label=\"操作系统\">{{ clientInfo.os || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"架构\">{{ clientInfo.arch || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"主机名\">{{ clientInfo.hostname || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"用户\">{{ clientInfo.user || '-' }}</a-descriptions-item>\n      </a-descriptions>\n\n      <template #extra>\n        <a-space>\n          <a-button\n            v-if=\"hasShellPermission\"\n            type=\"primary\"\n            @click=\"openShell\"\n            :disabled=\"clientInfo.status !== 'online'\"\n          >\n            <template #icon><component :is=\"ConsoleSqlOutlined\" /></template>\n            Shell终端\n          </a-button>\n          <a-button\n            v-if=\"hasDisconnectPermission\"\n            danger\n            @click=\"handleDisconnect\"\n            :disabled=\"clientInfo.status !== 'online'\"\n          >\n            断开连接\n          </a-button>\n        </a-space>\n      </template>\n    </a-card>\n\n    <!-- 代理列表 -->\n    <a-card class=\"proxy-card\" title=\"代理列表\">\n      <template #extra>\n        <a-button\n          type=\"primary\"\n          v-if=\"hasManageProxyPermission\"\n          @click=\"openAddProxyModal\"\n        >\n          <template #icon><component :is=\"PlusOutlined\" /></template>\n          添加代理\n        </a-button>\n      </template>\n\n      <a-table\n        :columns=\"proxyColumns\"\n        :data-source=\"proxyList\"\n        :loading=\"proxyLoading\"\n        :pagination=\"{\n          current: proxyPage,\n          pageSize: proxyPageSize,\n          total: proxyTotal,\n          showSizeChanger: true,\n          showQuickJumper: true,\n          showTotal: (total) => `共 ${total} 个代理`,\n          pageSizeOptions: ['10', '20', '50', '100']\n        }\"\n        @change=\"handleProxyPageChange\"\n        row-key=\"name\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'localAddr'\">\n            {{ record.localIP }}:{{ record.localPort }}\n          </template>\n          <template v-else-if=\"column.key === 'type'\">\n            <a-tag :color=\"getTypeColor(record.type)\">{{ record.type?.toUpperCase() }}</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'remote'\">\n            {{ record.remotePort || record.customDomains?.join(', ') || '-' }}\n          </template>\n          <template v-else-if=\"column.key === 'trafficIn'\">\n            {{ formatTraffic(record.todayTrafficIn) }}\n          </template>\n          <template v-else-if=\"column.key === 'trafficOut'\">\n            {{ formatTraffic(record.todayTrafficOut) }}\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-badge\n              :status=\"record.status === 'online' ? 'success' : 'default'\"\n              :text=\"record.status === 'online' ? '运行中' : '已停止'\"\n            />\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-popconfirm\n              title=\"确认删除此代理？\"\n              ok-text=\"确认\"\n              cancel-text=\"取消\"\n              @confirm=\"handleDeleteProxy(record.name)\"\n            >\n              <a-button type=\"link\" danger size=\"small\" v-if=\"hasManageProxyPermission\">删除</a-button>\n            </a-popconfirm>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 添加代理弹窗 -->\n    <a-modal\n      v-model:open=\"showAddProxyModal\"\n      title=\"添加代理\"\n      :footer=\"null\"\n      width=\"600px\"\n      @ok=\"handleAddProxy\"\n    >\n      <a-form :model=\"proxyForm\" layout=\"vertical\">\n        <a-form-item label=\"代理类型\">\n          <a-select v-model:value=\"proxyForm.type\" placeholder=\"选择代理类型\">\n            <a-select-option value=\"tcp\">TCP</a-select-option>\n            <a-select-option value=\"udp\">UDP</a-select-option>\n            <a-select-option value=\"http\">HTTP</a-select-option>\n            <a-select-option value=\"https\">HTTPS</a-select-option>\n            <a-select-option value=\"stcp\">STCP</a-select-option>\n            <a-select-option value=\"xtcp\">XTCP</a-select-option>\n          </a-select>\n        </a-form-item>\n        <a-form-item label=\"代理名称\">\n          <a-input v-model:value=\"proxyForm.name\" placeholder=\"请输入代理名称\" />\n        </a-form-item>\n        <a-form-item label=\"本地 IP\">\n          <a-input v-model:value=\"proxyForm.localIP\" placeholder=\"默认 127.0.0.1\" />\n        </a-form-item>\n        <a-form-item label=\"本地端口\">\n          <a-input-number v-model:value=\"proxyForm.localPort\" :min=\"1\" :max=\"65535\" style=\"width: 100%\" placeholder=\"本地服务端口\" />\n        </a-form-item>\n        <a-form-item v-if=\"['tcp', 'udp'].includes(proxyForm.type)\" label=\"远程端口\">\n          <a-input-number v-model:value=\"proxyForm.remotePort\" :min=\"1\" :max=\"65535\" style=\"width: 100%\" placeholder=\"服务器端暴露端口\" />\n        </a-form-item>\n        <a-form-item v-if=\"['http', 'https'].includes(proxyForm.type)\" label=\"自定义域名\">\n          <a-select\n            v-model:value=\"proxyForm.customDomains\"\n            mode=\"tags\"\n            placeholder=\"输入域名后回车\"\n            style=\"width: 100%\"\n          />\n        </a-form-item>\n        <a-form-item>\n          <a-button type=\"primary\" block @click=\"handleAddProxy\" :loading=\"addProxyLoading\">\n            确认添加\n          </a-button>\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, computed, watch } from 'vue';\nimport { useRoute, useRouter } from 'vue-router';\nimport { message } from 'ant-design-vue';\nimport { ConsoleSqlOutlined, PlusOutlined } from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport clientApi from '@/api/client';\nimport portRangeApi from '@/api/portRange';\n\nconst route = useRoute();\nconst router = useRouter();\nconst userStore = useUserStore();\n\nconst clientId = computed(() => route.params.id);\nconst clientInfo = ref({});\nconst proxyList = ref([]);\nconst proxyLoading = ref(false);\nconst proxyPage = ref(1);\nconst proxyPageSize = ref(20);\nconst proxyTotal = ref(0);\nconst showAddProxyModal = ref(false);\nconst addProxyLoading = ref(false);\nconst fetchingRemotePort = ref(false);\nconst proxyForm = ref({\n  type: 'tcp',\n  name: '',\n  localIP: '127.0.0.1',\n  localPort: null,\n  remotePort: null,\n  customDomains: []\n});\n\n// 简单的字符串 hash 函数（djb2）\nconst simpleHash = (str) => {\n  let hash = 5381;\n  for (let i = 0; i < str.length; i++) {\n    hash = ((hash << 5) + hash) + str.charCodeAt(i);\n    hash = hash & hash;\n  }\n  // 转为 16 进制并取后 8 位\n  return Math.abs(hash).toString(16).padStart(8, '0').slice(-8);\n};\n\n// IP 地址补零（127.0.0.1 → 127000000001）\nconst padIP = (ip) => {\n  if (!ip) return '';\n  return ip.split('.').map(seg => seg.padStart(3, '0')).join('');\n};\n\n// 生成默认代理名称\nconst generateProxyName = () => {\n  const machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;\n  const type = proxyForm.value.type || 'tcp';\n  const localIP = proxyForm.value.localIP || '127.0.0.1';\n  const localPort = proxyForm.value.localPort;\n\n  if (!localPort) return '';\n\n  const hash = simpleHash(`${machineCode}${localIP}${type}`);\n  const paddedIP = padIP(localIP);\n  return `${hash}_${paddedIP}_${localPort}`;\n};\n\n// 打开添加代理弹窗\nconst openAddProxyModal = async () => {\n  proxyForm.value = {\n    type: 'tcp',\n    name: '',\n    localIP: '127.0.0.1',\n    localPort: null,\n    remotePort: null,\n    customDomains: []\n  };\n  showAddProxyModal.value = true;\n  fetchingRemotePort.value = true;\n  try {\n    const res = await portRangeApi.getNextAvailablePort(clientId.value);\n    if (res.code === 200 && res.data && res.data.port) {\n      proxyForm.value.remotePort = res.data.port;\n    }\n  } catch (err) {\n    proxyForm.value.remotePort = 6000;\n  } finally {\n    fetchingRemotePort.value = false;\n  }\n};\n\nconst hasShellPermission = computed(() => userStore.hasPermission('clients:shell'));\nconst hasDisconnectPermission = computed(() => userStore.hasPermission('clients:disconnect'));\nconst hasManageProxyPermission = computed(() => userStore.hasPermission('proxies:manage'));\n\nconst proxyColumns = [\n  { title: '代理名称', dataIndex: 'name', key: 'name', width: 180 },\n  { title: '本地地址', key: 'localAddr', width: 160 },\n  { title: '类型', key: 'type', width: 100 },\n  { title: '远程端口/地址', key: 'remote', width: 200 },\n  { title: '连接数', dataIndex: 'curConns', key: 'curConns', width: 100 },\n  { title: '入站流量', key: 'trafficIn', width: 120 },\n  { title: '出站流量', key: 'trafficOut', width: 120 },\n  { title: '状态', key: 'status', width: 100 },\n  { title: '操作', key: 'action', width: 100, fixed: 'right' }\n];\n\nconst getTypeColor = (type) => {\n  const colors = {\n    tcp: 'blue',\n    udp: 'cyan',\n    http: 'green',\n    https: 'purple',\n    stcp: 'orange',\n    xtcp: 'red',\n    tcpmux: 'geekblue'\n  };\n  return colors[type] || 'default';\n};\n\nconst formatTraffic = (bytes) => {\n  if (!bytes || bytes === 0) return '0 B';\n  const k = 1024;\n  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];\n  const i = Math.floor(Math.log(bytes) / Math.log(k));\n  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];\n};\n\nconst formatLastHeartbeat = (ms) => {\n  if (!ms) return '-';\n  const diff = Date.now() - ms;\n  if (diff < 60000) return Math.floor(diff / 1000) + ' 秒前';\n  if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';\n  return Math.floor(diff / 3600000) + ' 小时前';\n};\n\nconst fetchClientDetail = async () => {\n  try {\n    const res = await clientApi.getClientDetail(clientId.value);\n    clientInfo.value = res.data || {};\n  } catch (err) {\n    message.error('获取客户端信息失败');\n  }\n};\n\nconst fetchProxies = async () => {\n  proxyLoading.value = true;\n  try {\n    const result = await clientApi.getClientProxiesV2(clientId.value, {\n      page: proxyPage.value,\n      pageSize: proxyPageSize.value\n    });\n    proxyList.value = result.data || [];\n    proxyTotal.value = result.total || 0;\n  } catch (err) {\n    // 部分 API 可能还没实现，静默失败\n    proxyList.value = [];\n    proxyTotal.value = 0;\n  } finally {\n    proxyLoading.value = false;\n  }\n};\n\nconst handleProxyPageChange = (page, pageSize) => {\n  proxyPage.value = page;\n  proxyPageSize.value = pageSize;\n  fetchProxies();\n};\n\nconst handleAddProxy = async () => {\n  if (!proxyForm.value.name) {\n    message.error('请输入代理名称');\n    return;\n  }\n  if (!proxyForm.value.localPort) {\n    message.error('请输入本地端口');\n    return;\n  }\n  try {\n    addProxyLoading.value = true;\n    await clientApi.addClientProxy(clientId.value, proxyForm.value);\n    message.success('代理添加成功');\n    showAddProxyModal.value = false;\n    fetchProxies();\n  } catch (err) {\n    message.error(err.message || '添加失败');\n  } finally {\n    addProxyLoading.value = false;\n  }\n};\n\n// 监听表单变化，自动生成代理名称\nwatch(\n  () => [proxyForm.value.type, proxyForm.value.localIP, proxyForm.value.localPort, showAddProxyModal.value],\n  () => {\n    if (showAddProxyModal.value && proxyForm.value.localPort) {\n      proxyForm.value.name = generateProxyName();\n    }\n  }\n);\n\nconst handleDeleteProxy = async (name) => {\n  try {\n    await clientApi.deleteClientProxy(clientId.value, name);\n    message.success('删除成功');\n    fetchProxies();\n  } catch (err) {\n    message.error(err.message || '删除失败');\n  }\n};\n\nconst handleDisconnect = async () => {\n  try {\n    await clientApi.disconnect(clientId.value);\n    message.success('已断开连接');\n    fetchClientDetail();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  }\n};\n\nconst openShell = () => {\n  // 复用 ClientList 的 shell 逻辑，这里简化处理\n  message.info('Shell 终端功能开发中');\n};\n\nconst goBack = () => {\n  router.push('/clients');\n};\n\nonMounted(() => {\n  fetchClientDetail();\n  fetchProxies();\n});\n</script>\n\n<style scoped>\n.client-detail-page {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.page-header {\n  background: #fff;\n  margin: -24px -24px 0;\n  padding: 16px 24px;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n}\n\n.info-card {\n  .ant-card-head {\n    min-height: 48px;\n  }\n}\n\n.proxy-card {\n  .ant-card-head {\n    min-height: 48px;\n  }\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 3212
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ClientDetail)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs + 1 modules
var vue_router = __webpack_require__(4965);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
;// ./node_modules/@ant-design/icons-svg/es/asn/ConsoleSqlOutlined.js
// This icon file is generated automatically.
var ConsoleSqlOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "defs", "attrs": {}, "children": [{ "tag": "style", "attrs": {} }] }, { "tag": "path", "attrs": { "d": "M301.3 496.7c-23.8 0-40.2-10.5-41.6-26.9H205c.9 43.4 36.9 70.3 93.9 70.3 59.1 0 95-28.4 95-75.5 0-35.8-20-55.9-64.5-64.5l-29.1-5.6c-23.8-4.7-33.8-11.9-33.8-24.2 0-15 13.3-24.5 33.4-24.5 20.1 0 35.3 11.1 36.6 27h53c-.9-41.7-37.5-70.3-90.3-70.3-54.4 0-89.7 28.9-89.7 73 0 35.5 21.2 58 62.5 65.8l29.7 5.9c25.8 5.2 35.6 11.9 35.6 24.4.1 14.7-14.5 25.1-36 25.1z" } }, { "tag": "path", "attrs": { "d": "M928 140H96c-17.7 0-32 14.3-32 32v496c0 17.7 14.3 32 32 32h380v112H304c-8.8 0-16 7.2-16 16v48c0 4.4 3.6 8 8 8h432c4.4 0 8-3.6 8-8v-48c0-8.8-7.2-16-16-16H548V700h380c17.7 0 32-14.3 32-32V172c0-17.7-14.3-32-32-32zm-40 488H136V212h752v416z" } }, { "tag": "path", "attrs": { "d": "M828.5 486.7h-95.8V308.5h-57.4V534h153.2zm-298.6 53.4c14.1 0 27.2-2 39.1-5.8l13.3 20.3h53.3L607.9 511c21.1-20 33-51.1 33-89.8 0-73.3-43.3-118.8-110.9-118.8s-111.2 45.3-111.2 118.8c-.1 73.7 43 118.9 111.1 118.9zm0-190c31.6 0 52.7 27.7 52.7 71.1 0 16.7-3.6 30.6-10 40.5l-5.2-6.9h-48.8L542 491c-3.9.9-8 1.4-12.2 1.4-31.7 0-52.8-27.5-52.8-71.2.1-43.6 21.2-71.1 52.9-71.1z" } }] }, "name": "console-sql", "theme": "outlined" };
/* harmony default export */ const asn_ConsoleSqlOutlined = (ConsoleSqlOutlined);

// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/components/AntdIcon.js + 6 modules
var AntdIcon = __webpack_require__(2961);
;// ./node_modules/@ant-design/icons-vue/es/icons/ConsoleSqlOutlined.js


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? Object(arguments[i]) : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY



var ConsoleSqlOutlined_ConsoleSqlOutlined = function ConsoleSqlOutlined(props, context) {
  var p = _objectSpread({}, props, context.attrs);

  return (0,vue_esm_bundler/* createVNode */.bF)(AntdIcon/* default */.A, _objectSpread({}, p, {
    "icon": asn_ConsoleSqlOutlined
  }), null);
};

ConsoleSqlOutlined_ConsoleSqlOutlined.displayName = 'ConsoleSqlOutlined';
ConsoleSqlOutlined_ConsoleSqlOutlined.inheritAttrs = false;
/* harmony default export */ const icons_ConsoleSqlOutlined = (ConsoleSqlOutlined_ConsoleSqlOutlined);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/stores/user.js
var user = __webpack_require__(8041);
// EXTERNAL MODULE: ./src/api/client.js
var client = __webpack_require__(9615);
// EXTERNAL MODULE: ./src/api/portRange.js
var portRange = __webpack_require__(1902);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "client-detail-page"
};







/* harmony default export */ const ClientDetailvue_type_script_setup_true_lang_js = ({
  __name: 'ClientDetail',
  setup: function setup(__props) {
    var route = (0,vue_router/* useRoute */.lq)();
    var router = (0,vue_router/* useRouter */.rd)();
    var userStore = (0,user/* useUserStore */.k)();
    var clientId = (0,vue_esm_bundler/* computed */.EW)(function () {
      return route.params.id;
    });
    var clientInfo = (0,vue_esm_bundler/* ref */.KR)({});
    var proxyList = (0,vue_esm_bundler/* ref */.KR)([]);
    var proxyLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var proxyPage = (0,vue_esm_bundler/* ref */.KR)(1);
    var proxyPageSize = (0,vue_esm_bundler/* ref */.KR)(20);
    var proxyTotal = (0,vue_esm_bundler/* ref */.KR)(0);
    var showAddProxyModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var addProxyLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var fetchingRemotePort = (0,vue_esm_bundler/* ref */.KR)(false);
    var proxyForm = (0,vue_esm_bundler/* ref */.KR)({
      type: 'tcp',
      name: '',
      localIP: '127.0.0.1',
      localPort: null,
      remotePort: null,
      customDomains: []
    });

    // 简单的字符串 hash 函数（djb2）
    var simpleHash = function simpleHash(str) {
      var hash = 5381;
      for (var i = 0; i < str.length; i++) {
        hash = (hash << 5) + hash + str.charCodeAt(i);
        hash = hash & hash;
      }
      // 转为 16 进制并取后 8 位
      return Math.abs(hash).toString(16).padStart(8, '0').slice(-8);
    };

    // IP 地址补零（127.0.0.1 → 127000000001）
    var padIP = function padIP(ip) {
      if (!ip) return '';
      return ip.split('.').map(function (seg) {
        return seg.padStart(3, '0');
      }).join('');
    };

    // 生成默认代理名称
    var generateProxyName = function generateProxyName() {
      var machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;
      var type = proxyForm.value.type || 'tcp';
      var localIP = proxyForm.value.localIP || '127.0.0.1';
      var localPort = proxyForm.value.localPort;
      if (!localPort) return '';
      var hash = simpleHash("".concat(machineCode).concat(localIP).concat(type));
      var paddedIP = padIP(localIP);
      return "".concat(hash, "_").concat(paddedIP, "_").concat(localPort);
    };

    // 打开添加代理弹窗
    var openAddProxyModal = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var res, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              proxyForm.value = {
                type: 'tcp',
                name: '',
                localIP: '127.0.0.1',
                localPort: null,
                remotePort: null,
                customDomains: []
              };
              showAddProxyModal.value = true;
              fetchingRemotePort.value = true;
              _context.p = 1;
              _context.n = 2;
              return portRange/* default.getNextAvailablePort */.Ay.getNextAvailablePort(clientId.value);
            case 2:
              res = _context.v;
              if (res.code === 200 && res.data && res.data.port) {
                proxyForm.value.remotePort = res.data.port;
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              proxyForm.value.remotePort = 6000;
            case 4:
              _context.p = 4;
              fetchingRemotePort.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function openAddProxyModal() {
        return _ref.apply(this, arguments);
      };
    }();
    var hasShellPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('clients:shell');
    });
    var hasDisconnectPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('clients:disconnect');
    });
    var hasManageProxyPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('proxies:manage');
    });
    var proxyColumns = [{
      title: '代理名称',
      dataIndex: 'name',
      key: 'name',
      width: 180
    }, {
      title: '本地地址',
      key: 'localAddr',
      width: 160
    }, {
      title: '类型',
      key: 'type',
      width: 100
    }, {
      title: '远程端口/地址',
      key: 'remote',
      width: 200
    }, {
      title: '连接数',
      dataIndex: 'curConns',
      key: 'curConns',
      width: 100
    }, {
      title: '入站流量',
      key: 'trafficIn',
      width: 120
    }, {
      title: '出站流量',
      key: 'trafficOut',
      width: 120
    }, {
      title: '状态',
      key: 'status',
      width: 100
    }, {
      title: '操作',
      key: 'action',
      width: 100,
      fixed: 'right'
    }];
    var getTypeColor = function getTypeColor(type) {
      var colors = {
        tcp: 'blue',
        udp: 'cyan',
        http: 'green',
        https: 'purple',
        stcp: 'orange',
        xtcp: 'red',
        tcpmux: 'geekblue'
      };
      return colors[type] || 'default';
    };
    var formatTraffic = function formatTraffic(bytes) {
      if (!bytes || bytes === 0) return '0 B';
      var k = 1024;
      var sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
      var i = Math.floor(Math.log(bytes) / Math.log(k));
      return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
    };
    var formatLastHeartbeat = function formatLastHeartbeat(ms) {
      if (!ms) return '-';
      var diff = Date.now() - ms;
      if (diff < 60000) return Math.floor(diff / 1000) + ' 秒前';
      if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
      return Math.floor(diff / 3600000) + ' 小时前';
    };
    var fetchClientDetail = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var res, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return client/* default */.Ay.getClientDetail(clientId.value);
            case 1:
              res = _context2.v;
              clientInfo.value = res.data || {};
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t2 = _context2.v;
              message/* default */.Ay.error('获取客户端信息失败');
            case 3:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 2]]);
      }));
      return function fetchClientDetail() {
        return _ref2.apply(this, arguments);
      };
    }();
    var fetchProxies = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var result, _t3;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              proxyLoading.value = true;
              _context3.p = 1;
              _context3.n = 2;
              return client/* default */.Ay.getClientProxiesV2(clientId.value, {
                page: proxyPage.value,
                pageSize: proxyPageSize.value
              });
            case 2:
              result = _context3.v;
              proxyList.value = result.data || [];
              proxyTotal.value = result.total || 0;
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t3 = _context3.v;
              // 部分 API 可能还没实现，静默失败
              proxyList.value = [];
              proxyTotal.value = 0;
            case 4:
              _context3.p = 4;
              proxyLoading.value = false;
              return _context3.f(4);
            case 5:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3, 4, 5]]);
      }));
      return function fetchProxies() {
        return _ref3.apply(this, arguments);
      };
    }();
    var handleProxyPageChange = function handleProxyPageChange(page, pageSize) {
      proxyPage.value = page;
      proxyPageSize.value = pageSize;
      fetchProxies();
    };
    var handleAddProxy = /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var _t4;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (proxyForm.value.name) {
                _context4.n = 1;
                break;
              }
              message/* default */.Ay.error('请输入代理名称');
              return _context4.a(2);
            case 1:
              if (proxyForm.value.localPort) {
                _context4.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入本地端口');
              return _context4.a(2);
            case 2:
              _context4.p = 2;
              addProxyLoading.value = true;
              _context4.n = 3;
              return client/* default */.Ay.addClientProxy(clientId.value, proxyForm.value);
            case 3:
              message/* default */.Ay.success('代理添加成功');
              showAddProxyModal.value = false;
              fetchProxies();
              _context4.n = 5;
              break;
            case 4:
              _context4.p = 4;
              _t4 = _context4.v;
              message/* default */.Ay.error(_t4.message || '添加失败');
            case 5:
              _context4.p = 5;
              addProxyLoading.value = false;
              return _context4.f(5);
            case 6:
              return _context4.a(2);
          }
        }, _callee4, null, [[2, 4, 5, 6]]);
      }));
      return function handleAddProxy() {
        return _ref4.apply(this, arguments);
      };
    }();

    // 监听表单变化，自动生成代理名称
    (0,vue_esm_bundler/* watch */.wB)(function () {
      return [proxyForm.value.type, proxyForm.value.localIP, proxyForm.value.localPort, showAddProxyModal.value];
    }, function () {
      if (showAddProxyModal.value && proxyForm.value.localPort) {
        proxyForm.value.name = generateProxyName();
      }
    });
    var handleDeleteProxy = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(name) {
        var _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              _context5.p = 0;
              _context5.n = 1;
              return client/* default */.Ay.deleteClientProxy(clientId.value, name);
            case 1:
              message/* default */.Ay.success('删除成功');
              fetchProxies();
              _context5.n = 3;
              break;
            case 2:
              _context5.p = 2;
              _t5 = _context5.v;
              message/* default */.Ay.error(_t5.message || '删除失败');
            case 3:
              return _context5.a(2);
          }
        }, _callee5, null, [[0, 2]]);
      }));
      return function handleDeleteProxy(_x) {
        return _ref5.apply(this, arguments);
      };
    }();
    var handleDisconnect = /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var _t6;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              _context6.p = 0;
              _context6.n = 1;
              return client/* default */.Ay.disconnect(clientId.value);
            case 1:
              message/* default */.Ay.success('已断开连接');
              fetchClientDetail();
              _context6.n = 3;
              break;
            case 2:
              _context6.p = 2;
              _t6 = _context6.v;
              message/* default */.Ay.error(_t6.message || '操作失败');
            case 3:
              return _context6.a(2);
          }
        }, _callee6, null, [[0, 2]]);
      }));
      return function handleDisconnect() {
        return _ref6.apply(this, arguments);
      };
    }();
    var openShell = function openShell() {
      // 复用 ClientList 的 shell 逻辑，这里简化处理
      message/* default */.Ay.info('Shell 终端功能开发中');
    };
    var goBack = function goBack() {
      router.push('/clients');
    };
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      fetchClientDetail();
      fetchProxies();
    });
    return function (_ctx, _cache) {
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_page_header = (0,vue_esm_bundler/* resolveComponent */.g2)("a-page-header");
      var _component_a_descriptions_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions-item");
      var _component_a_text = (0,vue_esm_bundler/* resolveComponent */.g2)("a-text");
      var _component_a_descriptions = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_badge = (0,vue_esm_bundler/* resolveComponent */.g2)("a-badge");
      var _component_a_popconfirm = (0,vue_esm_bundler/* resolveComponent */.g2)("a-popconfirm");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 面包屑 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_page_header, {
        "class": "page-header",
        title: '客户端详情',
        "sub-title": clientInfo.value.name || '加载中...',
        onBack: goBack
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                color: clientInfo.value.status === 'online' ? 'green' : 'red'
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.status === 'online' ? '在线' : '离线'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["color"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                onClick: goBack
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[7] || (_cache[7] = [(0,vue_esm_bundler/* createTextVNode */.eW)("返回列表", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["sub-title"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 基础信息卡片 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "info-card",
        title: "基础信息"
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [hasShellPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 0,
                type: "primary",
                onClick: openShell,
                disabled: clientInfo.value.status !== 'online'
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(icons_ConsoleSqlOutlined))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[8] || (_cache[8] = (0,vue_esm_bundler/* createTextVNode */.eW)(" Shell终端 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["disabled"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasDisconnectPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 1,
                danger: "",
                onClick: handleDisconnect,
                disabled: clientInfo.value.status !== 'online'
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[9] || (_cache[9] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 断开连接 ", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["disabled"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          })];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
            bordered: "",
            column: 3,
            size: "default"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "客户端名称"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.name || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "IP 地址"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.ip || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "状态"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: clientInfo.value.status === 'online' ? 'green' : 'red'
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.status === 'online' ? '在线' : '离线'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["color"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "版本"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.version || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "机器码"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_text, {
                    copyable: ""
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.machineCode || '-'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "别名"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.machineAlias || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "上次心跳"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatLastHeartbeat(clientInfo.value.lastHeartbeatMs)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "连接时间"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.connectTime || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "最后活跃"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.lastActive || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "上行流量"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTraffic(clientInfo.value.trafficOut)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "下行流量"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTraffic(clientInfo.value.trafficIn)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "当前连接数"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.connectionCount || 0), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "转发端口数"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.proxyCount || 0), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "操作系统"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.os || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "架构"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.arch || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "主机名"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.hostname || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "用户"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(clientInfo.value.user || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 代理列表 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "proxy-card",
        title: "代理列表"
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [hasManageProxyPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
            key: 0,
            type: "primary",
            onClick: openAddProxyModal
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[10] || (_cache[10] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加代理 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: proxyColumns,
            "data-source": proxyList.value,
            loading: proxyLoading.value,
            pagination: {
              current: proxyPage.value,
              pageSize: proxyPageSize.value,
              total: proxyTotal.value,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: function showTotal(total) {
                return "\u5171 ".concat(total, " \u4E2A\u4EE3\u7406");
              },
              pageSizeOptions: ['10', '20', '50', '100']
            },
            onChange: handleProxyPageChange,
            "row-key": "name"
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref7) {
              var _record$customDomains;
              var column = _ref7.column,
                record = _ref7.record;
              return [column.key === 'localAddr' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 0
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.localIP) + ":" + (0,vue_esm_bundler/* toDisplayString */.v_)(record.localPort), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'type' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 1,
                color: getTypeColor(record.type)
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _record$type;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_record$type = record.type) === null || _record$type === void 0 ? void 0 : _record$type.toUpperCase()), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'remote' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 2
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.remotePort || ((_record$customDomains = record.customDomains) === null || _record$customDomains === void 0 ? void 0 : _record$customDomains.join(', ')) || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'trafficIn' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 3
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTraffic(record.todayTrafficIn)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'trafficOut' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 4
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTraffic(record.todayTrafficOut)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_badge, {
                key: 5,
                status: record.status === 'online' ? 'success' : 'default',
                text: record.status === 'online' ? '运行中' : '已停止'
              }, null, 8 /* PROPS */, ["status", "text"])) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_popconfirm, {
                key: 6,
                title: "确认删除此代理？",
                "ok-text": "确认",
                "cancel-text": "取消",
                onConfirm: function onConfirm($event) {
                  return handleDeleteProxy(record.name);
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [hasManageProxyPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                    key: 0,
                    type: "link",
                    danger: "",
                    size: "small"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[11] || (_cache[11] = [(0,vue_esm_bundler/* createTextVNode */.eW)("删除", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onConfirm"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "loading", "pagination"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 添加代理弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showAddProxyModal.value,
        "onUpdate:open": _cache[6] || (_cache[6] = function ($event) {
          return showAddProxyModal.value = $event;
        }),
        title: "添加代理",
        footer: null,
        width: "600px",
        onOk: handleAddProxy
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: proxyForm.value,
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "代理类型"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: proxyForm.value.type,
                    "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                      return proxyForm.value.type = $event;
                    }),
                    placeholder: "选择代理类型"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "tcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[12] || (_cache[12] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "udp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[13] || (_cache[13] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "http"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "https"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "stcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[16] || (_cache[16] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "xtcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "代理名称"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: proxyForm.value.name,
                    "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                      return proxyForm.value.name = $event;
                    }),
                    placeholder: "请输入代理名称"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "本地 IP"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: proxyForm.value.localIP,
                    "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                      return proxyForm.value.localIP = $event;
                    }),
                    placeholder: "默认 127.0.0.1"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "本地端口"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                    value: proxyForm.value.localPort,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return proxyForm.value.localPort = $event;
                    }),
                    min: 1,
                    max: 65535,
                    style: {
                      "width": "100%"
                    },
                    placeholder: "本地服务端口"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), ['tcp', 'udp'].includes(proxyForm.value.type) ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_form_item, {
                key: 0,
                label: "远程端口"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                    value: proxyForm.value.remotePort,
                    "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                      return proxyForm.value.remotePort = $event;
                    }),
                    min: 1,
                    max: 65535,
                    style: {
                      "width": "100%"
                    },
                    placeholder: "服务器端暴露端口"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), ['http', 'https'].includes(proxyForm.value.type) ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_form_item, {
                key: 1,
                label: "自定义域名"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: proxyForm.value.customDomains,
                    "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                      return proxyForm.value.customDomains = $event;
                    }),
                    mode: "tags",
                    placeholder: "输入域名后回车",
                    style: {
                      "width": "100%"
                    }
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, null, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "primary",
                    block: "",
                    onClick: handleAddProxy,
                    loading: addProxyLoading.value
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 确认添加 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["loading"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open"])]);
    };
  }
});
;// ./src/pages/clients/ClientDetail.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=141163f1&scoped=true&lang=css
var ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css = __webpack_require__(4804);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=141163f1&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const clients_ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css = (ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css/* default */.A && ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css/* default */.A.locals ? ClientDetailvue_type_style_index_0_id_141163f1_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=141163f1&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/clients/ClientDetail.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(ClientDetailvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-141163f1"]])

/* harmony default export */ const ClientDetail = (__exports__);

/***/ }

}]);
//# sourceMappingURL=212.chunk.js.map