"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[796],{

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

/***/ 1788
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
.port-range-list-page[data-v-36ed3387] {
  width: 100%;
}
.port-range-text[data-v-36ed3387] {
  font-weight: 600;
  font-family: monospace;
  color: #1a1a2e;
}
.port-count[data-v-36ed3387] {
  margin-left: 8px;
  color: #8c8c8c;
  font-size: 12px;
}
.table-card[data-v-36ed3387] {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  border-radius: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/port-ranges/PortRangeList.vue"],"names":[],"mappings":";AAmSA;EACE,WAAW;AACb;AAEA;EACE,gBAAgB;EAChB,sBAAsB;EACtB,cAAc;AAChB;AAEA;EACE,gBAAgB;EAChB,cAAc;EACd,eAAe;AACjB;AAEA;EACE,yCAAyC;EACzC,kBAAkB;AACpB","sourcesContent":["<template>\n  <div class=\"port-range-list-page\">\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">端口段配置</h1>\n          <p class=\"page-subtitle\">管理系统可用的代理端口段范围</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-button type=\"primary\" @click=\"refreshData\" class=\"btn-primary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button type=\"primary\" @click=\"openCreateModal\" class=\"btn-primary\">\n              <template #icon><PlusOutlined /></template>\n              新增端口段\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <a-card class=\"table-card\" :bordered=\"false\">\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"portRanges\"\n        :pagination=\"pagination\"\n        :loading=\"loading\"\n        row-key=\"id\"\n        @change=\"handleTableChange\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'portRange'\">\n            <span class=\"port-range-text\">\n              {{ record.startPort }} - {{ record.endPort }}\n            </span>\n            <span class=\"port-count\">\n              ({{ record.endPort - record.startPort + 1 }} 个端口)\n            </span>\n          </template>\n          <template v-else-if=\"column.key === 'protocol'\">\n            <a-tag :color=\"getProtocolColor(record.protocol)\">\n              {{ getProtocolName(record.protocol) }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-tag :color=\"record.enabled ? 'green' : 'default'\">\n              {{ record.enabled ? '启用' : '禁用' }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'createdAt'\">\n            {{ formatTimestamp(record.createdAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button type=\"link\" size=\"small\" @click=\"editRecord(record)\">\n                编辑\n              </a-button>\n              <a-button type=\"link\" size=\"small\" danger @click=\"deleteRecord(record)\">\n                删除\n              </a-button>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 创建/编辑端口段弹窗 -->\n    <a-modal\n      v-model:open=\"showModal\"\n      :title=\"editingRecord ? '编辑端口段' : '新增端口段'\"\n      @ok=\"handleSubmit\"\n      @cancel=\"showModal = false\"\n      :confirmLoading=\"submitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n    >\n      <a-form :model=\"form\" layout=\"vertical\" ref=\"formRef\">\n        <a-form-item label=\"名称\" required>\n          <a-input v-model:value=\"form.name\" placeholder=\"请输入端口段名称\" />\n        </a-form-item>\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"起始端口\" required>\n              <a-input-number\n                v-model:value=\"form.startPort\"\n                :min=\"1\"\n                :max=\"65535\"\n                style=\"width: 100%\"\n                placeholder=\"起始端口\"\n              />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"结束端口\" required>\n              <a-input-number\n                v-model:value=\"form.endPort\"\n                :min=\"1\"\n                :max=\"65535\"\n                style=\"width: 100%\"\n                placeholder=\"结束端口\"\n              />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"协议类型\">\n          <a-select v-model:value=\"form.protocol\" style=\"width: 100%\">\n            <a-select-option value=\"all\">全部协议</a-select-option>\n            <a-select-option value=\"tcp\">仅 TCP</a-select-option>\n            <a-select-option value=\"udp\">仅 UDP</a-select-option>\n          </a-select>\n        </a-form-item>\n        <a-form-item label=\"状态\">\n          <a-switch v-model:checked=\"form.enabled\" checked-children=\"启用\" un-checked-children=\"禁用\" />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted } from 'vue';\nimport { message, Modal } from 'ant-design-vue';\nimport { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';\nimport portRangeApi from '@/api/portRange';\n\nconst loading = ref(false);\nconst submitting = ref(false);\nconst portRanges = ref([]);\nconst showModal = ref(false);\nconst editingRecord = ref(null);\nconst formRef = ref(null);\n\nconst form = ref({\n  name: '',\n  startPort: 6000,\n  endPort: 6999,\n  protocol: 'all',\n  enabled: true,\n});\n\nconst pagination = ref({\n  current: 1,\n  pageSize: 20,\n  total: 0,\n  showSizeChanger: true,\n  showQuickJumper: true,\n  showTotal: (total) => `共 ${total} 条记录`,\n});\n\nconst columns = [\n  { title: '名称', dataIndex: 'name', key: 'name', width: 200 },\n  { title: '端口范围', key: 'portRange', width: 280 },\n  { title: '协议', key: 'protocol', width: 120 },\n  { title: '状态', key: 'status', width: 100 },\n  { title: '创建时间', key: 'createdAt', width: 180 },\n  { title: '操作', key: 'action', width: 150, fixed: 'right' },\n];\n\nconst formatTimestamp = (timestamp) => {\n  if (!timestamp) return '-';\n  const date = new Date(timestamp * 1000);\n  return date.toLocaleString('zh-CN');\n};\n\nconst getProtocolColor = (protocol) => {\n  const colors = {\n    all: 'blue',\n    tcp: 'green',\n    udp: 'orange',\n  };\n  return colors[protocol] || 'default';\n};\n\nconst getProtocolName = (protocol) => {\n  const names = {\n    all: '全部协议',\n    tcp: 'TCP',\n    udp: 'UDP',\n  };\n  return names[protocol] || protocol;\n};\n\nconst refreshData = async () => {\n  loading.value = true;\n  try {\n    const res = await portRangeApi.list({\n      page: pagination.value.current,\n      pageSize: pagination.value.pageSize,\n    });\n    if (res.code === 200) {\n      portRanges.value = res.data || [];\n      pagination.value.total = res.total || 0;\n    } else {\n      message.error(res.msg || '加载失败');\n    }\n  } catch (err) {\n    message.error('加载失败');\n  } finally {\n    loading.value = false;\n  }\n};\n\nconst handleTableChange = (page) => {\n  pagination.value.current = page.current;\n  pagination.value.pageSize = page.pageSize;\n  refreshData();\n};\n\nconst openCreateModal = () => {\n  editingRecord.value = null;\n  form.value = {\n    name: '',\n    startPort: 6000,\n    endPort: 6999,\n    protocol: 'all',\n    enabled: true,\n  };\n  showModal.value = true;\n};\n\nconst editRecord = (record) => {\n  editingRecord.value = record;\n  form.value = {\n    name: record.name,\n    startPort: record.startPort,\n    endPort: record.endPort,\n    protocol: record.protocol,\n    enabled: record.enabled,\n  };\n  showModal.value = true;\n};\n\nconst handleSubmit = async () => {\n  if (!form.value.name) {\n    message.error('请输入端口段名称');\n    return;\n  }\n  if (!form.value.startPort || !form.value.endPort) {\n    message.error('请输入端口范围');\n    return;\n  }\n  if (form.value.startPort > form.value.endPort) {\n    message.error('起始端口不能大于结束端口');\n    return;\n  }\n\n  submitting.value = true;\n  try {\n    if (editingRecord.value) {\n      await portRangeApi.update(editingRecord.value.id, form.value);\n      message.success('更新成功');\n    } else {\n      await portRangeApi.create(form.value);\n      message.success('创建成功');\n    }\n    showModal.value = false;\n    refreshData();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    submitting.value = false;\n  }\n};\n\nconst deleteRecord = (record) => {\n  Modal.confirm({\n    title: '删除端口段',\n    content: `确定要删除端口段 \"${record.name}\" 吗？此操作不可恢复。`,\n    okText: '确定',\n    cancelText: '取消',\n    okType: 'danger',\n    onOk: async () => {\n      try {\n        await portRangeApi.delete(record.id);\n        message.success('删除成功');\n        refreshData();\n      } catch (err) {\n        message.error('删除失败');\n      }\n    },\n  });\n};\n\nonMounted(() => {\n  refreshData();\n});\n</script>\n\n<style scoped>\n.port-range-list-page {\n  width: 100%;\n}\n\n.port-range-text {\n  font-weight: 600;\n  font-family: monospace;\n  color: #1a1a2e;\n}\n\n.port-count {\n  margin-left: 8px;\n  color: #8c8c8c;\n  font-size: 12px;\n}\n\n.table-card {\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n  border-radius: 8px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 1796
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ PortRangeList)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/modal/index.js
var modal = __webpack_require__(1577);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/api/portRange.js
var portRange = __webpack_require__(1902);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-ranges/PortRangeList.vue?vue&type=script&setup=true&lang=js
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
  "class": "port-range-list-page"
};
var _hoisted_2 = {
  "class": "page-header-section"
};
var _hoisted_3 = {
  "class": "header-content"
};
var _hoisted_4 = {
  "class": "header-right"
};
var _hoisted_5 = {
  "class": "port-range-text"
};
var _hoisted_6 = {
  "class": "port-count"
};




