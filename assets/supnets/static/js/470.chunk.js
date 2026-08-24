"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[470],{

/***/ 7317
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony exports listApps, listAllApps, getApp, createApp, updateApp, deleteApp */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

function listApps() {
  return _listApps.apply(this, arguments);
}
function _listApps() {
  _listApps = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var params,
      res,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          _context.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/apps', {
            params: params
          });
        case 1:
          res = _context.v;
          return _context.a(2, res);
      }
    }, _callee);
  }));
  return _listApps.apply(this, arguments);
}
function listAllApps() {
  return _listAllApps.apply(this, arguments);
}
function _listAllApps() {
  _listAllApps = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/apps/all');
        case 1:
          res = _context2.v;
          return _context2.a(2, res);
      }
    }, _callee2);
  }));
  return _listAllApps.apply(this, arguments);
}
function getApp(_x) {
  return _getApp.apply(this, arguments);
}
function _getApp() {
  _getApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/apps/".concat(id));
        case 1:
          res = _context3.v;
          return _context3.a(2, res);
      }
    }, _callee3);
  }));
  return _getApp.apply(this, arguments);
}
function createApp(_x2) {
  return _createApp.apply(this, arguments);
}
function _createApp() {
  _createApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(data) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/apps', data);
        case 1:
          res = _context4.v;
          return _context4.a(2, res);
      }
    }, _callee4);
  }));
  return _createApp.apply(this, arguments);
}
function updateApp(_x3, _x4) {
  return _updateApp.apply(this, arguments);
}
function _updateApp() {
  _updateApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id, data) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/apps/".concat(id), data);
        case 1:
          res = _context5.v;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return _updateApp.apply(this, arguments);
}
function deleteApp(_x5) {
  return _deleteApp.apply(this, arguments);
}
function _deleteApp() {
  _deleteApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id) {
    var res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/apps/".concat(id));
        case 1:
          res = _context6.v;
          return _context6.a(2, res);
      }
    }, _callee6);
  }));
  return _deleteApp.apply(this, arguments);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  list: listApps,
  listAll: listAllApps,
  get: getApp,
  create: createApp,
  update: updateApp,
  "delete": deleteApp
});

/***/ },

