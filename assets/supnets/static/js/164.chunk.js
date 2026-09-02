"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[164],{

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

/***/ 8329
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
.machine-alias-list-page[data-v-23f0f602] {
  width: 100%;
}
.page-header-section[data-v-23f0f602] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}
.header-content[data-v-23f0f602] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-23f0f602] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-title[data-v-23f0f602] {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.2;
  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.page-subtitle[data-v-23f0f602] {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}
.header-right[data-v-23f0f602] {
  display: flex;
  align-items: center;
}
.btn-primary {
&[data-v-23f0f602] {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-23f0f602]:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
}
.stats-cards[data-v-23f0f602] {
  margin-bottom: 24px;
}
.stat-small-card {
&[data-v-23f0f602] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-23f0f602]:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}
}
.stat-small-content[data-v-23f0f602] {
  display: flex;
  gap: 16px;
  align-items: center;
}
.stat-small-icon[data-v-23f0f602] {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-small-info[data-v-23f0f602] {
  flex: 1;
}
.stat-small-value[data-v-23f0f602] {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.2;
}
.stat-small-title[data-v-23f0f602] {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}
.table-card {
&[data-v-23f0f602] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  }
.ant-card-body[data-v-23f0f602] {
    padding: 24px;
}
}
@media (max-width: 768px) {
.page-header-section[data-v-23f0f602] {
    padding: 24px 20px;
}
.page-title[data-v-23f0f602] {
    font-size: 22px;
}
.header-content[data-v-23f0f602] {
    flex-direction: column;
    align-items: stretch;
}
.header-right[data-v-23f0f602] {
    flex-direction: column;
}
}
`, "",{"version":3,"sources":["webpack://./src/pages/machine-aliases/MachineAliasList.vue","<no source>"],"names":[],"mappings":";AAsVA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,4BAA4B;EAC5B,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,mBAAmB;AACrB;AAEA;ACvYA;EDwYE,mCAAmC;EACnC,YAAY;EACZ,4BAA4B;EAC5B,wCAAA;EA1VA;AA4VA;IACE,2BAA2B;IAC3B,4BAA4B;AAC9B;AACF;AAEA;EACE,mBAAmB;AACrB;AAEA;ACvZA;EDwZE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAA;EA3VA;AA6VA;IACE,4BAA4B;IAC5B,2BAA2B;AAC7B;AACF;AAEA;EACE,aAAa;EACb,SAAS;EACT,mBAAmB;AACrB;AAEA;EACE,WAAW;EACX,YAAY;EACZ,mBAAmB;EACnB,aAAa;EACb,mBAAmB;EACnB,uBAAuB;AACzB;AAEA;EACE,OAAO;AACT;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,kBAAkB;EAClB,gBAAgB;AAClB;AAEA;EACE,eAAe;EACf,4BAA4B;EAC5B,gBAAgB;AAClB;AAEA;ACpcA;EDqcE,mBAAmB;EACnB,qCAAqC;EACrC,4BAAA;EAhWA;AAkWA;IACE,aAAa;AACf;AACF;AAEA;AACE;IACE,kBAAkB;AACpB;AAEA;IACE,eAAe;AACjB;AAEA;IACE,sBAAsB;IACtB,oBAAoB;AACtB;AAEA;IACE,sBAAsB;AACxB;AACF","sourcesContent":["<template>\n  <div class=\"machine-alias-list-page\">\n    <!-- 页面标题 -->\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">机器码别名管理</h1>\n          <p class=\"page-subtitle\">管理所有客户端机器码的别名和描述</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-input-search\n              v-model:value=\"searchText\"\n              placeholder=\"搜索机器码或别名\"\n              style=\"width: 280px\"\n              @search=\"handleSearch\"\n            />\n            <a-button type=\"primary\" @click=\"refreshData\" class=\"btn-primary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button type=\"primary\" @click=\"showCreateModal\" class=\"btn-primary\">\n              <template #icon><PlusOutlined /></template>\n              新增别名\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <!-- 表格 -->\n    <a-card class=\"table-card\" :bordered=\"false\">\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"filteredMachineAliases\"\n        :pagination=\"pagination\"\n        :loading=\"loading\"\n        row-key=\"id\"\n        @change=\"handleTableChange\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'machineCode'\">\n            <a-tooltip :title=\"record.machineCode\">\n              <span style=\"font-family: monospace; font-size: 12px;\">\n                {{ record.machineCode.length > 20 ? record.machineCode.substring(0, 20) + '...' : record.machineCode }}\n              </span>\n            </a-tooltip>\n          </template>\n          <template v-else-if=\"column.key === 'description'\">\n            <a-tooltip :title=\"record.description\">\n              <span style=\"max-width: 200px; display: inline-block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\">\n                {{ record.description || '-' }}\n              </span>\n            </a-tooltip>\n          </template>\n          <template v-else-if=\"column.key === 'createdAt'\">\n            {{ formatDate(record.createdAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'updatedAt'\">\n            {{ formatDate(record.updatedAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button type=\"link\" size=\"small\" @click=\"editMachineAlias(record)\">\n                编辑\n              </a-button>\n              <a-button type=\"link\" size=\"small\" danger @click=\"deleteMachineAlias(record)\">\n                删除\n              </a-button>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 新增/编辑机器码别名模态框 -->\n    <a-modal\n      v-model:open=\"aliasModalVisible\"\n      :title=\"editingAlias ? '编辑机器码别名' : '新增机器码别名'\"\n      ok-text=\"保存\"\n      cancel-text=\"取消\"\n      @ok=\"saveMachineAlias\"\n      width=\"500px\"\n    >\n      <a-form\n        ref=\"aliasFormRef\"\n        :model=\"aliasForm\"\n        layout=\"vertical\"\n      >\n        <a-form-item label=\"机器码\" name=\"machineCode\">\n          <a-input\n            v-model:value=\"aliasForm.machineCode\"\n            placeholder=\"请输入机器码\"\n            :disabled=\"editingAlias\"\n            maxlength=\"100\"\n            show-count\n          />\n        </a-form-item>\n        <a-form-item label=\"别名\" name=\"alias\">\n          <a-input\n            v-model:value=\"aliasForm.alias\"\n            placeholder=\"请输入别名\"\n            maxlength=\"50\"\n            show-count\n          />\n        </a-form-item>\n        <a-form-item label=\"描述\" name=\"description\">\n          <a-textarea\n            v-model:value=\"aliasForm.description\"\n            placeholder=\"请输入描述\"\n            maxlength=\"200\"\n            show-count\n            :rows=\"3\"\n          />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, computed, onMounted, onUnmounted } from 'vue';\nimport { message, Modal } from 'ant-design-vue';\nimport {\n  ReloadOutlined,\n  PlusOutlined\n} from '@ant-design/icons-vue';\nimport { machineAliasApi } from '@/api/machineAlias';\n\n// 搜索文本\nconst searchText = ref('');\n\n// 加载状态\nconst loading = ref(false);\n\n// 别名数据\nconst machineAliases = ref([]);\n\n// 表格列\nconst columns = [\n  {\n    title: '机器码',\n    key: 'machineCode',\n    width: 250,\n    ellipsis: true\n  },\n  {\n    title: '别名',\n    dataIndex: 'alias',\n    key: 'alias',\n    width: 150\n  },\n  {\n    title: '描述',\n    key: 'description',\n    width: 200,\n    ellipsis: true\n  },\n  {\n    title: '创建时间',\n    dataIndex: 'createdAt',\n    key: 'createdAt',\n    width: 150\n  },\n  {\n    title: '更新时间',\n    dataIndex: 'updatedAt',\n    key: 'updatedAt',\n    width: 150\n  },\n  {\n    title: '操作',\n    key: 'action',\n    width: 120,\n    fixed: 'right'\n  }\n];\n\n// 分页\nconst pagination = ref({\n  current: 1,\n  pageSize: 10,\n  total: 0,\n  showSizeChanger: true,\n  showQuickJumper: true,\n  showTotal: (total) => `共 ${total} 条记录`\n});\n\n// 模态框状态\nconst aliasModalVisible = ref(false);\nconst editingAlias = ref(null);\nconst aliasFormRef = ref(null);\nconst aliasForm = ref({\n  id: '',\n  machineCode: '',\n  alias: '',\n  description: '',\n});\n\n// 过滤后的机器码别名\nconst filteredMachineAliases = computed(() => {\n  if (!searchText.value) {\n    return machineAliases.value;\n  }\n  const search = searchText.value.toLowerCase();\n  return machineAliases.value.filter(\n    a => a.machineCode.toLowerCase().includes(search) || a.alias.toLowerCase().includes(search)\n  );\n});\n\n// 日期格式化\nconst formatDate = (timestamp) => {\n  if (!timestamp) return '-';\n  const date = new Date(timestamp);\n  return date.toLocaleString('zh-CN');\n};\n\n// 加载数据\nconst refreshData = async () => {\n  loading.value = true;\n  try {\n    const data = await machineAliasApi.getList();\n    machineAliases.value = data;\n    pagination.value.total = data.length;\n  } catch (error) {\n    message.error('加载数据失败');\n    console.error(error);\n  } finally {\n    loading.value = false;\n  }\n};\n\n// 搜索\nconst handleSearch = () => {\n  pagination.value.current = 1;\n};\n\n// 表格变化\nconst handleTableChange = (page) => {\n  pagination.value.current = page.current;\n  pagination.value.pageSize = page.pageSize;\n};\n\n// 显示新增模态框\nconst showCreateModal = () => {\n  editingAlias.value = null;\n  aliasForm.value = {\n    id: '',\n    machineCode: '',\n    alias: '',\n    description: '',\n  };\n  aliasModalVisible.value = true;\n};\n\n// 编辑机器码别名\nconst editMachineAlias = (record) => {\n  editingAlias.value = record;\n  aliasForm.value = {\n    id: record.id,\n    machineCode: record.machineCode,\n    alias: record.alias,\n    description: record.description,\n  };\n  aliasModalVisible.value = true;\n};\n\n// 保存机器码别名\nconst saveMachineAlias = async () => {\n  try {\n    if (!aliasForm.value.machineCode.trim()) {\n      message.warning('请输入机器码');\n      return;\n    }\n    if (!aliasForm.value.alias.trim()) {\n      message.warning('请输入别名');\n      return;\n    }\n\n    if (editingAlias.value) {\n      // 更新现有别名\n      await machineAliasApi.update(aliasForm.value.id, {\n        alias: aliasForm.value.alias,\n        description: aliasForm.value.description,\n      });\n      message.success('别名更新成功');\n    } else {\n      // 创建新别名\n      await machineAliasApi.create({\n        machineCode: aliasForm.value.machineCode,\n        alias: aliasForm.value.alias,\n        description: aliasForm.value.description,\n      });\n      message.success('别名创建成功');\n    }\n\n    aliasModalVisible.value = false;\n    // 重新加载数据\n    refreshData();\n  } catch (error) {\n    message.error(error.message || '保存失败');\n    console.error(error);\n  }\n};\n\n// 删除机器码别名\nconst deleteMachineAlias = (record) => {\n  Modal.confirm({\n    title: '删除别名',\n    content: `确定要删除机器码 \"${record.machineCode}\" 的别名 \"${record.alias}\" 吗？`,\n    okText: '确定',\n    cancelText: '取消',\n    onOk: async () => {\n      try {\n        await machineAliasApi.delete(record.id);\n        message.success('别名删除成功');\n        refreshData();\n      } catch (error) {\n        message.error('删除失败');\n        console.error(error);\n      }\n    }\n  });\n};\n\nlet refreshTimer = null;\n\nonMounted(() => {\n  refreshData();\n\n  // 每30秒自动刷新\n  refreshTimer = setInterval(refreshData, 30000);\n\n  onUnmounted(() => {\n    if (refreshTimer) {\n      clearInterval(refreshTimer);\n    }\n  });\n});\n</script>\n\n<style scoped>\n.machine-alias-list-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 32px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.page-title {\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.page-subtitle {\n  color: var(--text-secondary);\n  font-size: 15px;\n  margin: 0;\n}\n\n.header-right {\n  display: flex;\n  align-items: center;\n}\n\n.btn-primary {\n  background: var(--gradient-primary);\n  border: none;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    transform: translateY(-1px);\n    box-shadow: var(--shadow-md);\n  }\n}\n\n.stats-cards {\n  margin-bottom: 24px;\n}\n\n.stat-small-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    box-shadow: var(--shadow-md);\n    transform: translateY(-2px);\n  }\n}\n\n.stat-small-content {\n  display: flex;\n  gap: 16px;\n  align-items: center;\n}\n\n.stat-small-icon {\n  width: 56px;\n  height: 56px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.stat-small-info {\n  flex: 1;\n}\n\n.stat-small-value {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin-bottom: 4px;\n  line-height: 1.2;\n}\n\n.stat-small-title {\n  font-size: 14px;\n  color: var(--text-secondary);\n  font-weight: 500;\n}\n\n.table-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n@media (max-width: 768px) {\n  .page-header-section {\n    padding: 24px 20px;\n  }\n\n  .page-title {\n    font-size: 22px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .header-right {\n    flex-direction: column;\n  }\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 3164
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ MachineAliasList)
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
// EXTERNAL MODULE: ./src/api/machineAlias.js
var machineAlias = __webpack_require__(9335);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/machine-aliases/MachineAliasList.vue?vue&type=script&setup=true&lang=js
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
  "class": "machine-alias-list-page"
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
  style: {
    "font-family": "monospace",
    "font-size": "12px"
  }
};
var _hoisted_6 = {
  style: {
    "max-width": "200px",
    "display": "inline-block",
    "overflow": "hidden",
    "text-overflow": "ellipsis",
    "white-space": "nowrap"
  }
};