/* harmony default export */ const PortRangeListvue_type_script_setup_true_lang_js = ({
  __name: 'PortRangeList',
  setup: function setup(__props) {
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var portRanges = (0,vue_esm_bundler/* ref */.KR)([]);
    var showModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var editingRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var formRef = (0,vue_esm_bundler/* ref */.KR)(null);
    var form = (0,vue_esm_bundler/* ref */.KR)({
      name: '',
      startPort: 6000,
      endPort: 6999,
      protocol: 'all',
      enabled: true
    });
    var pagination = (0,vue_esm_bundler/* ref */.KR)({
      current: 1,
      pageSize: 20,
      total: 0,
      showSizeChanger: true,
      showQuickJumper: true,
      showTotal: function showTotal(total) {
        return "\u5171 ".concat(total, " \u6761\u8BB0\u5F55");
      }
    });
    var columns = [{
      title: '名称',
      dataIndex: 'name',
      key: 'name',
      width: 200
    }, {
      title: '端口范围',
      key: 'portRange',
      width: 280
    }, {
      title: '协议',
      key: 'protocol',
      width: 120
    }, {
      title: '状态',
      key: 'status',
      width: 100
    }, {
      title: '创建时间',
      key: 'createdAt',
      width: 180
    }, {
      title: '操作',
      key: 'action',
      width: 150,
      fixed: 'right'
    }];
    var formatTimestamp = function formatTimestamp(timestamp) {
      if (!timestamp) return '-';
      var date = new Date(timestamp * 1000);
      return date.toLocaleString('zh-CN');
    };
    var getProtocolColor = function getProtocolColor(protocol) {
      var colors = {
        all: 'blue',
        tcp: 'green',
        udp: 'orange'
      };
      return colors[protocol] || 'default';
    };
    var getProtocolName = function getProtocolName(protocol) {
      var names = {
        all: '全部协议',
        tcp: 'TCP',
        udp: 'UDP'
      };
      return names[protocol] || protocol;
    };
    var refreshData = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var res, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return portRange/* default */.Ay.list({
                page: pagination.value.current,
                pageSize: pagination.value.pageSize
              });
            case 2:
              res = _context.v;
              if (res.code === 200) {
                portRanges.value = res.data || [];
                pagination.value.total = res.total || 0;
              } else {
                message/* default */.Ay.error(res.msg || '加载失败');
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error('加载失败');
            case 4:
              _context.p = 4;
              loading.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function refreshData() {
        return _ref.apply(this, arguments);
      };
    }();
    var handleTableChange = function handleTableChange(page) {
      pagination.value.current = page.current;
      pagination.value.pageSize = page.pageSize;
      refreshData();
    };
    var openCreateModal = function openCreateModal() {
      editingRecord.value = null;
      form.value = {
        name: '',
        startPort: 6000,
        endPort: 6999,
        protocol: 'all',
        enabled: true
      };
      showModal.value = true;
    };
    var editRecord = function editRecord(record) {
      editingRecord.value = record;
      form.value = {
        name: record.name,
        startPort: record.startPort,
        endPort: record.endPort,
        protocol: record.protocol,
        enabled: record.enabled
      };
      showModal.value = true;
    };
    var handleSubmit = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (form.value.name) {
                _context2.n = 1;
                break;
              }
              message/* default */.Ay.error('请输入端口段名称');
              return _context2.a(2);
            case 1:
              if (!(!form.value.startPort || !form.value.endPort)) {
                _context2.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入端口范围');
              return _context2.a(2);
            case 2:
              if (!(form.value.startPort > form.value.endPort)) {
                _context2.n = 3;
                break;
              }
              message/* default */.Ay.error('起始端口不能大于结束端口');
              return _context2.a(2);
            case 3:
              submitting.value = true;
              _context2.p = 4;
              if (!editingRecord.value) {
                _context2.n = 6;
                break;
              }
              _context2.n = 5;
              return portRange/* default */.Ay.update(editingRecord.value.id, form.value);
            case 5:
              message/* default */.Ay.success('更新成功');
              _context2.n = 8;
              break;
            case 6:
              _context2.n = 7;
              return portRange/* default */.Ay.create(form.value);
            case 7:
              message/* default */.Ay.success('创建成功');
            case 8:
              showModal.value = false;
              refreshData();
              _context2.n = 10;
              break;
            case 9:
              _context2.p = 9;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '操作失败');
            case 10:
              _context2.p = 10;
              submitting.value = false;
              return _context2.f(10);
            case 11:
              return _context2.a(2);
          }
        }, _callee2, null, [[4, 9, 10, 11]]);
      }));
      return function handleSubmit() {
        return _ref2.apply(this, arguments);
      };
    }();
    var deleteRecord = function deleteRecord(record) {
      modal/* default */.A.confirm({
        title: '删除端口段',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u7AEF\u53E3\u6BB5 \"".concat(record.name, "\" \u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002"),
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: function () {
          var _onOk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var _t3;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return portRange/* default */.Ay["delete"](record.id);
                case 1:
                  message/* default */.Ay.success('删除成功');
                  refreshData();
                  _context3.n = 3;
                  break;
                case 2:
                  _context3.p = 2;
                  _t3 = _context3.v;
                  message/* default */.Ay.error('删除失败');
                case 3:
                  return _context3.a(2);
              }
            }, _callee3, null, [[0, 2]]);
          }));
          function onOk() {
            return _onOk.apply(this, arguments);
          }
          return onOk;
        }()
      });
    };
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      refreshData();
    });
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[9] || (_cache[9] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "header-left"
      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "page-title"
      }, "端口段配置"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "page-subtitle"
      }, "管理系统可用的代理端口段范围")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "middle"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            onClick: refreshData,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[7] || (_cache[7] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            onClick: openCreateModal,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[8] || (_cache[8] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增端口段 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      })])])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "table-card",
        bordered: false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: columns,
            "data-source": portRanges.value,
            pagination: pagination.value,
            loading: loading.value,
            "row-key": "id",
            onChange: handleTableChange
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref3) {
              var column = _ref3.column,
                record = _ref3.record;
              return [column.key === 'portRange' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 0
              }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.startPort) + " - " + (0,vue_esm_bundler/* toDisplayString */.v_)(record.endPort), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_6, " (" + (0,vue_esm_bundler/* toDisplayString */.v_)(record.endPort - record.startPort + 1) + " 个端口) ", 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'protocol' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 1,
                color: getProtocolColor(record.protocol)
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(getProtocolName(record.protocol)), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 2,
                color: record.enabled ? 'green' : 'default'
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.enabled ? '启用' : '禁用'), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'createdAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 3
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(record.createdAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
                key: 4,
                size: "small"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "link",
                    size: "small",
                    onClick: function onClick($event) {
                      return editRecord(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[10] || (_cache[10] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "link",
                    size: "small",
                    danger: "",
                    onClick: function onClick($event) {
                      return deleteRecord(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[11] || (_cache[11] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "pagination", "loading"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 创建/编辑端口段弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showModal.value,
        "onUpdate:open": _cache[5] || (_cache[5] = function ($event) {
          return showModal.value = $event;
        }),
        title: editingRecord.value ? '编辑端口段' : '新增端口段',
        onOk: handleSubmit,
        onCancel: _cache[6] || (_cache[6] = function ($event) {
          return showModal.value = false;
        }),
        confirmLoading: submitting.value,
        "ok-text": "确定",
        "cancel-text": "取消"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: form.value,
            layout: "vertical",
            ref_key: "formRef",
            ref: formRef
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "名称",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: form.value.name,
                    "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                      return form.value.name = $event;
                    }),
                    placeholder: "请输入端口段名称"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "起始端口",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: form.value.startPort,
                            "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                              return form.value.startPort = $event;
                            }),
                            min: 1,
                            max: 65535,
                            style: {
                              "width": "100%"
                            },
                            placeholder: "起始端口"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "结束端口",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: form.value.endPort,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return form.value.endPort = $event;
                            }),
                            min: 1,
                            max: 65535,
                            style: {
                              "width": "100%"
                            },
                            placeholder: "结束端口"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "协议类型"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: form.value.protocol,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return form.value.protocol = $event;
                    }),
                    style: {
                      "width": "100%"
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "all"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[12] || (_cache[12] = [(0,vue_esm_bundler/* createTextVNode */.eW)("全部协议", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "tcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[13] || (_cache[13] = [(0,vue_esm_bundler/* createTextVNode */.eW)("仅 TCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "udp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue_esm_bundler/* createTextVNode */.eW)("仅 UDP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "状态"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                    checked: form.value.enabled,
                    "onUpdate:checked": _cache[4] || (_cache[4] = function ($event) {
                      return form.value.enabled = $event;
                    }),
                    "checked-children": "启用",
                    "un-checked-children": "禁用"
                  }, null, 8 /* PROPS */, ["checked"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title", "confirmLoading"])]);
    };
  }
});
;// ./src/pages/port-ranges/PortRangeList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-ranges/PortRangeList.vue?vue&type=style&index=0&id=36ed3387&scoped=true&lang=css
var PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css = __webpack_require__(1788);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-ranges/PortRangeList.vue?vue&type=style&index=0&id=36ed3387&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const port_ranges_PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css = (PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css/* default */.A && PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css/* default */.A.locals ? PortRangeListvue_type_style_index_0_id_36ed3387_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/port-ranges/PortRangeList.vue?vue&type=style&index=0&id=36ed3387&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/port-ranges/PortRangeList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(PortRangeListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-36ed3387"]])

/* harmony default export */ const PortRangeList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=796.chunk.js.map