/***/ 6134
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
.app-list-page[data-v-9b841dca] {
  width: 100%;
}
.page-header-section[data-v-9b841dca] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}
.header-content[data-v-9b841dca] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-9b841dca] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-title[data-v-9b841dca] {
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
.page-subtitle[data-v-9b841dca] {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}
.btn-primary {
&[data-v-9b841dca] {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-9b841dca]:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
}
.table-card {
&[data-v-9b841dca] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  }
.ant-card-body[data-v-9b841dca] {
    padding: 24px;
}
}
.ports-section[data-v-9b841dca] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ports-table[data-v-9b841dca] {
  margin-top: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/apps/AppList.vue","<no source>"],"names":[],"mappings":";AA4bA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,4BAA4B;EAC5B,eAAe;EACf,SAAS;AACX;AAEA;ACxeA;EDyeE,mCAAmC;EACnC,YAAY;EACZ,4BAA4B;EAC5B,wCAAA;EA/bA;AAgcA;IACE,2BAA2B;IAC3B,4BAA4B;AAC9B;AACF;AAEA;ACnfA;EDofE,mBAAmB;EACnB,qCAAqC;EACrC,4BAAA;EA9bA;AA+bA;IACE,aAAa;AACf;AACF;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;EACE,eAAe;AACjB","sourcesContent":["<template>\n  <div class=\"app-list-page\">\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">应用管理</h1>\n          <p class=\"page-subtitle\">管理预设应用模板，快速为客户端批量创建代理</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-input-search\n              v-model:value=\"searchText\"\n              placeholder=\"搜索应用名称或 CODE\"\n              style=\"width: 280px\"\n              @search=\"handleSearch\"\n            />\n            <a-button type=\"primary\" @click=\"refreshData\" class=\"btn-primary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button type=\"primary\" @click=\"openCreateModal\" v-if=\"hasManagePermission\" class=\"btn-primary\">\n              <template #icon><PlusOutlined /></template>\n              新增应用\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <a-card class=\"table-card\" :bordered=\"false\">\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"appList\"\n        :pagination=\"pagination\"\n        :loading=\"loading\"\n        row-key=\"id\"\n        @change=\"handleTableChange\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'code'\">\n            <a-tag color=\"blue\">{{ record.code }}</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'portCount'\">\n            <a-tag color=\"cyan\">{{ record.ports?.length || 0 }} 个端口</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-tag :color=\"record.enabled ? 'green' : 'default'\">\n              {{ record.enabled ? '启用' : '禁用' }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'createdAt'\">\n            {{ formatTimestamp(record.createdAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button type=\"link\" size=\"small\" @click=\"viewDetail(record)\">\n                详情\n              </a-button>\n              <a-button type=\"link\" size=\"small\" @click=\"editRecord(record)\" v-if=\"hasManagePermission\">\n                编辑\n              </a-button>\n              <a-button type=\"link\" size=\"small\" danger @click=\"deleteRecord(record)\" v-if=\"hasManagePermission\">\n                删除\n              </a-button>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 创建/编辑应用弹窗 -->\n    <a-modal\n      v-model:open=\"showModal\"\n      :title=\"editingRecord ? '编辑应用' : '新增应用'\"\n      @ok=\"handleSubmit\"\n      @cancel=\"showModal = false\"\n      :confirmLoading=\"submitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n      width=\"800px\"\n    >\n      <a-form :model=\"form\" layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"应用名称\" required>\n              <a-input v-model:value=\"form.name\" placeholder=\"请输入应用名称\" />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"CODE 前缀\" required>\n              <a-input v-model:value=\"form.code\" placeholder=\"代理名称前缀，如 MYAPP\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"排序\">\n              <a-input-number v-model:value=\"form.sortOrder\" :min=\"0\" style=\"width: 100%\" placeholder=\"数字越小越靠前\" />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"状态\">\n              <a-switch v-model:checked=\"form.enabled\" checked-children=\"启用\" un-checked-children=\"禁用\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"描述\">\n          <a-textarea v-model:value=\"form.description\" placeholder=\"请输入应用描述\" :rows=\"2\" />\n        </a-form-item>\n\n        <a-divider orientation=\"left\">端口配置</a-divider>\n\n        <div class=\"ports-section\">\n          <a-button type=\"dashed\" block @click=\"addPort\" v-if=\"hasManagePermission\">\n            <template #icon><PlusOutlined /></template>\n            添加端口\n          </a-button>\n\n          <a-table\n            :data-source=\"form.ports\"\n            :pagination=\"false\"\n            size=\"small\"\n            row-key=\"id\"\n            class=\"ports-table\"\n          >\n            <a-table-column title=\"端口名称\" key=\"name\" width=\"160\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.name\" placeholder=\"端口名称\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"代理类型\" key=\"proxyType\" width=\"100\">\n              <template #default=\"{ record }\">\n                <a-select v-model:value=\"record.proxyType\" size=\"small\" style=\"width: 100%\">\n                  <a-select-option value=\"tcp\">TCP</a-select-option>\n                  <a-select-option value=\"udp\">UDP</a-select-option>\n                  <a-select-option value=\"http\">HTTP</a-select-option>\n                  <a-select-option value=\"https\">HTTPS</a-select-option>\n                  <a-select-option value=\"stcp\">STCP</a-select-option>\n                  <a-select-option value=\"xtcp\">XTCP</a-select-option>\n                </a-select>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"本地端口\" key=\"port\" width=\"120\">\n              <template #default=\"{ record }\">\n                <a-input-number v-model:value=\"record.port\" :min=\"1\" :max=\"65535\" size=\"small\" style=\"width: 100%\" placeholder=\"本地端口\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"描述\" key=\"description\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.description\" placeholder=\"描述\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"排序\" key=\"sortOrder\" width=\"80\">\n              <template #default=\"{ record }\">\n                <a-input-number v-model:value=\"record.sortOrder\" :min=\"0\" size=\"small\" style=\"width: 80px\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"操作\" key=\"action\" width=\"60\" v-if=\"hasManagePermission\">\n              <template #default=\"{ index }\">\n                <a-button type=\"link\" danger size=\"small\" @click=\"removePort(index)\">\n                  删除\n                </a-button>\n              </template>\n            </a-table-column>\n          </a-table>\n        </div>\n      </a-form>\n    </a-modal>\n\n    <!-- 详情弹窗 -->\n    <a-drawer\n      v-model:open=\"detailDrawerVisible\"\n      title=\"应用详情\"\n      width=\"560\"\n    >\n      <div v-if=\"detailRecord\">\n        <a-descriptions :column=\"1\" bordered size=\"middle\">\n          <a-descriptions-item label=\"应用名称\">{{ detailRecord.name }}</a-descriptions-item>\n          <a-descriptions-item label=\"CODE 前缀\">\n            <a-tag color=\"blue\">{{ detailRecord.code }}</a-tag>\n          </a-descriptions-item>\n          <a-descriptions-item label=\"描述\">{{ detailRecord.description || '-' }}</a-descriptions-item>\n          <a-descriptions-item label=\"状态\">\n            <a-tag :color=\"detailRecord.enabled ? 'green' : 'default'\">\n              {{ detailRecord.enabled ? '启用' : '禁用' }}\n            </a-tag>\n          </a-descriptions-item>\n          <a-descriptions-item label=\"端口数\">{{ detailRecord.ports?.length || 0 }}</a-descriptions-item>\n          <a-descriptions-item label=\"创建时间\">{{ formatTimestamp(detailRecord.createdAt) }}</a-descriptions-item>\n        </a-descriptions>\n\n        <h4 style=\"margin: 20px 0 12px\">端口列表</h4>\n        <a-table\n          :data-source=\"detailRecord.ports || []\"\n          :pagination=\"false\"\n          size=\"small\"\n          row-key=\"id\"\n        >\n          <a-table-column title=\"名称\" dataIndex=\"name\" key=\"name\" />\n          <a-table-column title=\"类型\" key=\"proxyType\" width=\"80\">\n            <template #default=\"{ record }\">\n              <a-tag :color=\"getTypeColor(record.proxyType)\">{{ record.proxyType?.toUpperCase() }}</a-tag>\n            </template>\n          </a-table-column>\n          <a-table-column title=\"本地端口\" dataIndex=\"port\" key=\"port\" width=\"100\" />\n          <a-table-column title=\"描述\" dataIndex=\"description\" key=\"description\" />\n        </a-table>\n      </div>\n    </a-drawer>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, computed } from 'vue';\nimport { message, Modal } from 'ant-design-vue';\nimport { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport appApi from '@/api/app';\n\nconst userStore = useUserStore();\nconst hasManagePermission = computed(() => userStore.hasPermission('apps:manage'));\n\nconst loading = ref(false);\nconst submitting = ref(false);\nconst appList = ref([]);\nconst searchText = ref('');\nconst showModal = ref(false);\nconst detailDrawerVisible = ref(false);\nconst detailRecord = ref(null);\nconst editingRecord = ref(null);\n\nconst form = ref({\n  name: '',\n  code: '',\n  description: '',\n  icon: '',\n  sortOrder: 0,\n  enabled: true,\n  ports: []\n});\n\nconst pagination = ref({\n  current: 1,\n  pageSize: 20,\n  total: 0,\n  showSizeChanger: true,\n  showQuickJumper: true,\n  showTotal: (total) => `共 ${total} 条记录`,\n});\n\nconst columns = [\n  { title: '应用名称', dataIndex: 'name', key: 'name', width: 200 },\n  { title: 'CODE 前缀', key: 'code', width: 150 },\n  { title: '端口数量', key: 'portCount', width: 120 },\n  { title: '状态', key: 'status', width: 100 },\n  { title: '排序', dataIndex: 'sortOrder', key: 'sortOrder', width: 80 },\n  { title: '创建时间', key: 'createdAt', width: 180 },\n  { title: '操作', key: 'action', width: 180, fixed: 'right' },\n];\n\nconst getTypeColor = (type) => {\n  const colors = {\n    tcp: 'blue',\n    udp: 'cyan',\n    http: 'green',\n    https: 'purple',\n    stcp: 'orange',\n    xtcp: 'red',\n  };\n  return colors[type] || 'default';\n};\n\nconst formatTimestamp = (timestamp) => {\n  if (!timestamp) return '-';\n  const date = new Date(timestamp * 1000);\n  return date.toLocaleString('zh-CN');\n};\n\nconst refreshData = async () => {\n  loading.value = true;\n  try {\n    const res = await appApi.list({\n      page: pagination.value.current,\n      pageSize: pagination.value.pageSize,\n      keyword: searchText.value,\n    });\n    if (res.code === 200) {\n      appList.value = res.data || [];\n      pagination.value.total = res.total || 0;\n    } else {\n      message.error(res.msg || '加载失败');\n    }\n  } catch (err) {\n    message.error('加载失败');\n  } finally {\n    loading.value = false;\n  }\n};\n\nconst handleSearch = () => {\n  pagination.value.current = 1;\n  refreshData();\n};\n\nconst handleTableChange = (page) => {\n  pagination.value.current = page.current;\n  pagination.value.pageSize = page.pageSize;\n  refreshData();\n};\n\nconst openCreateModal = () => {\n  editingRecord.value = null;\n  form.value = {\n    name: '',\n    code: '',\n    description: '',\n    icon: '',\n    sortOrder: 0,\n    enabled: true,\n    ports: []\n  };\n  showModal.value = true;\n};\n\nconst viewDetail = (record) => {\n  detailRecord.value = record;\n  detailDrawerVisible.value = true;\n  if (!record.ports || record.ports.length === 0) {\n    appApi.get(record.id).then(res => {\n      if (res.code === 200 && res.data) {\n        detailRecord.value = res.data;\n      }\n    });\n  }\n};\n\nconst editRecord = (record) => {\n  editingRecord.value = record;\n  appApi.get(record.id).then(res => {\n    if (res.code === 200 && res.data) {\n      const data = res.data;\n      form.value = {\n        name: data.name,\n        code: data.code,\n        description: data.description || '',\n        icon: data.icon || '',\n        sortOrder: data.sortOrder || 0,\n        enabled: data.enabled,\n        ports: (data.ports || []).map(p => ({\n          id: p.id,\n          name: p.name,\n          description: p.description || '',\n          proxyType: p.proxyType,\n          port: p.port,\n          sortOrder: p.sortOrder || 0,\n        }))\n      };\n      showModal.value = true;\n    }\n  });\n};\n\nconst addPort = () => {\n  form.value.ports.push({\n    id: Date.now().toString(),\n    name: '',\n    description: '',\n    proxyType: 'tcp',\n    port: null,\n    sortOrder: form.value.ports.length,\n  });\n};\n\nconst removePort = (index) => {\n  form.value.ports.splice(index, 1);\n};\n\nconst handleSubmit = async () => {\n  if (!form.value.name.trim()) {\n    message.error('请输入应用名称');\n    return;\n  }\n  if (!form.value.code.trim()) {\n    message.error('请输入 CODE 前缀');\n    return;\n  }\n  if (form.value.ports.length === 0) {\n    message.error('请至少添加一个端口');\n    return;\n  }\n  for (const p of form.value.ports) {\n    if (!p.name.trim()) {\n      message.error('请填写所有端口的名称');\n      return;\n    }\n    if (!p.port) {\n      message.error('请填写所有端口的本地端口');\n      return;\n    }\n  }\n\n  submitting.value = true;\n  try {\n    if (editingRecord.value) {\n      await appApi.update(editingRecord.value.id, form.value);\n      message.success('更新成功');\n    } else {\n      await appApi.create(form.value);\n      message.success('创建成功');\n    }\n    showModal.value = false;\n    refreshData();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    submitting.value = false;\n  }\n};\n\nconst deleteRecord = (record) => {\n  Modal.confirm({\n    title: '删除应用',\n    content: `确定要删除应用 \"${record.name}\" 吗？此操作不可恢复。`,\n    okText: '确定',\n    cancelText: '取消',\n    okType: 'danger',\n    onOk: async () => {\n      try {\n        await appApi.delete(record.id);\n        message.success('删除成功');\n        refreshData();\n      } catch (err) {\n        message.error('删除失败');\n      }\n    },\n  });\n};\n\nonMounted(() => {\n  refreshData();\n});\n</script>\n\n<style scoped>\n.app-list-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 32px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.page-title {\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.page-subtitle {\n  color: var(--text-secondary);\n  font-size: 15px;\n  margin: 0;\n}\n\n.btn-primary {\n  background: var(--gradient-primary);\n  border: none;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n  &:hover {\n    transform: translateY(-1px);\n    box-shadow: var(--shadow-md);\n  }\n}\n\n.table-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n.ports-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.ports-table {\n  margin-top: 8px;\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 1470
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ AppList)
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
// EXTERNAL MODULE: ./src/stores/user.js
var user = __webpack_require__(8041);
// EXTERNAL MODULE: ./src/api/app.js
var app = __webpack_require__(7317);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/apps/AppList.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "app-list-page"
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
  "class": "ports-section"
};
var _hoisted_6 = {
  key: 0
};





