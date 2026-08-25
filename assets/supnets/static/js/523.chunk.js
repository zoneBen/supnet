"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[523],{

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

/***/ 2899
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony exports listProjects, listAllProjects, getProject, createProject, updateProject, deleteProject, maintainProject */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

function listProjects() {
  return _listProjects.apply(this, arguments);
}
function _listProjects() {
  _listProjects = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var params,
      res,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          _context.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/projects', {
            params: params
          });
        case 1:
          res = _context.v;
          return _context.a(2, res);
      }
    }, _callee);
  }));
  return _listProjects.apply(this, arguments);
}
function listAllProjects() {
  return _listAllProjects.apply(this, arguments);
}
function _listAllProjects() {
  _listAllProjects = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/projects/all');
        case 1:
          res = _context2.v;
          return _context2.a(2, res);
      }
    }, _callee2);
  }));
  return _listAllProjects.apply(this, arguments);
}
function getProject(_x) {
  return _getProject.apply(this, arguments);
}
function _getProject() {
  _getProject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/projects/".concat(id));
        case 1:
          res = _context3.v;
          return _context3.a(2, res);
      }
    }, _callee3);
  }));
  return _getProject.apply(this, arguments);
}
function createProject(_x2) {
  return _createProject.apply(this, arguments);
}
function _createProject() {
  _createProject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(data) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/projects', data);
        case 1:
          res = _context4.v;
          return _context4.a(2, res);
      }
    }, _callee4);
  }));
  return _createProject.apply(this, arguments);
}
function updateProject(_x3, _x4) {
  return _updateProject.apply(this, arguments);
}
function _updateProject() {
  _updateProject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id, data) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/projects/".concat(id), data);
        case 1:
          res = _context5.v;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return _updateProject.apply(this, arguments);
}
function deleteProject(_x5) {
  return _deleteProject.apply(this, arguments);
}

// 维护项目：为指定客户端批量生成项目设备代理
function _deleteProject() {
  _deleteProject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(id) {
    var res;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          _context6.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/projects/".concat(id));
        case 1:
          res = _context6.v;
          return _context6.a(2, res);
      }
    }, _callee6);
  }));
  return _deleteProject.apply(this, arguments);
}
function maintainProject(_x6, _x7) {
  return _maintainProject.apply(this, arguments);
}
function _maintainProject() {
  _maintainProject = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(clientId, projectId) {
    var res;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          _context7.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post("/clients/".concat(clientId, "/maintain-project"), {
            projectId: projectId
          });
        case 1:
          res = _context7.v;
          return _context7.a(2, res);
      }
    }, _callee7);
  }));
  return _maintainProject.apply(this, arguments);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  list: listProjects,
  listAll: listAllProjects,
  get: getProject,
  create: createProject,
  update: updateProject,
  "delete": deleteProject,
  maintain: maintainProject
});

/***/ },

