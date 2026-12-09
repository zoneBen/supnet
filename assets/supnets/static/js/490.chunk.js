"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[490],{

/***/ 4527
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
.access-control-page[data-v-21128539] {
  padding: 24px;
}
.hint[data-v-21128539] {
  margin-left: 8px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}
.mono[data-v-21128539] {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-size: 12px;
  word-break: break-all;
}
.muted[data-v-21128539] {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}
.danger[data-v-21128539] {
  color: #cf1322;
}
`, "",{"version":3,"sources":["webpack://./src/pages/access-control/AccessControl.vue"],"names":[],"mappings":";AA2XA;EACE,aAAa;AACf;AACA;EACE,gBAAgB;EAChB,0BAA0B;EAC1B,eAAe;AACjB;AAEA;EACE,qEAAqE;EACrE,eAAe;EACf,qBAAqB;AACvB;AAEA;EACE,0BAA0B;EAC1B,eAAe;AACjB;AAEA;EACE,cAAc;AAChB","sourcesContent":["<template>\n  <div class=\"access-control-page\">\n    <a-card title=\"区域与 IP 段访问控制\" :bordered=\"false\">\n      <template #extra>\n        <a-space>\n          <a-button :loading=\"loading\" @click=\"load\">刷新</a-button>\n          <a-button type=\"primary\" :loading=\"saving\" @click=\"save\">保存</a-button>\n        </a-space>\n      </template>\n\n      <a-alert\n        type=\"info\"\n        show-icon\n        message=\"开启后，仅对用户访问转发端口的连接生效，不影响 supnetc 客户端登录；规则按 拒绝优先 → 允许 → 白名单兜底 的顺序生效。\"\n        style=\"margin-bottom: 16px\"\n      />\n\n      <a-form layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"启用访问控制\">\n              <a-switch v-model:checked=\"form.enable\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"白名单模式\">\n              <a-switch v-model:checked=\"form.whitelistMode\" />\n              <span class=\"hint\">未命中允许规则的 IP 将被拒绝</span>\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"同时限制内网 / 回环地址\">\n              <a-switch v-model:checked=\"form.denyPrivate\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"区域白名单（每行一条，前缀匹配）\">\n              <a-textarea v-model:value=\"regionAllowText\" :rows=\"5\" placeholder=\"中国&#10;中国-江苏\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"区域黑名单（每行一条，前缀匹配）\">\n              <a-textarea v-model:value=\"regionDenyText\" :rows=\"5\" placeholder=\"美国&#10;中国-新疆\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"IP 段白名单（CIDR，每行一条）\">\n              <a-textarea v-model:value=\"cidrAllowText\" :rows=\"5\" placeholder=\"10.0.0.0/8&#10;192.168.0.0/16\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"IP 段黑名单（CIDR，每行一条）\">\n              <a-textarea v-model:value=\"cidrDenyText\" :rows=\"5\" placeholder=\"8.8.8.0/24\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n      </a-form>\n    </a-card>\n\n    <a-card title=\"IP 归属查询\" :bordered=\"false\" style=\"margin-top: 16px\">\n      <a-space>\n        <a-input\n          v-model:value=\"lookupIp\"\n          placeholder=\"例如 8.8.8.8\"\n          style=\"width: 260px\"\n          @pressEnter=\"lookup\"\n        />\n        <a-button type=\"primary\" :loading=\"looking\" @click=\"lookup\">查询</a-button>\n      </a-space>\n      <a-descriptions v-if=\"lookupResult\" :column=\"1\" style=\"margin-top: 16px\" bordered size=\"small\">\n        <a-descriptions-item label=\"IP\">{{ lookupResultIp }}</a-descriptions-item>\n        <a-descriptions-item label=\"国家 / 地区\">{{ lookupResult.country || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"详细区域\">{{ lookupResult.area || '-' }}</a-descriptions-item>\n      </a-descriptions>\n    </a-card>\n\n    <a-card title=\"客户端准入（按机器码）\" :bordered=\"false\" style=\"margin-top: 16px\">\n      <template #extra>\n        <a-space>\n          <a-input-search\n            v-model:value=\"accessKeyword\"\n            placeholder=\"搜索机器码 / 主机名 / IP\"\n            allow-clear\n            style=\"width: 260px\"\n          />\n          <a-button :loading=\"accessLoading\" @click=\"loadClients\">刷新</a-button>\n          <a-button type=\"primary\" @click=\"openAccessModal()\">添加准入</a-button>\n        </a-space>\n      </template>\n\n      <a-alert\n        type=\"info\"\n        show-icon\n        message=\"客户端数量以机器码为计数凭证：同一机器码重连不会重复占用额度。授信客户端不占用客户端额度，拉黑客户端会被立即拒绝并记入审计日志。\"\n        style=\"margin-bottom: 16px\"\n      />\n\n      <a-table\n        :columns=\"accessColumns\"\n        :data-source=\"filteredClientAccess\"\n        :loading=\"accessLoading\"\n        :pagination=\"{ pageSize: 10, hideOnSinglePage: true }\"\n        row-key=\"id\"\n        size=\"middle\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'machineCode'\">\n            <a-tooltip :title=\"record.machineCode\">\n              <span class=\"mono\">{{ record.machineCode }}</span>\n            </a-tooltip>\n            <div class=\"muted\">{{ record.lastHostname || '-' }}</div>\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-tag :color=\"accessStatusColor(record.status)\">\n              {{ accessStatusText(record.status) }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'lastSeen'\">\n            <div>{{ formatAccessTime(record.lastSeenAt) }}</div>\n            <div class=\"muted\">{{ record.lastIp || '-' }} {{ record.lastLocation || '' }}</div>\n          </template>\n          <template v-else-if=\"column.key === 'remark'\">\n            <span class=\"muted\">{{ record.remark || '-' }}</span>\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a v-if=\"record.status !== 2\" @click=\"setAccessStatus(record, 2)\">授信</a>\n              <a v-if=\"record.status !== 3\" class=\"danger\" @click=\"setAccessStatus(record, 3)\">拉黑</a>\n              <a v-if=\"record.status !== 1\" @click=\"setAccessStatus(record, 1)\">恢复正常</a>\n              <a class=\"danger\" @click=\"removeAccess(record)\">删除</a>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <a-modal\n      v-model:open=\"accessModalVisible\"\n      title=\"添加客户端准入\"\n      ok-text=\"保存\"\n      cancel-text=\"取消\"\n      :confirm-loading=\"accessSaving\"\n      @ok=\"saveAccess\"\n    >\n      <a-form layout=\"vertical\">\n        <a-form-item label=\"机器码\" required>\n          <a-input v-model:value=\"accessForm.machineCode\" placeholder=\"supnetc 上报的机器码\" />\n        </a-form-item>\n        <a-form-item label=\"准入状态\">\n          <a-select v-model:value=\"accessForm.status\">\n            <a-select-option :value=\"1\">普通（占用客户端额度）</a-select-option>\n            <a-select-option :value=\"2\">授信（不占用额度）</a-select-option>\n            <a-select-option :value=\"3\">拉黑（拒绝连接）</a-select-option>\n          </a-select>\n        </a-form-item>\n        <a-form-item label=\"备注\">\n          <a-textarea v-model:value=\"accessForm.remark\" :rows=\"2\" maxlength=\"200\" show-count />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, computed, onMounted } from 'vue';\nimport { message, Modal } from 'ant-design-vue';\nimport {\n  getAccessControl,\n  updateAccessControl,\n  lookupIP,\n  listClientAccess,\n  createClientAccess,\n  updateClientAccess,\n  deleteClientAccess\n} from '@/api/accessControl';\n\nconst form = ref({\n  enable: false,\n  whitelistMode: false,\n  denyPrivate: false\n});\nconst regionAllowText = ref('');\nconst regionDenyText = ref('');\nconst cidrAllowText = ref('');\nconst cidrDenyText = ref('');\n\nconst loading = ref(false);\nconst saving = ref(false);\nconst looking = ref(false);\nconst lookupIp = ref('');\nconst lookupResultIp = ref('');\nconst lookupResult = ref(null);\n\nconst accessRows = ref([]);\nconst accessLoading = ref(false);\nconst accessKeyword = ref('');\nconst accessModalVisible = ref(false);\nconst accessSaving = ref(false);\nconst accessForm = ref({ machineCode: '', status: 1, remark: '' });\n\nconst accessColumns = [\n  { title: '机器码 / 主机名', key: 'machineCode', width: 260 },\n  { title: '状态', key: 'status', width: 110 },\n  { title: '最近连接', key: 'lastSeen', width: 220 },\n  { title: '备注', key: 'remark' },\n  { title: '操作', key: 'action', width: 220 }\n];\n\nconst filteredClientAccess = computed(() => {\n  const keyword = (accessKeyword.value || '').trim().toLowerCase();\n  if (!keyword) return accessRows.value;\n  return accessRows.value.filter((row) => {\n    return (\n      (row.machineCode || '').toLowerCase().includes(keyword) ||\n      (row.lastHostname || '').toLowerCase().includes(keyword) ||\n      (row.lastIp || '').toLowerCase().includes(keyword)\n    );\n  });\n});\n\nfunction accessStatusText(status) {\n  return { 1: '普通', 2: '授信', 3: '拉黑' }[status] || '未知';\n}\n\nfunction accessStatusColor(status) {\n  return { 1: 'default', 2: 'green', 3: 'red' }[status] || 'default';\n}\n\nfunction formatAccessTime(ts) {\n  if (!ts) return '-';\n  return new Date(ts * 1000).toLocaleString();\n}\n\nfunction splitLines(text) {\n  return (text || '')\n    .split('\\n')\n    .map((s) => s.trim())\n    .filter(Boolean);\n}\n\nasync function load() {\n  loading.value = true;\n  try {\n    const cfg = await getAccessControl();\n    form.value = {\n      enable: !!cfg.enable,\n      whitelistMode: !!cfg.whitelistMode,\n      denyPrivate: !!cfg.denyPrivate\n    };\n    regionAllowText.value = (cfg.regionAllow || []).join('\\n');\n    regionDenyText.value = (cfg.regionDeny || []).join('\\n');\n    cidrAllowText.value = (cfg.cidrAllow || []).join('\\n');\n    cidrDenyText.value = (cfg.cidrDeny || []).join('\\n');\n  } catch (err) {\n    message.error(err.message || '加载失败');\n  } finally {\n    loading.value = false;\n  }\n}\n\nasync function save() {\n  saving.value = true;\n  try {\n    await updateAccessControl({\n      enable: form.value.enable,\n      whitelistMode: form.value.whitelistMode,\n      denyPrivate: form.value.denyPrivate,\n      regionAllow: splitLines(regionAllowText.value),\n      regionDeny: splitLines(regionDenyText.value),\n      cidrAllow: splitLines(cidrAllowText.value),\n      cidrDeny: splitLines(cidrDenyText.value)\n    });\n    message.success('访问控制规则已保存');\n  } catch (err) {\n    message.error(err.message || '保存失败');\n  } finally {\n    saving.value = false;\n  }\n}\n\nasync function lookup() {\n  const ip = (lookupIp.value || '').trim();\n  if (!ip) {\n    message.warning('请输入 IP 地址');\n    return;\n  }\n  looking.value = true;\n  try {\n    lookupResult.value = await lookupIP(ip);\n    lookupResultIp.value = ip;\n  } catch (err) {\n    lookupResult.value = null;\n    message.error(err.message || '查询失败');\n  } finally {\n    looking.value = false;\n  }\n}\n\nasync function loadClients() {\n  accessLoading.value = true;\n  try {\n    accessRows.value = await listClientAccess();\n  } catch (err) {\n    message.error(err.message || '加载客户端准入失败');\n  } finally {\n    accessLoading.value = false;\n  }\n}\n\nfunction openAccessModal() {\n  accessForm.value = { machineCode: '', status: 1, remark: '' };\n  accessModalVisible.value = true;\n}\n\nasync function saveAccess() {\n  const machineCode = (accessForm.value.machineCode || '').trim();\n  if (!machineCode) {\n    message.warning('请输入机器码');\n    return;\n  }\n  accessSaving.value = true;\n  try {\n    await createClientAccess({\n      machineCode,\n      status: accessForm.value.status,\n      remark: accessForm.value.remark\n    });\n    message.success('客户端准入已保存');\n    accessModalVisible.value = false;\n    await loadClients();\n  } catch (err) {\n    message.error(err.message || '保存失败');\n  } finally {\n    accessSaving.value = false;\n  }\n}\n\nasync function setAccessStatus(record, status) {\n  try {\n    await updateClientAccess(record.id, { status, remark: record.remark || '' });\n    message.success('状态已更新');\n    await loadClients();\n  } catch (err) {\n    message.error(err.message || '更新失败');\n  }\n}\n\nfunction removeAccess(record) {\n  Modal.confirm({\n    title: '删除准入记录',\n    content: `确定删除机器码 ${record.machineCode} 的准入记录吗？`,\n    okText: '删除',\n    okType: 'danger',\n    cancelText: '取消',\n    onOk: async () => {\n      try {\n        await deleteClientAccess(record.id);\n        message.success('记录已删除');\n        await loadClients();\n      } catch (err) {\n        message.error(err.message || '删除失败');\n      }\n    }\n  });\n}\n\nonMounted(() => {\n  load();\n  loadClients();\n});\n</script>\n\n<style scoped>\n.access-control-page {\n  padding: 24px;\n}\n.hint {\n  margin-left: 8px;\n  color: rgba(0, 0, 0, 0.45);\n  font-size: 12px;\n}\n\n.mono {\n  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\n  font-size: 12px;\n  word-break: break-all;\n}\n\n.muted {\n  color: rgba(0, 0, 0, 0.45);\n  font-size: 12px;\n}\n\n.danger {\n  color: #cf1322;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 490
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ AccessControl)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/modal/index.js
var modal = __webpack_require__(1577);
// EXTERNAL MODULE: ./src/utils/request.js
var request = __webpack_require__(8070);
;// ./src/api/accessControl.js
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


// 读取区域 / IP 段访问控制配置
function getAccessControl() {
  return _getAccessControl.apply(this, arguments);
}

// 保存访问控制配置
function _getAccessControl() {
  _getAccessControl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var res;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return request/* default */.A.get('/access/control');
        case 1:
          res = _context.v;
          return _context.a(2, res.data || {});
      }
    }, _callee);
  }));
  return _getAccessControl.apply(this, arguments);
}
function updateAccessControl(_x) {
  return _updateAccessControl.apply(this, arguments);
}

// 查询 IP 归属
function _updateAccessControl() {
  _updateAccessControl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(cfg) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return request/* default */.A.put('/access/control', cfg);
        case 1:
          res = _context2.v;
          return _context2.a(2, res.data || {});
      }
    }, _callee2);
  }));
  return _updateAccessControl.apply(this, arguments);
}
function lookupIP(_x2) {
  return _lookupIP.apply(this, arguments);
}

// 客户端准入记录（以机器码为计数凭证）
function _lookupIP() {
  _lookupIP = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(ip) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return request/* default */.A.get('/access/lookup', {
            params: {
              ip: ip
            }
          });
        case 1:
          res = _context3.v;
          return _context3.a(2, res.data || {});
      }
    }, _callee3);
  }));
  return _lookupIP.apply(this, arguments);
}
function listClientAccess() {
  return _listClientAccess.apply(this, arguments);
}
function _listClientAccess() {
  _listClientAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return request/* default */.A.get('/access/clients');
        case 1:
          res = _context4.v;
          return _context4.a(2, res.data || []);
      }
    }, _callee4);
  }));
  return _listClientAccess.apply(this, arguments);
}
function createClientAccess(_x3) {
  return _createClientAccess.apply(this, arguments);
}
function _createClientAccess() {
  _createClientAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(data) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return request/* default */.A.post('/access/clients', data);
        case 1:
          res = _context5.v;
          return _context5.a(2, res.data || {});
      }
    }, _callee5);
  }));
  return _createClientAccess.apply(this, arguments);
}
function updateClientAccess(_x4, _x5) {
  return _updateClientAccess.apply(this, arguments);
}
function _updateClientAccess() {
  _updateClientAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id, data) {
    var res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return request/* default */.A.put("/access/clients/".concat(id), data);
        case 1:
          res = _context6.v;
          return _context6.a(2, res.data || {});
      }
    }, _callee6);
  }));
  return _updateClientAccess.apply(this, arguments);
}
function deleteClientAccess(_x6) {
  return _deleteClientAccess.apply(this, arguments);
}
function _deleteClientAccess() {
  _deleteClientAccess = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(id) {
    var res;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return request/* default */.A["delete"]("/access/clients/".concat(id));
        case 1:
          res = _context7.v;
          return _context7.a(2, res.data || {});
      }
    }, _callee7);
  }));
  return _deleteClientAccess.apply(this, arguments);
}
/* harmony default export */ const accessControl = ({
  getAccessControl: getAccessControl,
  updateAccessControl: updateAccessControl,
  lookupIP: lookupIP,
  listClientAccess: listClientAccess,
  createClientAccess: createClientAccess,
  updateClientAccess: updateClientAccess,
  deleteClientAccess: deleteClientAccess
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function AccessControlvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (AccessControlvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "access-control-page"
};
var _hoisted_2 = {
  "class": "mono"
};
var _hoisted_3 = {
  "class": "muted"
};
var _hoisted_4 = {
  "class": "muted"
};
var _hoisted_5 = {
  key: 3,
  "class": "muted"
};
var _hoisted_6 = ["onClick"];
var _hoisted_7 = ["onClick"];
var _hoisted_8 = ["onClick"];
var _hoisted_9 = ["onClick"];



/* harmony default export */ const AccessControlvue_type_script_setup_true_lang_js = ({
  __name: 'AccessControl',
  setup: function setup(__props) {
    var form = (0,vue_esm_bundler/* ref */.KR)({
      enable: false,
      whitelistMode: false,
      denyPrivate: false
    });
    var regionAllowText = (0,vue_esm_bundler/* ref */.KR)('');
    var regionDenyText = (0,vue_esm_bundler/* ref */.KR)('');
    var cidrAllowText = (0,vue_esm_bundler/* ref */.KR)('');
    var cidrDenyText = (0,vue_esm_bundler/* ref */.KR)('');
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var saving = (0,vue_esm_bundler/* ref */.KR)(false);
    var looking = (0,vue_esm_bundler/* ref */.KR)(false);
    var lookupIp = (0,vue_esm_bundler/* ref */.KR)('');
    var lookupResultIp = (0,vue_esm_bundler/* ref */.KR)('');
    var lookupResult = (0,vue_esm_bundler/* ref */.KR)(null);
    var accessRows = (0,vue_esm_bundler/* ref */.KR)([]);
    var accessLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var accessKeyword = (0,vue_esm_bundler/* ref */.KR)('');
    var accessModalVisible = (0,vue_esm_bundler/* ref */.KR)(false);
    var accessSaving = (0,vue_esm_bundler/* ref */.KR)(false);
    var accessForm = (0,vue_esm_bundler/* ref */.KR)({
      machineCode: '',
      status: 1,
      remark: ''
    });
    var accessColumns = [{
      title: '机器码 / 主机名',
      key: 'machineCode',
      width: 260
    }, {
      title: '状态',
      key: 'status',
      width: 110
    }, {
      title: '最近连接',
      key: 'lastSeen',
      width: 220
    }, {
      title: '备注',
      key: 'remark'
    }, {
      title: '操作',
      key: 'action',
      width: 220
    }];
    var filteredClientAccess = (0,vue_esm_bundler/* computed */.EW)(function () {
      var keyword = (accessKeyword.value || '').trim().toLowerCase();
      if (!keyword) return accessRows.value;
      return accessRows.value.filter(function (row) {
        return (row.machineCode || '').toLowerCase().includes(keyword) || (row.lastHostname || '').toLowerCase().includes(keyword) || (row.lastIp || '').toLowerCase().includes(keyword);
      });
    });
    function accessStatusText(status) {
      return {
        1: '普通',
        2: '授信',
        3: '拉黑'
      }[status] || '未知';
    }
    function accessStatusColor(status) {
      return {
        1: 'default',
        2: 'green',
        3: 'red'
      }[status] || 'default';
    }
    function formatAccessTime(ts) {
      if (!ts) return '-';
      return new Date(ts * 1000).toLocaleString();
    }
    function splitLines(text) {
      return (text || '').split('\n').map(function (s) {
        return s.trim();
      }).filter(Boolean);
    }
    function load() {
      return _load.apply(this, arguments);
    }
    function _load() {
      _load = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var cfg, _t2;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              loading.value = true;
              _context2.p = 1;
              _context2.n = 2;
              return getAccessControl();
            case 2:
              cfg = _context2.v;
              form.value = {
                enable: !!cfg.enable,
                whitelistMode: !!cfg.whitelistMode,
                denyPrivate: !!cfg.denyPrivate
              };
              regionAllowText.value = (cfg.regionAllow || []).join('\n');
              regionDenyText.value = (cfg.regionDeny || []).join('\n');
              cidrAllowText.value = (cfg.cidrAllow || []).join('\n');
              cidrDenyText.value = (cfg.cidrDeny || []).join('\n');
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '加载失败');
            case 4:
              _context2.p = 4;
              loading.value = false;
              return _context2.f(4);
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3, 4, 5]]);
      }));
      return _load.apply(this, arguments);
    }
    function save() {
      return _save.apply(this, arguments);
    }
    function _save() {
      _save = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var _t3;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              saving.value = true;
              _context3.p = 1;
              _context3.n = 2;
              return updateAccessControl({
                enable: form.value.enable,
                whitelistMode: form.value.whitelistMode,
                denyPrivate: form.value.denyPrivate,
                regionAllow: splitLines(regionAllowText.value),
                regionDeny: splitLines(regionDenyText.value),
                cidrAllow: splitLines(cidrAllowText.value),
                cidrDeny: splitLines(cidrDenyText.value)
              });
            case 2:
              message/* default */.Ay.success('访问控制规则已保存');
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t3 = _context3.v;
              message/* default */.Ay.error(_t3.message || '保存失败');
            case 4:
              _context3.p = 4;
              saving.value = false;
              return _context3.f(4);
            case 5:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3, 4, 5]]);
      }));
      return _save.apply(this, arguments);
    }
    function lookup() {
      return _lookup.apply(this, arguments);
    }
    function _lookup() {
      _lookup = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee4() {
        var ip, _t4;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              ip = (lookupIp.value || '').trim();
              if (ip) {
                _context4.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入 IP 地址');
              return _context4.a(2);
            case 1:
              looking.value = true;
              _context4.p = 2;
              _context4.n = 3;
              return lookupIP(ip);
            case 3:
              lookupResult.value = _context4.v;
              lookupResultIp.value = ip;
              _context4.n = 5;
              break;
            case 4:
              _context4.p = 4;
              _t4 = _context4.v;
              lookupResult.value = null;
              message/* default */.Ay.error(_t4.message || '查询失败');
            case 5:
              _context4.p = 5;
              looking.value = false;
              return _context4.f(5);
            case 6:
              return _context4.a(2);
          }
        }, _callee4, null, [[2, 4, 5, 6]]);
      }));
      return _lookup.apply(this, arguments);
    }
    function loadClients() {
      return _loadClients.apply(this, arguments);
    }
    function _loadClients() {
      _loadClients = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee5() {
        var _t5;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              accessLoading.value = true;
              _context5.p = 1;
              _context5.n = 2;
              return listClientAccess();
            case 2:
              accessRows.value = _context5.v;
              _context5.n = 4;
              break;
            case 3:
              _context5.p = 3;
              _t5 = _context5.v;
              message/* default */.Ay.error(_t5.message || '加载客户端准入失败');
            case 4:
              _context5.p = 4;
              accessLoading.value = false;
              return _context5.f(4);
            case 5:
              return _context5.a(2);
          }
        }, _callee5, null, [[1, 3, 4, 5]]);
      }));
      return _loadClients.apply(this, arguments);
    }
    function openAccessModal() {
      accessForm.value = {
        machineCode: '',
        status: 1,
        remark: ''
      };
      accessModalVisible.value = true;
    }
    function saveAccess() {
      return _saveAccess.apply(this, arguments);
    }
    function _saveAccess() {
      _saveAccess = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee6() {
        var machineCode, _t6;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              machineCode = (accessForm.value.machineCode || '').trim();
              if (machineCode) {
                _context6.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入机器码');
              return _context6.a(2);
            case 1:
              accessSaving.value = true;
              _context6.p = 2;
              _context6.n = 3;
              return createClientAccess({
                machineCode: machineCode,
                status: accessForm.value.status,
                remark: accessForm.value.remark
              });
            case 3:
              message/* default */.Ay.success('客户端准入已保存');
              accessModalVisible.value = false;
              _context6.n = 4;
              return loadClients();
            case 4:
              _context6.n = 6;
              break;
            case 5:
              _context6.p = 5;
              _t6 = _context6.v;
              message/* default */.Ay.error(_t6.message || '保存失败');
            case 6:
              _context6.p = 6;
              accessSaving.value = false;
              return _context6.f(6);
            case 7:
              return _context6.a(2);
          }
        }, _callee6, null, [[2, 5, 6, 7]]);
      }));
      return _saveAccess.apply(this, arguments);
    }
    function setAccessStatus(_x, _x2) {
      return _setAccessStatus.apply(this, arguments);
    }
    function _setAccessStatus() {
      _setAccessStatus = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee7(record, status) {
        var _t7;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context7) {
          while (1) switch (_context7.p = _context7.n) {
            case 0:
              _context7.p = 0;
              _context7.n = 1;
              return updateClientAccess(record.id, {
                status: status,
                remark: record.remark || ''
              });
            case 1:
              message/* default */.Ay.success('状态已更新');
              _context7.n = 2;
              return loadClients();
            case 2:
              _context7.n = 4;
              break;
            case 3:
              _context7.p = 3;
              _t7 = _context7.v;
              message/* default */.Ay.error(_t7.message || '更新失败');
            case 4:
              return _context7.a(2);
          }
        }, _callee7, null, [[0, 3]]);
      }));
      return _setAccessStatus.apply(this, arguments);
    }
    function removeAccess(record) {
      modal/* default */.A.confirm({
        title: '删除准入记录',
        content: "\u786E\u5B9A\u5220\u9664\u673A\u5668\u7801 ".concat(record.machineCode, " \u7684\u51C6\u5165\u8BB0\u5F55\u5417\uFF1F"),
        okText: '删除',
        okType: 'danger',
        cancelText: '取消',
        onOk: function () {
          var _onOk = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
            var _t;
            return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
              while (1) switch (_context.p = _context.n) {
                case 0:
                  _context.p = 0;
                  _context.n = 1;
                  return deleteClientAccess(record.id);
                case 1:
                  message/* default */.Ay.success('记录已删除');
                  _context.n = 2;
                  return loadClients();
                case 2:
                  _context.n = 4;
                  break;
                case 3:
                  _context.p = 3;
                  _t = _context.v;
                  message/* default */.Ay.error(_t.message || '删除失败');
                case 4:
                  return _context.a(2);
              }
            }, _callee, null, [[0, 3]]);
          }));
          function onOk() {
            return _onOk.apply(this, arguments);
          }
          return onOk;
        }()
      });
    }
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      load();
      loadClients();
    });
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_alert = (0,vue_esm_bundler/* resolveComponent */.g2)("a-alert");
      var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_descriptions_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions-item");
      var _component_a_descriptions = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions");
      var _component_a_input_search = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-search");
      var _component_a_tooltip = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tooltip");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "区域与 IP 段访问控制",
        bordered: false
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                loading: loading.value,
                onClick: load
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue_esm_bundler/* createTextVNode */.eW)("刷新", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "primary",
                loading: saving.value,
                onClick: save
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue_esm_bundler/* createTextVNode */.eW)("保存", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"])];
            }),
            _: 1 /* STABLE */
          })];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_alert, {
            type: "info",
            "show-icon": "",
            message: "开启后，仅对用户访问转发端口的连接生效，不影响 supnetc 客户端登录；规则按 拒绝优先 → 允许 → 白名单兜底 的顺序生效。",
            style: {
              "margin-bottom": "16px"
            }
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 8
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "启用访问控制"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                            checked: form.value.enable,
                            "onUpdate:checked": _cache[0] || (_cache[0] = function ($event) {
                              return form.value.enable = $event;
                            })
                          }, null, 8 /* PROPS */, ["checked"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 8
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "白名单模式"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                            checked: form.value.whitelistMode,
                            "onUpdate:checked": _cache[1] || (_cache[1] = function ($event) {
                              return form.value.whitelistMode = $event;
                            })
                          }, null, 8 /* PROPS */, ["checked"]), _cache[16] || (_cache[16] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                            "class": "hint"
                          }, "未命中允许规则的 IP 将被拒绝", -1 /* CACHED */))];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 8
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "同时限制内网 / 回环地址"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                            checked: form.value.denyPrivate,
                            "onUpdate:checked": _cache[2] || (_cache[2] = function ($event) {
                              return form.value.denyPrivate = $event;
                            })
                          }, null, 8 /* PROPS */, ["checked"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "区域白名单（每行一条，前缀匹配）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                            value: regionAllowText.value,
                            "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                              return regionAllowText.value = $event;
                            }),
                            rows: 5,
                            placeholder: "中国\n中国-江苏"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "区域黑名单（每行一条，前缀匹配）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                            value: regionDenyText.value,
                            "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                              return regionDenyText.value = $event;
                            }),
                            rows: 5,
                            placeholder: "美国\n中国-新疆"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "IP 段白名单（CIDR，每行一条）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                            value: cidrAllowText.value,
                            "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                              return cidrAllowText.value = $event;
                            }),
                            rows: 5,
                            placeholder: "10.0.0.0/8\n192.168.0.0/16"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "IP 段黑名单（CIDR，每行一条）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                            value: cidrDenyText.value,
                            "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                              return cidrDenyText.value = $event;
                            }),
                            rows: 5,
                            placeholder: "8.8.8.0/24"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "IP 归属查询",
        bordered: false,
        style: {
          "margin-top": "16px"
        }
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: lookupIp.value,
                "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                  return lookupIp.value = $event;
                }),
                placeholder: "例如 8.8.8.8",
                style: {
                  "width": "260px"
                },
                onPressEnter: lookup
              }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "primary",
                loading: looking.value,
                onClick: lookup
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查询", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"])];
            }),
            _: 1 /* STABLE */
          }), lookupResult.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_descriptions, {
            key: 0,
            column: 1,
            style: {
              "margin-top": "16px"
            },
            bordered: "",
            size: "small"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "IP"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(lookupResultIp.value), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "国家 / 地区"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(lookupResult.value.country || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "详细区域"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(lookupResult.value.area || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "客户端准入（按机器码）",
        bordered: false,
        style: {
          "margin-top": "16px"
        }
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_search, {
                value: accessKeyword.value,
                "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                  return accessKeyword.value = $event;
                }),
                placeholder: "搜索机器码 / 主机名 / IP",
                "allow-clear": "",
                style: {
                  "width": "260px"
                }
              }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                loading: accessLoading.value,
                onClick: loadClients
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)("刷新", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "primary",
                onClick: _cache[9] || (_cache[9] = function ($event) {
                  return openAccessModal();
                })
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createTextVNode */.eW)("添加准入", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_alert, {
            type: "info",
            "show-icon": "",
            message: "客户端数量以机器码为计数凭证：同一机器码重连不会重复占用额度。授信客户端不占用客户端额度，拉黑客户端会被立即拒绝并记入审计日志。",
            style: {
              "margin-bottom": "16px"
            }
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: accessColumns,
            "data-source": filteredClientAccess.value,
            loading: accessLoading.value,
            pagination: {
              pageSize: 10,
              hideOnSinglePage: true
            },
            "row-key": "id",
            size: "middle"
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref) {
              var column = _ref.column,
                record = _ref.record;
              return [column.key === 'machineCode' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 0
              }, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tooltip, {
                title: record.machineCode
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_2, (0,vue_esm_bundler/* toDisplayString */.v_)(record.machineCode), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["title"]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, (0,vue_esm_bundler/* toDisplayString */.v_)(record.lastHostname || '-'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 1,
                color: accessStatusColor(record.status)
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(accessStatusText(record.status)), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'lastSeen' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 2
              }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, (0,vue_esm_bundler/* toDisplayString */.v_)(formatAccessTime(record.lastSeenAt)), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, (0,vue_esm_bundler/* toDisplayString */.v_)(record.lastIp || '-') + " " + (0,vue_esm_bundler/* toDisplayString */.v_)(record.lastLocation || ''), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'remark' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.remark || '-'), 1 /* TEXT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
                key: 4,
                size: "small"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [record.status !== 2 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("a", {
                    key: 0,
                    onClick: function onClick($event) {
                      return setAccessStatus(record, 2);
                    }
                  }, "授信", 8 /* PROPS */, _hoisted_6)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), record.status !== 3 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("a", {
                    key: 1,
                    "class": "danger",
                    onClick: function onClick($event) {
                      return setAccessStatus(record, 3);
                    }
                  }, "拉黑", 8 /* PROPS */, _hoisted_7)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), record.status !== 1 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("a", {
                    key: 2,
                    onClick: function onClick($event) {
                      return setAccessStatus(record, 1);
                    }
                  }, "恢复正常", 8 /* PROPS */, _hoisted_8)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createElementVNode */.Lk)("a", {
                    "class": "danger",
                    onClick: function onClick($event) {
                      return removeAccess(record);
                    }
                  }, "删除", 8 /* PROPS */, _hoisted_9)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "loading"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: accessModalVisible.value,
        "onUpdate:open": _cache[13] || (_cache[13] = function ($event) {
          return accessModalVisible.value = $event;
        }),
        title: "添加客户端准入",
        "ok-text": "保存",
        "cancel-text": "取消",
        "confirm-loading": accessSaving.value,
        onOk: saveAccess
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "机器码",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: accessForm.value.machineCode,
                    "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
                      return accessForm.value.machineCode = $event;
                    }),
                    placeholder: "supnetc 上报的机器码"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "准入状态"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: accessForm.value.status,
                    "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
                      return accessForm.value.status = $event;
                    })
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: 1
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue_esm_bundler/* createTextVNode */.eW)("普通（占用客户端额度）", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: 2
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("授信（不占用额度）", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: 3
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[22] || (_cache[22] = [(0,vue_esm_bundler/* createTextVNode */.eW)("拉黑（拒绝连接）", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "备注"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: accessForm.value.remark,
                    "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
                      return accessForm.value.remark = $event;
                    }),
                    rows: 2,
                    maxlength: "200",
                    "show-count": ""
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "confirm-loading"])]);
    };
  }
});
;// ./src/pages/access-control/AccessControl.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=21128539&scoped=true&lang=css
var AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css = __webpack_require__(4527);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=21128539&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const access_control_AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css = (AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css/* default */.A && AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css/* default */.A.locals ? AccessControlvue_type_style_index_0_id_21128539_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=21128539&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/access-control/AccessControl.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(AccessControlvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-21128539"]])

/* harmony default export */ const AccessControl = (__exports__);

/***/ }

}]);
//# sourceMappingURL=490.chunk.js.map