/* harmony default export */ const AppListvue_type_script_setup_true_lang_js = ({
  __name: 'AppList',
  setup: function setup(__props) {
    var userStore = (0,user/* useUserStore */.k)();
    var hasManagePermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('apps:manage');
    });
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var appList = (0,vue_esm_bundler/* ref */.KR)([]);
    var searchText = (0,vue_esm_bundler/* ref */.KR)('');
    var showModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var detailDrawerVisible = (0,vue_esm_bundler/* ref */.KR)(false);
    var detailRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var editingRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var form = (0,vue_esm_bundler/* ref */.KR)({
      name: '',
      code: '',
      description: '',
      icon: '',
      sortOrder: 0,
      enabled: true,
      ports: []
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
      title: '应用名称',
      dataIndex: 'name',
      key: 'name',
      width: 200
    }, {
      title: 'CODE 前缀',
      key: 'code',
      width: 150
    }, {
      title: '端口数量',
      key: 'portCount',
      width: 120
    }, {
      title: '状态',
      key: 'status',
      width: 100
    }, {
      title: '排序',
      dataIndex: 'sortOrder',
      key: 'sortOrder',
      width: 80
    }, {
      title: '创建时间',
      key: 'createdAt',
      width: 180
    }, {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right'
    }];
    var getTypeColor = function getTypeColor(type) {
      var colors = {
        tcp: 'blue',
        udp: 'cyan',
        http: 'green',
        https: 'purple',
        stcp: 'orange',
        xtcp: 'red'
      };
      return colors[type] || 'default';
    };
    var formatTimestamp = function formatTimestamp(timestamp) {
      if (!timestamp) return '-';
      var date = new Date(timestamp * 1000);
      return date.toLocaleString('zh-CN');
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
              return app/* default */.Ay.list({
                page: pagination.value.current,
                pageSize: pagination.value.pageSize,
                keyword: searchText.value
              });
            case 2:
              res = _context.v;
              if (res.code === 200) {
                appList.value = res.data || [];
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
    var handleSearch = function handleSearch() {
      pagination.value.current = 1;
      refreshData();
    };
    var handleTableChange = function handleTableChange(page) {
      pagination.value.current = page.current;
      pagination.value.pageSize = page.pageSize;
      refreshData();
    };
    var openCreateModal = function openCreateModal() {
      editingRecord.value = null;
      form.value = {
        name: '',
        code: '',
        description: '',
        icon: '',
        sortOrder: 0,
        enabled: true,
        ports: []
      };
      showModal.value = true;
    };
    var viewDetail = function viewDetail(record) {
      detailRecord.value = record;
      detailDrawerVisible.value = true;
      if (!record.ports || record.ports.length === 0) {
        app/* default */.Ay.get(record.id).then(function (res) {
          if (res.code === 200 && res.data) {
            detailRecord.value = res.data;
          }
        });
      }
    };
    var editRecord = function editRecord(record) {
      editingRecord.value = record;
      app/* default */.Ay.get(record.id).then(function (res) {
        if (res.code === 200 && res.data) {
          var data = res.data;
          form.value = {
            name: data.name,
            code: data.code,
            description: data.description || '',
            icon: data.icon || '',
            sortOrder: data.sortOrder || 0,
            enabled: data.enabled,
            ports: (data.ports || []).map(function (p) {
              return {
                id: p.id,
                name: p.name,
                description: p.description || '',
                proxyType: p.proxyType,
                port: p.port,
                sortOrder: p.sortOrder || 0
              };
            })
          };
          showModal.value = true;
        }
      });
    };
    var addPort = function addPort() {
      form.value.ports.push({
        id: Date.now().toString(),
        name: '',
        description: '',
        proxyType: 'tcp',
        port: null,
        sortOrder: form.value.ports.length
      });
    };
    var removePort = function removePort(index) {
      form.value.ports.splice(index, 1);
    };
    var handleSubmit = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var _iterator, _step, p, _t2, _t3;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (form.value.name.trim()) {
                _context2.n = 1;
                break;
              }
              message/* default */.Ay.error('请输入应用名称');
              return _context2.a(2);
            case 1:
              if (form.value.code.trim()) {
                _context2.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入 CODE 前缀');
              return _context2.a(2);
            case 2:
              if (!(form.value.ports.length === 0)) {
                _context2.n = 3;
                break;
              }
              message/* default */.Ay.error('请至少添加一个端口');
              return _context2.a(2);
            case 3:
              _iterator = _createForOfIteratorHelper(form.value.ports);
              _context2.p = 4;
              _iterator.s();
            case 5:
              if ((_step = _iterator.n()).done) {
                _context2.n = 8;
                break;
              }
              p = _step.value;
              if (p.name.trim()) {
                _context2.n = 6;
                break;
              }
              message/* default */.Ay.error('请填写所有端口的名称');
              return _context2.a(2);
            case 6:
              if (p.port) {
                _context2.n = 7;
                break;
              }
              message/* default */.Ay.error('请填写所有端口的本地端口');
              return _context2.a(2);
            case 7:
              _context2.n = 5;
              break;
            case 8:
              _context2.n = 10;
              break;
            case 9:
              _context2.p = 9;
              _t2 = _context2.v;
              _iterator.e(_t2);
            case 10:
              _context2.p = 10;
              _iterator.f();
              return _context2.f(10);
            case 11:
              submitting.value = true;
              _context2.p = 12;
              if (!editingRecord.value) {
                _context2.n = 14;
                break;
              }
              _context2.n = 13;
              return app/* default */.Ay.update(editingRecord.value.id, form.value);
            case 13:
              message/* default */.Ay.success('更新成功');
              _context2.n = 16;
              break;
            case 14:
              _context2.n = 15;
              return app/* default */.Ay.create(form.value);
            case 15:
              message/* default */.Ay.success('创建成功');
            case 16:
              showModal.value = false;
              refreshData();
              _context2.n = 18;
              break;
            case 17:
              _context2.p = 17;
              _t3 = _context2.v;
              message/* default */.Ay.error(_t3.message || '操作失败');
            case 18:
              _context2.p = 18;
              submitting.value = false;
              return _context2.f(18);
            case 19:
              return _context2.a(2);
          }
        }, _callee2, null, [[12, 17, 18, 19], [4, 9, 10, 11]]);
      }));
      return function handleSubmit() {
        return _ref2.apply(this, arguments);
      };
    }();
    var deleteRecord = function deleteRecord(record) {
      modal/* default */.A.confirm({
        title: '删除应用',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u5E94\u7528 \"".concat(record.name, "\" \u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002"),
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: function () {
          var _onOk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var _t4;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return app/* default */.Ay["delete"](record.id);
                case 1:
                  message/* default */.Ay.success('删除成功');
                  refreshData();
                  _context3.n = 3;
                  break;
                case 2:
                  _context3.p = 2;
                  _t4 = _context3.v;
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
      var _component_a_input_search = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-search");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_divider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-divider");
      var _component_a_table_column = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table-column");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      var _component_a_descriptions_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions-item");
      var _component_a_descriptions = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions");
      var _component_a_drawer = (0,vue_esm_bundler/* resolveComponent */.g2)("a-drawer");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[11] || (_cache[11] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "header-left"
      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "page-title"
      }, "应用管理"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "page-subtitle"
      }, "管理预设应用模板，快速为客户端批量创建代理")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "middle"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_search, {
            value: searchText.value,
            "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
              return searchText.value = $event;
            }),
            placeholder: "搜索应用名称或 CODE",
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
              return [_cache[9] || (_cache[9] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          }), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
            key: 0,
            type: "primary",
            onClick: openCreateModal,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[10] || (_cache[10] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增应用 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      })])])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "table-card",
        bordered: false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: columns,
            "data-source": appList.value,
            pagination: pagination.value,
            loading: loading.value,
            "row-key": "id",
            onChange: handleTableChange
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref3) {
              var column = _ref3.column,
                record = _ref3.record;
              return [column.key === 'code' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 0,
                color: "blue"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.code), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'portCount' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 1,
                color: "cyan"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _record$ports;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_record$ports = record.ports) === null || _record$ports === void 0 ? void 0 : _record$ports.length) || 0) + " 个端口", 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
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
                      return viewDetail(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[12] || (_cache[12] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 详情 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                    key: 0,
                    type: "link",
                    size: "small",
                    onClick: function onClick($event) {
                      return editRecord(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[13] || (_cache[13] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                    key: 1,
                    type: "link",
                    size: "small",
                    danger: "",
                    onClick: function onClick($event) {
                      return deleteRecord(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "pagination", "loading"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 创建/编辑应用弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showModal.value,
        "onUpdate:open": _cache[6] || (_cache[6] = function ($event) {
          return showModal.value = $event;
        }),
        title: editingRecord.value ? '编辑应用' : '新增应用',
        onOk: handleSubmit,
        onCancel: _cache[7] || (_cache[7] = function ($event) {
          return showModal.value = false;
        }),
        confirmLoading: submitting.value,
        "ok-text": "确定",
        "cancel-text": "取消",
        width: "800px"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: form.value,
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "应用名称",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.value.name,
                            "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                              return form.value.name = $event;
                            }),
                            placeholder: "请输入应用名称"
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
                        label: "CODE 前缀",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.value.code,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return form.value.code = $event;
                            }),
                            placeholder: "代理名称前缀，如 MYAPP"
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
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "排序"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: form.value.sortOrder,
                            "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                              return form.value.sortOrder = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            },
                            placeholder: "数字越小越靠前"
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
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "描述"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: form.value.description,
                    "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                      return form.value.description = $event;
                    }),
                    placeholder: "请输入应用描述",
                    rows: 2
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_divider, {
                orientation: "left"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue_esm_bundler/* createTextVNode */.eW)("端口配置", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 0,
                type: "dashed",
                block: "",
                onClick: addPort
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[16] || (_cache[16] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加端口 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": form.value.ports,
                pagination: false,
                size: "small",
                "row-key": "id",
                "class": "ports-table"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "端口名称",
                    key: "name",
                    width: "160"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref4) {
                      var record = _ref4.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.name,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.name = $event;
                        },
                        placeholder: "端口名称",
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "代理类型",
                    key: "proxyType",
                    width: "100"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref5) {
                      var record = _ref5.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                        value: record.proxyType,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.proxyType = $event;
                        },
                        size: "small",
                        style: {
                          "width": "100%"
                        }
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "tcp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "udp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "http"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "https"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "stcp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "xtcp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[22] || (_cache[22] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          })];
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "本地端口",
                    key: "port",
                    width: "120"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref6) {
                      var record = _ref6.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                        value: record.port,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.port = $event;
                        },
                        min: 1,
                        max: 65535,
                        size: "small",
                        style: {
                          "width": "100%"
                        },
                        placeholder: "本地端口"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "描述",
                    key: "description"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref7) {
                      var record = _ref7.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.description,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.description = $event;
                        },
                        placeholder: "描述",
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "排序",
                    key: "sortOrder",
                    width: "80"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref8) {
                      var record = _ref8.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                        value: record.sortOrder,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.sortOrder = $event;
                        },
                        min: 0,
                        size: "small",
                        style: {
                          "width": "80px"
                        }
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_table_column, {
                    title: "操作",
                    key: "action",
                    width: "60"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref9) {
                      var index = _ref9.index;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "link",
                        danger: "",
                        size: "small",
                        onClick: function onClick($event) {
                          return removePort(index);
                        }
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])];
                    }),
                    _: 1 /* STABLE */
                  })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["data-source"])])];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title", "confirmLoading"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 详情弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_drawer, {
        open: detailDrawerVisible.value,
        "onUpdate:open": _cache[8] || (_cache[8] = function ($event) {
          return detailDrawerVisible.value = $event;
        }),
        title: "应用详情",
        width: "560"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [detailRecord.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_6, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
            column: 1,
            bordered: "",
            size: "middle"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "应用名称"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.name), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "CODE 前缀"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: "blue"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.code), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "描述"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.description || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "状态"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: detailRecord.value.enabled ? 'green' : 'default'
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.enabled ? '启用' : '禁用'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["color"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "端口数"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _detailRecord$value$p;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_detailRecord$value$p = detailRecord.value.ports) === null || _detailRecord$value$p === void 0 ? void 0 : _detailRecord$value$p.length) || 0), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "创建时间"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(detailRecord.value.createdAt)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), _cache[24] || (_cache[24] = (0,vue_esm_bundler/* createElementVNode */.Lk)("h4", {
            style: {
              "margin": "20px 0 12px"
            }
          }, "端口列表", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            "data-source": detailRecord.value.ports || [],
            pagination: false,
            size: "small",
            "row-key": "id"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                title: "名称",
                dataIndex: "name",
                key: "name"
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                title: "类型",
                key: "proxyType",
                width: "80"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref0) {
                  var record = _ref0.record;
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: getTypeColor(record.proxyType)
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      var _record$proxyType;
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_record$proxyType = record.proxyType) === null || _record$proxyType === void 0 ? void 0 : _record$proxyType.toUpperCase()), 1 /* TEXT */)];
                    }),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                title: "本地端口",
                dataIndex: "port",
                key: "port",
                width: "100"
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                title: "描述",
                dataIndex: "description",
                key: "description"
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source"])])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open"])]);
    };
  }
});
;// ./src/pages/apps/AppList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/apps/AppList.vue?vue&type=style&index=0&id=9b841dca&scoped=true&lang=css
var AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css = __webpack_require__(6134);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/apps/AppList.vue?vue&type=style&index=0&id=9b841dca&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const apps_AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css = (AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css/* default */.A && AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css/* default */.A.locals ? AppListvue_type_style_index_0_id_9b841dca_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/apps/AppList.vue?vue&type=style&index=0&id=9b841dca&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/apps/AppList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(AppListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-9b841dca"]])

/* harmony default export */ const AppList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=470.chunk.js.map