/***/ 8681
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
.project-list-page[data-v-cb8c473a] {
  width: 100%;
}
.page-header-section[data-v-cb8c473a] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}
.header-content[data-v-cb8c473a] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-cb8c473a] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-title[data-v-cb8c473a] {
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
.page-subtitle[data-v-cb8c473a] {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}
.btn-primary {
&[data-v-cb8c473a] {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-cb8c473a]:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
}
.btn-secondary[data-v-cb8c473a] {
  transition: all var(--transition-normal);
}
.table-card {
&[data-v-cb8c473a] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  }
.ant-card-body[data-v-cb8c473a] {
    padding: 24px;
}
}
.devices-section[data-v-cb8c473a] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.devices-table[data-v-cb8c473a] {
  margin-top: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/projects/ProjectList.vue","<no source>"],"names":[],"mappings":";AAycA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,4BAA4B;EAC5B,eAAe;EACf,SAAS;AACX;AAEA;ACrfA;EDsfE,mCAAmC;EACnC,YAAY;EACZ,4BAA4B;EAC5B,wCAAA;EA5cA;AA6cA;IACE,2BAA2B;IAC3B,4BAA4B;AAC9B;AACF;AAEA;EACE,wCAAwC;AAC1C;AAEA;ACpgBA;EDqgBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAAA;EA5cA;AA6cA;IACE,aAAa;AACf;AACF;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;EACE,eAAe;AACjB","sourcesContent":["<template>\n  <div class=\"project-list-page\">\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">项目管理</h1>\n          <p class=\"page-subtitle\">管理项目及其设备，维护时按部署应用批量生成代理</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-input-search\n              v-model:value=\"searchText\"\n              placeholder=\"搜索项目标题或 CODE\"\n              style=\"width: 280px\"\n              @search=\"handleSearch\"\n            />\n            <a-button @click=\"refreshData\" class=\"btn-secondary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button type=\"primary\" @click=\"openCreateModal\" v-if=\"hasManagePermission\" class=\"btn-primary\">\n              <template #icon><PlusOutlined /></template>\n              新增项目\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <a-card class=\"table-card\" :bordered=\"false\">\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"projectList\"\n        :pagination=\"pagination\"\n        :loading=\"loading\"\n        row-key=\"id\"\n        @change=\"handleTableChange\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'code'\">\n            <a-tag color=\"blue\">{{ record.code }}</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'deviceCount'\">\n            <a-tag color=\"cyan\">{{ record.devices?.length || 0 }} 台设备</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'createdAt'\">\n            {{ formatTimestamp(record.createdAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'lastMaintainedAt'\">\n            {{ formatTimestamp(record.lastMaintainedAt) }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button type=\"link\" size=\"small\" @click=\"viewDetail(record)\">\n                详情\n              </a-button>\n              <a-button type=\"link\" size=\"small\" @click=\"editRecord(record)\" v-if=\"hasManagePermission\">\n                编辑\n              </a-button>\n              <a-button type=\"link\" size=\"small\" danger @click=\"deleteRecord(record)\" v-if=\"hasManagePermission\">\n                删除\n              </a-button>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 创建/编辑项目弹窗 -->\n    <a-modal\n      v-model:open=\"showModal\"\n      :title=\"editingRecord ? '编辑项目' : '新增项目'\"\n      @ok=\"handleSubmit\"\n      @cancel=\"showModal = false\"\n      :confirmLoading=\"submitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n      width=\"960px\"\n    >\n      <a-form :model=\"form\" layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"项目标题\" required>\n              <a-input v-model:value=\"form.title\" placeholder=\"如：城市大脑\" />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"项目 CODE\" required>\n              <a-input v-model:value=\"form.code\" placeholder=\"如：csdn（用于代理命名）\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"简介\">\n          <a-input v-model:value=\"form.brief\" placeholder=\"一句话简介\" />\n        </a-form-item>\n        <a-form-item label=\"描述\">\n          <a-textarea v-model:value=\"form.description\" placeholder=\"项目详细描述\" :rows=\"2\" />\n        </a-form-item>\n\n        <a-divider orientation=\"left\">设备列表</a-divider>\n\n        <div class=\"devices-section\">\n          <a-button type=\"dashed\" block @click=\"addDevice\" v-if=\"hasManagePermission\">\n            <template #icon><PlusOutlined /></template>\n            添加设备\n          </a-button>\n\n          <a-table\n            :data-source=\"form.devices\"\n            :pagination=\"false\"\n            size=\"small\"\n            row-key=\"uid\"\n            class=\"devices-table\"\n            :scroll=\"{ x: 900 }\"\n          >\n            <a-table-column title=\"CODE\" key=\"code\" width=\"110\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.code\" placeholder=\"设备编号\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"IP\" key=\"ip\" width=\"130\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.ip\" placeholder=\"192.168.x.x\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 端口\" key=\"sshPort\" width=\"90\">\n              <template #default=\"{ record }\">\n                <a-input-number v-model:value=\"record.sshPort\" :min=\"1\" :max=\"65535\" size=\"small\" style=\"width: 100%\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 用户\" key=\"sshUser\" width=\"100\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.sshUser\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 密码\" key=\"sshPassword\" width=\"120\">\n              <template #default=\"{ record }\">\n                <a-input-password v-model:value=\"record.sshPassword\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"部署的应用\" key=\"apps\" width=\"200\">\n              <template #default=\"{ record }\">\n                <a-select\n                  v-model:value=\"record.appIds\"\n                  mode=\"multiple\"\n                  size=\"small\"\n                  placeholder=\"选择应用\"\n                  style=\"width: 100%\"\n                  :options=\"appOptions\"\n                />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"备注\" key=\"remark\" width=\"120\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.remark\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"操作\" key=\"action\" width=\"60\" v-if=\"hasManagePermission\">\n              <template #default=\"{ index }\">\n                <a-button type=\"link\" danger size=\"small\" @click=\"removeDevice(index)\">\n                  删除\n                </a-button>\n              </template>\n            </a-table-column>\n          </a-table>\n        </div>\n      </a-form>\n    </a-modal>\n\n    <!-- 详情抽屉 -->\n    <a-drawer v-model:open=\"detailDrawerVisible\" title=\"项目详情\" width=\"640\">\n      <div v-if=\"detailRecord\">\n        <a-descriptions :column=\"1\" bordered size=\"middle\">\n          <a-descriptions-item label=\"项目标题\">{{ detailRecord.title }}</a-descriptions-item>\n          <a-descriptions-item label=\"项目 CODE\">\n            <a-tag color=\"blue\">{{ detailRecord.code }}</a-tag>\n          </a-descriptions-item>\n          <a-descriptions-item label=\"简介\">{{ detailRecord.brief || '-' }}</a-descriptions-item>\n          <a-descriptions-item label=\"描述\">{{ detailRecord.description || '-' }}</a-descriptions-item>\n          <a-descriptions-item label=\"创建日期\">{{ formatTimestamp(detailRecord.createdAt) }}</a-descriptions-item>\n          <a-descriptions-item label=\"上次维护日期\">{{ formatTimestamp(detailRecord.lastMaintainedAt) }}</a-descriptions-item>\n        </a-descriptions>\n\n        <h4 style=\"margin: 20px 0 12px\">设备列表（{{ detailRecord.devices?.length || 0 }}）</h4>\n        <a-collapse v-model:activeKey=\"detailActiveKeys\">\n          <a-collapse-panel\n            v-for=\"device in detailRecord.devices || []\"\n            :key=\"device.id\"\n            :header=\"`${device.code || '-'} — ${device.ip || '-'}`\"\n          >\n            <a-descriptions :column=\"1\" size=\"small\" bordered>\n              <a-descriptions-item label=\"SSH\">{{ device.sshUser || '-' }}@{{ device.ip || '-' }}:{{ device.sshPort || '-' }}</a-descriptions-item>\n              <a-descriptions-item label=\"备注\">{{ device.remark || '-' }}</a-descriptions-item>\n              <a-descriptions-item label=\"部署的应用\">\n                <a-space wrap>\n                  <a-tag v-for=\"app in device.apps || []\" :key=\"app.id\" color=\"geekblue\">\n                    {{ app.name }}（{{ app.code }}）\n                  </a-tag>\n                  <span v-if=\"!(device.apps || []).length\">-</span>\n                </a-space>\n              </a-descriptions-item>\n            </a-descriptions>\n          </a-collapse-panel>\n        </a-collapse>\n      </div>\n    </a-drawer>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, computed } from 'vue';\nimport { message, Modal } from 'ant-design-vue';\nimport { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport projectApi from '@/api/project';\nimport appApi from '@/api/app';\n\nconst userStore = useUserStore();\nconst hasManagePermission = computed(() => userStore.hasPermission('projects:manage'));\n\nconst loading = ref(false);\nconst submitting = ref(false);\nconst projectList = ref([]);\nconst searchText = ref('');\nconst showModal = ref(false);\nconst detailDrawerVisible = ref(false);\nconst detailRecord = ref(null);\nconst detailActiveKeys = ref([]);\nconst editingRecord = ref(null);\nconst appOptions = ref([]);\n\nconst form = ref({\n  title: '',\n  code: '',\n  brief: '',\n  description: '',\n  devices: [],\n});\n\nconst pagination = ref({\n  current: 1,\n  pageSize: 20,\n  total: 0,\n  showSizeChanger: true,\n  showQuickJumper: true,\n  showTotal: (total) => `共 ${total} 条记录`,\n});\n\nconst columns = [\n  { title: '项目标题', dataIndex: 'title', key: 'title', width: 180 },\n  { title: '项目 CODE', key: 'code', width: 130 },\n  { title: '简介', dataIndex: 'brief', key: 'brief', ellipsis: true },\n  { title: '设备数', key: 'deviceCount', width: 110 },\n  { title: '创建日期', key: 'createdAt', width: 180 },\n  { title: '上次维护日期', key: 'lastMaintainedAt', width: 180 },\n  { title: '操作', key: 'action', width: 180, fixed: 'right' },\n];\n\nconst formatTimestamp = (timestamp) => {\n  if (!timestamp) return '-';\n  const date = new Date(timestamp * 1000);\n  return date.toLocaleString('zh-CN');\n};\n\nconst refreshData = async () => {\n  loading.value = true;\n  try {\n    const res = await projectApi.list({\n      page: pagination.value.current,\n      pageSize: pagination.value.pageSize,\n      keyword: searchText.value,\n    });\n    if (res.code === 200) {\n      projectList.value = res.data || [];\n      pagination.value.total = res.total || 0;\n    } else {\n      message.error(res.msg || '加载失败');\n    }\n  } catch (err) {\n    message.error('加载失败');\n  } finally {\n    loading.value = false;\n  }\n};\n\nconst handleSearch = () => {\n  pagination.value.current = 1;\n  refreshData();\n};\n\nconst handleTableChange = (page) => {\n  pagination.value.current = page.current;\n  pagination.value.pageSize = page.pageSize;\n  refreshData();\n};\n\nconst loadAppOptions = async () => {\n  try {\n    const res = await appApi.listAll();\n    if (res.code === 200) {\n      appOptions.value = (res.data || []).map((a) => ({\n        label: `${a.name} (${a.code})`,\n        value: a.id,\n      }));\n    }\n  } catch (err) {\n    console.error('加载应用列表失败:', err);\n  }\n};\n\nconst emptyDevice = () => ({\n  uid: Date.now().toString() + Math.random().toString(36).slice(2, 6),\n  code: '',\n  ip: '',\n  sshPort: 22,\n  sshUser: '',\n  sshPassword: '',\n  remark: '',\n  appIds: [],\n});\n\nconst openCreateModal = async () => {\n  editingRecord.value = null;\n  form.value = { title: '', code: '', brief: '', description: '', devices: [] };\n  showModal.value = true;\n  if (appOptions.value.length === 0) await loadAppOptions();\n};\n\nconst editRecord = async (record) => {\n  editingRecord.value = record;\n  try {\n    const res = await projectApi.get(record.id);\n    if (res.code === 200 && res.data) {\n      const data = res.data;\n      form.value = {\n        title: data.title,\n        code: data.code,\n        brief: data.brief || '',\n        description: data.description || '',\n        devices: (data.devices || []).map((d) => ({\n          uid: d.id,\n          code: d.code,\n          ip: d.ip,\n          sshPort: d.sshPort || 22,\n          sshUser: d.sshUser || '',\n          sshPassword: d.sshPassword || '',\n          remark: d.remark || '',\n          appIds: (d.apps || []).map((a) => a.id),\n        })),\n      };\n      showModal.value = true;\n      if (appOptions.value.length === 0) await loadAppOptions();\n    }\n  } catch (err) {\n    message.error('加载项目详情失败');\n  }\n};\n\nconst addDevice = () => {\n  form.value.devices.push(emptyDevice());\n};\n\nconst removeDevice = (index) => {\n  form.value.devices.splice(index, 1);\n};\n\nconst viewDetail = (record) => {\n  detailRecord.value = record;\n  detailDrawerVisible.value = true;\n  detailActiveKeys.value = [];\n  projectApi.get(record.id).then((res) => {\n    if (res.code === 200 && res.data) {\n      detailRecord.value = res.data;\n      detailActiveKeys.value = (res.data.devices || []).map((d) => d.id);\n    }\n  });\n};\n\nconst handleSubmit = async () => {\n  if (!form.value.title.trim()) {\n    message.error('请输入项目标题');\n    return;\n  }\n  if (!form.value.code.trim()) {\n    message.error('请输入项目 CODE');\n    return;\n  }\n  for (const d of form.value.devices) {\n    if (!d.code.trim()) {\n      message.error('请填写所有设备的 CODE');\n      return;\n    }\n    if (!d.ip.trim()) {\n      message.error('请填写所有设备的 IP');\n      return;\n    }\n  }\n\n  const payload = {\n    title: form.value.title,\n    code: form.value.code,\n    brief: form.value.brief,\n    description: form.value.description,\n    devices: form.value.devices.map((d) => ({\n      code: d.code,\n      ip: d.ip,\n      sshPort: d.sshPort,\n      sshUser: d.sshUser,\n      sshPassword: d.sshPassword,\n      remark: d.remark,\n      appIds: d.appIds,\n    })),\n  };\n\n  submitting.value = true;\n  try {\n    if (editingRecord.value) {\n      await projectApi.update(editingRecord.value.id, payload);\n      message.success('更新成功');\n    } else {\n      await projectApi.create(payload);\n      message.success('创建成功');\n    }\n    showModal.value = false;\n    refreshData();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    submitting.value = false;\n  }\n};\n\nconst deleteRecord = (record) => {\n  Modal.confirm({\n    title: '删除项目',\n    content: `确定要删除项目 \"${record.title}\" 吗？此操作不可恢复。`,\n    okText: '确定',\n    cancelText: '取消',\n    okType: 'danger',\n    onOk: async () => {\n      try {\n        await projectApi.delete(record.id);\n        message.success('删除成功');\n        refreshData();\n      } catch (err) {\n        message.error('删除失败');\n      }\n    },\n  });\n};\n\nonMounted(() => {\n  refreshData();\n});\n</script>\n\n<style scoped>\n.project-list-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 32px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.page-title {\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.page-subtitle {\n  color: var(--text-secondary);\n  font-size: 15px;\n  margin: 0;\n}\n\n.btn-primary {\n  background: var(--gradient-primary);\n  border: none;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n  &:hover {\n    transform: translateY(-1px);\n    box-shadow: var(--shadow-md);\n  }\n}\n\n.btn-secondary {\n  transition: all var(--transition-normal);\n}\n\n.table-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n.devices-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.devices-table {\n  margin-top: 8px;\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4523
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ProjectList)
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
// EXTERNAL MODULE: ./src/api/project.js
var project = __webpack_require__(2899);
// EXTERNAL MODULE: ./src/api/app.js
var app = __webpack_require__(7317);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectList.vue?vue&type=script&setup=true&lang=js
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
  "class": "project-list-page"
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
  "class": "devices-section"
};
var _hoisted_6 = {
  key: 0
};
var _hoisted_7 = {
  style: {
    "margin": "20px 0 12px"
  }
};
var _hoisted_8 = {
  key: 0
};






