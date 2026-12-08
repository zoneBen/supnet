"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[386],{

/***/ 537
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
.license-page[data-v-455ade8a] {
  padding: 24px;
}
.danger[data-v-455ade8a] {
  color: #cf1322;
}
`, "",{"version":3,"sources":["webpack://./src/pages/licenses/LicenseList.vue"],"names":[],"mappings":";AAqUA;EACE,aAAa;AACf;AACA;EACE,cAAc;AAChB","sourcesContent":["<template>\n  <div class=\"license-page\">\n    <a-card title=\"授权配置\" :bordered=\"false\">\n      <template #extra>\n        <a-button type=\"primary\" :loading=\"savingConfig\" @click=\"saveConfig\">保存配置</a-button>\n      </template>\n      <a-form layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"启用授权\">\n              <a-switch v-model:checked=\"config.enabled\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"强制要求许可证\">\n              <a-switch v-model:checked=\"config.requireLicense\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"默认最大客户端数\">\n              <a-input-number v-model:value=\"config.maxClientsDefault\" :min=\"0\" style=\"width: 100%\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"默认最大端口转发数\">\n              <a-input-number v-model:value=\"config.maxProxiesDefault\" :min=\"0\" style=\"width: 100%\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"可信签发公钥（SEC1 未压缩 hex）\">\n              <a-textarea v-model:value=\"config.trustedPublicKey\" :rows=\"2\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"可信 Key ID\">\n              <a-input v-model:value=\"config.trustedKeyId\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"6\">\n            <a-form-item label=\"Core SM3（可选固定）\">\n              <a-input v-model:value=\"config.coreSm3\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n      </a-form>\n    </a-card>\n\n    <a-card title=\"许可证\" :bordered=\"false\" style=\"margin-top: 16px\">\n      <template #extra>\n        <a-space>\n          <a-button @click=\"openCreate\">新增</a-button>\n          <a-button @click=\"openImport\">导入 .sigil</a-button>\n          <a-button :loading=\"loading\" @click=\"loadLicenses\">刷新</a-button>\n        </a-space>\n      </template>\n      <a-table :columns=\"columns\" :data-source=\"licenses\" :row-key=\"(r) => r.id\" size=\"middle\">\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'status'\">\n            <a-tag :color=\"record.status === 1 ? 'green' : 'red'\">\n              {{ record.status === 1 ? '启用' : '停用' }}\n            </a-tag>\n            <a-tag v-if=\"config.activeLicenseId === record.id\" color=\"blue\">当前</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'expires'\">\n            {{ record.expiresAt ? formatTime(record.expiresAt) : '永久' }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space>\n              <a v-if=\"config.activeLicenseId !== record.id\" @click=\"activate(record.id)\">设为当前</a>\n              <a @click=\"openEdit(record)\">编辑</a>\n              <a-popconfirm title=\"删除该许可证？\" @confirm=\"remove(record.id)\">\n                <a class=\"danger\">删除</a>\n              </a-popconfirm>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <a-modal v-model:open=\"editorOpen\" :title=\"editing ? '编辑许可证' : '新增许可证'\" @ok=\"submitEditor\" :confirm-loading=\"submitting\">\n      <a-form layout=\"vertical\">\n        <a-form-item label=\"许可证 ID\" required>\n          <a-input v-model:value=\"editor.id\" :disabled=\"editing\" />\n        </a-form-item>\n        <a-row :gutter=\"12\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"产品\">\n              <a-input v-model:value=\"editor.product\" />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"状态\">\n              <a-select v-model:value=\"editor.status\">\n                <a-select-option :value=\"1\">启用</a-select-option>\n                <a-select-option :value=\"2\">停用</a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-row :gutter=\"12\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"最大客户端数\"><a-input-number v-model:value=\"editor.maxClients\" :min=\"0\" style=\"width: 100%\" /></a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"最大端口转发数\"><a-input-number v-model:value=\"editor.maxProxies\" :min=\"0\" style=\"width: 100%\" /></a-form-item>\n          </a-col>\n        </a-row>\n        <a-row :gutter=\"12\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"生效时间戳\"><a-input-number v-model:value=\"editor.notBefore\" :min=\"0\" style=\"width: 100%\" /></a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"过期时间戳（0=永久）\"><a-input-number v-model:value=\"editor.expiresAt\" :min=\"0\" style=\"width: 100%\" /></a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"机器码（可选）\"><a-input v-model:value=\"editor.machineCode\" /></a-form-item>\n        <a-form-item label=\"备注\"><a-input v-model:value=\"editor.comment\" /></a-form-item>\n      </a-form>\n    </a-modal>\n\n    <a-modal v-model:open=\"importOpen\" title=\"导入 .sigil 许可证\" @ok=\"submitImport\" :confirm-loading=\"importing\">\n      <a-form layout=\"vertical\">\n        <a-form-item label=\"sigil 内容（base64 或 hex）\" required>\n          <a-textarea v-model:value=\"importForm.license\" :rows=\"6\" placeholder=\"粘贴 .sigil 文件的 base64/hex 内容\" />\n        </a-form-item>\n        <a-form-item label=\"备注\"><a-input v-model:value=\"importForm.comment\" /></a-form-item>\n        <a-form-item label=\"导入后设为当前授权\">\n          <a-switch v-model:checked=\"importForm.activate\" />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, reactive, onMounted } from 'vue';\nimport { message } from 'ant-design-vue';\nimport {\n  getLicenseConfig,\n  updateLicenseConfig,\n  listLicenses,\n  createLicense,\n  updateLicense,\n  deleteLicense,\n  importLicense,\n  activateLicense\n} from '@/api/license';\n\nconst config = reactive({\n  enabled: false,\n  requireLicense: false,\n  activeLicenseId: '',\n  trustedPublicKey: '',\n  trustedKeyId: '',\n  coreSm3: '',\n  maxClientsDefault: 0,\n  maxProxiesDefault: 0\n});\nconst licenses = ref([]);\nconst loading = ref(false);\nconst savingConfig = ref(false);\n\nconst editorOpen = ref(false);\nconst editing = ref(false);\nconst submitting = ref(false);\nconst editor = reactive({});\n\nconst importOpen = ref(false);\nconst importing = ref(false);\nconst importForm = reactive({ license: '', comment: '', activate: true });\n\nconst columns = [\n  { title: '许可证 ID', dataIndex: 'id', key: 'id', ellipsis: true },\n  { title: '产品', dataIndex: 'product', key: 'product', width: 120 },\n  { title: '最大客户端', dataIndex: 'maxClients', key: 'maxClients', width: 110 },\n  { title: '最大端口转发', dataIndex: 'maxProxies', key: 'maxProxies', width: 120 },\n  { title: '有效期', key: 'expires', width: 180 },\n  { title: '状态', key: 'status', width: 90 },\n  { title: '操作', key: 'action', width: 120 }\n];\n\nfunction formatTime(ts) {\n  if (!ts) return '-';\n  return new Date(ts * 1000).toLocaleString();\n}\n\nasync function loadConfig() {\n  try {\n    const cfg = await getLicenseConfig();\n    Object.assign(config, cfg || {});\n  } catch (err) {\n    message.error(err.message || '加载授权配置失败');\n  }\n}\n\nasync function saveConfig() {\n  savingConfig.value = true;\n  try {\n    await updateLicenseConfig({ ...config });\n    message.success('授权配置已保存');\n  } catch (err) {\n    message.error(err.message || '保存失败');\n  } finally {\n    savingConfig.value = false;\n  }\n}\n\nasync function loadLicenses() {\n  loading.value = true;\n  try {\n    licenses.value = await listLicenses();\n  } catch (err) {\n    message.error(err.message || '加载许可证失败');\n  } finally {\n    loading.value = false;\n  }\n}\n\nfunction resetEditor(data) {\n  Object.keys(editor).forEach((k) => delete editor[k]);\n  Object.assign(editor, {\n    id: '',\n    product: 'supnet',\n    status: 1,\n    maxClients: 0,\n    maxProxies: 0,\n    notBefore: 0,\n    expiresAt: 0,\n    machineCode: '',\n    comment: '',\n    ...data\n  });\n}\n\nfunction openCreate() {\n  editing.value = false;\n  resetEditor({});\n  editorOpen.value = true;\n}\n\nfunction openEdit(record) {\n  editing.value = true;\n  resetEditor(record);\n  editorOpen.value = true;\n}\n\nasync function submitEditor() {\n  if (!editor.id) {\n    message.warning('许可证 ID 不能为空');\n    return;\n  }\n  submitting.value = true;\n  try {\n    if (editing.value) {\n      await updateLicense(editor.id, { ...editor });\n    } else {\n      await createLicense({ ...editor });\n    }\n    message.success('已保存');\n    editorOpen.value = false;\n    await Promise.all([loadConfig(), loadLicenses()]);\n  } catch (err) {\n    message.error(err.message || '保存失败');\n  } finally {\n    submitting.value = false;\n  }\n}\n\nasync function remove(id) {\n  try {\n    await deleteLicense(id);\n    message.success('已删除');\n    await Promise.all([loadConfig(), loadLicenses()]);\n  } catch (err) {\n    message.error(err.message || '删除失败');\n  }\n}\n\nfunction openImport() {\n  importForm.license = '';\n  importForm.comment = '';\n  importForm.activate = true;\n  importOpen.value = true;\n}\n\nasync function activate(id) {\n  try {\n    await activateLicense(id);\n    message.success('已设为当前授权');\n    await Promise.all([loadConfig(), loadLicenses()]);\n  } catch (err) {\n    message.error(err.message || '启用失败');\n  }\n}\n\nasync function submitImport() {\n  if (!importForm.license.trim()) {\n    message.warning('请粘贴 .sigil 内容');\n    return;\n  }\n  importing.value = true;\n  try {\n    await importLicense({\n      license: importForm.license.trim(),\n      comment: importForm.comment,\n      activate: importForm.activate\n    });\n    message.success('导入成功');\n    importOpen.value = false;\n    await Promise.all([loadConfig(), loadLicenses()]);\n  } catch (err) {\n    message.error(err.message || '导入失败');\n  } finally {\n    importing.value = false;\n  }\n}\n\nonMounted(async () => {\n  await Promise.all([loadConfig(), loadLicenses()]);\n});\n</script>\n\n<style scoped>\n.license-page {\n  padding: 24px;\n}\n.danger {\n  color: #cf1322;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 3386
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ LicenseList)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./src/utils/request.js
var request = __webpack_require__(8070);
;// ./src/api/license.js
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

function getLicenseConfig() {
  return _getLicenseConfig.apply(this, arguments);
}
function _getLicenseConfig() {
  _getLicenseConfig = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var res;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return request/* default */.A.get('/license/config');
        case 1:
          res = _context.v;
          return _context.a(2, res.data || {});
      }
    }, _callee);
  }));
  return _getLicenseConfig.apply(this, arguments);
}
function updateLicenseConfig(_x) {
  return _updateLicenseConfig.apply(this, arguments);
}
function _updateLicenseConfig() {
  _updateLicenseConfig = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(cfg) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return request/* default */.A.put('/license/config', cfg);
        case 1:
          res = _context2.v;
          return _context2.a(2, res.data || {});
      }
    }, _callee2);
  }));
  return _updateLicenseConfig.apply(this, arguments);
}
function listLicenses() {
  return _listLicenses.apply(this, arguments);
}
function _listLicenses() {
  _listLicenses = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return request/* default */.A.get('/licenses');
        case 1:
          res = _context3.v;
          return _context3.a(2, res.data || []);
      }
    }, _callee3);
  }));
  return _listLicenses.apply(this, arguments);
}
function createLicense(_x2) {
  return _createLicense.apply(this, arguments);
}
function _createLicense() {
  _createLicense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(payload) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return request/* default */.A.post('/licenses', payload);
        case 1:
          res = _context4.v;
          return _context4.a(2, res.data);
      }
    }, _callee4);
  }));
  return _createLicense.apply(this, arguments);
}
function updateLicense(_x3, _x4) {
  return _updateLicense.apply(this, arguments);
}
function _updateLicense() {
  _updateLicense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id, payload) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return request/* default */.A.put("/licenses/".concat(id), payload);
        case 1:
          res = _context5.v;
          return _context5.a(2, res.data);
      }
    }, _callee5);
  }));
  return _updateLicense.apply(this, arguments);
}
function deleteLicense(_x5) {
  return _deleteLicense.apply(this, arguments);
}
function _deleteLicense() {
  _deleteLicense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id) {
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return request/* default */.A["delete"]("/licenses/".concat(id));
        case 1:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  return _deleteLicense.apply(this, arguments);
}
function importLicense(_x6) {
  return _importLicense.apply(this, arguments);
}
function _importLicense() {
  _importLicense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(payload) {
    var res;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return request/* default */.A.post('/licenses/import', payload);
        case 1:
          res = _context7.v;
          return _context7.a(2, res.data);
      }
    }, _callee7);
  }));
  return _importLicense.apply(this, arguments);
}
function activateLicense(_x7) {
  return _activateLicense.apply(this, arguments);
}
function _activateLicense() {
  _activateLicense = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(id) {
    var res;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.n) {
        case 0:
          _context8.n = 1;
          return request/* default */.A.put("/licenses/".concat(id, "/activate"));
        case 1:
          res = _context8.v;
          return _context8.a(2, res.data);
      }
    }, _callee8);
  }));
  return _activateLicense.apply(this, arguments);
}
/* harmony default export */ const license = ({
  getLicenseConfig: getLicenseConfig,
  updateLicenseConfig: updateLicenseConfig,
  listLicenses: listLicenses,
  createLicense: createLicense,
  updateLicense: updateLicense,
  deleteLicense: deleteLicense,
  importLicense: importLicense,
  activateLicense: activateLicense
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/licenses/LicenseList.vue?vue&type=script&setup=true&lang=js
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function LicenseListvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u), LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (LicenseListvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, LicenseListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function LicenseListvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { LicenseListvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { LicenseListvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "license-page"
};
var _hoisted_2 = ["onClick"];
var _hoisted_3 = ["onClick"];



/* harmony default export */ const LicenseListvue_type_script_setup_true_lang_js = ({
  __name: 'LicenseList',
  setup: function setup(__props) {
    var config = (0,vue_esm_bundler/* reactive */.Kh)({
      enabled: false,
      requireLicense: false,
      activeLicenseId: '',
      trustedPublicKey: '',
      trustedKeyId: '',
      coreSm3: '',
      maxClientsDefault: 0,
      maxProxiesDefault: 0
    });
    var licenses = (0,vue_esm_bundler/* ref */.KR)([]);
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var savingConfig = (0,vue_esm_bundler/* ref */.KR)(false);
    var editorOpen = (0,vue_esm_bundler/* ref */.KR)(false);
    var editing = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var editor = (0,vue_esm_bundler/* reactive */.Kh)({});
    var importOpen = (0,vue_esm_bundler/* ref */.KR)(false);
    var importing = (0,vue_esm_bundler/* ref */.KR)(false);
    var importForm = (0,vue_esm_bundler/* reactive */.Kh)({
      license: '',
      comment: '',
      activate: true
    });
    var columns = [{
      title: '许可证 ID',
      dataIndex: 'id',
      key: 'id',
      ellipsis: true
    }, {
      title: '产品',
      dataIndex: 'product',
      key: 'product',
      width: 120
    }, {
      title: '最大客户端',
      dataIndex: 'maxClients',
      key: 'maxClients',
      width: 110
    }, {
      title: '最大端口转发',
      dataIndex: 'maxProxies',
      key: 'maxProxies',
      width: 120
    }, {
      title: '有效期',
      key: 'expires',
      width: 180
    }, {
      title: '状态',
      key: 'status',
      width: 90
    }, {
      title: '操作',
      key: 'action',
      width: 120
    }];
    function formatTime(ts) {
      if (!ts) return '-';
      return new Date(ts * 1000).toLocaleString();
    }
    function loadConfig() {
      return _loadConfig.apply(this, arguments);
    }
    function _loadConfig() {
      _loadConfig = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var cfg, _t;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return getLicenseConfig();
            case 1:
              cfg = _context2.v;
              Object.assign(config, cfg || {});
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t = _context2.v;
              message/* default */.Ay.error(_t.message || '加载授权配置失败');
            case 3:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 2]]);
      }));
      return _loadConfig.apply(this, arguments);
    }
    function saveConfig() {
      return _saveConfig.apply(this, arguments);
    }
    function _saveConfig() {
      _saveConfig = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var _t2;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              savingConfig.value = true;
              _context3.p = 1;
              _context3.n = 2;
              return updateLicenseConfig(_objectSpread({}, config));
            case 2:
              message/* default */.Ay.success('授权配置已保存');
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t2 = _context3.v;
              message/* default */.Ay.error(_t2.message || '保存失败');
            case 4:
              _context3.p = 4;
              savingConfig.value = false;
              return _context3.f(4);
            case 5:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3, 4, 5]]);
      }));
      return _saveConfig.apply(this, arguments);
    }
    function loadLicenses() {
      return _loadLicenses.apply(this, arguments);
    }
    function _loadLicenses() {
      _loadLicenses = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee4() {
        var _t3;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              loading.value = true;
              _context4.p = 1;
              _context4.n = 2;
              return listLicenses();
            case 2:
              licenses.value = _context4.v;
              _context4.n = 4;
              break;
            case 3:
              _context4.p = 3;
              _t3 = _context4.v;
              message/* default */.Ay.error(_t3.message || '加载许可证失败');
            case 4:
              _context4.p = 4;
              loading.value = false;
              return _context4.f(4);
            case 5:
              return _context4.a(2);
          }
        }, _callee4, null, [[1, 3, 4, 5]]);
      }));
      return _loadLicenses.apply(this, arguments);
    }
    function resetEditor(data) {
      Object.keys(editor).forEach(function (k) {
        return delete editor[k];
      });
      Object.assign(editor, _objectSpread({
        id: '',
        product: 'supnet',
        status: 1,
        maxClients: 0,
        maxProxies: 0,
        notBefore: 0,
        expiresAt: 0,
        machineCode: '',
        comment: ''
      }, data));
    }
    function openCreate() {
      editing.value = false;
      resetEditor({});
      editorOpen.value = true;
    }
    function openEdit(record) {
      editing.value = true;
      resetEditor(record);
      editorOpen.value = true;
    }
    function submitEditor() {
      return _submitEditor.apply(this, arguments);
    }
    function _submitEditor() {
      _submitEditor = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee5() {
        var _t4;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              if (editor.id) {
                _context5.n = 1;
                break;
              }
              message/* default */.Ay.warning('许可证 ID 不能为空');
              return _context5.a(2);
            case 1:
              submitting.value = true;
              _context5.p = 2;
              if (!editing.value) {
                _context5.n = 4;
                break;
              }
              _context5.n = 3;
              return updateLicense(editor.id, _objectSpread({}, editor));
            case 3:
              _context5.n = 5;
              break;
            case 4:
              _context5.n = 5;
              return createLicense(_objectSpread({}, editor));
            case 5:
              message/* default */.Ay.success('已保存');
              editorOpen.value = false;
              _context5.n = 6;
              return Promise.all([loadConfig(), loadLicenses()]);
            case 6:
              _context5.n = 8;
              break;
            case 7:
              _context5.p = 7;
              _t4 = _context5.v;
              message/* default */.Ay.error(_t4.message || '保存失败');
            case 8:
              _context5.p = 8;
              submitting.value = false;
              return _context5.f(8);
            case 9:
              return _context5.a(2);
          }
        }, _callee5, null, [[2, 7, 8, 9]]);
      }));
      return _submitEditor.apply(this, arguments);
    }
    function remove(_x) {
      return _remove.apply(this, arguments);
    }
    function _remove() {
      _remove = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee6(id) {
        var _t5;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              _context6.p = 0;
              _context6.n = 1;
              return deleteLicense(id);
            case 1:
              message/* default */.Ay.success('已删除');
              _context6.n = 2;
              return Promise.all([loadConfig(), loadLicenses()]);
            case 2:
              _context6.n = 4;
              break;
            case 3:
              _context6.p = 3;
              _t5 = _context6.v;
              message/* default */.Ay.error(_t5.message || '删除失败');
            case 4:
              return _context6.a(2);
          }
        }, _callee6, null, [[0, 3]]);
      }));
      return _remove.apply(this, arguments);
    }
    function openImport() {
      importForm.license = '';
      importForm.comment = '';
      importForm.activate = true;
      importOpen.value = true;
    }
    function activate(_x2) {
      return _activate.apply(this, arguments);
    }
    function _activate() {
      _activate = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee7(id) {
        var _t6;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context7) {
          while (1) switch (_context7.p = _context7.n) {
            case 0:
              _context7.p = 0;
              _context7.n = 1;
              return activateLicense(id);
            case 1:
              message/* default */.Ay.success('已设为当前授权');
              _context7.n = 2;
              return Promise.all([loadConfig(), loadLicenses()]);
            case 2:
              _context7.n = 4;
              break;
            case 3:
              _context7.p = 3;
              _t6 = _context7.v;
              message/* default */.Ay.error(_t6.message || '启用失败');
            case 4:
              return _context7.a(2);
          }
        }, _callee7, null, [[0, 3]]);
      }));
      return _activate.apply(this, arguments);
    }
    function submitImport() {
      return _submitImport.apply(this, arguments);
    }
    function _submitImport() {
      _submitImport = LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee8() {
        var _t7;
        return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context8) {
          while (1) switch (_context8.p = _context8.n) {
            case 0:
              if (importForm.license.trim()) {
                _context8.n = 1;
                break;
              }
              message/* default */.Ay.warning('请粘贴 .sigil 内容');
              return _context8.a(2);
            case 1:
              importing.value = true;
              _context8.p = 2;
              _context8.n = 3;
              return importLicense({
                license: importForm.license.trim(),
                comment: importForm.comment,
                activate: importForm.activate
              });
            case 3:
              message/* default */.Ay.success('导入成功');
              importOpen.value = false;
              _context8.n = 4;
              return Promise.all([loadConfig(), loadLicenses()]);
            case 4:
              _context8.n = 6;
              break;
            case 5:
              _context8.p = 5;
              _t7 = _context8.v;
              message/* default */.Ay.error(_t7.message || '导入失败');
            case 6:
              _context8.p = 6;
              importing.value = false;
              return _context8.f(6);
            case 7:
              return _context8.a(2);
          }
        }, _callee8, null, [[2, 5, 6, 7]]);
      }));
      return _submitImport.apply(this, arguments);
    }
    (0,vue_esm_bundler/* onMounted */.sV)(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/LicenseListvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
      return LicenseListvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return Promise.all([loadConfig(), loadLicenses()]);
          case 1:
            return _context.a(2);
        }
      }, _callee);
    })));
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_popconfirm = (0,vue_esm_bundler/* resolveComponent */.g2)("a-popconfirm");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "授权配置",
        bordered: false
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            loading: savingConfig.value,
            onClick: saveConfig
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("保存配置", -1 /* CACHED */)]));
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["loading"])];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 16
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "启用授权"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                            checked: config.enabled,
                            "onUpdate:checked": _cache[0] || (_cache[0] = function ($event) {
                              return config.enabled = $event;
                            })
                          }, null, 8 /* PROPS */, ["checked"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "强制要求许可证"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                            checked: config.requireLicense,
                            "onUpdate:checked": _cache[1] || (_cache[1] = function ($event) {
                              return config.requireLicense = $event;
                            })
                          }, null, 8 /* PROPS */, ["checked"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "默认最大客户端数"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: config.maxClientsDefault,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return config.maxClientsDefault = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "默认最大端口转发数"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: config.maxProxiesDefault,
                            "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                              return config.maxProxiesDefault = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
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
                        label: "可信签发公钥（SEC1 未压缩 hex）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                            value: config.trustedPublicKey,
                            "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                              return config.trustedPublicKey = $event;
                            }),
                            rows: 2
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "可信 Key ID"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: config.trustedKeyId,
                            "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                              return config.trustedKeyId = $event;
                            })
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 6
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "Core SM3（可选固定）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: config.coreSm3,
                            "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                              return config.coreSm3 = $event;
                            })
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
        title: "许可证",
        bordered: false,
        style: {
          "margin-top": "16px"
        }
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                onClick: openCreate
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[22] || (_cache[22] = [(0,vue_esm_bundler/* createTextVNode */.eW)("新增", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                onClick: openImport
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)("导入 .sigil", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                loading: loading.value,
                onClick: loadLicenses
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[24] || (_cache[24] = [(0,vue_esm_bundler/* createTextVNode */.eW)("刷新", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"])];
            }),
            _: 1 /* STABLE */
          })];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
            columns: columns,
            "data-source": licenses.value,
            "row-key": function rowKey(r) {
              return r.id;
            },
            size: "middle"
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref2) {
              var column = _ref2.column,
                record = _ref2.record;
              return [column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 0
              }, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                color: record.status === 1 ? 'green' : 'red'
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.status === 1 ? '启用' : '停用'), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"]), config.activeLicenseId === record.id ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 0,
                color: "blue"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[25] || (_cache[25] = [(0,vue_esm_bundler/* createTextVNode */.eW)("当前", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)], 64 /* STABLE_FRAGMENT */)) : column.key === 'expires' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 1
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.expiresAt ? formatTime(record.expiresAt) : '永久'), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
                key: 2
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [config.activeLicenseId !== record.id ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("a", {
                    key: 0,
                    onClick: function onClick($event) {
                      return activate(record.id);
                    }
                  }, "设为当前", 8 /* PROPS */, _hoisted_2)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createElementVNode */.Lk)("a", {
                    onClick: function onClick($event) {
                      return openEdit(record);
                    }
                  }, "编辑", 8 /* PROPS */, _hoisted_3), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_popconfirm, {
                    title: "删除该许可证？",
                    onConfirm: function onConfirm($event) {
                      return remove(record.id);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[26] || (_cache[26] = [(0,vue_esm_bundler/* createElementVNode */.Lk)("a", {
                        "class": "danger"
                      }, "删除", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onConfirm"])];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "row-key"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: editorOpen.value,
        "onUpdate:open": _cache[16] || (_cache[16] = function ($event) {
          return editorOpen.value = $event;
        }),
        title: editing.value ? '编辑许可证' : '新增许可证',
        onOk: submitEditor,
        "confirm-loading": submitting.value
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "许可证 ID",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: editor.id,
                    "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                      return editor.id = $event;
                    }),
                    disabled: editing.value
                  }, null, 8 /* PROPS */, ["value", "disabled"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 12
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "产品"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: editor.product,
                            "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                              return editor.product = $event;
                            })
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
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                            value: editor.status,
                            "onUpdate:value": _cache[9] || (_cache[9] = function ($event) {
                              return editor.status = $event;
                            })
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 1
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[27] || (_cache[27] = [(0,vue_esm_bundler/* createTextVNode */.eW)("启用", -1 /* CACHED */)]));
                                }),
                                _: 1 /* STABLE */
                              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 2
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[28] || (_cache[28] = [(0,vue_esm_bundler/* createTextVNode */.eW)("停用", -1 /* CACHED */)]));
                                }),
                                _: 1 /* STABLE */
                              })];
                            }),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                gutter: 12
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "最大客户端数"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: editor.maxClients,
                            "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
                              return editor.maxClients = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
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
                        label: "最大端口转发数"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: editor.maxProxies,
                            "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
                              return editor.maxProxies = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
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
                gutter: 12
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "生效时间戳"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: editor.notBefore,
                            "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
                              return editor.notBefore = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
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
                        label: "过期时间戳（0=永久）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: editor.expiresAt,
                            "onUpdate:value": _cache[13] || (_cache[13] = function ($event) {
                              return editor.expiresAt = $event;
                            }),
                            min: 0,
                            style: {
                              "width": "100%"
                            }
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
                label: "机器码（可选）"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: editor.machineCode,
                    "onUpdate:value": _cache[14] || (_cache[14] = function ($event) {
                      return editor.machineCode = $event;
                    })
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "备注"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: editor.comment,
                    "onUpdate:value": _cache[15] || (_cache[15] = function ($event) {
                      return editor.comment = $event;
                    })
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title", "confirm-loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: importOpen.value,
        "onUpdate:open": _cache[20] || (_cache[20] = function ($event) {
          return importOpen.value = $event;
        }),
        title: "导入 .sigil 许可证",
        onOk: submitImport,
        "confirm-loading": importing.value
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "sigil 内容（base64 或 hex）",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: importForm.license,
                    "onUpdate:value": _cache[17] || (_cache[17] = function ($event) {
                      return importForm.license = $event;
                    }),
                    rows: 6,
                    placeholder: "粘贴 .sigil 文件的 base64/hex 内容"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "备注"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: importForm.comment,
                    "onUpdate:value": _cache[18] || (_cache[18] = function ($event) {
                      return importForm.comment = $event;
                    })
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "导入后设为当前授权"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
                    checked: importForm.activate,
                    "onUpdate:checked": _cache[19] || (_cache[19] = function ($event) {
                      return importForm.activate = $event;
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
      }, 8 /* PROPS */, ["open", "confirm-loading"])]);
    };
  }
});
;// ./src/pages/licenses/LicenseList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/licenses/LicenseList.vue?vue&type=style&index=0&id=455ade8a&scoped=true&lang=css
var LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css = __webpack_require__(537);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/licenses/LicenseList.vue?vue&type=style&index=0&id=455ade8a&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const licenses_LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css = (LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css/* default */.A && LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css/* default */.A.locals ? LicenseListvue_type_style_index_0_id_455ade8a_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/licenses/LicenseList.vue?vue&type=style&index=0&id=455ade8a&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/licenses/LicenseList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(LicenseListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-455ade8a"]])

/* harmony default export */ const LicenseList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=386.chunk.js.map