// 搜索文本

/* harmony default export */ const MachineAliasListvue_type_script_setup_true_lang_js = ({
  __name: 'MachineAliasList',
  setup: function setup(__props) {
    var searchText = (0,vue_esm_bundler/* ref */.KR)('');

    // 加载状态
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);

    // 别名数据
    var machineAliases = (0,vue_esm_bundler/* ref */.KR)([]);

    // 表格列
    var columns = [{
      title: '机器码',
      key: 'machineCode',
      width: 250,
      ellipsis: true
    }, {
      title: '别名',
      dataIndex: 'alias',
      key: 'alias',
      width: 150
    }, {
      title: '描述',
      key: 'description',
      width: 200,
      ellipsis: true
    }, {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 150
    }, {
      title: '更新时间',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      width: 150
    }, {
      title: '操作',
      key: 'action',
      width: 120,
      fixed: 'right'
    }];

    // 分页
    var pagination = (0,vue_esm_bundler/* ref */.KR)({
      current: 1,
      pageSize: 10,
      total: 0,
      showSizeChanger: true,
      showQuickJumper: true,
      showTotal: function showTotal(total) {
        return "\u5171 ".concat(total, " \u6761\u8BB0\u5F55");
      }
    });

    // 模态框状态
    var aliasModalVisible = (0,vue_esm_bundler/* ref */.KR)(false);
    var editingAlias = (0,vue_esm_bundler/* ref */.KR)(null);
    var aliasFormRef = (0,vue_esm_bundler/* ref */.KR)(null);
    var aliasForm = (0,vue_esm_bundler/* ref */.KR)({
      id: '',
      machineCode: '',
      alias: '',
      description: ''
    });

    // 过滤后的机器码别名
    var filteredMachineAliases = (0,vue_esm_bundler/* computed */.EW)(function () {
      if (!searchText.value) {
        return machineAliases.value;
      }
      var search = searchText.value.toLowerCase();
      return machineAliases.value.filter(function (a) {
        return a.machineCode.toLowerCase().includes(search) || a.alias.toLowerCase().includes(search);
      });
    });

    // 日期格式化
    var formatDate = function formatDate(timestamp) {
      if (!timestamp) return '-';
      var date = new Date(timestamp);
      return date.toLocaleString('zh-CN');
    };

    // 加载数据
    var refreshData = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var data, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return machineAlias/* machineAliasApi */.sK.getList();
            case 2:
              data = _context.v;
              machineAliases.value = data;
              pagination.value.total = data.length;
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error('加载数据失败');
              console.error(_t);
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

    // 搜索
    var handleSearch = function handleSearch() {
      pagination.value.current = 1;
    };

    // 表格变化
    var handleTableChange = function handleTableChange(page) {
      pagination.value.current = page.current;
      pagination.value.pageSize = page.pageSize;
    };

    // 显示新增模态框
    var showCreateModal = function showCreateModal() {
      editingAlias.value = null;
      aliasForm.value = {
        id: '',
        machineCode: '',
        alias: '',
        description: ''
      };
      aliasModalVisible.value = true;
    };

    // 编辑机器码别名
    var editMachineAlias = function editMachineAlias(record) {
      editingAlias.value = record;
      aliasForm.value = {
        id: record.id,
        machineCode: record.machineCode,
        alias: record.alias,
        description: record.description
      };
      aliasModalVisible.value = true;
    };

    // 保存机器码别名
    var saveMachineAlias = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              if (aliasForm.value.machineCode.trim()) {
                _context2.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入机器码');
              return _context2.a(2);
            case 1:
              if (aliasForm.value.alias.trim()) {
                _context2.n = 2;
                break;
              }
              message/* default */.Ay.warning('请输入别名');
              return _context2.a(2);
            case 2:
              if (!editingAlias.value) {
                _context2.n = 4;
                break;
              }
              _context2.n = 3;
              return machineAlias/* machineAliasApi */.sK.update(aliasForm.value.id, {
                alias: aliasForm.value.alias,
                description: aliasForm.value.description
              });
            case 3:
              message/* default */.Ay.success('别名更新成功');
              _context2.n = 6;
              break;
            case 4:
              _context2.n = 5;
              return machineAlias/* machineAliasApi */.sK.create({
                machineCode: aliasForm.value.machineCode,
                alias: aliasForm.value.alias,
                description: aliasForm.value.description
              });
            case 5:
              message/* default */.Ay.success('别名创建成功');
            case 6:
              aliasModalVisible.value = false;
              // 重新加载数据
              refreshData();
              _context2.n = 8;
              break;
            case 7:
              _context2.p = 7;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '保存失败');
              console.error(_t2);
            case 8:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 7]]);
      }));
      return function saveMachineAlias() {
        return _ref2.apply(this, arguments);
      };
    }();

    // 删除机器码别名
    var deleteMachineAlias = function deleteMachineAlias(record) {
      modal/* default */.A.confirm({
        title: '删除别名',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u673A\u5668\u7801 \"".concat(record.machineCode, "\" \u7684\u522B\u540D \"").concat(record.alias, "\" \u5417\uFF1F"),
        okText: '确定',
        cancelText: '取消',
        onOk: function () {
          var _onOk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var _t3;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return machineAlias/* machineAliasApi */.sK["delete"](record.id);
                case 1:
                  message/* default */.Ay.success('别名删除成功');
                  refreshData();
                  _context3.n = 3;
                  break;
                case 2:
                  _context3.p = 2;
                  _t3 = _context3.v;
                  message/* default */.Ay.error('删除失败');
                  console.error(_t3);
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
    var refreshTimer = null;
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      refreshData();

      // 每30秒自动刷新
      refreshTimer = setInterval(refreshData, 30000);
      (0,vue_esm_bundler/* onUnmounted */.hi)(function () {
        if (refreshTimer) {
          clearInterval(refreshTimer);
        }
      });
    });
    return function (_ctx, _cache) {
      var _component_a_input_search = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-search");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_tooltip = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tooltip");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 页面标题 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[7] || (_cache[7] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "header-left"
      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "page-title"
      }, "机器码别名管理"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "page-subtitle"
      }, "管理所有客户端机器码的别名和描述")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "middle"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_search, {
            value: searchText.value,
            "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
              return searchText.value = $event;
            }),
            placeholder: "搜索机器码或别名",
            style: {
              "width": "280px"
            },
            onSearch: handleSearch
          }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            onClick: refreshData,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[5] || (_cache[5] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            onClick: showCreateModal,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[6] || (_cache[6] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增别名 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      })])])]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 表格 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "table-card",
        bordered: false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: columns,
            "data-source": filteredMachineAliases.value,
            pagination: pagination.value,
            loading: loading.value,
            "row-key": "id",
            onChange: handleTableChange
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref3) {
              var column = _ref3.column,
                record = _ref3.record;
              return [column.key === 'machineCode' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tooltip, {
                key: 0,
                title: record.machineCode
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.machineCode.length > 20 ? record.machineCode.substring(0, 20) + '...' : record.machineCode), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["title"])) : column.key === 'description' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tooltip, {
                key: 1,
                title: record.description
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_6, (0,vue_esm_bundler/* toDisplayString */.v_)(record.description || '-'), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["title"])) : column.key === 'createdAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 2
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatDate(record.createdAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'updatedAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 3
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatDate(record.updatedAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
                key: 4,
                size: "small"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "link",
                    size: "small",
                    onClick: function onClick($event) {
                      return editMachineAlias(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[8] || (_cache[8] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "link",
                    size: "small",
                    danger: "",
                    onClick: function onClick($event) {
                      return deleteMachineAlias(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[9] || (_cache[9] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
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
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 新增/编辑机器码别名模态框 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: aliasModalVisible.value,
        "onUpdate:open": _cache[4] || (_cache[4] = function ($event) {
          return aliasModalVisible.value = $event;
        }),
        title: editingAlias.value ? '编辑机器码别名' : '新增机器码别名',
        "ok-text": "保存",
        "cancel-text": "取消",
        onOk: saveMachineAlias,
        width: "500px"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            ref_key: "aliasFormRef",
            ref: aliasFormRef,
            model: aliasForm.value,
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "机器码",
                name: "machineCode"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: aliasForm.value.machineCode,
                    "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                      return aliasForm.value.machineCode = $event;
                    }),
                    placeholder: "请输入机器码",
                    disabled: editingAlias.value,
                    maxlength: "100",
                    "show-count": ""
                  }, null, 8 /* PROPS */, ["value", "disabled"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "别名",
                name: "alias"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: aliasForm.value.alias,
                    "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                      return aliasForm.value.alias = $event;
                    }),
                    placeholder: "请输入别名",
                    maxlength: "50",
                    "show-count": ""
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "描述",
                name: "description"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: aliasForm.value.description,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return aliasForm.value.description = $event;
                    }),
                    placeholder: "请输入描述",
                    maxlength: "200",
                    "show-count": "",
                    rows: 3
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title"])]);
    };
  }
});
;// ./src/pages/machine-aliases/MachineAliasList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/machine-aliases/MachineAliasList.vue?vue&type=style&index=0&id=23f0f602&scoped=true&lang=css
var MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css = __webpack_require__(8329);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/machine-aliases/MachineAliasList.vue?vue&type=style&index=0&id=23f0f602&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const machine_aliases_MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css = (MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css/* default */.A && MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css/* default */.A.locals ? MachineAliasListvue_type_style_index_0_id_23f0f602_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/machine-aliases/MachineAliasList.vue?vue&type=style&index=0&id=23f0f602&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/machine-aliases/MachineAliasList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(MachineAliasListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-23f0f602"]])

/* harmony default export */ const MachineAliasList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=164.chunk.js.map