/* harmony default export */ const ProjectListvue_type_script_setup_true_lang_js = ({
  __name: 'ProjectList',
  setup: function setup(__props) {
    var userStore = (0,user/* useUserStore */.k)();
    var hasManagePermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('projects:manage');
    });
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var projectList = (0,vue_esm_bundler/* ref */.KR)([]);
    var searchText = (0,vue_esm_bundler/* ref */.KR)('');
    var showModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var detailDrawerVisible = (0,vue_esm_bundler/* ref */.KR)(false);
    var detailRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var detailActiveKeys = (0,vue_esm_bundler/* ref */.KR)([]);
    var editingRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var appOptions = (0,vue_esm_bundler/* ref */.KR)([]);
    var form = (0,vue_esm_bundler/* ref */.KR)({
      title: '',
      code: '',
      brief: '',
      description: '',
      devices: []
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
      title: '项目标题',
      dataIndex: 'title',
      key: 'title',
      width: 180
    }, {
      title: '项目 CODE',
      key: 'code',
      width: 130
    }, {
      title: '简介',
      dataIndex: 'brief',
      key: 'brief',
      ellipsis: true
    }, {
      title: '设备数',
      key: 'deviceCount',
      width: 110
    }, {
      title: '创建日期',
      key: 'createdAt',
      width: 180
    }, {
      title: '上次维护日期',
      key: 'lastMaintainedAt',
      width: 180
    }, {
      title: '操作',
      key: 'action',
      width: 180,
      fixed: 'right'
    }];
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
              return project/* default */.Ay.list({
                page: pagination.value.current,
                pageSize: pagination.value.pageSize,
                keyword: searchText.value
              });
            case 2:
              res = _context.v;
              if (res.code === 200) {
                projectList.value = res.data || [];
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
    var loadAppOptions = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var res, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              _context2.p = 0;
              _context2.n = 1;
              return app/* default */.Ay.listAll();
            case 1:
              res = _context2.v;
              if (res.code === 200) {
                appOptions.value = (res.data || []).map(function (a) {
                  return {
                    label: "".concat(a.name, " (").concat(a.code, ")"),
                    value: a.id
                  };
                });
              }
              _context2.n = 3;
              break;
            case 2:
              _context2.p = 2;
              _t2 = _context2.v;
              console.error('加载应用列表失败:', _t2);
            case 3:
              return _context2.a(2);
          }
        }, _callee2, null, [[0, 2]]);
      }));
      return function loadAppOptions() {
        return _ref2.apply(this, arguments);
      };
    }();
    var emptyDevice = function emptyDevice() {
      return {
        uid: Date.now().toString() + Math.random().toString(36).slice(2, 6),
        code: '',
        ip: '',
        sshPort: 22,
        sshUser: '',
        sshPassword: '',
        remark: '',
        appIds: []
      };
    };
    var openCreateModal = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              editingRecord.value = null;
              form.value = {
                title: '',
                code: '',
                brief: '',
                description: '',
                devices: []
              };
              showModal.value = true;
              if (!(appOptions.value.length === 0)) {
                _context3.n = 1;
                break;
              }
              _context3.n = 1;
              return loadAppOptions();
            case 1:
              return _context3.a(2);
          }
        }, _callee3);
      }));
      return function openCreateModal() {
        return _ref3.apply(this, arguments);
      };
    }();
    var editRecord = /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(record) {
        var res, data, _t3;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              editingRecord.value = record;
              _context4.p = 1;
              _context4.n = 2;
              return project/* default */.Ay.get(record.id);
            case 2:
              res = _context4.v;
              if (!(res.code === 200 && res.data)) {
                _context4.n = 3;
                break;
              }
              data = res.data;
              form.value = {
                title: data.title,
                code: data.code,
                brief: data.brief || '',
                description: data.description || '',
                devices: (data.devices || []).map(function (d) {
                  return {
                    uid: d.id,
                    code: d.code,
                    ip: d.ip,
                    sshPort: d.sshPort || 22,
                    sshUser: d.sshUser || '',
                    sshPassword: d.sshPassword || '',
                    remark: d.remark || '',
                    appIds: (d.apps || []).map(function (a) {
                      return a.id;
                    })
                  };
                })
              };
              showModal.value = true;
              if (!(appOptions.value.length === 0)) {
                _context4.n = 3;
                break;
              }
              _context4.n = 3;
              return loadAppOptions();
            case 3:
              _context4.n = 5;
              break;
            case 4:
              _context4.p = 4;
              _t3 = _context4.v;
              message/* default */.Ay.error('加载项目详情失败');
            case 5:
              return _context4.a(2);
          }
        }, _callee4, null, [[1, 4]]);
      }));
      return function editRecord(_x) {
        return _ref4.apply(this, arguments);
      };
    }();
    var addDevice = function addDevice() {
      form.value.devices.push(emptyDevice());
    };
    var removeDevice = function removeDevice(index) {
      form.value.devices.splice(index, 1);
    };
    var viewDetail = function viewDetail(record) {
      detailRecord.value = record;
      detailDrawerVisible.value = true;
      detailActiveKeys.value = [];
      project/* default */.Ay.get(record.id).then(function (res) {
        if (res.code === 200 && res.data) {
          detailRecord.value = res.data;
          detailActiveKeys.value = (res.data.devices || []).map(function (d) {
            return d.id;
          });
        }
      });
    };
    var handleSubmit = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var _iterator, _step, d, payload, _t4, _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              if (form.value.title.trim()) {
                _context5.n = 1;
                break;
              }
              message/* default */.Ay.error('请输入项目标题');
              return _context5.a(2);
            case 1:
              if (form.value.code.trim()) {
                _context5.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入项目 CODE');
              return _context5.a(2);
            case 2:
              _iterator = _createForOfIteratorHelper(form.value.devices);
              _context5.p = 3;
              _iterator.s();
            case 4:
              if ((_step = _iterator.n()).done) {
                _context5.n = 7;
                break;
              }
              d = _step.value;
              if (d.code.trim()) {
                _context5.n = 5;
                break;
              }
              message/* default */.Ay.error('请填写所有设备的 CODE');
              return _context5.a(2);
            case 5:
              if (d.ip.trim()) {
                _context5.n = 6;
                break;
              }
              message/* default */.Ay.error('请填写所有设备的 IP');
              return _context5.a(2);
            case 6:
              _context5.n = 4;
              break;
            case 7:
              _context5.n = 9;
              break;
            case 8:
              _context5.p = 8;
              _t4 = _context5.v;
              _iterator.e(_t4);
            case 9:
              _context5.p = 9;
              _iterator.f();
              return _context5.f(9);
            case 10:
              payload = {
                title: form.value.title,
                code: form.value.code,
                brief: form.value.brief,
                description: form.value.description,
                devices: form.value.devices.map(function (d) {
                  return {
                    code: d.code,
                    ip: d.ip,
                    sshPort: d.sshPort,
                    sshUser: d.sshUser,
                    sshPassword: d.sshPassword,
                    remark: d.remark,
                    appIds: d.appIds
                  };
                })
              };
              submitting.value = true;
              _context5.p = 11;
              if (!editingRecord.value) {
                _context5.n = 13;
                break;
              }
              _context5.n = 12;
              return project/* default */.Ay.update(editingRecord.value.id, payload);
            case 12:
              message/* default */.Ay.success('更新成功');
              _context5.n = 15;
              break;
            case 13:
              _context5.n = 14;
              return project/* default */.Ay.create(payload);
            case 14:
              message/* default */.Ay.success('创建成功');
            case 15:
              showModal.value = false;
              refreshData();
              _context5.n = 17;
              break;
            case 16:
              _context5.p = 16;
              _t5 = _context5.v;
              message/* default */.Ay.error(_t5.message || '操作失败');
            case 17:
              _context5.p = 17;
              submitting.value = false;
              return _context5.f(17);
            case 18:
              return _context5.a(2);
          }
        }, _callee5, null, [[11, 16, 17, 18], [3, 8, 9, 10]]);
      }));
      return function handleSubmit() {
        return _ref5.apply(this, arguments);
      };
    }();
    var deleteRecord = function deleteRecord(record) {
      modal/* default */.A.confirm({
        title: '删除项目',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u9879\u76EE \"".concat(record.title, "\" \u5417\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002"),
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: function () {
          var _onOk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
            var _t6;
            return _regenerator().w(function (_context6) {
              while (1) switch (_context6.p = _context6.n) {
                case 0:
                  _context6.p = 0;
                  _context6.n = 1;
                  return project/* default */.Ay["delete"](record.id);
                case 1:
                  message/* default */.Ay.success('删除成功');
                  refreshData();
                  _context6.n = 3;
                  break;
                case 2:
                  _context6.p = 2;
                  _t6 = _context6.v;
                  message/* default */.Ay.error('删除失败');
                case 3:
                  return _context6.a(2);
              }
            }, _callee6, null, [[0, 2]]);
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
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_divider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-divider");
      var _component_a_table_column = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table-column");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_input_password = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-password");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      var _component_a_descriptions_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions-item");
      var _component_a_descriptions = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions");
      var _component_a_collapse_panel = (0,vue_esm_bundler/* resolveComponent */.g2)("a-collapse-panel");
      var _component_a_collapse = (0,vue_esm_bundler/* resolveComponent */.g2)("a-collapse");
      var _component_a_drawer = (0,vue_esm_bundler/* resolveComponent */.g2)("a-drawer");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[11] || (_cache[11] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "header-left"
      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "page-title"
      }, "项目管理"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "page-subtitle"
      }, "管理项目及其设备，维护时按部署应用批量生成代理")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "middle"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_search, {
            value: searchText.value,
            "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
              return searchText.value = $event;
            }),
            placeholder: "搜索项目标题或 CODE",
            style: {
              "width": "280px"
            },
            onSearch: handleSearch
          }, null, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            onClick: refreshData,
            "class": "btn-secondary"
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
              return [_cache[10] || (_cache[10] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增项目 ", -1 /* CACHED */))];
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
            "data-source": projectList.value,
            pagination: pagination.value,
            loading: loading.value,
            "row-key": "id",
            onChange: handleTableChange
          }, {
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref6) {
              var column = _ref6.column,
                record = _ref6.record;
              return [column.key === 'code' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 0,
                color: "blue"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.code), 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'deviceCount' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                key: 1,
                color: "cyan"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _record$devices;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_record$devices = record.devices) === null || _record$devices === void 0 ? void 0 : _record$devices.length) || 0) + " 台设备", 1 /* TEXT */)];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : column.key === 'createdAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 2
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(record.createdAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'lastMaintainedAt' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
                key: 3
              }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(record.lastMaintainedAt)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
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
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 创建/编辑项目弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showModal.value,
        "onUpdate:open": _cache[5] || (_cache[5] = function ($event) {
          return showModal.value = $event;
        }),
        title: editingRecord.value ? '编辑项目' : '新增项目',
        onOk: handleSubmit,
        onCancel: _cache[6] || (_cache[6] = function ($event) {
          return showModal.value = false;
        }),
        confirmLoading: submitting.value,
        "ok-text": "确定",
        "cancel-text": "取消",
        width: "960px"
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
                        label: "项目标题",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.value.title,
                            "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                              return form.value.title = $event;
                            }),
                            placeholder: "如：城市大脑"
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
                        label: "项目 CODE",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: form.value.code,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return form.value.code = $event;
                            }),
                            placeholder: "如：csdn（用于代理命名）"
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
                label: "简介"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: form.value.brief,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return form.value.brief = $event;
                    }),
                    placeholder: "一句话简介"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "描述"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: form.value.description,
                    "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                      return form.value.description = $event;
                    }),
                    placeholder: "项目详细描述",
                    rows: 2
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_divider, {
                orientation: "left"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue_esm_bundler/* createTextVNode */.eW)("设备列表", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 0,
                type: "dashed",
                block: "",
                onClick: addDevice
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[16] || (_cache[16] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加设备 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": form.value.devices,
                pagination: false,
                size: "small",
                "row-key": "uid",
                "class": "devices-table",
                scroll: {
                  x: 900
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "CODE",
                    key: "code",
                    width: "110"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref7) {
                      var record = _ref7.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.code,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.code = $event;
                        },
                        placeholder: "设备编号",
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "IP",
                    key: "ip",
                    width: "130"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref8) {
                      var record = _ref8.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.ip,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.ip = $event;
                        },
                        placeholder: "192.168.x.x",
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "SSH 端口",
                    key: "sshPort",
                    width: "90"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref9) {
                      var record = _ref9.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                        value: record.sshPort,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.sshPort = $event;
                        },
                        min: 1,
                        max: 65535,
                        size: "small",
                        style: {
                          "width": "100%"
                        }
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "SSH 用户",
                    key: "sshUser",
                    width: "100"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref0) {
                      var record = _ref0.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.sshUser,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.sshUser = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "SSH 密码",
                    key: "sshPassword",
                    width: "120"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref1) {
                      var record = _ref1.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_password, {
                        value: record.sshPassword,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.sshPassword = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "部署的应用",
                    key: "apps",
                    width: "200"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref10) {
                      var record = _ref10.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                        value: record.appIds,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.appIds = $event;
                        },
                        mode: "multiple",
                        size: "small",
                        placeholder: "选择应用",
                        style: {
                          "width": "100%"
                        },
                        options: appOptions.value
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value", "options"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "备注",
                    key: "remark",
                    width: "120"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref11) {
                      var record = _ref11.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.remark,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.remark = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_table_column, {
                    title: "操作",
                    key: "action",
                    width: "60"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref12) {
                      var index = _ref12.index;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "link",
                        danger: "",
                        size: "small",
                        onClick: function onClick($event) {
                          return removeDevice(index);
                        }
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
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
      }, 8 /* PROPS */, ["open", "title", "confirmLoading"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 详情抽屉 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_drawer, {
        open: detailDrawerVisible.value,
        "onUpdate:open": _cache[8] || (_cache[8] = function ($event) {
          return detailDrawerVisible.value = $event;
        }),
        title: "项目详情",
        width: "640"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          var _detailRecord$value$d;
          return [detailRecord.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_6, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
            column: 1,
            bordered: "",
            size: "middle"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "项目标题"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.title), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "项目 CODE"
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
                label: "简介"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(detailRecord.value.brief || '-'), 1 /* TEXT */)];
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
                label: "创建日期"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(detailRecord.value.createdAt)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "上次维护日期"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(detailRecord.value.lastMaintainedAt)), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createElementVNode */.Lk)("h4", _hoisted_7, "设备列表（" + (0,vue_esm_bundler/* toDisplayString */.v_)(((_detailRecord$value$d = detailRecord.value.devices) === null || _detailRecord$value$d === void 0 ? void 0 : _detailRecord$value$d.length) || 0) + "）", 1 /* TEXT */), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_collapse, {
            activeKey: detailActiveKeys.value,
            "onUpdate:activeKey": _cache[7] || (_cache[7] = function ($event) {
              return detailActiveKeys.value = $event;
            })
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(detailRecord.value.devices || [], function (device) {
                return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_collapse_panel, {
                  key: device.id,
                  header: "".concat(device.code || '-', " \u2014 ").concat(device.ip || '-')
                }, {
                  "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                    return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
                      column: 1,
                      size: "small",
                      bordered: ""
                    }, {
                      "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                        return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                          label: "SSH"
                        }, {
                          "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                            return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(device.sshUser || '-') + "@" + (0,vue_esm_bundler/* toDisplayString */.v_)(device.ip || '-') + ":" + (0,vue_esm_bundler/* toDisplayString */.v_)(device.sshPort || '-'), 1 /* TEXT */)];
                          }),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                          label: "备注"
                        }, {
                          "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                            return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(device.remark || '-'), 1 /* TEXT */)];
                          }),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                          label: "部署的应用"
                        }, {
                          "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                            return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
                              wrap: ""
                            }, {
                              "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(device.apps || [], function (app) {
                                  return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                                    key: app.id,
                                    color: "geekblue"
                                  }, {
                                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(app.name) + "（" + (0,vue_esm_bundler/* toDisplayString */.v_)(app.code) + "） ", 1 /* TEXT */)];
                                    }),
                                    _: 2 /* DYNAMIC */
                                  }, 1024 /* DYNAMIC_SLOTS */);
                                }), 128 /* KEYED_FRAGMENT */)), !(device.apps || []).length ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_8, "-")) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                              }),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)];
                          }),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */)];
                      }),
                      _: 2 /* DYNAMIC */
                    }, 1024 /* DYNAMIC_SLOTS */)];
                  }),
                  _: 2 /* DYNAMIC */
                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["header"]);
              }), 128 /* KEYED_FRAGMENT */))];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["activeKey"])])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open"])]);
    };
  }
});
;// ./src/pages/projects/ProjectList.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectList.vue?vue&type=style&index=0&id=cb8c473a&scoped=true&lang=css
var ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css = __webpack_require__(8681);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectList.vue?vue&type=style&index=0&id=cb8c473a&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const projects_ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css = (ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css/* default */.A && ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css/* default */.A.locals ? ProjectListvue_type_style_index_0_id_cb8c473a_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/projects/ProjectList.vue?vue&type=style&index=0&id=cb8c473a&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/projects/ProjectList.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(ProjectListvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-cb8c473a"]])

/* harmony default export */ const ProjectList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=523.chunk.js.map