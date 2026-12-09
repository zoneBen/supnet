"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[94],{

/***/ 1755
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
.access-control-page[data-v-62b5345f] {
  padding: 24px;
}
.hint[data-v-62b5345f] {
  margin-left: 8px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}

`, "",{"version":3,"sources":["webpack://./src/pages/access-control/AccessControl.vue"],"names":[],"mappings":";AAgLA;EACE,aAAa;AACf;AACA;EACE,gBAAgB;EAChB,0BAA0B;EAC1B,eAAe;AACjB","sourcesContent":["<template>\n  <div class=\"access-control-page\">\n    <a-card title=\"区域与 IP 段访问控制\" :bordered=\"false\">\n      <template #extra>\n        <a-space>\n          <a-button :loading=\"loading\" @click=\"load\">刷新</a-button>\n          <a-button type=\"primary\" :loading=\"saving\" @click=\"save\">保存</a-button>\n        </a-space>\n      </template>\n\n      <a-alert\n        type=\"info\"\n        show-icon\n        message=\"开启后，仅对用户访问转发端口的连接生效，不影响 supnetc 客户端登录；规则按 拒绝优先 → 允许 → 白名单兜底 的顺序生效。\"\n        style=\"margin-bottom: 16px\"\n      />\n\n      <a-form layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"启用访问控制\">\n              <a-switch v-model:checked=\"form.enable\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"白名单模式\">\n              <a-switch v-model:checked=\"form.whitelistMode\" />\n              <span class=\"hint\">未命中允许规则的 IP 将被拒绝</span>\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"8\">\n            <a-form-item label=\"同时限制内网 / 回环地址\">\n              <a-switch v-model:checked=\"form.denyPrivate\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"区域白名单（每行一条，前缀匹配）\">\n              <a-textarea v-model:value=\"regionAllowText\" :rows=\"5\" placeholder=\"中国&#10;中国-江苏\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"区域黑名单（每行一条，前缀匹配）\">\n              <a-textarea v-model:value=\"regionDenyText\" :rows=\"5\" placeholder=\"美国&#10;中国-新疆\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n\n        <a-row :gutter=\"16\">\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"IP 段白名单（CIDR，每行一条）\">\n              <a-textarea v-model:value=\"cidrAllowText\" :rows=\"5\" placeholder=\"10.0.0.0/8&#10;192.168.0.0/16\" />\n            </a-form-item>\n          </a-col>\n          <a-col :xs=\"24\" :md=\"12\">\n            <a-form-item label=\"IP 段黑名单（CIDR，每行一条）\">\n              <a-textarea v-model:value=\"cidrDenyText\" :rows=\"5\" placeholder=\"8.8.8.0/24\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n      </a-form>\n    </a-card>\n\n    <a-card title=\"IP 归属查询\" :bordered=\"false\" style=\"margin-top: 16px\">\n      <a-space>\n        <a-input\n          v-model:value=\"lookupIp\"\n          placeholder=\"例如 8.8.8.8\"\n          style=\"width: 260px\"\n          @pressEnter=\"lookup\"\n        />\n        <a-button type=\"primary\" :loading=\"looking\" @click=\"lookup\">查询</a-button>\n      </a-space>\n      <a-descriptions v-if=\"lookupResult\" :column=\"1\" style=\"margin-top: 16px\" bordered size=\"small\">\n        <a-descriptions-item label=\"IP\">{{ lookupResultIp }}</a-descriptions-item>\n        <a-descriptions-item label=\"国家 / 地区\">{{ lookupResult.country || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"详细区域\">{{ lookupResult.area || '-' }}</a-descriptions-item>\n      </a-descriptions>\n    </a-card>\n\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted } from 'vue';\nimport { message } from 'ant-design-vue';\nimport { getAccessControl, updateAccessControl, lookupIP } from '@/api/accessControl';\n\nconst form = ref({\n  enable: false,\n  whitelistMode: false,\n  denyPrivate: false\n});\nconst regionAllowText = ref('');\nconst regionDenyText = ref('');\nconst cidrAllowText = ref('');\nconst cidrDenyText = ref('');\n\nconst loading = ref(false);\nconst saving = ref(false);\nconst looking = ref(false);\nconst lookupIp = ref('');\nconst lookupResultIp = ref('');\nconst lookupResult = ref(null);\n\nfunction splitLines(text) {\n  return (text || '')\n    .split('\\n')\n    .map((s) => s.trim())\n    .filter(Boolean);\n}\n\nasync function load() {\n  loading.value = true;\n  try {\n    const cfg = await getAccessControl();\n    form.value = {\n      enable: !!cfg.enable,\n      whitelistMode: !!cfg.whitelistMode,\n      denyPrivate: !!cfg.denyPrivate\n    };\n    regionAllowText.value = (cfg.regionAllow || []).join('\\n');\n    regionDenyText.value = (cfg.regionDeny || []).join('\\n');\n    cidrAllowText.value = (cfg.cidrAllow || []).join('\\n');\n    cidrDenyText.value = (cfg.cidrDeny || []).join('\\n');\n  } catch (err) {\n    message.error(err.message || '加载失败');\n  } finally {\n    loading.value = false;\n  }\n}\n\nasync function save() {\n  saving.value = true;\n  try {\n    await updateAccessControl({\n      enable: form.value.enable,\n      whitelistMode: form.value.whitelistMode,\n      denyPrivate: form.value.denyPrivate,\n      regionAllow: splitLines(regionAllowText.value),\n      regionDeny: splitLines(regionDenyText.value),\n      cidrAllow: splitLines(cidrAllowText.value),\n      cidrDeny: splitLines(cidrDenyText.value)\n    });\n    message.success('访问控制规则已保存');\n  } catch (err) {\n    message.error(err.message || '保存失败');\n  } finally {\n    saving.value = false;\n  }\n}\n\nasync function lookup() {\n  const ip = (lookupIp.value || '').trim();\n  if (!ip) {\n    message.warning('请输入 IP 地址');\n    return;\n  }\n  looking.value = true;\n  try {\n    lookupResult.value = await lookupIP(ip);\n    lookupResultIp.value = ip;\n  } catch (err) {\n    lookupResult.value = null;\n    message.error(err.message || '查询失败');\n  } finally {\n    looking.value = false;\n  }\n}\n\nonMounted(load);\n</script>\n\n<style scoped>\n.access-control-page {\n  padding: 24px;\n}\n.hint {\n  margin-left: 8px;\n  color: rgba(0, 0, 0, 0.45);\n  font-size: 12px;\n}\n\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 8094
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
/* harmony default export */ const accessControl = ({
  getAccessControl: getAccessControl,
  updateAccessControl: updateAccessControl,
  lookupIP: lookupIP
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=script&setup=true&lang=js
function AccessControlvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (AccessControlvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, AccessControlvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { AccessControlvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "access-control-page"
};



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
    function splitLines(text) {
      return (text || '').split('\n').map(function (s) {
        return s.trim();
      }).filter(Boolean);
    }
    function load() {
      return _load.apply(this, arguments);
    }
    function _load() {
      _load = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
        var cfg, _t;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return getAccessControl();
            case 2:
              cfg = _context.v;
              form.value = {
                enable: !!cfg.enable,
                whitelistMode: !!cfg.whitelistMode,
                denyPrivate: !!cfg.denyPrivate
              };
              regionAllowText.value = (cfg.regionAllow || []).join('\n');
              regionDenyText.value = (cfg.regionDeny || []).join('\n');
              cidrAllowText.value = (cfg.cidrAllow || []).join('\n');
              cidrDenyText.value = (cfg.cidrDeny || []).join('\n');
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error(_t.message || '加载失败');
            case 4:
              _context.p = 4;
              loading.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return _load.apply(this, arguments);
    }
    function save() {
      return _save.apply(this, arguments);
    }
    function _save() {
      _save = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var _t2;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              saving.value = true;
              _context2.p = 1;
              _context2.n = 2;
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
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '保存失败');
            case 4:
              _context2.p = 4;
              saving.value = false;
              return _context2.f(4);
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3, 4, 5]]);
      }));
      return _save.apply(this, arguments);
    }
    function lookup() {
      return _lookup.apply(this, arguments);
    }
    function _lookup() {
      _lookup = AccessControlvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/AccessControlvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var ip, _t3;
        return AccessControlvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              ip = (lookupIp.value || '').trim();
              if (ip) {
                _context3.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入 IP 地址');
              return _context3.a(2);
            case 1:
              looking.value = true;
              _context3.p = 2;
              _context3.n = 3;
              return lookupIP(ip);
            case 3:
              lookupResult.value = _context3.v;
              lookupResultIp.value = ip;
              _context3.n = 5;
              break;
            case 4:
              _context3.p = 4;
              _t3 = _context3.v;
              lookupResult.value = null;
              message/* default */.Ay.error(_t3.message || '查询失败');
            case 5:
              _context3.p = 5;
              looking.value = false;
              return _context3.f(5);
            case 6:
              return _context3.a(2);
          }
        }, _callee3, null, [[2, 4, 5, 6]]);
      }));
      return _lookup.apply(this, arguments);
    }
    (0,vue_esm_bundler/* onMounted */.sV)(load);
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
                  return _toConsumableArray(_cache[8] || (_cache[8] = [(0,vue_esm_bundler/* createTextVNode */.eW)("刷新", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "primary",
                loading: saving.value,
                onClick: save
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[9] || (_cache[9] = [(0,vue_esm_bundler/* createTextVNode */.eW)("保存", -1 /* CACHED */)]));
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
                          }, null, 8 /* PROPS */, ["checked"]), _cache[10] || (_cache[10] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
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
                  return _toConsumableArray(_cache[11] || (_cache[11] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查询", -1 /* CACHED */)]));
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
      })]);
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=62b5345f&scoped=true&lang=css
var AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css = __webpack_require__(1755);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=62b5345f&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const access_control_AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css = (AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css/* default */.A && AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css/* default */.A.locals ? AccessControlvue_type_style_index_0_id_62b5345f_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/access-control/AccessControl.vue?vue&type=style&index=0&id=62b5345f&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/access-control/AccessControl.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(AccessControlvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-62b5345f"]])

/* harmony default export */ const AccessControl = (__exports__);

/***/ }

}]);
//# sourceMappingURL=94.chunk.js.map