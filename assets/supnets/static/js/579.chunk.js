"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[579],{

/***/ 9335
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   sK: () => (/* binding */ machineAliasApi)
/* harmony export */ });
/* unused harmony exports MachineAlias, getMachineAliasList, createMachineAlias, updateMachineAlias, deleteMachineAlias */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }


// MachineAlias 机器码别名信息
var MachineAlias = /*#__PURE__*/_createClass(function MachineAlias() {
  var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  _classCallCheck(this, MachineAlias);
  this.id = data.id || data.ID || '';
  this.machineCode = data.machineCode || data.MachineCode || '';
  this.alias = data.alias || data.Alias || '';
  this.description = data.description || data.Description || '';
  this.createdAt = data.createdAt || data.CreatedAt || 0;
  this.updatedAt = data.updatedAt || data.UpdatedAt || 0;
});

// 获取机器码别名列表
function getMachineAliasList() {
  return _getMachineAliasList.apply(this, arguments);
}

// 创建机器码别名
function _getMachineAliasList() {
  _getMachineAliasList = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var res;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/machine-aliases');
        case 1:
          res = _context.v;
          if (!(res.code === 200 && Array.isArray(res.data))) {
            _context.n = 2;
            break;
          }
          return _context.a(2, res.data.map(function (item) {
            return new MachineAlias(item);
          }));
        case 2:
          return _context.a(2, []);
      }
    }, _callee);
  }));
  return _getMachineAliasList.apply(this, arguments);
}
function createMachineAlias(_x) {
  return _createMachineAlias.apply(this, arguments);
}

// 更新机器码别名
function _createMachineAlias() {
  _createMachineAlias = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(machineAliasData) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/machine-aliases', machineAliasData);
        case 1:
          res = _context2.v;
          if (!(res.code === 200)) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, new MachineAlias(res.data));
        case 2:
          throw new Error(res.msg || '创建别名失败');
        case 3:
          return _context2.a(2);
      }
    }, _callee2);
  }));
  return _createMachineAlias.apply(this, arguments);
}
function updateMachineAlias(_x2, _x3) {
  return _updateMachineAlias.apply(this, arguments);
}

// 删除机器码别名
function _updateMachineAlias() {
  _updateMachineAlias = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id, machineAliasData) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/machine-aliases/".concat(id), machineAliasData);
        case 1:
          res = _context3.v;
          if (!(res.code === 200)) {
            _context3.n = 2;
            break;
          }
          return _context3.a(2, new MachineAlias(res.data));
        case 2:
          throw new Error(res.msg || '更新别名失败');
        case 3:
          return _context3.a(2);
      }
    }, _callee3);
  }));
  return _updateMachineAlias.apply(this, arguments);
}
function deleteMachineAlias(_x4) {
  return _deleteMachineAlias.apply(this, arguments);
}

// 导出供页面直接使用的 API 对象
function _deleteMachineAlias() {
  _deleteMachineAlias = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/machine-aliases/".concat(id));
        case 1:
          res = _context4.v;
          if (!(res.code === 200)) {
            _context4.n = 2;
            break;
          }
          return _context4.a(2, true);
        case 2:
          throw new Error(res.msg || '删除别名失败');
        case 3:
          return _context4.a(2);
      }
    }, _callee4);
  }));
  return _deleteMachineAlias.apply(this, arguments);
}
var machineAliasApi = {
  getList: getMachineAliasList,
  create: createMachineAlias,
  update: updateMachineAlias,
  "delete": deleteMachineAlias
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (machineAliasApi);

/***/ },

/***/ 7466
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  // 获取列表（支持分页、过滤）
  list: function list(params) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/port-bindings', {
      params: params
    });
  },
  // 创建
  create: function create(data) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/port-bindings', data);
  },
  // 获取详情
  get: function get(id) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/port-bindings/".concat(id));
  },
  // 更新
  update: function update(id, data) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/port-bindings/".concat(id), data);
  },
  // 删除
  "delete": function _delete(id) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/port-bindings/".concat(id));
  },
  // 切换启用状态
  toggle: function toggle(id, enabled) {
    return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/port-bindings/".concat(id, "/toggle"), {
      enabled: enabled
    });
  }
});

/***/ },

