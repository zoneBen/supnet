"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[462],{

/***/ 6236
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
.download-page[data-v-2829ef91] {
  padding: 24px;
}
.target[data-v-2829ef91] {
  font-family: monospace;
}
.url[data-v-2829ef91] {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  word-break: break-all;
}
.err[data-v-2829ef91] {
  color: #cf1322;
  font-size: 12px;
  margin-top: 4px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/downloads/DownloadList.vue"],"names":[],"mappings":";AAsNA;EACE,aAAa;AACf;AACA;EACE,sBAAsB;AACxB;AACA;EACE,0BAA0B;EAC1B,eAAe;EACf,qBAAqB;AACvB;AACA;EACE,cAAc;EACd,eAAe;EACf,eAAe;AACjB","sourcesContent":["<template>\n  <div class=\"download-page\">\n    <a-card title=\"下发下载任务\" :bordered=\"false\">\n      <a-form :model=\"form\" layout=\"vertical\" @finish=\"submit\">\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"目标客户端\" required>\n              <a-select\n                v-model:value=\"form.clientId\"\n                show-search\n                placeholder=\"选择在线客户端\"\n                option-filter-prop=\"label\"\n                :loading=\"loadingClients\"\n              >\n                <a-select-option\n                  v-for=\"c in clients\"\n                  :key=\"c.id\"\n                  :value=\"c.id\"\n                  :label=\"`${c.name || c.hostname || c.id} (${c.ip || '-'})`\"\n                >\n                  {{ c.name || c.hostname || c.id }} ({{ c.ip || '-' }})\n                </a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"16\">\n            <a-form-item label=\"下载地址 URL\" required>\n              <a-input v-model:value=\"form.url\" placeholder=\"https://example.com/file.tar.gz\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"10\">\n            <a-form-item label=\"保存路径\" required>\n              <a-input v-model:value=\"form.savePath\" placeholder=\"/tmp/file.tar.gz 或 C:\\\\tmp\\\\file.zip\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"SHA256 校验（可选）\">\n              <a-input v-model:value=\"form.sha256\" placeholder=\"下载完成后校验，不匹配则失败\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"3\">\n            <a-form-item label=\"超时（秒）\">\n              <a-input-number v-model:value=\"form.timeout\" :min=\"1\" :max=\"86400\" style=\"width: 100%\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"3\">\n            <a-form-item label=\" \">\n              <a-button type=\"primary\" html-type=\"submit\" :loading=\"submitting\" block>下发</a-button>\n            </a-form-item>\n          </a-col>\n        </a-row>\n      </a-form>\n    </a-card>\n\n    <a-card title=\"下载任务\" :bordered=\"false\" style=\"margin-top: 16px\">\n      <template #extra>\n        <a-space>\n          <a-button :loading=\"loadingTasks\" @click=\"loadTasks\">刷新</a-button>\n        </a-space>\n      </template>\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"tasks\"\n        :row-key=\"(r) => r.taskId\"\n        :pagination=\"{ pageSize: 10 }\"\n        size=\"middle\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'status'\">\n            <a-tag :color=\"statusColor(record.status)\">{{ statusText(record.status) }}</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'progress'\">\n            <a-progress\n              :percent=\"record.progress || 0\"\n              :status=\"record.status === 'failed' ? 'exception' : record.status === 'success' ? 'success' : 'active'\"\n              size=\"small\"\n            />\n          </template>\n          <template v-else-if=\"column.key === 'size'\">\n            {{ formatBytes(record.received) }}<span v-if=\"record.total > 0\"> / {{ formatBytes(record.total) }}</span>\n          </template>\n          <template v-else-if=\"column.key === 'target'\">\n            <div class=\"target\">{{ record.savePath }}</div>\n            <div class=\"url\">{{ record.url }}</div>\n            <div v-if=\"record.error\" class=\"err\">{{ record.error }}</div>\n          </template>\n          <template v-else-if=\"column.key === 'time'\">\n            {{ formatTime(record.updatedAt) }}\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n  </div>\n</template>\n\n<script setup>\nimport { ref, reactive, onMounted, onBeforeUnmount } from 'vue';\nimport { message } from 'ant-design-vue';\nimport { getClientList } from '@/api/client';\nimport { startDownload, getDownloadTasks } from '@/api/download';\n\nconst clients = ref([]);\nconst tasks = ref([]);\nconst loadingClients = ref(false);\nconst loadingTasks = ref(false);\nconst submitting = ref(false);\nlet timer = null;\n\nconst form = reactive({\n  clientId: undefined,\n  url: '',\n  savePath: '',\n  sha256: '',\n  timeout: 600\n});\n\nconst columns = [\n  { title: '客户端', dataIndex: 'clientId', key: 'clientId', width: 180, ellipsis: true },\n  { title: '目标 / 来源', key: 'target' },\n  { title: '状态', key: 'status', width: 100 },\n  { title: '进度', key: 'progress', width: 160 },\n  { title: '大小', key: 'size', width: 160 },\n  { title: '更新时间', key: 'time', width: 180 }\n];\n\nfunction statusText(s) {\n  return { pending: '排队中', running: '下载中', success: '成功', failed: '失败' }[s] || s || '-';\n}\n\nfunction statusColor(s) {\n  return { pending: 'default', running: 'processing', success: 'success', failed: 'error' }[s] || 'default';\n}\n\nfunction formatBytes(n) {\n  if (!n || n <= 0) return '0 B';\n  const units = ['B', 'KB', 'MB', 'GB', 'TB'];\n  let v = n;\n  let i = 0;\n  while (v >= 1024 && i < units.length - 1) {\n    v /= 1024;\n    i++;\n  }\n  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;\n}\n\nfunction formatTime(ts) {\n  if (!ts) return '-';\n  return new Date(ts * 1000).toLocaleString();\n}\n\nasync function loadClients() {\n  loadingClients.value = true;\n  try {\n    const res = await getClientList();\n    clients.value = Array.isArray(res) ? res : (res.data || []);\n  } catch (err) {\n    message.error(err.message || '加载客户端失败');\n  } finally {\n    loadingClients.value = false;\n  }\n}\n\nasync function loadTasks() {\n  loadingTasks.value = true;\n  try {\n    tasks.value = await getDownloadTasks();\n  } catch (err) {\n    message.error(err.message || '加载下载任务失败');\n  } finally {\n    loadingTasks.value = false;\n  }\n}\n\nasync function submit() {\n  if (!form.clientId) {\n    message.warning('请选择目标客户端');\n    return;\n  }\n  if (!form.url || !form.savePath) {\n    message.warning('下载地址与保存路径均为必填');\n    return;\n  }\n  submitting.value = true;\n  try {\n    await startDownload(form.clientId, {\n      url: form.url,\n      savePath: form.savePath,\n      sha256: form.sha256,\n      timeout: form.timeout\n    });\n    message.success('下载任务已下发');\n    form.url = '';\n    form.sha256 = '';\n    await loadTasks();\n  } catch (err) {\n    message.error(err.message || '下发失败');\n  } finally {\n    submitting.value = false;\n  }\n}\n\nonMounted(async () => {\n  await Promise.all([loadClients(), loadTasks()]);\n  timer = setInterval(loadTasks, 2000);\n});\n\nonBeforeUnmount(() => {\n  if (timer) clearInterval(timer);\n});\n</script>\n\n<style scoped>\n.download-page {\n  padding: 24px;\n}\n.target {\n  font-family: monospace;\n}\n.url {\n  color: rgba(0, 0, 0, 0.45);\n  font-size: 12px;\n  word-break: break-all;\n}\n.err {\n  color: #cf1322;\n  font-size: 12px;\n  margin-top: 4px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4462
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ DownloadList)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./src/api/client.js
var client = __webpack_require__(9615);
// EXTERNAL MODULE: ./src/utils/request.js
var request = __webpack_require__(8070);
;// ./src/api/download.js
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }


// 向客户端下发下载任务
function startDownload(_x, _x2) {
  return _startDownload.apply(this, arguments);
}

// 获取下载任务列表
function _startDownload() {
  _startDownload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(clientId, payload) {
    var res;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          _context.n = 1;
          return request/* default */.A.post("/clients/".concat(clientId, "/download"), payload);
        case 1:
          res = _context.v;
          return _context.a(2, res.data);
      }
    }, _callee);
  }));
  return _startDownload.apply(this, arguments);
}
function getDownloadTasks(_x3) {
  return _getDownloadTasks.apply(this, arguments);
}
function _getDownloadTasks() {
  _getDownloadTasks = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(clientId) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return request/* default */.A.get('/downloads', {
            params: clientId ? {
              clientId: clientId
            } : {}
          });
        case 1:
          res = _context2.v;
          return _context2.a(2, res.data || []);
      }
    }, _callee2);
  }));
  return _getDownloadTasks.apply(this, arguments);
}
/* harmony default export */ const download = ({
  startDownload: startDownload,
  getDownloadTasks: getDownloadTasks
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/downloads/DownloadList.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function DownloadListvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u), DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (DownloadListvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, DownloadListvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function DownloadListvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function DownloadListvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { DownloadListvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { DownloadListvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "download-page"
};
var _hoisted_2 = {
  key: 0
};
var _hoisted_3 = {
  "class": "target"
};
var _hoisted_4 = {
  "class": "url"
};
var _hoisted_5 = {
  key: 0,
  "class": "err"
};




/* harmony default export */ const DownloadListvue_type_script_setup_true_lang_js = ({
  __name: 'DownloadList',
  setup: function setup(__props) {
    var clients = (0,vue_esm_bundler/* ref */.KR)([]);
    var tasks = (0,vue_esm_bundler/* ref */.KR)([]);
    var loadingClients = (0,vue_esm_bundler/* ref */.KR)(false);
    var loadingTasks = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var timer = null;
    var form = (0,vue_esm_bundler/* reactive */.Kh)({
      clientId: undefined,
      url: '',
      savePath: '',
      sha256: '',
      timeout: 600
    });
    var columns = [{
      title: '客户端',
      dataIndex: 'clientId',
      key: 'clientId',
      width: 180,
      ellipsis: true
    }, {
      title: '目标 / 来源',
      key: 'target'
    }, {
      title: '状态',
      key: 'status',
      width: 100
    }, {
      title: '进度',
      key: 'progress',
      width: 160
    }, {
      title: '大小',
      key: 'size',
      width: 160
    }, {
      title: '更新时间',
      key: 'time',
      width: 180
    }];
    function statusText(s) {
      return {
        pending: '排队中',
        running: '下载中',
        success: '成功',
        failed: '失败'
      }[s] || s || '-';
    }
    function statusColor(s) {
      return {
        pending: 'default',
        running: 'processing',
        success: 'success',
        failed: 'error'
      }[s] || 'default';
    }
    function formatBytes(n) {
      if (!n || n <= 0) return '0 B';
      var units = ['B', 'KB', 'MB', 'GB', 'TB'];
      var v = n;
      var i = 0;
      while (v >= 1024 && i < units.length - 1) {
        v /= 1024;
        i++;
      }
      return "".concat(v.toFixed(i === 0 ? 0 : 1), " ").concat(units[i]);
    }
    function formatTime(ts) {
      if (!ts) return '-';
      return new Date(ts * 1000).toLocaleString();
    }
    function loadClients() {
      return _loadClients.apply(this, arguments);
    }
    function _loadClients() {
      _loadClients = DownloadListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/DownloadListvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var res, _t;
        return DownloadListvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              loadingClients.value = true;
              _context2.p = 1;
              _context2.n = 2;
              return (0,client/* getClientList */.ai)();
            case 2:
              res = _context2.v;
              clients.value = Array.isArray(res) ? res : res.data || [];
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t = _context2.v;
              message/* default */.Ay.error(_t.message || '加载客户端失败');
            case 4:
              _context2.p = 4;
              loadingClients.value = false;
              return _context2.f(4);
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3, 4, 5]]);
      }));
      return _loadClients.apply(this, arguments);
    }
    function loadTasks() {
      return _loadTasks.apply(this, arguments);
    }
    function _loadTasks() {
      _loadTasks = DownloadListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/DownloadListvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var _t2;
        return DownloadListvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              loadingTasks.value = true;
              _context3.p = 1;
              _context3.n = 2;
              return getDownloadTasks();
            case 2:
              tasks.value = _context3.v;
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t2 = _context3.v;
              message/* default */.Ay.error(_t2.message || '加载下载任务失败');
            case 4:
              _context3.p = 4;
              loadingTasks.value = false;
              return _context3.f(4);
            case 5:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3, 4, 5]]);
      }));
      return _loadTasks.apply(this, arguments);
    }
    function submit() {
      return _submit.apply(this, arguments);
    }
    function _submit() {
      _submit = DownloadListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/DownloadListvue_type_script_setup_true_lang_js_regenerator().m(function _callee4() {
        var _t3;
        return DownloadListvue_type_script_setup_true_lang_js_regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (form.clientId) {
                _context4.n = 1;
                break;
              }
              message/* default */.Ay.warning('请选择目标客户端');
              return _context4.a(2);
            case 1:
              if (!(!form.url || !form.savePath)) {
                _context4.n = 2;
                break;
              }
              message/* default */.Ay.warning('下载地址与保存路径均为必填');
              return _context4.a(2);
            case 2:
              submitting.value = true;
              _context4.p = 3;
              _context4.n = 4;
              return startDownload(form.clientId, {
                url: form.url,
                savePath: form.savePath,
                sha256: form.sha256,
                timeout: form.timeout
              });
            case 4:
              message/* default */.Ay.success('下载任务已下发');
              form.url = '';
              form.sha256 = '';
              _context4.n = 5;
              return loadTasks();
            case 5:
              _context4.n = 7;
              break;
            case 6:
              _context4.p = 6;
              _t3 = _context4.v;
              message/* default */.Ay.error(_t3.message || '下发失败');
            case 7:
              _context4.p = 7;
              submitting.value = false;
              return _context4.f(7);
            case 8:
              return _context4.a(2);
          }
        }, _callee4, null, [[3, 6, 7, 8]]);
      }));
      return _submit.apply(this, arguments);
    }
    (0,vue_esm_bundler/* onMounted */.sV)(/*#__PURE__*/DownloadListvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/DownloadListvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
      return DownloadListvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return Promise.all([loadClients(), loadTasks()]);
          case 1:
            timer = setInterval(loadTasks, 2000);
          case 2:
            return _context.a(2);
        }
      }, _callee);
    })));
    (0,vue_esm_bundler/* onBeforeUnmount */.xo)(function () {
      if (timer) clearInterval(timer);
    });
    return function (_ctx, _cache) {
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_progress = (0,vue_esm_bundler/* resolveComponent */.g2)("a-progress");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "下发下载任务",
        bordered: false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: form,
            layout: "vertical",
            onFinish: submit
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
                        label: "目标客户端",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                            value: form.clientId,
                            "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                              return form.clientId = $event;
                            }),
                            "show-search": "",
                            placeholder: "选择在线客户端",
                            "option-filter-prop": "label",
                            loading: loadingClients.value
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(clients.value, function (c) {
                                return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_select_option, {
                                  key: c.id,
                                  value: c.id,
                                  label: "".concat(c.name || c.hostname || c.id, " (").concat(c.ip || '-', ")")
                                }, {
                                  "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                    return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(c.name || c.hostname || c.id) + " (" + (0,vue_esm_bundler/* toDisplayString */.v_)(c.ip || '-') + ") ", 1 /* TEXT */)];
                                  }),
                                  _: 2 /* DYNAMIC */
                                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["value", "label"]);
                              }), 128 /* KEYED_FRAGMENT */))];
                            }),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["value", "loading"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 16
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "下载地址 URL",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.url,
                            "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                              return form.url = $event;
                            }),
                            placeholder: "https://example.com/file.tar.gz"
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
                    md: 10
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "保存路径",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.savePath,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return form.savePath = $event;
                            }),
                            placeholder: "/tmp/file.tar.gz 或 C:\\\\tmp\\\\file.zip"
                          }, null, 8 /* PROPS */, ["value"])];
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
                        label: "SHA256 校验（可选）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.sha256,
                            "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                              return form.sha256 = $event;
                            }),
                            placeholder: "下载完成后校验，不匹配则失败"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    xs: 24,
                    md: 3
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "超时（秒）"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                            value: form.timeout,
                            "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                              return form.timeout = $event;
                            }),
                            min: 1,
                            max: 86400,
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
                    md: 3
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: " "
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                            type: "primary",
                            "html-type": "submit",
                            loading: submitting.value,
                            block: ""
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[5] || (_cache[5] = [(0,vue_esm_bundler/* createTextVNode */.eW)("下发", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["loading"])];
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
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        title: "下载任务",
        bordered: false,
        style: {
          "margin-top": "16px"
        }
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                loading: loadingTasks.value,
                onClick: loadTasks
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[6] || (_cache[6] = [(0,vue_esm_bundler/* createTextVNode */.eW)("刷新", -1 /* CACHED */)]));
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
            "data-source": tasks.value,
            "row-key": function rowKey(r) {
              return r.taskId;
            },
            pagination: {
              pageSize: 10
            },
            size: "middle"
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref2) {
              var column = _ref2.column,
                record = _ref2.record;
              return [column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 0,
                color: statusColor(record.status)
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(statusText(record.status)), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'progress' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_progress, {
                key: 1,
                percent: record.progress || 0,
                status: record.status === 'failed' ? 'exception' : record.status === 'success' ? 'success' : 'active',
                size: "small"
              }, null, 8 /* PROPS */, ["percent", "status"])) : column.key === 'size' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 2
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.received)), 1 /* TEXT */), record.total > 0 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_2, " / " + (0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.total)), 1 /* TEXT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)], 64 /* STABLE_FRAGMENT */)) : column.key === 'target' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 3
              }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, (0,vue_esm_bundler/* toDisplayString */.v_)(record.savePath), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, (0,vue_esm_bundler/* toDisplayString */.v_)(record.url), 1 /* TEXT */), record.error ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.error), 1 /* TEXT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)], 64 /* STABLE_FRAGMENT */)) : column.key === 'time' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 4
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTime(record.updatedAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "row-key"])];
        }),
        _: 1 /* STABLE */
      })]);
    };
  }
});
;// ./src/pages/downloads/DownloadList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/downloads/DownloadList.vue?vue&type=style&index=0&id=2829ef91&scoped=true&lang=css
var DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css = __webpack_require__(6236);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/downloads/DownloadList.vue?vue&type=style&index=0&id=2829ef91&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const downloads_DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css = (DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css/* default */.A && DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css/* default */.A.locals ? DownloadListvue_type_style_index_0_id_2829ef91_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/downloads/DownloadList.vue?vue&type=style&index=0&id=2829ef91&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/downloads/DownloadList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(DownloadListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-2829ef91"]])

/* harmony default export */ const DownloadList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=462.chunk.js.map