/***/ 227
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
.port-bindings-container[data-v-2dcb8157] {
  padding: 20px;
}
.page-header[data-v-2dcb8157] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.page-header h2[data-v-2dcb8157] {
  margin: 0;
}
.filters[data-v-2dcb8157] {
  margin-bottom: 16px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/port-bindings/PortBindingList.vue"],"names":[],"mappings":";AA+gBA;EACE,aAAa;AACf;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,mBAAmB;AACrB;AAEA;EACE,SAAS;AACX;AAEA;EACE,mBAAmB;AACrB","sourcesContent":["<template>\n  <div class=\"port-bindings-container\">\n    <div class=\"page-header\">\n      <h2>长期端口管理</h2>\n      <a-button type=\"primary\" @click=\"showCreateModal\">\n        <template #icon><PlusOutlined /></template>\n        新增绑定\n      </a-button>\n    </div>\n\n    <!-- 筛选器 -->\n    <div class=\"filters\">\n      <a-space>\n        <a-input\n          v-model:value=\"filters.machineCode\"\n          placeholder=\"机器码\"\n          style=\"width: 200px\"\n          @change=\"loadData\"\n        />\n        <a-select\n          v-model:value=\"filters.proxyType\"\n          placeholder=\"代理类型\"\n          style=\"width: 150px\"\n          allowClear\n          @change=\"loadData\"\n        >\n          <a-select-option value=\"tcp\">TCP</a-select-option>\n          <a-select-option value=\"udp\">UDP</a-select-option>\n          <a-select-option value=\"http\">HTTP</a-select-option>\n          <a-select-option value=\"https\">HTTPS</a-select-option>\n          <a-select-option value=\"stcp\">STCP</a-select-option>\n          <a-select-option value=\"sudp\">SUDP</a-select-option>\n          <a-select-option value=\"xtcp\">XTCP</a-select-option>\n        </a-select>\n        <a-select\n          v-model:value=\"filters.enabled\"\n          placeholder=\"状态\"\n          style=\"width: 120px\"\n          allowClear\n          @change=\"loadData\"\n        >\n          <a-select-option :value=\"true\">已启用</a-select-option>\n          <a-select-option :value=\"false\">已禁用</a-select-option>\n        </a-select>\n        <a-button @click=\"resetFilters\">重置</a-button>\n      </a-space>\n    </div>\n\n    <!-- 数据表格 -->\n    <a-table\n      :columns=\"columns\"\n      :data-source=\"dataSource\"\n      :loading=\"loading\"\n      :pagination=\"pagination\"\n      @change=\"handleTableChange\"\n      rowKey=\"id\"\n    >\n      <template #bodyCell=\"{ column, record }\">\n        <template v-if=\"column.key === 'machineCode'\">\n          <div>\n            <div v-if=\"machineAliasMap[record.machineCode]\" style=\"font-weight: 500;\">\n              {{ machineAliasMap[record.machineCode] }}\n            </div>\n            <div :style=\"{ color: machineAliasMap[record.machineCode] ? '#999' : '', fontSize: machineAliasMap[record.machineCode] ? '12px' : '' }\">\n              {{ record.machineCode }}\n            </div>\n          </div>\n        </template>\n        <template v-else-if=\"column.key === 'proxyInfo'\">\n          <div>\n            <div><strong>{{ record.name }}</strong></div>\n            <div style=\"color: #666; font-size: 12px\">{{ record.proxyName }}</div>\n          </div>\n        </template>\n        <template v-else-if=\"column.key === 'type'\">\n          <a-tag :color=\"getProxyTypeColor(record.proxyType)\">\n            {{ record.proxyType.toUpperCase() }}\n          </a-tag>\n        </template>\n        <template v-else-if=\"column.key === 'localAddress'\">\n          {{ record.localIp }}:{{ record.localPort }}\n        </template>\n        <template v-else-if=\"column.key === 'remotePort'\">\n          <a-tag color=\"blue\">{{ record.remotePort }}</a-tag>\n        </template>\n        <template v-else-if=\"column.key === 'enabled'\">\n          <a-switch\n            v-model:checked=\"record.enabled\"\n            @change=\"(checked) => toggleEnabled(record, checked)\"\n          />\n        </template>\n        <template v-else-if=\"column.key === 'expiredAt'\">\n          <span v-if=\"record.expiredAt === 0\">永久</span>\n          <span v-else>{{ formatDate(record.expiredAt) }}</span>\n        </template>\n        <template v-else-if=\"column.key === 'action'\">\n          <a-space>\n            <a-button type=\"link\" size=\"small\" @click=\"showEditModal(record)\">\n              编辑\n            </a-button>\n            <a-popconfirm\n              title=\"确定删除此绑定吗？\"\n              @confirm=\"deleteBinding(record.id)\"\n            >\n              <a-button type=\"link\" size=\"small\" danger>删除</a-button>\n            </a-popconfirm>\n          </a-space>\n        </template>\n      </template>\n    </a-table>\n\n    <!-- 创建/编辑弹窗 -->\n    <a-modal\n      v-model:open=\"modalVisible\"\n      :title=\"isEdit ? '编辑端口绑定' : '新增端口绑定'\"\n      width=\"600px\"\n      @ok=\"handleSubmit\"\n      @cancel=\"handleCancel\"\n    >\n      <a-form\n        :model=\"formData\"\n        :label-col=\"{ span: 6 }\"\n        :wrapper-col=\"{ span: 16 }\"\n      >\n        <a-form-item label=\"机器码\" required>\n          <a-input\n            v-model:value=\"formData.machineCode\"\n            placeholder=\"请输入机器码\"\n            :disabled=\"isEdit\"\n          />\n        </a-form-item>\n        <a-form-item label=\"代理名称\" required>\n          <a-input\n            v-model:value=\"formData.proxyName\"\n            placeholder=\"全局唯一标识\"\n            :disabled=\"isEdit\"\n          />\n        </a-form-item>\n        <a-form-item label=\"代理类型\" required>\n          <a-select v-model:value=\"formData.proxyType\" placeholder=\"选择类型\">\n            <a-select-option value=\"tcp\">TCP</a-select-option>\n            <a-select-option value=\"udp\">UDP</a-select-option>\n            <a-select-option value=\"http\">HTTP</a-select-option>\n            <a-select-option value=\"https\">HTTPS</a-select-option>\n            <a-select-option value=\"stcp\">STCP</a-select-option>\n            <a-select-option value=\"sudp\">SUDP</a-select-option>\n            <a-select-option value=\"xtcp\">XTCP</a-select-option>\n          </a-select>\n        </a-form-item>\n        <a-form-item label=\"本地IP\" required>\n          <a-input v-model:value=\"formData.localIp\" placeholder=\"127.0.0.1\" />\n        </a-form-item>\n        <a-form-item label=\"本地端口\" required>\n          <a-input-number\n            v-model:value=\"formData.localPort\"\n            :min=\"1\"\n            :max=\"65535\"\n            style=\"width: 100%\"\n          />\n        </a-form-item>\n        <a-form-item label=\"远端端口\" required>\n          <a-input-number\n            v-model:value=\"formData.remotePort\"\n            :min=\"1\"\n            :max=\"65535\"\n            style=\"width: 100%\"\n          />\n        </a-form-item>\n        <a-form-item\n          v-if=\"formData.proxyType === 'http' || formData.proxyType === 'https'\"\n          label=\"自定义域名\"\n        >\n          <a-input\n            v-model:value=\"formData.customDomains\"\n            placeholder=\"多个域名用逗号分隔\"\n          />\n        </a-form-item>\n        <a-form-item label=\"显示名称\" required>\n          <a-input v-model:value=\"formData.name\" placeholder=\"便于识别的名称\" />\n        </a-form-item>\n        <a-form-item label=\"备注\">\n          <a-textarea\n            v-model:value=\"formData.comment\"\n            placeholder=\"备注信息\"\n            :rows=\"3\"\n          />\n        </a-form-item>\n        <a-form-item label=\"有效期\">\n          <a-radio-group v-model:value=\"expiredType\">\n            <a-radio value=\"permanent\">永久有效</a-radio>\n            <a-radio value=\"custom\">自定义</a-radio>\n          </a-radio-group>\n          <a-date-picker\n            v-if=\"expiredType === 'custom'\"\n            v-model:value=\"expiredDate\"\n            show-time\n            format=\"YYYY-MM-DD HH:mm:ss\"\n            style=\"width: 100%; margin-top: 8px\"\n          />\n        </a-form-item>\n        <a-form-item label=\"启用状态\">\n          <a-switch v-model:checked=\"formData.enabled\" />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script>\nimport { defineComponent, ref, reactive, onMounted } from 'vue'\nimport { message } from 'ant-design-vue'\nimport { PlusOutlined } from '@ant-design/icons-vue'\nimport portBindingApi from '@/api/portBinding'\nimport machineAliasApi from '@/api/machineAlias'\nimport dayjs from 'dayjs'\n\nexport default defineComponent({\n  name: 'PortBindingList',\n  components: {\n    PlusOutlined\n  },\n  setup() {\n    const loading = ref(false)\n    const dataSource = ref([])\n    const modalVisible = ref(false)\n    const isEdit = ref(false)\n    const expiredType = ref('permanent')\n    const expiredDate = ref(null)\n    const machineAliasMap = ref({})\n\n    const filters = reactive({\n      machineCode: '',\n      proxyType: undefined,\n      enabled: undefined\n    })\n\n    const pagination = reactive({\n      current: 1,\n      pageSize: 20,\n      total: 0,\n      showSizeChanger: true,\n      showTotal: (total) => `共 ${total} 条`\n    })\n\n    const formData = reactive({\n      machineCode: '',\n      proxyName: '',\n      proxyType: 'tcp',\n      localIp: '127.0.0.1',\n      localPort: 8080,\n      remotePort: 6000,\n      customDomains: '',\n      name: '',\n      comment: '',\n      enabled: true,\n      expiredAt: 0\n    })\n\n    const columns = [\n      {\n        title: '机器码',\n        key: 'machineCode',\n        width: 150\n      },\n      {\n        title: '代理信息',\n        key: 'proxyInfo',\n        width: 200\n      },\n      {\n        title: '类型',\n        key: 'type',\n        width: 80\n      },\n      {\n        title: '本地地址',\n        key: 'localAddress',\n        width: 150\n      },\n      {\n        title: '远端端口',\n        key: 'remotePort',\n        width: 100\n      },\n      {\n        title: '状态',\n        key: 'enabled',\n        width: 80\n      },\n      {\n        title: '有效期',\n        key: 'expiredAt',\n        width: 120\n      },\n      {\n        title: '操作',\n        key: 'action',\n        width: 150\n      }\n    ]\n\n    const loadData = async () => {\n      loading.value = true\n      try {\n        const params = {\n          page: pagination.current,\n          pageSize: pagination.pageSize,\n          ...filters\n        }\n        const response = await portBindingApi.list(params)\n        if (response.code === 200) {\n          dataSource.value = response.data || []\n          pagination.total = response.total\n        }\n      } catch (error) {\n        message.error('加载数据失败：' + error.message)\n      } finally {\n        loading.value = false\n      }\n    }\n\n    const handleTableChange = (pag) => {\n      pagination.current = pag.current\n      pagination.pageSize = pag.pageSize\n      loadData()\n    }\n\n    const resetFilters = () => {\n      filters.machineCode = ''\n      filters.proxyType = undefined\n      filters.enabled = undefined\n      pagination.current = 1\n      loadData()\n    }\n\n    const resetForm = () => {\n      formData.machineCode = ''\n      formData.proxyName = ''\n      formData.proxyType = 'tcp'\n      formData.localIp = '127.0.0.1'\n      formData.localPort = 8080\n      formData.remotePort = 6000\n      formData.customDomains = ''\n      formData.name = ''\n      formData.comment = ''\n      formData.enabled = true\n      formData.expiredAt = 0\n      expiredType.value = 'permanent'\n      expiredDate.value = null\n    }\n\n    const showCreateModal = () => {\n      isEdit.value = false\n      resetForm()\n      modalVisible.value = true\n    }\n\n    const showEditModal = (record) => {\n      isEdit.value = true\n      Object.assign(formData, {\n        id: record.id,\n        machineCode: record.machineCode,\n        proxyName: record.proxyName,\n        proxyType: record.proxyType,\n        localIp: record.localIp,\n        localPort: record.localPort,\n        remotePort: record.remotePort,\n        customDomains: record.customDomains || '',\n        name: record.name,\n        comment: record.comment || '',\n        enabled: record.enabled,\n        expiredAt: record.expiredAt\n      })\n\n      if (record.expiredAt > 0) {\n        expiredType.value = 'custom'\n        expiredDate.value = dayjs.unix(record.expiredAt)\n      } else {\n        expiredType.value = 'permanent'\n        expiredDate.value = null\n      }\n\n      modalVisible.value = true\n    }\n\n    const handleSubmit = async () => {\n      // 验证必填字段\n      if (!formData.machineCode || !formData.proxyName || !formData.name ||\n          !formData.localIp || !formData.localPort || !formData.remotePort) {\n        message.warning('请填写所有必填字段')\n        return\n      }\n\n      // 处理有效期\n      if (expiredType.value === 'custom' && expiredDate.value) {\n        formData.expiredAt = expiredDate.value.unix()\n      } else {\n        formData.expiredAt = 0\n      }\n\n      loading.value = true\n      try {\n        if (isEdit.value) {\n          const response = await portBindingApi.update(formData.id, formData)\n          if (response.code === 200) {\n            message.success('更新成功')\n            modalVisible.value = false\n            loadData()\n          } else {\n            message.error(response.msg || '更新失败')\n          }\n        } else {\n          const response = await portBindingApi.create(formData)\n          if (response.code === 200) {\n            message.success('创建成功')\n            modalVisible.value = false\n            loadData()\n          } else {\n            message.error(response.msg || '创建失败')\n          }\n        }\n      } catch (error) {\n        message.error('操作失败：' + error.message)\n      } finally {\n        loading.value = false\n      }\n    }\n\n    const handleCancel = () => {\n      modalVisible.value = false\n      resetForm()\n    }\n\n    const toggleEnabled = async (record, checked) => {\n      try {\n        const response = await portBindingApi.toggle(record.id, checked)\n        if (response.code === 200) {\n          message.success(checked ? '已启用' : '已禁用')\n          loadData()\n        } else {\n          message.error(response.msg || '操作失败')\n          record.enabled = !checked // 回滚\n        }\n      } catch (error) {\n        message.error('操作失败：' + error.message)\n        record.enabled = !checked // 回滚\n      }\n    }\n\n    const deleteBinding = async (id) => {\n      try {\n        const response = await portBindingApi.delete(id)\n        if (response.code === 200) {\n          message.success('删除成功')\n          loadData()\n        } else {\n          message.error(response.msg || '删除失败')\n        }\n      } catch (error) {\n        message.error('删除失败：' + error.message)\n      }\n    }\n\n    const getProxyTypeColor = (type) => {\n      const colors = {\n        tcp: 'blue',\n        udp: 'cyan',\n        http: 'green',\n        https: 'purple',\n        stcp: 'orange',\n        sudp: 'geekblue',\n        xtcp: 'magenta'\n      }\n      return colors[type] || 'default'\n    }\n\n    const formatDate = (timestamp) => {\n      return dayjs.unix(timestamp).format('YYYY-MM-DD HH:mm')\n    }\n\n    const loadMachineAliases = async () => {\n      try {\n        const aliases = await machineAliasApi.getList()\n        const map = {}\n        aliases.forEach(alias => {\n          map[alias.machineCode] = alias.alias\n        })\n        machineAliasMap.value = map\n      } catch (error) {\n        console.error('加载机器码别名失败:', error)\n      }\n    }\n\n    onMounted(() => {\n      loadMachineAliases()\n      loadData()\n    })\n\n    return {\n      loading,\n      dataSource,\n      columns,\n      pagination,\n      filters,\n      modalVisible,\n      isEdit,\n      formData,\n      expiredType,\n      expiredDate,\n      machineAliasMap,\n      loadData,\n      handleTableChange,\n      resetFilters,\n      showCreateModal,\n      showEditModal,\n      handleSubmit,\n      handleCancel,\n      toggleEnabled,\n      deleteBinding,\n      getProxyTypeColor,\n      formatDate\n    }\n  }\n})\n</script>\n\n<style scoped>\n.port-bindings-container {\n  padding: 20px;\n}\n\n.page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 20px;\n}\n\n.page-header h2 {\n  margin: 0;\n}\n\n.filters {\n  margin-bottom: 16px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 3579
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ PortBindingList)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-bindings/PortBindingList.vue?vue&type=template&id=2dcb8157&scoped=true
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

var _hoisted_1 = {
  "class": "port-bindings-container"
};
var _hoisted_2 = {
  "class": "page-header"
};
var _hoisted_3 = {
  "class": "filters"
};
var _hoisted_4 = {
  key: 0
};
var _hoisted_5 = {
  key: 0,
  style: {
    "font-weight": "500"
  }
};
var _hoisted_6 = {
  key: 1
};
var _hoisted_7 = {
  style: {
    "color": "#666",
    "font-size": "12px"
  }
};
var _hoisted_8 = {
  key: 0
};
var _hoisted_9 = {
  key: 1
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_PlusOutlined = (0,vue_esm_bundler/* resolveComponent */.g2)("PlusOutlined");
  var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
  var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
  var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
  var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
  var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
  var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
  var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
  var _component_a_popconfirm = (0,vue_esm_bundler/* resolveComponent */.g2)("a-popconfirm");
  var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
  var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
  var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
  var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
  var _component_a_radio = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio");
  var _component_a_radio_group = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio-group");
  var _component_a_date_picker = (0,vue_esm_bundler/* resolveComponent */.g2)("a-date-picker");
  var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
  var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
  return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [_cache[17] || (_cache[17] = (0,vue_esm_bundler/* createElementVNode */.Lk)("h2", null, "长期端口管理", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
    type: "primary",
    onClick: _ctx.showCreateModal
  }, {
    icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_PlusOutlined)];
    }),
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [_cache[16] || (_cache[16] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增绑定 ", -1 /* CACHED */))];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["onClick"])]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 筛选器 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
        value: _ctx.filters.machineCode,
        "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
          return _ctx.filters.machineCode = $event;
        }),
        placeholder: "机器码",
        style: {
          "width": "200px"
        },
        onChange: _ctx.loadData
      }, null, 8 /* PROPS */, ["value", "onChange"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
        value: _ctx.filters.proxyType,
        "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
          return _ctx.filters.proxyType = $event;
        }),
        placeholder: "代理类型",
        style: {
          "width": "150px"
        },
        allowClear: "",
        onChange: _ctx.loadData
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "tcp"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "udp"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "http"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "https"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "stcp"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[22] || (_cache[22] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "sudp"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)("SUDP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: "xtcp"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[24] || (_cache[24] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["value", "onChange"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
        value: _ctx.filters.enabled,
        "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
          return _ctx.filters.enabled = $event;
        }),
        placeholder: "状态",
        style: {
          "width": "120px"
        },
        allowClear: "",
        onChange: _ctx.loadData
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: true
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[25] || (_cache[25] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已启用", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
            value: false
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[26] || (_cache[26] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已禁用", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["value", "onChange"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        onClick: _ctx.resetFilters
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return _toConsumableArray(_cache[27] || (_cache[27] = [(0,vue_esm_bundler/* createTextVNode */.eW)("重置", -1 /* CACHED */)]));
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["onClick"])];
    }),
    _: 1 /* STABLE */
  })]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 数据表格 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
    columns: _ctx.columns,
    "data-source": _ctx.dataSource,
    loading: _ctx.loading,
    pagination: _ctx.pagination,
    onChange: _ctx.handleTableChange,
    rowKey: "id"
  }, {
    bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref) {
      var column = _ref.column,
        record = _ref.record;
      return [column.key === 'machineCode' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_4, [_ctx.machineAliasMap[record.machineCode] ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(_ctx.machineAliasMap[record.machineCode]), 1 /* TEXT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        style: (0,vue_esm_bundler/* normalizeStyle */.Tr)({
          color: _ctx.machineAliasMap[record.machineCode] ? '#999' : '',
          fontSize: _ctx.machineAliasMap[record.machineCode] ? '12px' : ''
        })
      }, (0,vue_esm_bundler/* toDisplayString */.v_)(record.machineCode), 5 /* TEXT, STYLE */)])) : column.key === 'proxyInfo' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_6, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", null, [(0,vue_esm_bundler/* createElementVNode */.Lk)("strong", null, (0,vue_esm_bundler/* toDisplayString */.v_)(record.name), 1 /* TEXT */)]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, (0,vue_esm_bundler/* toDisplayString */.v_)(record.proxyName), 1 /* TEXT */)])) : column.key === 'type' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
        key: 2,
        color: _ctx.getProxyTypeColor(record.proxyType)
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.proxyType.toUpperCase()), 1 /* TEXT */)];
        }),
        _: 2 /* DYNAMIC */
      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'localAddress' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
        key: 3
      }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.localIp) + ":" + (0,vue_esm_bundler/* toDisplayString */.v_)(record.localPort), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'remotePort' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
        key: 4,
        color: "blue"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.remotePort), 1 /* TEXT */)];
        }),
        _: 2 /* DYNAMIC */
      }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'enabled' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_switch, {
        key: 5,
        checked: record.enabled,
        "onUpdate:checked": function onUpdateChecked($event) {
          return record.enabled = $event;
        },
        onChange: function onChange(checked) {
          return _ctx.toggleEnabled(record, checked);
        }
      }, null, 8 /* PROPS */, ["checked", "onUpdate:checked", "onChange"])) : column.key === 'expiredAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
        key: 6
      }, [record.expiredAt === 0 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_8, "永久")) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_9, (0,vue_esm_bundler/* toDisplayString */.v_)(_ctx.formatDate(record.expiredAt)), 1 /* TEXT */))], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
        key: 7
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "link",
            size: "small",
            onClick: function onClick($event) {
              return _ctx.showEditModal(record);
            }
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[28] || (_cache[28] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["onClick"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_popconfirm, {
            title: "确定删除此绑定吗？",
            onConfirm: function onConfirm($event) {
              return _ctx.deleteBinding(record.id);
            }
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "link",
                size: "small",
                danger: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[29] || (_cache[29] = [(0,vue_esm_bundler/* createTextVNode */.eW)("删除", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["onConfirm"])];
        }),
        _: 2 /* DYNAMIC */
      }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["columns", "data-source", "loading", "pagination", "onChange"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 创建/编辑弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
    open: _ctx.modalVisible,
    "onUpdate:open": _cache[15] || (_cache[15] = function ($event) {
      return _ctx.modalVisible = $event;
    }),
    title: _ctx.isEdit ? '编辑端口绑定' : '新增端口绑定',
    width: "600px",
    onOk: _ctx.handleSubmit,
    onCancel: _ctx.handleCancel
  }, {
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
        model: _ctx.formData,
        "label-col": {
          span: 6
        },
        "wrapper-col": {
          span: 16
        }
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "机器码",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: _ctx.formData.machineCode,
                "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                  return _ctx.formData.machineCode = $event;
                }),
                placeholder: "请输入机器码",
                disabled: _ctx.isEdit
              }, null, 8 /* PROPS */, ["value", "disabled"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "代理名称",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: _ctx.formData.proxyName,
                "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                  return _ctx.formData.proxyName = $event;
                }),
                placeholder: "全局唯一标识",
                disabled: _ctx.isEdit
              }, null, 8 /* PROPS */, ["value", "disabled"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "代理类型",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                value: _ctx.formData.proxyType,
                "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                  return _ctx.formData.proxyType = $event;
                }),
                placeholder: "选择类型"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "tcp"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[30] || (_cache[30] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "udp"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[31] || (_cache[31] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "http"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[32] || (_cache[32] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "https"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[33] || (_cache[33] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "stcp"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[34] || (_cache[34] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "sudp"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[35] || (_cache[35] = [(0,vue_esm_bundler/* createTextVNode */.eW)("SUDP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                    value: "xtcp"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[36] || (_cache[36] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "本地IP",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: _ctx.formData.localIp,
                "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                  return _ctx.formData.localIp = $event;
                }),
                placeholder: "127.0.0.1"
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "本地端口",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                value: _ctx.formData.localPort,
                "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                  return _ctx.formData.localPort = $event;
                }),
                min: 1,
                max: 65535,
                style: {
                  "width": "100%"
                }
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "远端端口",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                value: _ctx.formData.remotePort,
                "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                  return _ctx.formData.remotePort = $event;
                }),
                min: 1,
                max: 65535,
                style: {
                  "width": "100%"
                }
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), _ctx.formData.proxyType === 'http' || _ctx.formData.proxyType === 'https' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_form_item, {
            key: 0,
            label: "自定义域名"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: _ctx.formData.customDomains,
                "onUpdate:value": _cache[9] || (_cache[9] = function ($event) {
                  return _ctx.formData.customDomains = $event;
                }),
                placeholder: "多个域名用逗号分隔"
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "显示名称",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: _ctx.formData.name,
                "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
                  return _ctx.formData.name = $event;
                }),
                placeholder: "便于识别的名称"
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "备注"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                value: _ctx.formData.comment,
                "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
                  return _ctx.formData.comment = $event;
                }),
                placeholder: "备注信息",
                rows: 3
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "有效期"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_group, {
                value: _ctx.expiredType,
                "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
                  return _ctx.expiredType = $event;
                })
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                    value: "permanent"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[37] || (_cache[37] = [(0,vue_esm_bundler/* createTextVNode */.eW)("永久有效", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                    value: "custom"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[38] || (_cache[38] = [(0,vue_esm_bundler/* createTextVNode */.eW)("自定义", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["value"]), _ctx.expiredType === 'custom' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_date_picker, {
                key: 0,
                value: _ctx.expiredDate,
                "onUpdate:value": _cache[13] || (_cache[13] = function ($event) {
                  return _ctx.expiredDate = $event;
                }),
                "show-time": "",
                format: "YYYY-MM-DD HH:mm:ss",
                style: {
                  "width": "100%",
                  "margin-top": "8px"
                }
              }, null, 8 /* PROPS */, ["value"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "启用状态"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                checked: _ctx.formData.enabled,
                "onUpdate:checked": _cache[14] || (_cache[14] = function ($event) {
                  return _ctx.formData.enabled = $event;
                })
              }, null, 8 /* PROPS */, ["checked"])];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["model"])];
    }),
    _: 1 /* STABLE */
  }, 8 /* PROPS */, ["open", "title", "onOk", "onCancel"])]);
}
;// ./src/pages/port-bindings/PortBindingList.vue?vue&type=template&id=2dcb8157&scoped=true

// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/api/portBinding.js
var portBinding = __webpack_require__(7466);
// EXTERNAL MODULE: ./src/api/machineAlias.js
var machineAlias = __webpack_require__(9335);
// EXTERNAL MODULE: ./node_modules/dayjs/dayjs.min.js
var dayjs_min = __webpack_require__(4353);
var dayjs_min_default = /*#__PURE__*/__webpack_require__.n(dayjs_min);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-bindings/PortBindingList.vue?vue&type=script&lang=js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }






/* harmony default export */ const PortBindingListvue_type_script_lang_js = ((0,vue_esm_bundler/* defineComponent */.pM)({
  name: 'PortBindingList',
  components: {
    PlusOutlined: PlusOutlined/* default */.A
  },
  setup: function setup() {
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var dataSource = (0,vue_esm_bundler/* ref */.KR)([]);
    var modalVisible = (0,vue_esm_bundler/* ref */.KR)(false);
    var isEdit = (0,vue_esm_bundler/* ref */.KR)(false);
    var expiredType = (0,vue_esm_bundler/* ref */.KR)('permanent');
    var expiredDate = (0,vue_esm_bundler/* ref */.KR)(null);
    var machineAliasMap = (0,vue_esm_bundler/* ref */.KR)({});
    var filters = (0,vue_esm_bundler/* reactive */.Kh)({
      machineCode: '',
      proxyType: undefined,
      enabled: undefined
    });
    var pagination = (0,vue_esm_bundler/* reactive */.Kh)({
      current: 1,
      pageSize: 20,
      total: 0,
      showSizeChanger: true,
      showTotal: function showTotal(total) {
        return "\u5171 ".concat(total, " \u6761");
      }
    });
    var formData = (0,vue_esm_bundler/* reactive */.Kh)({
      machineCode: '',
      proxyName: '',
      proxyType: 'tcp',
      localIp: '127.0.0.1',
      localPort: 8080,
      remotePort: 6000,
      customDomains: '',
      name: '',
      comment: '',
      enabled: true,
      expiredAt: 0
    });
    var columns = [{
      title: '机器码',
      key: 'machineCode',
      width: 150
    }, {
      title: '代理信息',
      key: 'proxyInfo',
      width: 200
    }, {
      title: '类型',
      key: 'type',
      width: 80
    }, {
      title: '本地地址',
      key: 'localAddress',
      width: 150
    }, {
      title: '远端端口',
      key: 'remotePort',
      width: 100
    }, {
      title: '状态',
      key: 'enabled',
      width: 80
    }, {
      title: '有效期',
      key: 'expiredAt',
      width: 120
    }, {
      title: '操作',
      key: 'action',
      width: 150
    }];
    var loadData = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var params, response, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              params = _objectSpread({
                page: pagination.current,
                pageSize: pagination.pageSize
              }, filters);
              _context.n = 2;
              return portBinding/* default */.A.list(params);
            case 2:
              response = _context.v;
              if (response.code === 200) {
                dataSource.value = response.data || [];
                pagination.total = response.total;
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error('加载数据失败：' + _t.message);
            case 4:
              _context.p = 4;
              loading.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function loadData() {
        return _ref.apply(this, arguments);
      };
    }();
    var handleTableChange = function handleTableChange(pag) {
      pagination.current = pag.current;
      pagination.pageSize = pag.pageSize;
      loadData();
    };
    var resetFilters = function resetFilters() {
      filters.machineCode = '';
      filters.proxyType = undefined;
      filters.enabled = undefined;
      pagination.current = 1;
      loadData();
    };
    var resetForm = function resetForm() {
      formData.machineCode = '';
      formData.proxyName = '';
      formData.proxyType = 'tcp';
      formData.localIp = '127.0.0.1';
      formData.localPort = 8080;
      formData.remotePort = 6000;
      formData.customDomains = '';
      formData.name = '';
      formData.comment = '';
      formData.enabled = true;
      formData.expiredAt = 0;
      expiredType.value = 'permanent';
      expiredDate.value = null;
    };
    var showCreateModal = function showCreateModal() {
      isEdit.value = false;
      resetForm();
      modalVisible.value = true;
    };
    var showEditModal = function showEditModal(record) {
      isEdit.value = true;
      Object.assign(formData, {
        id: record.id,
        machineCode: record.machineCode,
        proxyName: record.proxyName,
        proxyType: record.proxyType,
        localIp: record.localIp,
        localPort: record.localPort,
        remotePort: record.remotePort,
        customDomains: record.customDomains || '',
        name: record.name,
        comment: record.comment || '',
        enabled: record.enabled,
        expiredAt: record.expiredAt
      });
      if (record.expiredAt > 0) {
        expiredType.value = 'custom';
        expiredDate.value = dayjs_min_default().unix(record.expiredAt);
      } else {
        expiredType.value = 'permanent';
        expiredDate.value = null;
      }
      modalVisible.value = true;
    };
    var handleSubmit = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var response, _response, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (!(!formData.machineCode || !formData.proxyName || !formData.name || !formData.localIp || !formData.localPort || !formData.remotePort)) {
                _context2.n = 1;
                break;
              }
              message/* default */.Ay.warning('请填写所有必填字段');
              return _context2.a(2);
            case 1:
              // 处理有效期
              if (expiredType.value === 'custom' && expiredDate.value) {
                formData.expiredAt = expiredDate.value.unix();
              } else {
                formData.expiredAt = 0;
              }
              loading.value = true;
              _context2.p = 2;
              if (!isEdit.value) {
                _context2.n = 4;
                break;
              }
              _context2.n = 3;
              return portBinding/* default */.A.update(formData.id, formData);
            case 3:
              response = _context2.v;
              if (response.code === 200) {
                message/* default */.Ay.success('更新成功');
                modalVisible.value = false;
                loadData();
              } else {
                message/* default */.Ay.error(response.msg || '更新失败');
              }
              _context2.n = 6;
              break;
            case 4:
              _context2.n = 5;
              return portBinding/* default */.A.create(formData);
            case 5:
              _response = _context2.v;
              if (_response.code === 200) {
                message/* default */.Ay.success('创建成功');
                modalVisible.value = false;
                loadData();
              } else {
                message/* default */.Ay.error(_response.msg || '创建失败');
              }
            case 6:
              _context2.n = 8;
              break;
            case 7:
              _context2.p = 7;
              _t2 = _context2.v;
              message/* default */.Ay.error('操作失败：' + _t2.message);
            case 8:
              _context2.p = 8;
              loading.value = false;
              return _context2.f(8);
            case 9:
              return _context2.a(2);
          }
        }, _callee2, null, [[2, 7, 8, 9]]);
      }));
      return function handleSubmit() {
        return _ref2.apply(this, arguments);
      };
    }();
    var handleCancel = function handleCancel() {
      modalVisible.value = false;
      resetForm();
    };
    var toggleEnabled = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(record, checked) {
        var response, _t3;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              _context3.p = 0;
              _context3.n = 1;
              return portBinding/* default */.A.toggle(record.id, checked);
            case 1:
              response = _context3.v;
              if (response.code === 200) {
                message/* default */.Ay.success(checked ? '已启用' : '已禁用');
                loadData();
              } else {
                message/* default */.Ay.error(response.msg || '操作失败');
                record.enabled = !checked; // 回滚
              }
              _context3.n = 3;
              break;
            case 2:
              _context3.p = 2;
              _t3 = _context3.v;
              message/* default */.Ay.error('操作失败：' + _t3.message);
              record.enabled = !checked; // 回滚
            case 3:
              return _context3.a(2);
          }
        }, _callee3, null, [[0, 2]]);
      }));
      return function toggleEnabled(_x, _x2) {
        return _ref3.apply(this, arguments);
      };
    }();
    var deleteBinding = /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id) {
        var response, _t4;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              _context4.p = 0;
              _context4.n = 1;
              return portBinding/* default */.A["delete"](id);
            case 1:
              response = _context4.v;
              if (response.code === 200) {
                message/* default */.Ay.success('删除成功');
                loadData();
              } else {
                message/* default */.Ay.error(response.msg || '删除失败');
              }
              _context4.n = 3;
              break;
            case 2:
              _context4.p = 2;
              _t4 = _context4.v;
              message/* default */.Ay.error('删除失败：' + _t4.message);
            case 3:
              return _context4.a(2);
          }
        }, _callee4, null, [[0, 2]]);
      }));
      return function deleteBinding(_x3) {
        return _ref4.apply(this, arguments);
      };
    }();
    var getProxyTypeColor = function getProxyTypeColor(type) {
      var colors = {
        tcp: 'blue',
        udp: 'cyan',
        http: 'green',
        https: 'purple',
        stcp: 'orange',
        sudp: 'geekblue',
        xtcp: 'magenta'
      };
      return colors[type] || 'default';
    };
    var formatDate = function formatDate(timestamp) {
      return dayjs_min_default().unix(timestamp).format('YYYY-MM-DD HH:mm');
    };
    var loadMachineAliases = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var aliases, map, _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              _context5.p = 0;
              _context5.n = 1;
              return machineAlias/* default */.Ay.getList();
            case 1:
              aliases = _context5.v;
              map = {};
              aliases.forEach(function (alias) {
                map[alias.machineCode] = alias.alias;
              });
              machineAliasMap.value = map;
              _context5.n = 3;
              break;
            case 2:
              _context5.p = 2;
              _t5 = _context5.v;
              console.error('加载机器码别名失败:', _t5);
            case 3:
              return _context5.a(2);
          }
        }, _callee5, null, [[0, 2]]);
      }));
      return function loadMachineAliases() {
        return _ref5.apply(this, arguments);
      };
    }();
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      loadMachineAliases();
      loadData();
    });
    return {
      loading: loading,
      dataSource: dataSource,
      columns: columns,
      pagination: pagination,
      filters: filters,
      modalVisible: modalVisible,
      isEdit: isEdit,
      formData: formData,
      expiredType: expiredType,
      expiredDate: expiredDate,
      machineAliasMap: machineAliasMap,
      loadData: loadData,
      handleTableChange: handleTableChange,
      resetFilters: resetFilters,
      showCreateModal: showCreateModal,
      showEditModal: showEditModal,
      handleSubmit: handleSubmit,
      handleCancel: handleCancel,
      toggleEnabled: toggleEnabled,
      deleteBinding: deleteBinding,
      getProxyTypeColor: getProxyTypeColor,
      formatDate: formatDate
    };
  }
}));
;// ./src/pages/port-bindings/PortBindingList.vue?vue&type=script&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-bindings/PortBindingList.vue?vue&type=style&index=0&id=2dcb8157&scoped=true&lang=css
var PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css = __webpack_require__(227);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/port-bindings/PortBindingList.vue?vue&type=style&index=0&id=2dcb8157&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const port_bindings_PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css = (PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css/* default */.A && PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css/* default */.A.locals ? PortBindingListvue_type_style_index_0_id_2dcb8157_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/port-bindings/PortBindingList.vue?vue&type=style&index=0&id=2dcb8157&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/port-bindings/PortBindingList.vue




;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(PortBindingListvue_type_script_lang_js, [['render',render],['__scopeId',"data-v-2dcb8157"]])

/* harmony default export */ const PortBindingList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=579.chunk.js.map