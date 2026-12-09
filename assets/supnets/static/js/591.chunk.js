"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[591],{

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

/***/ 3540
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
.shell-modal .ant-modal-body {
  padding: 0;
}
`, "",{"version":3,"sources":["webpack://./src/components/shell/ShellTerminal.vue"],"names":[],"mappings":";AA6RA;EACE,UAAU;AACZ","sourcesContent":["<template>\n  <a-modal\n    :open=\"visible\"\n    :title=\"title\"\n    :width=\"900\"\n    :footer=\"null\"\n    @cancel=\"handleCancel\"\n    class=\"shell-modal\"\n  >\n    <div class=\"shell-container\">\n      <!-- 会话选择栏 -->\n      <div class=\"shell-toolbar\">\n        <a-space>\n          <a-select\n            v-model:value=\"selectedSession\"\n            style=\"width: 400px\"\n            placeholder=\"选择会话\"\n            @change=\"loadSession\"\n            allow-clear\n          >\n            <a-select-option\n              v-for=\"session in sessions\"\n              :key=\"session.sessionID\"\n              :value=\"session.sessionID\"\n            >\n              <span class=\"session-item\">\n                <span class=\"session-cmd\">{{ session.command }}</span>\n                <a-tag :color=\"session.isRunning ? 'green' : 'default'\" size=\"small\">\n                  {{ session.isRunning ? '运行中' : `退出: ${session.exitCode}` }}\n                </a-tag>\n              </span>\n            </a-select-option>\n          </a-select>\n          <a-button type=\"primary\" size=\"small\" @click=\"startNewShell\">\n            <template #icon><PlusOutlined /></template>\n            新终端\n          </a-button>\n        </a-space>\n      </div>\n\n      <!-- 终端区域 -->\n      <div class=\"terminal-wrapper\">\n        <div ref=\"terminalRef\" class=\"terminal-container\"></div>\n      </div>\n    </div>\n  </a-modal>\n</template>\n\n<script setup>\nimport { ref, watch, onUnmounted, nextTick } from 'vue';\nimport { message } from 'ant-design-vue';\nimport { PlusOutlined } from '@ant-design/icons-vue';\nimport { Terminal } from '@xterm/xterm';\nimport { FitAddon } from '@xterm/addon-fit';\nimport '@xterm/xterm/css/xterm.css';\nimport { clientApi } from '@/api/client';\n\nconst props = defineProps({\n  visible: { type: Boolean, default: false },\n  clientId: { type: String, default: '' },\n  title: { type: String, default: 'Shell 终端' },\n  os: { type: String, default: '' }\n});\n\nconst emit = defineEmits(['update:visible', 'close']);\n\nconst terminalRef = ref(null);\nconst sessions = ref([]);\nconst selectedSession = ref('');\n\nlet terminal = null;\nlet fitAddon = null;\nlet shellPollingInterval = null;\nlet currentSessionID = null;\nlet isTerminalReady = false;\n\nconst handleCancel = () => {\n  emit('update:visible', false);\n  emit('close');\n  cleanup();\n};\n\nconst cleanup = () => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n    shellPollingInterval = null;\n  }\n  currentSessionID = null;\n  selectedSession.value = '';\n  sessions.value = [];\n};\n\nconst initTerminal = async () => {\n  await nextTick();\n\n  if (!terminalRef.value) return;\n  if (isTerminalReady) return;\n\n  terminal = new Terminal({\n    cursorBlink: true,\n    fontSize: 14,\n    fontFamily: 'Menlo, Monaco, \"Courier New\", monospace',\n    theme: {\n      background: '#1e1e1e',\n      foreground: '#d4d4d4',\n      cursor: '#ffffff',\n      cursorAccent: '#000000',\n      selectionBackground: '#264f78',\n      black: '#000000',\n      red: '#cd3131',\n      green: '#0dbc79',\n      yellow: '#e5e510',\n      blue: '#2472c8',\n      magenta: '#bc3fbc',\n      cyan: '#11a8cd',\n      white: '#e5e5e5',\n      brightBlack: '#666666',\n      brightRed: '#f14c4c',\n      brightGreen: '#23d18b',\n      brightYellow: '#f5f543',\n      brightBlue: '#3b8eea',\n      brightMagenta: '#d670d6',\n      brightCyan: '#29b8db',\n      brightWhite: '#e5e5e5',\n    },\n    scrollback: 10000,\n    convertEol: true,\n  });\n\n  fitAddon = new FitAddon();\n  terminal.loadAddon(fitAddon);\n  terminal.open(terminalRef.value);\n  fitAddon.fit();\n\n  terminal.onData(async (data) => {\n    if (!currentSessionID || !props.clientId) return;\n    try {\n      await clientApi.sendShellInput(props.clientId, currentSessionID, data);\n    } catch (error) {\n      console.error('发送输入失败:', error);\n    }\n  });\n\n  terminal.onResize(async (size) => {\n    if (!currentSessionID || !props.clientId) return;\n    try {\n      await clientApi.resizeShell(props.clientId, currentSessionID, size.rows, size.cols);\n    } catch (error) {\n      console.error('调整终端大小失败:', error);\n    }\n  });\n\n  isTerminalReady = true;\n\n  terminal.write('\\x1b[1;32mWelcome to SupNet Shell\\x1b[0m\\r\\n');\n  terminal.write('\\x1b[33mType commands below, or click \"New Terminal\" to start a new session\\x1b[0m\\r\\n');\n  terminal.write('\\x1b[2m---\\x1b[0m\\r\\n\\r\\n');\n};\n\nconst startNewShell = async () => {\n  if (!props.clientId) return;\n\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  try {\n    let shellCmd = 'bash';\n    let shellArgs = [];\n\n    if (props.os) {\n      const os = props.os.toLowerCase();\n      if (os.includes('win')) {\n        shellCmd = 'powershell.exe';\n        shellArgs = ['-NoExit', '-NoProfile', '-NonInteractive'];\n      }\n    }\n\n    terminal.write('\\x1b[2mStarting shell session...\\x1b[0m\\r\\n');\n\n    const res = await clientApi.execShellCmd(props.clientId, shellCmd, shellArgs);\n    currentSessionID = res.sessionID;\n    selectedSession.value = res.sessionID;\n\n    startShellOutputPolling(res.sessionID);\n    await loadSessions();\n  } catch (error) {\n    console.error('启动 shell 失败:', error);\n    terminal.write(`\\x1b[31mError: Failed to start shell: ${error.message}\\x1b[0m\\r\\n`);\n    message.error('启动 shell 失败');\n  }\n};\n\nconst loadSessions = async () => {\n  if (!props.clientId) return;\n  try {\n    const res = await clientApi.getShellSessions(props.clientId);\n    sessions.value = res.sessions || [];\n  } catch (error) {\n    console.error('加载历史会话失败:', error);\n  }\n};\n\nconst loadSession = async (sessionID) => {\n  if (!props.clientId || !sessionID) return;\n\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  currentSessionID = sessionID;\n  terminal.clear();\n\n  try {\n    const res = await clientApi.getShellOutput(props.clientId, sessionID);\n    if (res.output && Array.isArray(res.output)) {\n      terminal.write(res.output.join(''));\n    }\n    if (res.isRunning) {\n      startShellOutputPolling(sessionID);\n    }\n  } catch (error) {\n    console.error('加载会话失败:', error);\n    terminal.write(`\\x1b[31mError: Failed to load session: ${error.message}\\x1b[0m\\r\\n`);\n  }\n};\n\nconst startShellOutputPolling = async (sessionID) => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  let lastOutputLength = 0;\n\n  const fetchOutput = async () => {\n    if (!props.clientId || currentSessionID !== sessionID) {\n      clearInterval(shellPollingInterval);\n      shellPollingInterval = null;\n      return;\n    }\n\n    try {\n      const res = await clientApi.getShellOutput(props.clientId, sessionID);\n      if (res.output && Array.isArray(res.output)) {\n        const output = res.output.join('');\n        if (output.length > lastOutputLength) {\n          terminal.write(output.substring(lastOutputLength));\n          lastOutputLength = output.length;\n        }\n      }\n      if (!res.isRunning) {\n        clearInterval(shellPollingInterval);\n        shellPollingInterval = null;\n        terminal.write(`\\r\\n\\x1b[2m[Process completed with exit code ${res.exitCode}]\\x1b[0m\\r\\n`);\n        await loadSessions();\n      }\n    } catch (error) {\n      console.error('获取输出失败:', error);\n    }\n  };\n\n  await fetchOutput();\n  shellPollingInterval = setInterval(fetchOutput, 100);\n};\n\nwatch(() => props.visible, async (val) => {\n  if (val) {\n    await nextTick();\n    await initTerminal();\n    await loadSessions();\n  }\n});\n\nonUnmounted(() => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n  if (terminal) {\n    terminal.dispose();\n    terminal = null;\n  }\n});\n</script>\n\n<style>\n.shell-modal .ant-modal-body {\n  padding: 0;\n}\n</style>\n\n<style scoped>\n.shell-container {\n  display: flex;\n  flex-direction: column;\n  height: 600px;\n}\n\n.shell-toolbar {\n  padding: 12px 16px;\n  background: #252526;\n  border-bottom: 1px solid #3c3c3c;\n}\n\n.session-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.session-cmd {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.terminal-wrapper {\n  flex: 1;\n  overflow: hidden;\n  background: #1e1e1e;\n}\n\n.terminal-container {\n  width: 100%;\n  height: 100%;\n  padding: 8px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4146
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
.shell-container[data-v-12369652] {
  display: flex;
  flex-direction: column;
  height: 600px;
}
.shell-toolbar[data-v-12369652] {
  padding: 12px 16px;
  background: #252526;
  border-bottom: 1px solid #3c3c3c;
}
.session-item[data-v-12369652] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.session-cmd[data-v-12369652] {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.terminal-wrapper[data-v-12369652] {
  flex: 1;
  overflow: hidden;
  background: #1e1e1e;
}
.terminal-container[data-v-12369652] {
  width: 100%;
  height: 100%;
  padding: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/components/shell/ShellTerminal.vue"],"names":[],"mappings":";AAmSA;EACE,aAAa;EACb,sBAAsB;EACtB,aAAa;AACf;AAEA;EACE,kBAAkB;EAClB,mBAAmB;EACnB,gCAAgC;AAClC;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;AACV;AAEA;EACE,OAAO;EACP,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;AAEA;EACE,OAAO;EACP,gBAAgB;EAChB,mBAAmB;AACrB;AAEA;EACE,WAAW;EACX,YAAY;EACZ,YAAY;AACd","sourcesContent":["<template>\n  <a-modal\n    :open=\"visible\"\n    :title=\"title\"\n    :width=\"900\"\n    :footer=\"null\"\n    @cancel=\"handleCancel\"\n    class=\"shell-modal\"\n  >\n    <div class=\"shell-container\">\n      <!-- 会话选择栏 -->\n      <div class=\"shell-toolbar\">\n        <a-space>\n          <a-select\n            v-model:value=\"selectedSession\"\n            style=\"width: 400px\"\n            placeholder=\"选择会话\"\n            @change=\"loadSession\"\n            allow-clear\n          >\n            <a-select-option\n              v-for=\"session in sessions\"\n              :key=\"session.sessionID\"\n              :value=\"session.sessionID\"\n            >\n              <span class=\"session-item\">\n                <span class=\"session-cmd\">{{ session.command }}</span>\n                <a-tag :color=\"session.isRunning ? 'green' : 'default'\" size=\"small\">\n                  {{ session.isRunning ? '运行中' : `退出: ${session.exitCode}` }}\n                </a-tag>\n              </span>\n            </a-select-option>\n          </a-select>\n          <a-button type=\"primary\" size=\"small\" @click=\"startNewShell\">\n            <template #icon><PlusOutlined /></template>\n            新终端\n          </a-button>\n        </a-space>\n      </div>\n\n      <!-- 终端区域 -->\n      <div class=\"terminal-wrapper\">\n        <div ref=\"terminalRef\" class=\"terminal-container\"></div>\n      </div>\n    </div>\n  </a-modal>\n</template>\n\n<script setup>\nimport { ref, watch, onUnmounted, nextTick } from 'vue';\nimport { message } from 'ant-design-vue';\nimport { PlusOutlined } from '@ant-design/icons-vue';\nimport { Terminal } from '@xterm/xterm';\nimport { FitAddon } from '@xterm/addon-fit';\nimport '@xterm/xterm/css/xterm.css';\nimport { clientApi } from '@/api/client';\n\nconst props = defineProps({\n  visible: { type: Boolean, default: false },\n  clientId: { type: String, default: '' },\n  title: { type: String, default: 'Shell 终端' },\n  os: { type: String, default: '' }\n});\n\nconst emit = defineEmits(['update:visible', 'close']);\n\nconst terminalRef = ref(null);\nconst sessions = ref([]);\nconst selectedSession = ref('');\n\nlet terminal = null;\nlet fitAddon = null;\nlet shellPollingInterval = null;\nlet currentSessionID = null;\nlet isTerminalReady = false;\n\nconst handleCancel = () => {\n  emit('update:visible', false);\n  emit('close');\n  cleanup();\n};\n\nconst cleanup = () => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n    shellPollingInterval = null;\n  }\n  currentSessionID = null;\n  selectedSession.value = '';\n  sessions.value = [];\n};\n\nconst initTerminal = async () => {\n  await nextTick();\n\n  if (!terminalRef.value) return;\n  if (isTerminalReady) return;\n\n  terminal = new Terminal({\n    cursorBlink: true,\n    fontSize: 14,\n    fontFamily: 'Menlo, Monaco, \"Courier New\", monospace',\n    theme: {\n      background: '#1e1e1e',\n      foreground: '#d4d4d4',\n      cursor: '#ffffff',\n      cursorAccent: '#000000',\n      selectionBackground: '#264f78',\n      black: '#000000',\n      red: '#cd3131',\n      green: '#0dbc79',\n      yellow: '#e5e510',\n      blue: '#2472c8',\n      magenta: '#bc3fbc',\n      cyan: '#11a8cd',\n      white: '#e5e5e5',\n      brightBlack: '#666666',\n      brightRed: '#f14c4c',\n      brightGreen: '#23d18b',\n      brightYellow: '#f5f543',\n      brightBlue: '#3b8eea',\n      brightMagenta: '#d670d6',\n      brightCyan: '#29b8db',\n      brightWhite: '#e5e5e5',\n    },\n    scrollback: 10000,\n    convertEol: true,\n  });\n\n  fitAddon = new FitAddon();\n  terminal.loadAddon(fitAddon);\n  terminal.open(terminalRef.value);\n  fitAddon.fit();\n\n  terminal.onData(async (data) => {\n    if (!currentSessionID || !props.clientId) return;\n    try {\n      await clientApi.sendShellInput(props.clientId, currentSessionID, data);\n    } catch (error) {\n      console.error('发送输入失败:', error);\n    }\n  });\n\n  terminal.onResize(async (size) => {\n    if (!currentSessionID || !props.clientId) return;\n    try {\n      await clientApi.resizeShell(props.clientId, currentSessionID, size.rows, size.cols);\n    } catch (error) {\n      console.error('调整终端大小失败:', error);\n    }\n  });\n\n  isTerminalReady = true;\n\n  terminal.write('\\x1b[1;32mWelcome to SupNet Shell\\x1b[0m\\r\\n');\n  terminal.write('\\x1b[33mType commands below, or click \"New Terminal\" to start a new session\\x1b[0m\\r\\n');\n  terminal.write('\\x1b[2m---\\x1b[0m\\r\\n\\r\\n');\n};\n\nconst startNewShell = async () => {\n  if (!props.clientId) return;\n\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  try {\n    let shellCmd = 'bash';\n    let shellArgs = [];\n\n    if (props.os) {\n      const os = props.os.toLowerCase();\n      if (os.includes('win')) {\n        shellCmd = 'powershell.exe';\n        shellArgs = ['-NoExit', '-NoProfile', '-NonInteractive'];\n      }\n    }\n\n    terminal.write('\\x1b[2mStarting shell session...\\x1b[0m\\r\\n');\n\n    const res = await clientApi.execShellCmd(props.clientId, shellCmd, shellArgs);\n    currentSessionID = res.sessionID;\n    selectedSession.value = res.sessionID;\n\n    startShellOutputPolling(res.sessionID);\n    await loadSessions();\n  } catch (error) {\n    console.error('启动 shell 失败:', error);\n    terminal.write(`\\x1b[31mError: Failed to start shell: ${error.message}\\x1b[0m\\r\\n`);\n    message.error('启动 shell 失败');\n  }\n};\n\nconst loadSessions = async () => {\n  if (!props.clientId) return;\n  try {\n    const res = await clientApi.getShellSessions(props.clientId);\n    sessions.value = res.sessions || [];\n  } catch (error) {\n    console.error('加载历史会话失败:', error);\n  }\n};\n\nconst loadSession = async (sessionID) => {\n  if (!props.clientId || !sessionID) return;\n\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  currentSessionID = sessionID;\n  terminal.clear();\n\n  try {\n    const res = await clientApi.getShellOutput(props.clientId, sessionID);\n    if (res.output && Array.isArray(res.output)) {\n      terminal.write(res.output.join(''));\n    }\n    if (res.isRunning) {\n      startShellOutputPolling(sessionID);\n    }\n  } catch (error) {\n    console.error('加载会话失败:', error);\n    terminal.write(`\\x1b[31mError: Failed to load session: ${error.message}\\x1b[0m\\r\\n`);\n  }\n};\n\nconst startShellOutputPolling = async (sessionID) => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n\n  let lastOutputLength = 0;\n\n  const fetchOutput = async () => {\n    if (!props.clientId || currentSessionID !== sessionID) {\n      clearInterval(shellPollingInterval);\n      shellPollingInterval = null;\n      return;\n    }\n\n    try {\n      const res = await clientApi.getShellOutput(props.clientId, sessionID);\n      if (res.output && Array.isArray(res.output)) {\n        const output = res.output.join('');\n        if (output.length > lastOutputLength) {\n          terminal.write(output.substring(lastOutputLength));\n          lastOutputLength = output.length;\n        }\n      }\n      if (!res.isRunning) {\n        clearInterval(shellPollingInterval);\n        shellPollingInterval = null;\n        terminal.write(`\\r\\n\\x1b[2m[Process completed with exit code ${res.exitCode}]\\x1b[0m\\r\\n`);\n        await loadSessions();\n      }\n    } catch (error) {\n      console.error('获取输出失败:', error);\n    }\n  };\n\n  await fetchOutput();\n  shellPollingInterval = setInterval(fetchOutput, 100);\n};\n\nwatch(() => props.visible, async (val) => {\n  if (val) {\n    await nextTick();\n    await initTerminal();\n    await loadSessions();\n  }\n});\n\nonUnmounted(() => {\n  if (shellPollingInterval) {\n    clearInterval(shellPollingInterval);\n  }\n  if (terminal) {\n    terminal.dispose();\n    terminal = null;\n  }\n});\n</script>\n\n<style>\n.shell-modal .ant-modal-body {\n  padding: 0;\n}\n</style>\n\n<style scoped>\n.shell-container {\n  display: flex;\n  flex-direction: column;\n  height: 600px;\n}\n\n.shell-toolbar {\n  padding: 12px 16px;\n  background: #252526;\n  border-bottom: 1px solid #3c3c3c;\n}\n\n.session-item {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.session-cmd {\n  flex: 1;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.terminal-wrapper {\n  flex: 1;\n  overflow: hidden;\n  background: #1e1e1e;\n}\n\n.terminal-container {\n  width: 100%;\n  height: 100%;\n  padding: 8px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 434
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
.client-detail-page[data-v-f52d7e7e] {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.page-header[data-v-f52d7e7e] {
  background: #fff;
  margin: -24px -24px 0;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.info-card {
.ant-card-head[data-v-f52d7e7e] {
    min-height: 48px;
}
}
.proxy-card {
.ant-card-head[data-v-f52d7e7e] {
    min-height: 48px;
}
}
.proxy-name-text[data-v-f52d7e7e] {
  font-family: monospace;
  font-size: 12px;
  color: #1677ff;
}
.network-card {
.ant-card-head[data-v-f52d7e7e] {
    min-height: 48px;
}
}
.ip-row[data-v-f52d7e7e] {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.6;
}
.ip-addr[data-v-f52d7e7e] {
  color: var(--text-primary);
}
.ip-mask[data-v-f52d7e7e] {
  color: var(--text-tertiary);
  font-size: 11px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/clients/ClientDetail.vue"],"names":[],"mappings":";AAyhCA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;EACE,gBAAgB;EAChB,qBAAqB;EACrB,kBAAkB;EAClB,4CAA4C;AAC9C;AAEA;AACE;IACE,gBAAgB;AAClB;AACF;AAEA;AACE;IACE,gBAAgB;AAClB;AACF;AAEA;EACE,sBAAsB;EACtB,eAAe;EACf,cAAc;AAChB;AAEA;AACE;IACE,gBAAgB;AAClB;AACF;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,QAAQ;EACR,sBAAsB;EACtB,eAAe;EACf,gBAAgB;AAClB;AAEA;EACE,0BAA0B;AAC5B;AAEA;EACE,2BAA2B;EAC3B,eAAe;AACjB","sourcesContent":["<template>\n  <div class=\"client-detail-page\">\n    <!-- 面包屑 -->\n    <a-page-header\n      class=\"page-header\"\n      :title=\"'客户端详情'\"\n      :sub-title=\"clientInfo.name || '加载中...'\"\n      @back=\"goBack\"\n    >\n      <template #extra>\n        <a-space>\n          <a-tag :color=\"clientInfo.status === 'online' ? 'green' : 'red'\">\n            {{ clientInfo.status === 'online' ? '在线' : '离线' }}\n          </a-tag>\n          <a-button @click=\"goBack\">返回列表</a-button>\n        </a-space>\n      </template>\n    </a-page-header>\n\n    <!-- 基础信息卡片 -->\n    <a-card class=\"info-card\" title=\"基础信息\">\n      <a-descriptions bordered :column=\"3\" size=\"default\">\n        <a-descriptions-item label=\"客户端名称\">{{ clientInfo.name || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"IP 地址\">{{ clientInfo.ip || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"状态\">\n          <a-tag :color=\"clientInfo.status === 'online' ? 'green' : 'red'\">\n            {{ clientInfo.status === 'online' ? '在线' : '离线' }}\n          </a-tag>\n        </a-descriptions-item>\n        <a-descriptions-item label=\"版本\">{{ clientInfo.version || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"机器码\">\n          <a-text copyable>{{ clientInfo.machineCode || '-' }}</a-text>\n        </a-descriptions-item>\n        <a-descriptions-item label=\"别名\">{{ clientInfo.machineAlias || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"上次心跳\">{{ formatLastHeartbeat(clientInfo.lastHeartbeatMs) }}</a-descriptions-item>\n        <a-descriptions-item label=\"连接时间\">{{ clientInfo.connectTime || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"最后活跃\">{{ clientInfo.lastActive || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"上行流量\">{{ formatTraffic(clientInfo.trafficOut) }}</a-descriptions-item>\n        <a-descriptions-item label=\"下行流量\">{{ formatTraffic(clientInfo.trafficIn) }}</a-descriptions-item>\n        <a-descriptions-item label=\"当前连接数\">{{ clientInfo.connectionCount || 0 }}</a-descriptions-item>\n        <a-descriptions-item label=\"转发端口数\">{{ clientInfo.proxyCount || 0 }}</a-descriptions-item>\n        <a-descriptions-item label=\"操作系统\">{{ clientInfo.os || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"架构\">{{ clientInfo.arch || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"主机名\">{{ clientInfo.hostname || '-' }}</a-descriptions-item>\n        <a-descriptions-item label=\"用户\">{{ clientInfo.user || '-' }}</a-descriptions-item>\n      </a-descriptions>\n\n      <template #extra>\n        <a-space>\n          <a-button\n            v-if=\"hasShellPermission\"\n            type=\"primary\"\n            @click=\"openShell\"\n            :disabled=\"clientInfo.status !== 'online'\"\n          >\n            <template #icon><component :is=\"ConsoleSqlOutlined\" /></template>\n            Shell终端\n          </a-button>\n          <a-button\n            v-if=\"hasDisconnectPermission\"\n            danger\n            @click=\"handleDisconnect\"\n            :disabled=\"clientInfo.status !== 'online'\"\n          >\n            断开连接\n          </a-button>\n        </a-space>\n      </template>\n    </a-card>\n\n    <!-- 网络配置 -->\n    <a-card v-if=\"clientInfo.networkInfo\" class=\"network-card\" title=\"网络配置\">\n      <a-collapse v-model:activeKey=\"activeNetKeys\" :bordered=\"false\">\n        <a-collapse-panel key=\"interfaces\" header=\"网络接口\">\n          <a-table\n            :data-source=\"clientInfo.networkInfo.interfaces || []\"\n            :pagination=\"false\"\n            size=\"small\"\n            row-key=\"name\"\n          >\n            <a-table-column title=\"接口名称\" dataIndex=\"name\" key=\"name\" width=\"140\" />\n            <a-table-column title=\"状态\" key=\"status\" width=\"80\">\n              <template #default=\"{ record }\">\n                <a-tag :color=\"record.flags?.includes('up') ? 'green' : 'default'\">\n                  {{ record.flags?.includes('up') ? '启用' : '禁用' }}\n                </a-tag>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"MTU\" dataIndex=\"mtu\" key=\"mtu\" width=\"80\" />\n            <a-table-column title=\"MAC 地址\" dataIndex=\"hwAddr\" key=\"hwAddr\" width=\"160\">\n              <template #default=\"{ text }\">\n                <span style=\"font-family: monospace; font-size: 12px;\">{{ text || '-' }}</span>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"IP 地址\" key=\"ips\">\n              <template #default=\"{ record }\">\n                <div v-if=\"record.ips && record.ips.length\">\n                  <div v-for=\"(ip, idx) in record.ips\" :key=\"idx\" class=\"ip-row\">\n                    <span class=\"ip-addr\">{{ ip }}</span>\n                    <span class=\"ip-mask\" v-if=\"record.netmasks && record.netmasks[idx]\">\n                      / {{ record.netmasks[idx] }}\n                    </span>\n                  </div>\n                </div>\n                <span v-else>-</span>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"标志\" key=\"flags\" width=\"140\">\n              <template #default=\"{ record }\">\n                <a-space size=\"small\" wrap>\n                  <a-tag v-for=\"flag in record.flags\" :key=\"flag\" size=\"small\">{{ flag }}</a-tag>\n                </a-space>\n              </template>\n            </a-table-column>\n          </a-table>\n        </a-collapse-panel>\n      </a-collapse>\n    </a-card>\n\n    <!-- 代理列表 -->\n    <a-card class=\"proxy-card\" title=\"代理列表\">\n      <template #extra>\n        <a-space size=\"small\">\n          <a-button @click=\"fetchProxies\">\n            <template #icon><component :is=\"ReloadOutlined\" /></template>\n            刷新\n          </a-button>\n          <a-popconfirm\n            v-if=\"hasManageProxyPermission && proxyList.length > 0\"\n            title=\"确认删除该客户端的所有代理？\"\n            ok-text=\"确认\"\n            cancel-text=\"取消\"\n            @confirm=\"handleDeleteAllProxies\"\n          >\n            <a-button danger>\n              <template #icon><component :is=\"DeleteOutlined\" /></template>\n              全部删除\n            </a-button>\n          </a-popconfirm>\n          <a-button\n            type=\"primary\"\n            v-if=\"hasMaintainProjectPermission\"\n            @click=\"openMaintainModal\"\n          >\n            <template #icon><component :is=\"ClusterOutlined\" /></template>\n            维护项目\n          </a-button>\n          <a-button\n            type=\"primary\"\n            v-if=\"hasManageAppPermission\"\n            @click=\"openAddAppModal\"\n          >\n            <template #icon><component :is=\"AppstoreOutlined\" /></template>\n            添加应用\n          </a-button>\n          <a-button\n            type=\"primary\"\n            v-if=\"hasManageProxyPermission\"\n            @click=\"openAddProxyModal\"\n          >\n            <template #icon><component :is=\"PlusOutlined\" /></template>\n            添加代理\n          </a-button>\n        </a-space>\n      </template>\n\n      <a-table\n        :columns=\"proxyColumns\"\n        :data-source=\"proxyList\"\n        :loading=\"proxyLoading\"\n        :pagination=\"{\n          current: proxyPage,\n          pageSize: proxyPageSize,\n          total: proxyTotal,\n          showSizeChanger: true,\n          showQuickJumper: true,\n          showTotal: (total) => `共 ${total} 个代理`,\n          pageSizeOptions: ['10', '20', '50', '100']\n        }\"\n        @change=\"handleProxyPageChange\"\n        row-key=\"name\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'localAddr'\">\n            {{ record.localIP }}:{{ record.localPort }}\n          </template>\n          <template v-else-if=\"column.key === 'type'\">\n            <a-tag :color=\"getTypeColor(record.type)\">{{ record.type?.toUpperCase() }}</a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'remote'\">\n            {{ record.remotePort || record.customDomains?.join(', ') || '-' }}\n          </template>\n          <template v-else-if=\"column.key === 'trafficIn'\">\n            {{ formatTraffic(record.todayTrafficIn) }}\n          </template>\n          <template v-else-if=\"column.key === 'trafficOut'\">\n            {{ formatTraffic(record.todayTrafficOut) }}\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-badge\n              :status=\"record.status === 'online' ? 'success' : 'default'\"\n              :text=\"record.status === 'online' ? '运行中' : '已停止'\"\n            />\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button\n                type=\"link\"\n                size=\"small\"\n                v-if=\"hasManagePortBindingPermission\"\n                @click=\"openBindingModal(record)\"\n              >\n                长期\n              </a-button>\n              <a-popconfirm\n                title=\"确认删除此代理？\"\n                ok-text=\"确认\"\n                cancel-text=\"取消\"\n                @confirm=\"handleDeleteProxy(record.name)\"\n              >\n                <a-button type=\"link\" danger size=\"small\" v-if=\"hasManageProxyPermission\">删除</a-button>\n              </a-popconfirm>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- Shell 终端 -->\n    <ShellTerminal\n      v-model:visible=\"showShellModal\"\n      :client-id=\"clientId\"\n      :title=\"`Shell - ${clientInfo.name || '客户端'}`\"\n      :os=\"clientInfo.os\"\n    />\n\n    <!-- 添加应用弹窗 -->\n    <a-modal\n      v-model:open=\"showAddAppModal\"\n      title=\"添加应用\"\n      :footer=\"null\"\n      width=\"900px\"\n    >\n      <a-form :model=\"addAppForm\" layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"选择应用\" required>\n              <a-select\n                v-model:value=\"addAppForm.appId\"\n                placeholder=\"选择要部署的应用\"\n                @change=\"onAppSelect\"\n                show-search\n                option-filter-prop=\"children\"\n              >\n                <a-select-option\n                  v-for=\"app in availableApps\"\n                  :key=\"app.id\"\n                  :value=\"app.id\"\n                >\n                  {{ app.name }} ({{ app.code }})\n                </a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"本地 IP\" required>\n              <a-input v-model:value=\"addAppForm.localIP\" placeholder=\"本地服务 IP，所有端口共用\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n\n        <a-divider orientation=\"left\">端口配置（可修改）</a-divider>\n\n        <a-table\n          :data-source=\"addAppForm.ports\"\n          :pagination=\"false\"\n          size=\"small\"\n          row-key=\"id\"\n        >\n          <a-table-column title=\"端口名称\" key=\"name\" width=\"140\">\n            <template #default=\"{ record }\">\n              <a-input v-model:value=\"record.name\" size=\"small\" />\n            </template>\n          </a-table-column>\n          <a-table-column title=\"类型\" key=\"proxyType\" width=\"80\">\n            <template #default=\"{ record }\">\n              <a-select v-model:value=\"record.proxyType\" size=\"small\" style=\"width: 100%\">\n                <a-select-option value=\"tcp\">TCP</a-select-option>\n                <a-select-option value=\"udp\">UDP</a-select-option>\n                <a-select-option value=\"http\">HTTP</a-select-option>\n                <a-select-option value=\"https\">HTTPS</a-select-option>\n                <a-select-option value=\"stcp\">STCP</a-select-option>\n                <a-select-option value=\"xtcp\">XTCP</a-select-option>\n              </a-select>\n            </template>\n          </a-table-column>\n          <a-table-column title=\"代理名称\" key=\"proxyName\" width=\"240\">\n            <template #default=\"{ record }\">\n              <span class=\"proxy-name-text\">{{ generateAppProxyName(record) }}</span>\n            </template>\n          </a-table-column>\n          <a-table-column title=\"本地端口\" key=\"localPort\" width=\"100\">\n            <template #default=\"{ record }\">\n              <a-input-number v-model:value=\"record.port\" :min=\"1\" :max=\"65535\" size=\"small\" style=\"width: 100%\" />\n            </template>\n          </a-table-column>\n          <a-table-column title=\"远程端口\" key=\"remotePort\" width=\"100\">\n            <template #default=\"{ record }\">\n              <a-input-number v-model:value=\"record.remotePort\" :min=\"1\" :max=\"65535\" size=\"small\" style=\"width: 100%\" />\n            </template>\n          </a-table-column>\n          <a-table-column title=\"描述\" key=\"description\">\n            <template #default=\"{ record }\">\n              <a-input v-model:value=\"record.description\" size=\"small\" />\n            </template>\n          </a-table-column>\n        </a-table>\n\n        <a-form-item style=\"margin-top: 16px\">\n          <a-space>\n            <a-button type=\"primary\" @click=\"handleAddApp\" :loading=\"addAppLoading\">\n              确认添加全部\n            </a-button>\n            <a-button @click=\"showAddAppModal = false\">取消</a-button>\n          </a-space>\n        </a-form-item>\n      </a-form>\n    </a-modal>\n\n    <!-- 维护项目弹窗 -->\n    <a-modal\n      v-model:open=\"showMaintainModal\"\n      title=\"维护项目\"\n      :footer=\"null\"\n      width=\"480px\"\n    >\n      <a-alert\n        type=\"info\"\n        show-icon\n        style=\"margin-bottom: 16px\"\n        message=\"将为所选项目下每个设备的部署应用批量生成代理\"\n      />\n      <a-form layout=\"vertical\">\n        <a-form-item label=\"选择项目\" required>\n          <a-select\n            v-model:value=\"maintainProjectId\"\n            placeholder=\"选择要维护的项目\"\n            show-search\n            option-filter-prop=\"label\"\n            :options=\"maintainProjectOptions\"\n          />\n        </a-form-item>\n        <a-form-item style=\"margin-bottom: 0\">\n          <a-space>\n            <a-button type=\"primary\" @click=\"handleMaintain\" :loading=\"maintainLoading\">\n              确认生成代理\n            </a-button>\n            <a-button @click=\"showMaintainModal = false\">取消</a-button>\n          </a-space>\n        </a-form-item>\n      </a-form>\n    </a-modal>\n\n    <!-- 添加代理弹窗 -->\n    <a-modal\n      v-model:open=\"showAddProxyModal\"\n      title=\"添加代理\"\n      :footer=\"null\"\n      width=\"600px\"\n      @ok=\"handleAddProxy\"\n    >\n      <a-form :model=\"proxyForm\" layout=\"vertical\">\n        <a-form-item label=\"代理类型\">\n          <a-select v-model:value=\"proxyForm.type\" placeholder=\"选择代理类型\">\n            <a-select-option value=\"tcp\">TCP</a-select-option>\n            <a-select-option value=\"udp\">UDP</a-select-option>\n            <a-select-option value=\"http\">HTTP</a-select-option>\n            <a-select-option value=\"https\">HTTPS</a-select-option>\n            <a-select-option value=\"stcp\">STCP</a-select-option>\n            <a-select-option value=\"xtcp\">XTCP</a-select-option>\n          </a-select>\n        </a-form-item>\n        <a-form-item label=\"代理名称\">\n          <a-input v-model:value=\"proxyForm.name\" placeholder=\"请输入代理名称\" />\n        </a-form-item>\n        <a-form-item label=\"本地 IP\">\n          <a-input v-model:value=\"proxyForm.localIP\" placeholder=\"默认 127.0.0.1\" />\n        </a-form-item>\n        <a-form-item label=\"本地端口\">\n          <a-input-number v-model:value=\"proxyForm.localPort\" :min=\"1\" :max=\"65535\" style=\"width: 100%\" placeholder=\"本地服务端口\" />\n        </a-form-item>\n        <a-form-item v-if=\"['tcp', 'udp'].includes(proxyForm.type)\" label=\"远程端口\">\n          <a-input-number v-model:value=\"proxyForm.remotePort\" :min=\"1\" :max=\"65535\" style=\"width: 100%\" placeholder=\"服务器端暴露端口\" />\n        </a-form-item>\n        <a-form-item v-if=\"['http', 'https'].includes(proxyForm.type)\" label=\"自定义域名\">\n          <a-select\n            v-model:value=\"proxyForm.customDomains\"\n            mode=\"tags\"\n            placeholder=\"输入域名后回车\"\n            style=\"width: 100%\"\n          />\n        </a-form-item>\n        <a-form-item>\n          <a-button type=\"primary\" block @click=\"handleAddProxy\" :loading=\"addProxyLoading\">\n            确认添加\n          </a-button>\n        </a-form-item>\n      </a-form>\n    </a-modal>\n\n    <!-- 长期绑定弹窗 -->\n    <a-modal\n      v-model:open=\"showBindingModal\"\n      title=\"设置长期端口绑定\"\n      @ok=\"handleCreateBinding\"\n      @cancel=\"handleBindingCancel\"\n      :confirmLoading=\"bindingLoading\"\n      width=\"500px\"\n    >\n      <div class=\"binding-modal-content\">\n        <a-alert\n          message=\"将此代理配置设置为长期绑定，客户端重连后自动下发\"\n          type=\"info\"\n          show-icon\n          style=\"margin-bottom: 16px\"\n        />\n\n        <a-descriptions bordered :column=\"1\" size=\"small\" style=\"margin-bottom: 16px\">\n          <a-descriptions-item label=\"代理名称\">{{ selectedProxy?.name }}</a-descriptions-item>\n          <a-descriptions-item label=\"代理类型\">\n            <a-tag :color=\"getTypeColor(selectedProxy?.type)\">\n              {{ selectedProxy?.type?.toUpperCase() }}\n            </a-tag>\n          </a-descriptions-item>\n          <a-descriptions-item label=\"本地地址\">\n            {{ selectedProxy?.localIP }}:{{ selectedProxy?.localPort }}\n          </a-descriptions-item>\n          <a-descriptions-item label=\"远程端口/域名\">\n            {{ selectedProxy?.remotePort || selectedProxy?.customDomains?.join(', ') || '-' }}\n          </a-descriptions-item>\n        </a-descriptions>\n\n        <a-form layout=\"vertical\">\n          <a-form-item label=\"显示名称\" required>\n            <a-input\n              v-model:value=\"bindingForm.name\"\n              placeholder=\"便于识别的名称\"\n            />\n          </a-form-item>\n\n          <a-form-item label=\"有效期\" required>\n            <a-radio-group v-model:value=\"bindingForm.expireType\" style=\"width: 100%\">\n              <a-space direction=\"vertical\" style=\"width: 100%\">\n                <a-radio value=\"1day\">一天</a-radio>\n                <a-radio value=\"1week\">一周</a-radio>\n                <a-radio value=\"1month\">一个月</a-radio>\n                <a-radio value=\"permanent\">长期有效</a-radio>\n                <a-radio value=\"custom\">\n                  自定义日期\n                  <a-date-picker\n                    v-if=\"bindingForm.expireType === 'custom'\"\n                    v-model:value=\"bindingForm.customExpireDate\"\n                    show-time\n                    format=\"YYYY-MM-DD HH:mm:ss\"\n                    style=\"margin-left: 8px; width: 240px\"\n                    :disabled-date=\"disabledDate\"\n                  />\n                </a-radio>\n              </a-space>\n            </a-radio-group>\n          </a-form-item>\n\n          <a-form-item label=\"备注\">\n            <a-textarea\n              v-model:value=\"bindingForm.comment\"\n              placeholder=\"备注信息（可选）\"\n              :rows=\"3\"\n            />\n          </a-form-item>\n        </a-form>\n      </div>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, computed, watch } from 'vue';\nimport { useRoute, useRouter } from 'vue-router';\nimport { message } from 'ant-design-vue';\nimport { ConsoleSqlOutlined, PlusOutlined, ReloadOutlined, AppstoreOutlined, DeleteOutlined, ClusterOutlined } from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport clientApi from '@/api/client';\nimport portRangeApi from '@/api/portRange';\nimport appApi from '@/api/app';\nimport projectApi from '@/api/project';\nimport portBindingApi from '@/api/portBinding';\nimport ShellTerminal from '@/components/shell/ShellTerminal.vue';\nimport dayjs from 'dayjs';\n\nconst route = useRoute();\nconst router = useRouter();\nconst userStore = useUserStore();\n\nconst clientId = computed(() => route.params.id);\nconst clientInfo = ref({});\nconst proxyList = ref([]);\nconst proxyLoading = ref(false);\nconst proxyPage = ref(1);\nconst proxyPageSize = ref(20);\nconst proxyTotal = ref(0);\nconst showAddProxyModal = ref(false);\nconst showShellModal = ref(false);\nconst activeNetKeys = ref(['interfaces']);\nconst showAddAppModal = ref(false);\nconst showMaintainModal = ref(false);\nconst maintainProjectId = ref(undefined);\nconst maintainProjectOptions = ref([]);\nconst maintainLoading = ref(false);\nconst availableApps = ref([]);\nconst addAppLoading = ref(false);\nconst addAppForm = ref({\n  appId: '',\n  localIP: '127.0.0.1',\n  ports: []\n});\nconst addProxyLoading = ref(false);\nconst fetchingRemotePort = ref(false);\nconst proxyForm = ref({\n  type: 'tcp',\n  name: '',\n  localIP: '127.0.0.1',\n  localPort: null,\n  remotePort: null,\n  customDomains: []\n});\n\n// 长期绑定相关\nconst showBindingModal = ref(false);\nconst bindingLoading = ref(false);\nconst selectedProxy = ref(null);\nconst bindingForm = ref({\n  name: '',\n  expireType: 'permanent',\n  customExpireDate: null,\n  comment: ''\n});\n\n// 简单的字符串 hash 函数（djb2）\nconst simpleHash = (str) => {\n  let hash = 5381;\n  for (let i = 0; i < str.length; i++) {\n    hash = ((hash << 5) + hash) + str.charCodeAt(i);\n    hash = hash & hash;\n  }\n  // 转为 16 进制并取后 8 位\n  return Math.abs(hash).toString(16).padStart(8, '0').slice(-8);\n};\n\n// IP 地址补零（127.0.0.1 → 127000000001）\nconst padIP = (ip) => {\n  if (!ip) return '';\n  return ip.split('.').map(seg => seg.padStart(3, '0')).join('');\n};\n\n// 生成默认代理名称\nconst generateProxyName = () => {\n  const machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;\n  const type = proxyForm.value.type || 'tcp';\n  const localIP = proxyForm.value.localIP || '127.0.0.1';\n  const localPort = proxyForm.value.localPort;\n\n  if (!localPort) return '';\n\n  const hash = simpleHash(`${machineCode}${localIP}${type}`);\n  const paddedIP = padIP(localIP);\n  return `${hash}_${paddedIP}_${localPort}`;\n};\n\n// 打开添加代理弹窗\nconst openAddProxyModal = async () => {\n  proxyForm.value = {\n    type: 'tcp',\n    name: '',\n    localIP: '127.0.0.1',\n    localPort: null,\n    remotePort: null,\n    customDomains: []\n  };\n  showAddProxyModal.value = true;\n  fetchingRemotePort.value = true;\n  try {\n    const res = await portRangeApi.getNextAvailablePort(clientId.value);\n    if (res.code === 200 && res.data && res.data.port) {\n      proxyForm.value.remotePort = res.data.port;\n    }\n  } catch (err) {\n    proxyForm.value.remotePort = 6000;\n  } finally {\n    fetchingRemotePort.value = false;\n  }\n};\n\nconst hasShellPermission = computed(() => userStore.hasPermission('clients:shell'));\nconst hasDisconnectPermission = computed(() => userStore.hasPermission('clients:disconnect'));\nconst hasManageProxyPermission = computed(() => userStore.hasPermission('proxies:manage'));\nconst hasManageAppPermission = computed(() => userStore.hasPermission('apps:manage') && userStore.hasPermission('proxies:manage'));\nconst hasMaintainProjectPermission = computed(() => userStore.hasPermission('projects:maintain'));\nconst hasManagePortBindingPermission = computed(() => userStore.hasPermission('port-bindings:manage'));\n\nconst proxyColumns = [\n  { title: '代理名称', dataIndex: 'name', key: 'name', width: 180 },\n  { title: '本地地址', key: 'localAddr', width: 160 },\n  { title: '类型', key: 'type', width: 100 },\n  { title: '远程端口/地址', key: 'remote', width: 200 },\n  { title: '连接数', dataIndex: 'curConns', key: 'curConns', width: 100 },\n  { title: '入站流量', key: 'trafficIn', width: 120 },\n  { title: '出站流量', key: 'trafficOut', width: 120 },\n  { title: '状态', key: 'status', width: 100 },\n  { title: '操作', key: 'action', width: 100, fixed: 'right' }\n];\n\nconst getTypeColor = (type) => {\n  const colors = {\n    tcp: 'blue',\n    udp: 'cyan',\n    http: 'green',\n    https: 'purple',\n    stcp: 'orange',\n    xtcp: 'red',\n    tcpmux: 'geekblue'\n  };\n  return colors[type] || 'default';\n};\n\nconst formatTraffic = (bytes) => {\n  if (!bytes || bytes === 0) return '0 B';\n  const k = 1024;\n  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];\n  const i = Math.floor(Math.log(bytes) / Math.log(k));\n  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];\n};\n\n// lastHeartbeatMs is an elapsed duration from the server, not a timestamp.\nconst formatLastHeartbeat = (ms) => {\n  if (ms === undefined || ms === null) return '-';\n  const elapsed = Number(ms);\n  if (!Number.isFinite(elapsed) || elapsed < 0) return '-';\n  if (elapsed < 1000) return '刚刚';\n  const seconds = Math.floor(elapsed / 1000);\n  if (seconds < 60) return seconds + ' 秒前';\n  const minutes = Math.floor(seconds / 60);\n  if (minutes < 60) return minutes + ' 分钟前';\n  const hours = Math.floor(minutes / 60);\n  if (hours < 24) return hours + ' 小时前';\n  return Math.floor(hours / 24) + ' 天前';\n};\n\nconst fetchClientDetail = async () => {\n  try {\n    const res = await clientApi.getClientDetail(clientId.value);\n    clientInfo.value = res.data || {};\n  } catch (err) {\n    message.error('获取客户端信息失败');\n  }\n};\n\nconst fetchProxies = async () => {\n  proxyLoading.value = true;\n  try {\n    const result = await clientApi.getClientProxiesV2(clientId.value, {\n      page: proxyPage.value,\n      pageSize: proxyPageSize.value\n    });\n    proxyList.value = result.data || [];\n    proxyTotal.value = result.total || 0;\n  } catch (err) {\n    // 部分 API 可能还没实现，静默失败\n    proxyList.value = [];\n    proxyTotal.value = 0;\n  } finally {\n    proxyLoading.value = false;\n  }\n};\n\nconst handleProxyPageChange = (pagination) => {\n  proxyPage.value = pagination.current;\n  proxyPageSize.value = pagination.pageSize;\n  fetchProxies();\n};\n\nconst handleAddProxy = async () => {\n  if (!proxyForm.value.name) {\n    message.error('请输入代理名称');\n    return;\n  }\n  if (!proxyForm.value.localPort) {\n    message.error('请输入本地端口');\n    return;\n  }\n  try {\n    addProxyLoading.value = true;\n    await clientApi.addClientProxy(clientId.value, proxyForm.value);\n    message.success('代理添加成功');\n    showAddProxyModal.value = false;\n    fetchProxies();\n  } catch (err) {\n    message.error(err.message || '添加失败');\n  } finally {\n    addProxyLoading.value = false;\n  }\n};\n\n// 监听表单变化，自动生成代理名称\nwatch(\n  () => [proxyForm.value.type, proxyForm.value.localIP, proxyForm.value.localPort, showAddProxyModal.value],\n  () => {\n    if (showAddProxyModal.value && proxyForm.value.localPort) {\n      proxyForm.value.name = generateProxyName();\n    }\n  }\n);\n\nconst handleDeleteProxy = async (name) => {\n  try {\n    await clientApi.deleteClientProxy(clientId.value, name);\n    message.success('删除成功');\n    fetchProxies();\n  } catch (err) {\n    message.error(err.message || '删除失败');\n  }\n};\n\nconst handleDeleteAllProxies = async () => {\n  try {\n    const names = proxyList.value.map(p => p.name);\n    for (const name of names) {\n      try {\n        await clientApi.deleteClientProxy(clientId.value, name);\n      } catch (err) {\n        console.error(`删除代理 ${name} 失败:`, err);\n      }\n    }\n    message.success(`已删除 ${names.length} 个代理`);\n    fetchProxies();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  }\n};\n\nconst handleDisconnect = async () => {\n  try {\n    await clientApi.disconnect(clientId.value);\n    message.success('已断开连接');\n    fetchClientDetail();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  }\n};\n\n// 长期绑定相关方法\nconst openBindingModal = (record) => {\n  selectedProxy.value = record;\n  bindingForm.value.name = record.name || '';\n  bindingForm.value.expireType = 'permanent';\n  bindingForm.value.customExpireDate = null;\n  bindingForm.value.comment = '';\n  showBindingModal.value = true;\n};\n\nconst handleBindingCancel = () => {\n  showBindingModal.value = false;\n  selectedProxy.value = null;\n  bindingForm.value = {\n    name: '',\n    expireType: 'permanent',\n    customExpireDate: null,\n    comment: ''\n  };\n};\n\nconst calculateExpireTimestamp = () => {\n  const { expireType, customExpireDate } = bindingForm.value;\n\n  if (expireType === 'permanent') {\n    return 0;\n  }\n\n  const now = dayjs();\n  let expireDate;\n\n  switch (expireType) {\n    case '1day':\n      expireDate = now.add(1, 'day');\n      break;\n    case '1week':\n      expireDate = now.add(1, 'week');\n      break;\n    case '1month':\n      expireDate = now.add(1, 'month');\n      break;\n    case 'custom':\n      if (!customExpireDate) {\n        return 0;\n      }\n      expireDate = dayjs(customExpireDate);\n      break;\n    default:\n      return 0;\n  }\n\n  return expireDate.unix();\n};\n\nconst handleCreateBinding = async () => {\n  if (!bindingForm.value.name) {\n    message.warning('请输入显示名称');\n    return;\n  }\n\n  if (bindingForm.value.expireType === 'custom' && !bindingForm.value.customExpireDate) {\n    message.warning('请选择过期日期');\n    return;\n  }\n\n  bindingLoading.value = true;\n\n  try {\n    const proxy = selectedProxy.value;\n    const expiredAt = calculateExpireTimestamp();\n\n    const data = {\n      machineCode: clientInfo.value.machineCode,\n      proxyName: proxy.name,\n      proxyType: proxy.type,\n      localIp: proxy.localIP,\n      localPort: proxy.localPort,\n      remotePort: proxy.remotePort || 0,\n      customDomains: proxy.customDomains?.join(',') || '',\n      name: bindingForm.value.name,\n      comment: bindingForm.value.comment,\n      enabled: true,\n      expiredAt: expiredAt\n    };\n\n    const response = await portBindingApi.create(data);\n\n    if (response.code === 200) {\n      message.success('长期绑定创建成功');\n      handleBindingCancel();\n    } else {\n      message.error(response.msg || '创建失败');\n    }\n  } catch (error) {\n    message.error('创建失败：' + (error.response?.data?.msg || error.message));\n  } finally {\n    bindingLoading.value = false;\n  }\n};\n\nconst disabledDate = (current) => {\n  // 不能选择今天之前的日期\n  return current && current < dayjs().startOf('day');\n};\n\n// 生成应用代理名称：CODE_hash后8位_补零IP_本地端口\nconst generateAppProxyName = (port) => {\n  if (!addAppForm.value.appId || !addAppForm.value.localIP || !port.port) return '-';\n  const selectedApp = availableApps.value.find(a => a.id === addAppForm.value.appId);\n  if (!selectedApp) return '-';\n  const machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;\n  const hash = simpleHash(`${machineCode}${addAppForm.value.localIP}${port.proxyType}`);\n  const paddedIP = padIP(addAppForm.value.localIP);\n  return `${selectedApp.code}_${hash}_${paddedIP}_${port.port}`;\n};\n\nconst loadAvailableApps = async () => {\n  try {\n    const res = await appApi.listAll();\n    if (res.code === 200) {\n      availableApps.value = res.data || [];\n    }\n  } catch (err) {\n    console.error('加载应用列表失败:', err);\n  }\n};\n\nconst openAddAppModal = async () => {\n  addAppForm.value = {\n    appId: '',\n    localIP: '127.0.0.1',\n    ports: []\n  };\n  showAddAppModal.value = true;\n  if (availableApps.value.length === 0) {\n    await loadAvailableApps();\n  }\n};\n\nconst onAppSelect = async (appId) => {\n  const app = availableApps.value.find(a => a.id === appId);\n  if (!app) return;\n\n  // 获取完整应用信息（含端口）\n  try {\n    const res = await appApi.get(appId);\n    if (res.code === 200 && res.data) {\n      const appData = res.data;\n      const ports = (appData.ports || []).map((p, idx) => ({\n        id: p.id || `port_${idx}`,\n        name: p.name,\n        description: p.description || '',\n        proxyType: p.proxyType,\n        port: p.port,\n        remotePort: null,\n        sortOrder: p.sortOrder || idx,\n      }));\n      addAppForm.value.ports = ports;\n\n      // 为每个端口自动分配远程端口（依次递增）\n      let lastPort = null;\n      for (const port of addAppForm.value.ports) {\n        if (['tcp', 'udp'].includes(port.proxyType)) {\n          try {\n            const startPort = lastPort ? lastPort + 1 : null;\n            const res = await portRangeApi.getNextAvailablePort(clientId.value, startPort);\n            if (res.code === 200 && res.data && res.data.port) {\n              port.remotePort = res.data.port;\n              lastPort = res.data.port;\n            }\n          } catch (err) {\n            console.error('获取远程端口失败:', err);\n          }\n        }\n      }\n    }\n  } catch (err) {\n    message.error('加载应用详情失败');\n  }\n};\n\nconst handleAddApp = async () => {\n  if (!addAppForm.value.appId) {\n    message.error('请选择应用');\n    return;\n  }\n  if (!addAppForm.value.localIP) {\n    message.error('请输入本地 IP');\n    return;\n  }\n  if (addAppForm.value.ports.length === 0) {\n    message.error('没有可添加的端口');\n    return;\n  }\n\n  addAppLoading.value = true;\n  let successCount = 0;\n  let failCount = 0;\n\n  try {\n    for (const port of addAppForm.value.ports) {\n      if (!port.name || !port.port) {\n        failCount++;\n        continue;\n      }\n      try {\n        const proxyData = {\n          name: generateAppProxyName(port),\n          type: port.proxyType,\n          localIP: addAppForm.value.localIP,\n          localPort: port.port,\n          remotePort: port.remotePort,\n          customDomains: [],\n        };\n        await clientApi.addClientProxy(clientId.value, proxyData);\n        successCount++;\n      } catch (err) {\n        failCount++;\n        console.error(`添加端口 ${port.name} 失败:`, err);\n      }\n    }\n\n    if (successCount > 0) {\n      message.success(`成功添加 ${successCount} 个代理${failCount > 0 ? `，失败 ${failCount} 个` : ''}`);\n      showAddAppModal.value = false;\n      fetchProxies();\n    } else {\n      message.error('所有代理添加失败');\n    }\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    addAppLoading.value = false;\n  }\n};\n\nconst openMaintainModal = async () => {\n  showMaintainModal.value = true;\n  maintainProjectId.value = undefined;\n  try {\n    const res = await projectApi.listAll();\n    if (res.code === 200) {\n      maintainProjectOptions.value = (res.data || []).map((p) => ({\n        label: `${p.title} (${p.code})`,\n        value: p.id,\n      }));\n    }\n  } catch (err) {\n    console.error('加载项目列表失败:', err);\n  }\n};\n\nconst handleMaintain = async () => {\n  if (!maintainProjectId.value) {\n    message.error('请选择项目');\n    return;\n  }\n  maintainLoading.value = true;\n  try {\n    const res = await projectApi.maintain(clientId.value, maintainProjectId.value);\n    if (res.code === 200) {\n      const total = res.data?.total || 0;\n      message.success(`维护完成，已生成 ${total} 个代理`);\n      showMaintainModal.value = false;\n      fetchProxies();\n    } else {\n      message.error(res.msg || '维护失败');\n    }\n  } catch (err) {\n    message.error(err.message || '维护失败');\n  } finally {\n    maintainLoading.value = false;\n  }\n};\n\nconst openShell = () => {\n  showShellModal.value = true;\n};\n\nconst goBack = () => {\n  router.push('/clients');\n};\n\nonMounted(() => {\n  fetchClientDetail();\n  fetchProxies();\n});\n</script>\n\n<style scoped>\n.client-detail-page {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.page-header {\n  background: #fff;\n  margin: -24px -24px 0;\n  padding: 16px 24px;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n}\n\n.info-card {\n  .ant-card-head {\n    min-height: 48px;\n  }\n}\n\n.proxy-card {\n  .ant-card-head {\n    min-height: 48px;\n  }\n}\n\n.proxy-name-text {\n  font-family: monospace;\n  font-size: 12px;\n  color: #1677ff;\n}\n\n.network-card {\n  .ant-card-head {\n    min-height: 48px;\n  }\n}\n\n.ip-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-family: monospace;\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n.ip-addr {\n  color: var(--text-primary);\n}\n\n.ip-mask {\n  color: var(--text-tertiary);\n  font-size: 11px;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 2591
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
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ConsoleSqlOutlined.js + 1 modules
var ConsoleSqlOutlined = __webpack_require__(2859);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/DeleteOutlined.js + 1 modules
var DeleteOutlined = __webpack_require__(1197);
;// ./node_modules/@ant-design/icons-svg/es/asn/ClusterOutlined.js
// This icon file is generated automatically.
var ClusterOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M888 680h-54V540H546v-92h238c8.8 0 16-7.2 16-16V168c0-8.8-7.2-16-16-16H240c-8.8 0-16 7.2-16 16v264c0 8.8 7.2 16 16 16h238v92H190v140h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8h-54v-72h220v72h-54c-4.4 0-8 3.6-8 8v176c0 4.4 3.6 8 8 8h176c4.4 0 8-3.6 8-8V688c0-4.4-3.6-8-8-8zM256 805.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zm288 0c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM288 384V216h448v168H288zm544 421.3c0 1.5-1.2 2.7-2.7 2.7h-58.7c-1.5 0-2.7-1.2-2.7-2.7v-58.7c0-1.5 1.2-2.7 2.7-2.7h58.7c1.5 0 2.7 1.2 2.7 2.7v58.7zM360 300a40 40 0 1080 0 40 40 0 10-80 0z" } }] }, "name": "cluster", "theme": "outlined" };
/* harmony default export */ const asn_ClusterOutlined = (ClusterOutlined);

// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/components/AntdIcon.js + 6 modules
var AntdIcon = __webpack_require__(2961);
;// ./node_modules/@ant-design/icons-vue/es/icons/ClusterOutlined.js


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? Object(arguments[i]) : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY



var ClusterOutlined_ClusterOutlined = function ClusterOutlined(props, context) {
  var p = _objectSpread({}, props, context.attrs);

  return (0,vue_esm_bundler/* createVNode */.bF)(AntdIcon/* default */.A, _objectSpread({}, p, {
    "icon": asn_ClusterOutlined
  }), null);
};

ClusterOutlined_ClusterOutlined.displayName = 'ClusterOutlined';
ClusterOutlined_ClusterOutlined.inheritAttrs = false;
/* harmony default export */ const icons_ClusterOutlined = (ClusterOutlined_ClusterOutlined);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/AppstoreOutlined.js + 1 modules
var AppstoreOutlined = __webpack_require__(6831);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/stores/user.js
var user = __webpack_require__(8041);
// EXTERNAL MODULE: ./src/api/client.js
var client = __webpack_require__(9615);
// EXTERNAL MODULE: ./src/api/portRange.js
var portRange = __webpack_require__(1902);
// EXTERNAL MODULE: ./src/api/app.js
var api_app = __webpack_require__(7317);
// EXTERNAL MODULE: ./src/api/project.js
var project = __webpack_require__(2899);
// EXTERNAL MODULE: ./src/api/portBinding.js
var portBinding = __webpack_require__(7466);
// EXTERNAL MODULE: ./node_modules/@xterm/xterm/lib/xterm.mjs
var xterm = __webpack_require__(5492);
// EXTERNAL MODULE: ./node_modules/@xterm/addon-fit/lib/addon-fit.mjs
var addon_fit = __webpack_require__(6804);
// EXTERNAL MODULE: ./node_modules/@xterm/xterm/css/xterm.css
var css_xterm = __webpack_require__(9448);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/components/shell/ShellTerminal.vue?vue&type=script&setup=true&lang=js
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var _hoisted_1 = {
  "class": "shell-container"
};
var _hoisted_2 = {
  "class": "shell-toolbar"
};
var _hoisted_3 = {
  "class": "session-item"
};
var _hoisted_4 = {
  "class": "session-cmd"
};
var _hoisted_5 = {
  "class": "terminal-wrapper"
};







/* harmony default export */ const ShellTerminalvue_type_script_setup_true_lang_js = ({
  __name: 'ShellTerminal',
  props: {
    visible: {
      type: Boolean,
      "default": false
    },
    clientId: {
      type: String,
      "default": ''
    },
    title: {
      type: String,
      "default": 'Shell 终端'
    },
    os: {
      type: String,
      "default": ''
    }
  },
  emits: ['update:visible', 'close'],
  setup: function setup(__props, _ref) {
    var __emit = _ref.emit;
    var props = __props;
    var emit = __emit;
    var terminalRef = (0,vue_esm_bundler/* ref */.KR)(null);
    var sessions = (0,vue_esm_bundler/* ref */.KR)([]);
    var selectedSession = (0,vue_esm_bundler/* ref */.KR)('');
    var terminal = null;
    var fitAddon = null;
    var shellPollingInterval = null;
    var currentSessionID = null;
    var isTerminalReady = false;
    var handleCancel = function handleCancel() {
      emit('update:visible', false);
      emit('close');
      cleanup();
    };
    var cleanup = function cleanup() {
      if (shellPollingInterval) {
        clearInterval(shellPollingInterval);
        shellPollingInterval = null;
      }
      currentSessionID = null;
      selectedSession.value = '';
      sessions.value = [];
    };
    var initTerminal = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              _context3.n = 1;
              return (0,vue_esm_bundler/* nextTick */.dY)();
            case 1:
              if (terminalRef.value) {
                _context3.n = 2;
                break;
              }
              return _context3.a(2);
            case 2:
              if (!isTerminalReady) {
                _context3.n = 3;
                break;
              }
              return _context3.a(2);
            case 3:
              terminal = new xterm/* Terminal */.B({
                cursorBlink: true,
                fontSize: 14,
                fontFamily: 'Menlo, Monaco, "Courier New", monospace',
                theme: {
                  background: '#1e1e1e',
                  foreground: '#d4d4d4',
                  cursor: '#ffffff',
                  cursorAccent: '#000000',
                  selectionBackground: '#264f78',
                  black: '#000000',
                  red: '#cd3131',
                  green: '#0dbc79',
                  yellow: '#e5e510',
                  blue: '#2472c8',
                  magenta: '#bc3fbc',
                  cyan: '#11a8cd',
                  white: '#e5e5e5',
                  brightBlack: '#666666',
                  brightRed: '#f14c4c',
                  brightGreen: '#23d18b',
                  brightYellow: '#f5f543',
                  brightBlue: '#3b8eea',
                  brightMagenta: '#d670d6',
                  brightCyan: '#29b8db',
                  brightWhite: '#e5e5e5'
                },
                scrollback: 10000,
                convertEol: true
              });
              fitAddon = new addon_fit/* FitAddon */.Y();
              terminal.loadAddon(fitAddon);
              terminal.open(terminalRef.value);
              fitAddon.fit();
              terminal.onData(/*#__PURE__*/function () {
                var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
                  var _t;
                  return _regenerator().w(function (_context) {
                    while (1) switch (_context.p = _context.n) {
                      case 0:
                        if (!(!currentSessionID || !props.clientId)) {
                          _context.n = 1;
                          break;
                        }
                        return _context.a(2);
                      case 1:
                        _context.p = 1;
                        _context.n = 2;
                        return client/* clientApi */.iP.sendShellInput(props.clientId, currentSessionID, data);
                      case 2:
                        _context.n = 4;
                        break;
                      case 3:
                        _context.p = 3;
                        _t = _context.v;
                        console.error('发送输入失败:', _t);
                      case 4:
                        return _context.a(2);
                    }
                  }, _callee, null, [[1, 3]]);
                }));
                return function (_x) {
                  return _ref3.apply(this, arguments);
                };
              }());
              terminal.onResize(/*#__PURE__*/function () {
                var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(size) {
                  var _t2;
                  return _regenerator().w(function (_context2) {
                    while (1) switch (_context2.p = _context2.n) {
                      case 0:
                        if (!(!currentSessionID || !props.clientId)) {
                          _context2.n = 1;
                          break;
                        }
                        return _context2.a(2);
                      case 1:
                        _context2.p = 1;
                        _context2.n = 2;
                        return client/* clientApi */.iP.resizeShell(props.clientId, currentSessionID, size.rows, size.cols);
                      case 2:
                        _context2.n = 4;
                        break;
                      case 3:
                        _context2.p = 3;
                        _t2 = _context2.v;
                        console.error('调整终端大小失败:', _t2);
                      case 4:
                        return _context2.a(2);
                    }
                  }, _callee2, null, [[1, 3]]);
                }));
                return function (_x2) {
                  return _ref4.apply(this, arguments);
                };
              }());
              isTerminalReady = true;
              terminal.write('\x1b[1;32mWelcome to SupNet Shell\x1b[0m\r\n');
              terminal.write('\x1b[33mType commands below, or click "New Terminal" to start a new session\x1b[0m\r\n');
              terminal.write('\x1b[2m---\x1b[0m\r\n\r\n');
            case 4:
              return _context3.a(2);
          }
        }, _callee3);
      }));
      return function initTerminal() {
        return _ref2.apply(this, arguments);
      };
    }();
    var startNewShell = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var shellCmd, shellArgs, os, res, _t3;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              if (props.clientId) {
                _context4.n = 1;
                break;
              }
              return _context4.a(2);
            case 1:
              if (shellPollingInterval) {
                clearInterval(shellPollingInterval);
              }
              _context4.p = 2;
              shellCmd = 'bash';
              shellArgs = [];
              if (props.os) {
                os = props.os.toLowerCase();
                if (os.includes('win')) {
                  shellCmd = 'powershell.exe';
                  shellArgs = ['-NoExit', '-NoProfile', '-NonInteractive'];
                }
              }
              terminal.write('\x1b[2mStarting shell session...\x1b[0m\r\n');
              _context4.n = 3;
              return client/* clientApi */.iP.execShellCmd(props.clientId, shellCmd, shellArgs);
            case 3:
              res = _context4.v;
              currentSessionID = res.sessionID;
              selectedSession.value = res.sessionID;
              startShellOutputPolling(res.sessionID);
              _context4.n = 4;
              return loadSessions();
            case 4:
              _context4.n = 6;
              break;
            case 5:
              _context4.p = 5;
              _t3 = _context4.v;
              console.error('启动 shell 失败:', _t3);
              terminal.write("\x1B[31mError: Failed to start shell: ".concat(_t3.message, "\x1B[0m\r\n"));
              message/* default */.Ay.error('启动 shell 失败');
            case 6:
              return _context4.a(2);
          }
        }, _callee4, null, [[2, 5]]);
      }));
      return function startNewShell() {
        return _ref5.apply(this, arguments);
      };
    }();
    var loadSessions = /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var res, _t4;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              if (props.clientId) {
                _context5.n = 1;
                break;
              }
              return _context5.a(2);
            case 1:
              _context5.p = 1;
              _context5.n = 2;
              return client/* clientApi */.iP.getShellSessions(props.clientId);
            case 2:
              res = _context5.v;
              sessions.value = res.sessions || [];
              _context5.n = 4;
              break;
            case 3:
              _context5.p = 3;
              _t4 = _context5.v;
              console.error('加载历史会话失败:', _t4);
            case 4:
              return _context5.a(2);
          }
        }, _callee5, null, [[1, 3]]);
      }));
      return function loadSessions() {
        return _ref6.apply(this, arguments);
      };
    }();
    var loadSession = /*#__PURE__*/function () {
      var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(sessionID) {
        var res, _t5;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              if (!(!props.clientId || !sessionID)) {
                _context6.n = 1;
                break;
              }
              return _context6.a(2);
            case 1:
              if (shellPollingInterval) {
                clearInterval(shellPollingInterval);
              }
              currentSessionID = sessionID;
              terminal.clear();
              _context6.p = 2;
              _context6.n = 3;
              return client/* clientApi */.iP.getShellOutput(props.clientId, sessionID);
            case 3:
              res = _context6.v;
              if (res.output && Array.isArray(res.output)) {
                terminal.write(res.output.join(''));
              }
              if (res.isRunning) {
                startShellOutputPolling(sessionID);
              }
              _context6.n = 5;
              break;
            case 4:
              _context6.p = 4;
              _t5 = _context6.v;
              console.error('加载会话失败:', _t5);
              terminal.write("\x1B[31mError: Failed to load session: ".concat(_t5.message, "\x1B[0m\r\n"));
            case 5:
              return _context6.a(2);
          }
        }, _callee6, null, [[2, 4]]);
      }));
      return function loadSession(_x3) {
        return _ref7.apply(this, arguments);
      };
    }();
    var startShellOutputPolling = /*#__PURE__*/function () {
      var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(sessionID) {
        var lastOutputLength, fetchOutput;
        return _regenerator().w(function (_context8) {
          while (1) switch (_context8.n) {
            case 0:
              if (shellPollingInterval) {
                clearInterval(shellPollingInterval);
              }
              lastOutputLength = 0;
              fetchOutput = /*#__PURE__*/function () {
                var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
                  var res, output, _t6;
                  return _regenerator().w(function (_context7) {
                    while (1) switch (_context7.p = _context7.n) {
                      case 0:
                        if (!(!props.clientId || currentSessionID !== sessionID)) {
                          _context7.n = 1;
                          break;
                        }
                        clearInterval(shellPollingInterval);
                        shellPollingInterval = null;
                        return _context7.a(2);
                      case 1:
                        _context7.p = 1;
                        _context7.n = 2;
                        return client/* clientApi */.iP.getShellOutput(props.clientId, sessionID);
                      case 2:
                        res = _context7.v;
                        if (res.output && Array.isArray(res.output)) {
                          output = res.output.join('');
                          if (output.length > lastOutputLength) {
                            terminal.write(output.substring(lastOutputLength));
                            lastOutputLength = output.length;
                          }
                        }
                        if (res.isRunning) {
                          _context7.n = 3;
                          break;
                        }
                        clearInterval(shellPollingInterval);
                        shellPollingInterval = null;
                        terminal.write("\r\n\x1B[2m[Process completed with exit code ".concat(res.exitCode, "]\x1B[0m\r\n"));
                        _context7.n = 3;
                        return loadSessions();
                      case 3:
                        _context7.n = 5;
                        break;
                      case 4:
                        _context7.p = 4;
                        _t6 = _context7.v;
                        console.error('获取输出失败:', _t6);
                      case 5:
                        return _context7.a(2);
                    }
                  }, _callee7, null, [[1, 4]]);
                }));
                return function fetchOutput() {
                  return _ref9.apply(this, arguments);
                };
              }();
              _context8.n = 1;
              return fetchOutput();
            case 1:
              shellPollingInterval = setInterval(fetchOutput, 100);
            case 2:
              return _context8.a(2);
          }
        }, _callee8);
      }));
      return function startShellOutputPolling(_x4) {
        return _ref8.apply(this, arguments);
      };
    }();
    (0,vue_esm_bundler/* watch */.wB)(function () {
      return props.visible;
    }, /*#__PURE__*/function () {
      var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(val) {
        return _regenerator().w(function (_context9) {
          while (1) switch (_context9.n) {
            case 0:
              if (!val) {
                _context9.n = 3;
                break;
              }
              _context9.n = 1;
              return (0,vue_esm_bundler/* nextTick */.dY)();
            case 1:
              _context9.n = 2;
              return initTerminal();
            case 2:
              _context9.n = 3;
              return loadSessions();
            case 3:
              return _context9.a(2);
          }
        }, _callee9);
      }));
      return function (_x5) {
        return _ref0.apply(this, arguments);
      };
    }());
    (0,vue_esm_bundler/* onUnmounted */.hi)(function () {
      if (shellPollingInterval) {
        clearInterval(shellPollingInterval);
      }
      if (terminal) {
        terminal.dispose();
        terminal = null;
      }
    });
    return function (_ctx, _cache) {
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_modal, {
        open: __props.visible,
        title: __props.title,
        width: 900,
        footer: null,
        onCancel: handleCancel,
        "class": "shell-modal"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 会话选择栏 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                value: selectedSession.value,
                "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                  return selectedSession.value = $event;
                }),
                style: {
                  "width": "400px"
                },
                placeholder: "选择会话",
                onChange: loadSession,
                "allow-clear": ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(sessions.value, function (session) {
                    return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_select_option, {
                      key: session.sessionID,
                      value: session.sessionID
                    }, {
                      "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                        return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_3, [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_4, (0,vue_esm_bundler/* toDisplayString */.v_)(session.command), 1 /* TEXT */), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                          color: session.isRunning ? 'green' : 'default',
                          size: "small"
                        }, {
                          "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                            return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(session.isRunning ? '运行中' : "\u9000\u51FA: ".concat(session.exitCode)), 1 /* TEXT */)];
                          }),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])])];
                      }),
                      _: 2 /* DYNAMIC */
                    }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["value"]);
                  }), 128 /* KEYED_FRAGMENT */))];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["value"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "primary",
                size: "small",
                onClick: startNewShell
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[1] || (_cache[1] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新终端 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 终端区域 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
            ref_key: "terminalRef",
            ref: terminalRef,
            "class": "terminal-container"
          }, null, 512 /* NEED_PATCH */)])])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title"]);
    };
  }
});
;// ./src/components/shell/ShellTerminal.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/components/shell/ShellTerminal.vue?vue&type=style&index=0&id=12369652&lang=css
var ShellTerminalvue_type_style_index_0_id_12369652_lang_css = __webpack_require__(3540);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/components/shell/ShellTerminal.vue?vue&type=style&index=0&id=12369652&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(ShellTerminalvue_type_style_index_0_id_12369652_lang_css/* default */.A, options);




       /* harmony default export */ const shell_ShellTerminalvue_type_style_index_0_id_12369652_lang_css = (ShellTerminalvue_type_style_index_0_id_12369652_lang_css/* default */.A && ShellTerminalvue_type_style_index_0_id_12369652_lang_css/* default */.A.locals ? ShellTerminalvue_type_style_index_0_id_12369652_lang_css/* default */.A.locals : undefined);

;// ./src/components/shell/ShellTerminal.vue?vue&type=style&index=0&id=12369652&lang=css

// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/components/shell/ShellTerminal.vue?vue&type=style&index=1&id=12369652&scoped=true&lang=css
var ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css = __webpack_require__(4146);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/components/shell/ShellTerminal.vue?vue&type=style&index=1&id=12369652&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options = {};

ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options.styleTagTransform = (styleTagTransform_default());
ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options.setAttributes = (setAttributesWithoutAttributes_default());

      ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options.insert = insertBySelector_default().bind(null, "head");
    
ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options.domAPI = (styleDomAPI_default());
ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options.insertStyleElement = (insertStyleElement_default());

var ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_update = injectStylesIntoStyleTag_default()(ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css/* default */.A, ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css_options);




       /* harmony default export */ const shell_ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css = (ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css/* default */.A && ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css/* default */.A.locals ? ShellTerminalvue_type_style_index_1_id_12369652_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/components/shell/ShellTerminal.vue?vue&type=style&index=1&id=12369652&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/components/shell/ShellTerminal.vue



;



const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(ShellTerminalvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-12369652"]])

/* harmony default export */ const ShellTerminal = (__exports__);
// EXTERNAL MODULE: ./node_modules/dayjs/dayjs.min.js
var dayjs_min = __webpack_require__(4353);
var dayjs_min_default = /*#__PURE__*/__webpack_require__.n(dayjs_min);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function ClientDetailvue_type_script_setup_true_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u), ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u, o, "Generator"), ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u, n, function () { return this; }), ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (ClientDetailvue_type_script_setup_true_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, ClientDetailvue_type_script_setup_true_lang_js_regeneratorDefine2(e, r, n, t); }
function ClientDetailvue_type_script_setup_true_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { ClientDetailvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { ClientDetailvue_type_script_setup_true_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

var ClientDetailvue_type_script_setup_true_lang_js_hoisted_1 = {
  "class": "client-detail-page"
};
var ClientDetailvue_type_script_setup_true_lang_js_hoisted_2 = {
  style: {
    "font-family": "monospace",
    "font-size": "12px"
  }
};
var ClientDetailvue_type_script_setup_true_lang_js_hoisted_3 = {
  key: 0
};
var ClientDetailvue_type_script_setup_true_lang_js_hoisted_4 = {
  "class": "ip-addr"
};
var ClientDetailvue_type_script_setup_true_lang_js_hoisted_5 = {
  key: 0,
  "class": "ip-mask"
};
var _hoisted_6 = {
  key: 1
};
var _hoisted_7 = {
  "class": "proxy-name-text"
};
var _hoisted_8 = {
  "class": "binding-modal-content"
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
    var showShellModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var activeNetKeys = (0,vue_esm_bundler/* ref */.KR)(['interfaces']);
    var showAddAppModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var showMaintainModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var maintainProjectId = (0,vue_esm_bundler/* ref */.KR)(undefined);
    var maintainProjectOptions = (0,vue_esm_bundler/* ref */.KR)([]);
    var maintainLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var availableApps = (0,vue_esm_bundler/* ref */.KR)([]);
    var addAppLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var addAppForm = (0,vue_esm_bundler/* ref */.KR)({
      appId: '',
      localIP: '127.0.0.1',
      ports: []
    });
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

    // 长期绑定相关
    var showBindingModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var bindingLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var selectedProxy = (0,vue_esm_bundler/* ref */.KR)(null);
    var bindingForm = (0,vue_esm_bundler/* ref */.KR)({
      name: '',
      expireType: 'permanent',
      customExpireDate: null,
      comment: ''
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
      var _ref = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee() {
        var res, _t;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context) {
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
    var hasManageAppPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('apps:manage') && userStore.hasPermission('proxies:manage');
    });
    var hasMaintainProjectPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('projects:maintain');
    });
    var hasManagePortBindingPermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('port-bindings:manage');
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

    // lastHeartbeatMs is an elapsed duration from the server, not a timestamp.
    var formatLastHeartbeat = function formatLastHeartbeat(ms) {
      if (ms === undefined || ms === null) return '-';
      var elapsed = Number(ms);
      if (!Number.isFinite(elapsed) || elapsed < 0) return '-';
      if (elapsed < 1000) return '刚刚';
      var seconds = Math.floor(elapsed / 1000);
      if (seconds < 60) return seconds + ' 秒前';
      var minutes = Math.floor(seconds / 60);
      if (minutes < 60) return minutes + ' 分钟前';
      var hours = Math.floor(minutes / 60);
      if (hours < 24) return hours + ' 小时前';
      return Math.floor(hours / 24) + ' 天前';
    };
    var fetchClientDetail = /*#__PURE__*/function () {
      var _ref2 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee2() {
        var res, _t2;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context2) {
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
      var _ref3 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee3() {
        var result, _t3;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context3) {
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
    var handleProxyPageChange = function handleProxyPageChange(pagination) {
      proxyPage.value = pagination.current;
      proxyPageSize.value = pagination.pageSize;
      fetchProxies();
    };
    var handleAddProxy = /*#__PURE__*/function () {
      var _ref4 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee4() {
        var _t4;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context4) {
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
      var _ref5 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee5(name) {
        var _t5;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context5) {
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
    var handleDeleteAllProxies = /*#__PURE__*/function () {
      var _ref6 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee6() {
        var names, _iterator, _step, name, _t6, _t7, _t8;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              _context6.p = 0;
              names = proxyList.value.map(function (p) {
                return p.name;
              });
              _iterator = _createForOfIteratorHelper(names);
              _context6.p = 1;
              _iterator.s();
            case 2:
              if ((_step = _iterator.n()).done) {
                _context6.n = 7;
                break;
              }
              name = _step.value;
              _context6.p = 3;
              _context6.n = 4;
              return client/* default */.Ay.deleteClientProxy(clientId.value, name);
            case 4:
              _context6.n = 6;
              break;
            case 5:
              _context6.p = 5;
              _t6 = _context6.v;
              console.error("\u5220\u9664\u4EE3\u7406 ".concat(name, " \u5931\u8D25:"), _t6);
            case 6:
              _context6.n = 2;
              break;
            case 7:
              _context6.n = 9;
              break;
            case 8:
              _context6.p = 8;
              _t7 = _context6.v;
              _iterator.e(_t7);
            case 9:
              _context6.p = 9;
              _iterator.f();
              return _context6.f(9);
            case 10:
              message/* default */.Ay.success("\u5DF2\u5220\u9664 ".concat(names.length, " \u4E2A\u4EE3\u7406"));
              fetchProxies();
              _context6.n = 12;
              break;
            case 11:
              _context6.p = 11;
              _t8 = _context6.v;
              message/* default */.Ay.error(_t8.message || '操作失败');
            case 12:
              return _context6.a(2);
          }
        }, _callee6, null, [[3, 5], [1, 8, 9, 10], [0, 11]]);
      }));
      return function handleDeleteAllProxies() {
        return _ref6.apply(this, arguments);
      };
    }();
    var handleDisconnect = /*#__PURE__*/function () {
      var _ref7 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee7() {
        var _t9;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context7) {
          while (1) switch (_context7.p = _context7.n) {
            case 0:
              _context7.p = 0;
              _context7.n = 1;
              return client/* default */.Ay.disconnect(clientId.value);
            case 1:
              message/* default */.Ay.success('已断开连接');
              fetchClientDetail();
              _context7.n = 3;
              break;
            case 2:
              _context7.p = 2;
              _t9 = _context7.v;
              message/* default */.Ay.error(_t9.message || '操作失败');
            case 3:
              return _context7.a(2);
          }
        }, _callee7, null, [[0, 2]]);
      }));
      return function handleDisconnect() {
        return _ref7.apply(this, arguments);
      };
    }();

    // 长期绑定相关方法
    var openBindingModal = function openBindingModal(record) {
      selectedProxy.value = record;
      bindingForm.value.name = record.name || '';
      bindingForm.value.expireType = 'permanent';
      bindingForm.value.customExpireDate = null;
      bindingForm.value.comment = '';
      showBindingModal.value = true;
    };
    var handleBindingCancel = function handleBindingCancel() {
      showBindingModal.value = false;
      selectedProxy.value = null;
      bindingForm.value = {
        name: '',
        expireType: 'permanent',
        customExpireDate: null,
        comment: ''
      };
    };
    var calculateExpireTimestamp = function calculateExpireTimestamp() {
      var _bindingForm$value = bindingForm.value,
        expireType = _bindingForm$value.expireType,
        customExpireDate = _bindingForm$value.customExpireDate;
      if (expireType === 'permanent') {
        return 0;
      }
      var now = dayjs_min_default()();
      var expireDate;
      switch (expireType) {
        case '1day':
          expireDate = now.add(1, 'day');
          break;
        case '1week':
          expireDate = now.add(1, 'week');
          break;
        case '1month':
          expireDate = now.add(1, 'month');
          break;
        case 'custom':
          if (!customExpireDate) {
            return 0;
          }
          expireDate = dayjs_min_default()(customExpireDate);
          break;
        default:
          return 0;
      }
      return expireDate.unix();
    };
    var handleCreateBinding = /*#__PURE__*/function () {
      var _ref8 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee8() {
        var _proxy$customDomains, proxy, expiredAt, data, response, _error$response, _t0;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context8) {
          while (1) switch (_context8.p = _context8.n) {
            case 0:
              if (bindingForm.value.name) {
                _context8.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入显示名称');
              return _context8.a(2);
            case 1:
              if (!(bindingForm.value.expireType === 'custom' && !bindingForm.value.customExpireDate)) {
                _context8.n = 2;
                break;
              }
              message/* default */.Ay.warning('请选择过期日期');
              return _context8.a(2);
            case 2:
              bindingLoading.value = true;
              _context8.p = 3;
              proxy = selectedProxy.value;
              expiredAt = calculateExpireTimestamp();
              data = {
                machineCode: clientInfo.value.machineCode,
                proxyName: proxy.name,
                proxyType: proxy.type,
                localIp: proxy.localIP,
                localPort: proxy.localPort,
                remotePort: proxy.remotePort || 0,
                customDomains: ((_proxy$customDomains = proxy.customDomains) === null || _proxy$customDomains === void 0 ? void 0 : _proxy$customDomains.join(',')) || '',
                name: bindingForm.value.name,
                comment: bindingForm.value.comment,
                enabled: true,
                expiredAt: expiredAt
              };
              _context8.n = 4;
              return portBinding/* default */.A.create(data);
            case 4:
              response = _context8.v;
              if (response.code === 200) {
                message/* default */.Ay.success('长期绑定创建成功');
                handleBindingCancel();
              } else {
                message/* default */.Ay.error(response.msg || '创建失败');
              }
              _context8.n = 6;
              break;
            case 5:
              _context8.p = 5;
              _t0 = _context8.v;
              message/* default */.Ay.error('创建失败：' + (((_error$response = _t0.response) === null || _error$response === void 0 || (_error$response = _error$response.data) === null || _error$response === void 0 ? void 0 : _error$response.msg) || _t0.message));
            case 6:
              _context8.p = 6;
              bindingLoading.value = false;
              return _context8.f(6);
            case 7:
              return _context8.a(2);
          }
        }, _callee8, null, [[3, 5, 6, 7]]);
      }));
      return function handleCreateBinding() {
        return _ref8.apply(this, arguments);
      };
    }();
    var disabledDate = function disabledDate(current) {
      // 不能选择今天之前的日期
      return current && current < dayjs_min_default()().startOf('day');
    };

    // 生成应用代理名称：CODE_hash后8位_补零IP_本地端口
    var generateAppProxyName = function generateAppProxyName(port) {
      if (!addAppForm.value.appId || !addAppForm.value.localIP || !port.port) return '-';
      var selectedApp = availableApps.value.find(function (a) {
        return a.id === addAppForm.value.appId;
      });
      if (!selectedApp) return '-';
      var machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;
      var hash = simpleHash("".concat(machineCode).concat(addAppForm.value.localIP).concat(port.proxyType));
      var paddedIP = padIP(addAppForm.value.localIP);
      return "".concat(selectedApp.code, "_").concat(hash, "_").concat(paddedIP, "_").concat(port.port);
    };
    var loadAvailableApps = /*#__PURE__*/function () {
      var _ref9 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee9() {
        var res, _t1;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context9) {
          while (1) switch (_context9.p = _context9.n) {
            case 0:
              _context9.p = 0;
              _context9.n = 1;
              return api_app/* default */.Ay.listAll();
            case 1:
              res = _context9.v;
              if (res.code === 200) {
                availableApps.value = res.data || [];
              }
              _context9.n = 3;
              break;
            case 2:
              _context9.p = 2;
              _t1 = _context9.v;
              console.error('加载应用列表失败:', _t1);
            case 3:
              return _context9.a(2);
          }
        }, _callee9, null, [[0, 2]]);
      }));
      return function loadAvailableApps() {
        return _ref9.apply(this, arguments);
      };
    }();
    var openAddAppModal = /*#__PURE__*/function () {
      var _ref0 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee0() {
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context0) {
          while (1) switch (_context0.n) {
            case 0:
              addAppForm.value = {
                appId: '',
                localIP: '127.0.0.1',
                ports: []
              };
              showAddAppModal.value = true;
              if (!(availableApps.value.length === 0)) {
                _context0.n = 1;
                break;
              }
              _context0.n = 1;
              return loadAvailableApps();
            case 1:
              return _context0.a(2);
          }
        }, _callee0);
      }));
      return function openAddAppModal() {
        return _ref0.apply(this, arguments);
      };
    }();
    var onAppSelect = /*#__PURE__*/function () {
      var _ref1 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee1(appId) {
        var app, res, appData, ports, lastPort, _iterator2, _step2, port, startPort, _res, _t10, _t11, _t12;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context1) {
          while (1) switch (_context1.p = _context1.n) {
            case 0:
              app = availableApps.value.find(function (a) {
                return a.id === appId;
              });
              if (app) {
                _context1.n = 1;
                break;
              }
              return _context1.a(2);
            case 1:
              _context1.p = 1;
              _context1.n = 2;
              return api_app/* default */.Ay.get(appId);
            case 2:
              res = _context1.v;
              if (!(res.code === 200 && res.data)) {
                _context1.n = 12;
                break;
              }
              appData = res.data;
              ports = (appData.ports || []).map(function (p, idx) {
                return {
                  id: p.id || "port_".concat(idx),
                  name: p.name,
                  description: p.description || '',
                  proxyType: p.proxyType,
                  port: p.port,
                  remotePort: null,
                  sortOrder: p.sortOrder || idx
                };
              });
              addAppForm.value.ports = ports;

              // 为每个端口自动分配远程端口（依次递增）
              lastPort = null;
              _iterator2 = _createForOfIteratorHelper(addAppForm.value.ports);
              _context1.p = 3;
              _iterator2.s();
            case 4:
              if ((_step2 = _iterator2.n()).done) {
                _context1.n = 9;
                break;
              }
              port = _step2.value;
              if (!['tcp', 'udp'].includes(port.proxyType)) {
                _context1.n = 8;
                break;
              }
              _context1.p = 5;
              startPort = lastPort ? lastPort + 1 : null;
              _context1.n = 6;
              return portRange/* default.getNextAvailablePort */.Ay.getNextAvailablePort(clientId.value, startPort);
            case 6:
              _res = _context1.v;
              if (_res.code === 200 && _res.data && _res.data.port) {
                port.remotePort = _res.data.port;
                lastPort = _res.data.port;
              }
              _context1.n = 8;
              break;
            case 7:
              _context1.p = 7;
              _t10 = _context1.v;
              console.error('获取远程端口失败:', _t10);
            case 8:
              _context1.n = 4;
              break;
            case 9:
              _context1.n = 11;
              break;
            case 10:
              _context1.p = 10;
              _t11 = _context1.v;
              _iterator2.e(_t11);
            case 11:
              _context1.p = 11;
              _iterator2.f();
              return _context1.f(11);
            case 12:
              _context1.n = 14;
              break;
            case 13:
              _context1.p = 13;
              _t12 = _context1.v;
              message/* default */.Ay.error('加载应用详情失败');
            case 14:
              return _context1.a(2);
          }
        }, _callee1, null, [[5, 7], [3, 10, 11, 12], [1, 13]]);
      }));
      return function onAppSelect(_x2) {
        return _ref1.apply(this, arguments);
      };
    }();
    var handleAddApp = /*#__PURE__*/function () {
      var _ref10 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee10() {
        var successCount, failCount, _iterator3, _step3, port, proxyData, _t13, _t14, _t15;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context10) {
          while (1) switch (_context10.p = _context10.n) {
            case 0:
              if (addAppForm.value.appId) {
                _context10.n = 1;
                break;
              }
              message/* default */.Ay.error('请选择应用');
              return _context10.a(2);
            case 1:
              if (addAppForm.value.localIP) {
                _context10.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入本地 IP');
              return _context10.a(2);
            case 2:
              if (!(addAppForm.value.ports.length === 0)) {
                _context10.n = 3;
                break;
              }
              message/* default */.Ay.error('没有可添加的端口');
              return _context10.a(2);
            case 3:
              addAppLoading.value = true;
              successCount = 0;
              failCount = 0;
              _context10.p = 4;
              _iterator3 = _createForOfIteratorHelper(addAppForm.value.ports);
              _context10.p = 5;
              _iterator3.s();
            case 6:
              if ((_step3 = _iterator3.n()).done) {
                _context10.n = 11;
                break;
              }
              port = _step3.value;
              if (!(!port.name || !port.port)) {
                _context10.n = 7;
                break;
              }
              failCount++;
              return _context10.a(3, 10);
            case 7:
              _context10.p = 7;
              proxyData = {
                name: generateAppProxyName(port),
                type: port.proxyType,
                localIP: addAppForm.value.localIP,
                localPort: port.port,
                remotePort: port.remotePort,
                customDomains: []
              };
              _context10.n = 8;
              return client/* default */.Ay.addClientProxy(clientId.value, proxyData);
            case 8:
              successCount++;
              _context10.n = 10;
              break;
            case 9:
              _context10.p = 9;
              _t13 = _context10.v;
              failCount++;
              console.error("\u6DFB\u52A0\u7AEF\u53E3 ".concat(port.name, " \u5931\u8D25:"), _t13);
            case 10:
              _context10.n = 6;
              break;
            case 11:
              _context10.n = 13;
              break;
            case 12:
              _context10.p = 12;
              _t14 = _context10.v;
              _iterator3.e(_t14);
            case 13:
              _context10.p = 13;
              _iterator3.f();
              return _context10.f(13);
            case 14:
              if (successCount > 0) {
                message/* default */.Ay.success("\u6210\u529F\u6DFB\u52A0 ".concat(successCount, " \u4E2A\u4EE3\u7406").concat(failCount > 0 ? "\uFF0C\u5931\u8D25 ".concat(failCount, " \u4E2A") : ''));
                showAddAppModal.value = false;
                fetchProxies();
              } else {
                message/* default */.Ay.error('所有代理添加失败');
              }
              _context10.n = 16;
              break;
            case 15:
              _context10.p = 15;
              _t15 = _context10.v;
              message/* default */.Ay.error(_t15.message || '操作失败');
            case 16:
              _context10.p = 16;
              addAppLoading.value = false;
              return _context10.f(16);
            case 17:
              return _context10.a(2);
          }
        }, _callee10, null, [[7, 9], [5, 12, 13, 14], [4, 15, 16, 17]]);
      }));
      return function handleAddApp() {
        return _ref10.apply(this, arguments);
      };
    }();
    var openMaintainModal = /*#__PURE__*/function () {
      var _ref11 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee11() {
        var res, _t16;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context11) {
          while (1) switch (_context11.p = _context11.n) {
            case 0:
              showMaintainModal.value = true;
              maintainProjectId.value = undefined;
              _context11.p = 1;
              _context11.n = 2;
              return project/* default */.Ay.listAll();
            case 2:
              res = _context11.v;
              if (res.code === 200) {
                maintainProjectOptions.value = (res.data || []).map(function (p) {
                  return {
                    label: "".concat(p.title, " (").concat(p.code, ")"),
                    value: p.id
                  };
                });
              }
              _context11.n = 4;
              break;
            case 3:
              _context11.p = 3;
              _t16 = _context11.v;
              console.error('加载项目列表失败:', _t16);
            case 4:
              return _context11.a(2);
          }
        }, _callee11, null, [[1, 3]]);
      }));
      return function openMaintainModal() {
        return _ref11.apply(this, arguments);
      };
    }();
    var handleMaintain = /*#__PURE__*/function () {
      var _ref12 = ClientDetailvue_type_script_setup_true_lang_js_asyncToGenerator(/*#__PURE__*/ClientDetailvue_type_script_setup_true_lang_js_regenerator().m(function _callee12() {
        var res, _res$data, total, _t17;
        return ClientDetailvue_type_script_setup_true_lang_js_regenerator().w(function (_context12) {
          while (1) switch (_context12.p = _context12.n) {
            case 0:
              if (maintainProjectId.value) {
                _context12.n = 1;
                break;
              }
              message/* default */.Ay.error('请选择项目');
              return _context12.a(2);
            case 1:
              maintainLoading.value = true;
              _context12.p = 2;
              _context12.n = 3;
              return project/* default */.Ay.maintain(clientId.value, maintainProjectId.value);
            case 3:
              res = _context12.v;
              if (res.code === 200) {
                total = ((_res$data = res.data) === null || _res$data === void 0 ? void 0 : _res$data.total) || 0;
                message/* default */.Ay.success("\u7EF4\u62A4\u5B8C\u6210\uFF0C\u5DF2\u751F\u6210 ".concat(total, " \u4E2A\u4EE3\u7406"));
                showMaintainModal.value = false;
                fetchProxies();
              } else {
                message/* default */.Ay.error(res.msg || '维护失败');
              }
              _context12.n = 5;
              break;
            case 4:
              _context12.p = 4;
              _t17 = _context12.v;
              message/* default */.Ay.error(_t17.message || '维护失败');
            case 5:
              _context12.p = 5;
              maintainLoading.value = false;
              return _context12.f(5);
            case 6:
              return _context12.a(2);
          }
        }, _callee12, null, [[2, 4, 5, 6]]);
      }));
      return function handleMaintain() {
        return _ref12.apply(this, arguments);
      };
    }();
    var openShell = function openShell() {
      showShellModal.value = true;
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
      var _component_a_table_column = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table-column");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_collapse_panel = (0,vue_esm_bundler/* resolveComponent */.g2)("a-collapse-panel");
      var _component_a_collapse = (0,vue_esm_bundler/* resolveComponent */.g2)("a-collapse");
      var _component_a_popconfirm = (0,vue_esm_bundler/* resolveComponent */.g2)("a-popconfirm");
      var _component_a_badge = (0,vue_esm_bundler/* resolveComponent */.g2)("a-badge");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_divider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-divider");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      var _component_a_alert = (0,vue_esm_bundler/* resolveComponent */.g2)("a-alert");
      var _component_a_radio = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio");
      var _component_a_date_picker = (0,vue_esm_bundler/* resolveComponent */.g2)("a-date-picker");
      var _component_a_radio_group = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio-group");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", ClientDetailvue_type_script_setup_true_lang_js_hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 面包屑 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_page_header, {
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
                  return _toConsumableArray(_cache[21] || (_cache[21] = [(0,vue_esm_bundler/* createTextVNode */.eW)("返回列表", -1 /* CACHED */)]));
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
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(ConsoleSqlOutlined/* default */.A))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[22] || (_cache[22] = (0,vue_esm_bundler/* createTextVNode */.eW)(" Shell终端 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["disabled"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasDisconnectPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 1,
                danger: "",
                onClick: handleDisconnect,
                disabled: clientInfo.value.status !== 'online'
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 断开连接 ", -1 /* CACHED */)]));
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
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 网络配置 "), clientInfo.value.networkInfo ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_card, {
        key: 0,
        "class": "network-card",
        title: "网络配置"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_collapse, {
            activeKey: activeNetKeys.value,
            "onUpdate:activeKey": _cache[0] || (_cache[0] = function ($event) {
              return activeNetKeys.value = $event;
            }),
            bordered: false
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_collapse_panel, {
                key: "interfaces",
                header: "网络接口"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                    "data-source": clientInfo.value.networkInfo.interfaces || [],
                    pagination: false,
                    size: "small",
                    "row-key": "name"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "接口名称",
                        dataIndex: "name",
                        key: "name",
                        width: "140"
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "状态",
                        key: "status",
                        width: "80"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref13) {
                          var _record$flags;
                          var record = _ref13.record;
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                            color: (_record$flags = record.flags) !== null && _record$flags !== void 0 && _record$flags.includes('up') ? 'green' : 'default'
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              var _record$flags2;
                              return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_record$flags2 = record.flags) !== null && _record$flags2 !== void 0 && _record$flags2.includes('up') ? '启用' : '禁用'), 1 /* TEXT */)];
                            }),
                            _: 2 /* DYNAMIC */
                          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])];
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "MTU",
                        dataIndex: "mtu",
                        key: "mtu",
                        width: "80"
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "MAC 地址",
                        dataIndex: "hwAddr",
                        key: "hwAddr",
                        width: "160"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref14) {
                          var text = _ref14.text;
                          return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", ClientDetailvue_type_script_setup_true_lang_js_hoisted_2, (0,vue_esm_bundler/* toDisplayString */.v_)(text || '-'), 1 /* TEXT */)];
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "IP 地址",
                        key: "ips"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref15) {
                          var record = _ref15.record;
                          return [record.ips && record.ips.length ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", ClientDetailvue_type_script_setup_true_lang_js_hoisted_3, [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(record.ips, function (ip, idx) {
                            return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", {
                              key: idx,
                              "class": "ip-row"
                            }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", ClientDetailvue_type_script_setup_true_lang_js_hoisted_4, (0,vue_esm_bundler/* toDisplayString */.v_)(ip), 1 /* TEXT */), record.netmasks && record.netmasks[idx] ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", ClientDetailvue_type_script_setup_true_lang_js_hoisted_5, " / " + (0,vue_esm_bundler/* toDisplayString */.v_)(record.netmasks[idx]), 1 /* TEXT */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)]);
                          }), 128 /* KEYED_FRAGMENT */))])) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_6, "-"))];
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                        title: "标志",
                        key: "flags",
                        width: "140"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref16) {
                          var record = _ref16.record;
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
                            size: "small",
                            wrap: ""
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(record.flags, function (flag) {
                                return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                                  key: flag,
                                  size: "small"
                                }, {
                                  "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                    return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(flag), 1 /* TEXT */)];
                                  }),
                                  _: 2 /* DYNAMIC */
                                }, 1024 /* DYNAMIC_SLOTS */);
                              }), 128 /* KEYED_FRAGMENT */))];
                            }),
                            _: 2 /* DYNAMIC */
                          }, 1024 /* DYNAMIC_SLOTS */)];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["data-source"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["activeKey"])];
        }),
        _: 1 /* STABLE */
      })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 代理列表 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
        "class": "proxy-card",
        title: "代理列表"
      }, {
        extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
            size: "small"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                onClick: fetchProxies
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[24] || (_cache[24] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              }), hasManageProxyPermission.value && proxyList.value.length > 0 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_popconfirm, {
                key: 0,
                title: "确认删除该客户端的所有代理？",
                "ok-text": "确认",
                "cancel-text": "取消",
                onConfirm: handleDeleteAllProxies
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    danger: ""
                  }, {
                    icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(DeleteOutlined/* default */.A))))];
                    }),
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [_cache[25] || (_cache[25] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 全部删除 ", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasMaintainProjectPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 1,
                type: "primary",
                onClick: openMaintainModal
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(icons_ClusterOutlined))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[26] || (_cache[26] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 维护项目 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasManageAppPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 2,
                type: "primary",
                onClick: openAddAppModal
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(AppstoreOutlined/* default */.A))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[27] || (_cache[27] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加应用 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), hasManageProxyPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 3,
                type: "primary",
                onClick: openAddProxyModal
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[28] || (_cache[28] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加代理 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          })];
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
            bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref17) {
              var _record$customDomains;
              var column = _ref17.column,
                record = _ref17.record;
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
              }, null, 8 /* PROPS */, ["status", "text"])) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
                key: 6,
                size: "small"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [hasManagePortBindingPermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                    key: 0,
                    type: "link",
                    size: "small",
                    onClick: function onClick($event) {
                      return openBindingModal(record);
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[29] || (_cache[29] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 长期 ", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_popconfirm, {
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
                          return _toConsumableArray(_cache[30] || (_cache[30] = [(0,vue_esm_bundler/* createTextVNode */.eW)("删除", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onConfirm"])];
                }),
                _: 2 /* DYNAMIC */
              }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["data-source", "loading", "pagination"])];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" Shell 终端 "), (0,vue_esm_bundler/* createVNode */.bF)(ShellTerminal, {
        visible: showShellModal.value,
        "onUpdate:visible": _cache[1] || (_cache[1] = function ($event) {
          return showShellModal.value = $event;
        }),
        "client-id": clientId.value,
        title: "Shell - ".concat(clientInfo.value.name || '客户端'),
        os: clientInfo.value.os
      }, null, 8 /* PROPS */, ["visible", "client-id", "title", "os"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 添加应用弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showAddAppModal.value,
        "onUpdate:open": _cache[5] || (_cache[5] = function ($event) {
          return showAddAppModal.value = $event;
        }),
        title: "添加应用",
        footer: null,
        width: "900px"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: addAppForm.value,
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
                        label: "选择应用",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                            value: addAppForm.value.appId,
                            "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                              return addAppForm.value.appId = $event;
                            }),
                            placeholder: "选择要部署的应用",
                            onChange: onAppSelect,
                            "show-search": "",
                            "option-filter-prop": "children"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(availableApps.value, function (app) {
                                return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_select_option, {
                                  key: app.id,
                                  value: app.id
                                }, {
                                  "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                    return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(app.name) + " (" + (0,vue_esm_bundler/* toDisplayString */.v_)(app.code) + ") ", 1 /* TEXT */)];
                                  }),
                                  _: 2 /* DYNAMIC */
                                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["value"]);
                              }), 128 /* KEYED_FRAGMENT */))];
                            }),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["value"])];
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
                        label: "本地 IP",
                        required: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                            value: addAppForm.value.localIP,
                            "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                              return addAppForm.value.localIP = $event;
                            }),
                            placeholder: "本地服务 IP，所有端口共用"
                          }, null, 8 /* PROPS */, ["value"])];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_divider, {
                orientation: "left"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[31] || (_cache[31] = [(0,vue_esm_bundler/* createTextVNode */.eW)("端口配置（可修改）", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": addAppForm.value.ports,
                pagination: false,
                size: "small",
                "row-key": "id"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "端口名称",
                    key: "name",
                    width: "140"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref18) {
                      var record = _ref18.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.name,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.name = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "类型",
                    key: "proxyType",
                    width: "80"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref19) {
                      var record = _ref19.record;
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
                              return _toConsumableArray(_cache[32] || (_cache[32] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "udp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[33] || (_cache[33] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "http"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[34] || (_cache[34] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "https"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[35] || (_cache[35] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "stcp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[36] || (_cache[36] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: "xtcp"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[37] || (_cache[37] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          })];
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "代理名称",
                    key: "proxyName",
                    width: "240"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref20) {
                      var record = _ref20.record;
                      return [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_7, (0,vue_esm_bundler/* toDisplayString */.v_)(generateAppProxyName(record)), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "本地端口",
                    key: "localPort",
                    width: "100"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref21) {
                      var record = _ref21.record;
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
                        }
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "远程端口",
                    key: "remotePort",
                    width: "100"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref22) {
                      var record = _ref22.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_number, {
                        value: record.remotePort,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.remotePort = $event;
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
                    title: "描述",
                    key: "description"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref23) {
                      var record = _ref23.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.description,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.description = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["data-source"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                style: {
                  "margin-top": "16px"
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "primary",
                        onClick: handleAddApp,
                        loading: addAppLoading.value
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[38] || (_cache[38] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 确认添加全部 ", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        onClick: _cache[4] || (_cache[4] = function ($event) {
                          return showAddAppModal.value = false;
                        })
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[39] || (_cache[39] = [(0,vue_esm_bundler/* createTextVNode */.eW)("取消", -1 /* CACHED */)]));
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
      }, 8 /* PROPS */, ["open"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 维护项目弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showMaintainModal.value,
        "onUpdate:open": _cache[8] || (_cache[8] = function ($event) {
          return showMaintainModal.value = $event;
        }),
        title: "维护项目",
        footer: null,
        width: "480px"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_alert, {
            type: "info",
            "show-icon": "",
            style: {
              "margin-bottom": "16px"
            },
            message: "将为所选项目下每个设备的部署应用批量生成代理"
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "选择项目",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                    value: maintainProjectId.value,
                    "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                      return maintainProjectId.value = $event;
                    }),
                    placeholder: "选择要维护的项目",
                    "show-search": "",
                    "option-filter-prop": "label",
                    options: maintainProjectOptions.value
                  }, null, 8 /* PROPS */, ["value", "options"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                style: {
                  "margin-bottom": "0"
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, null, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "primary",
                        onClick: handleMaintain,
                        loading: maintainLoading.value
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[40] || (_cache[40] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 确认生成代理 ", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["loading"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        onClick: _cache[7] || (_cache[7] = function ($event) {
                          return showMaintainModal.value = false;
                        })
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[41] || (_cache[41] = [(0,vue_esm_bundler/* createTextVNode */.eW)("取消", -1 /* CACHED */)]));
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
      }, 8 /* PROPS */, ["open"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 添加代理弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showAddProxyModal.value,
        "onUpdate:open": _cache[15] || (_cache[15] = function ($event) {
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
                    "onUpdate:value": _cache[9] || (_cache[9] = function ($event) {
                      return proxyForm.value.type = $event;
                    }),
                    placeholder: "选择代理类型"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "tcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[42] || (_cache[42] = [(0,vue_esm_bundler/* createTextVNode */.eW)("TCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "udp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[43] || (_cache[43] = [(0,vue_esm_bundler/* createTextVNode */.eW)("UDP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "http"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[44] || (_cache[44] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "https"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[45] || (_cache[45] = [(0,vue_esm_bundler/* createTextVNode */.eW)("HTTPS", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "stcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[46] || (_cache[46] = [(0,vue_esm_bundler/* createTextVNode */.eW)("STCP", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                        value: "xtcp"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[47] || (_cache[47] = [(0,vue_esm_bundler/* createTextVNode */.eW)("XTCP", -1 /* CACHED */)]));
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
                    "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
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
                    "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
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
                    "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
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
                    "onUpdate:value": _cache[13] || (_cache[13] = function ($event) {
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
                    "onUpdate:value": _cache[14] || (_cache[14] = function ($event) {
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
                      return _toConsumableArray(_cache[48] || (_cache[48] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 确认添加 ", -1 /* CACHED */)]));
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
      }, 8 /* PROPS */, ["open"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 长期绑定弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showBindingModal.value,
        "onUpdate:open": _cache[20] || (_cache[20] = function ($event) {
          return showBindingModal.value = $event;
        }),
        title: "设置长期端口绑定",
        onOk: handleCreateBinding,
        onCancel: handleBindingCancel,
        confirmLoading: bindingLoading.value,
        width: "500px"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_alert, {
            message: "将此代理配置设置为长期绑定，客户端重连后自动下发",
            type: "info",
            "show-icon": "",
            style: {
              "margin-bottom": "16px"
            }
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
            bordered: "",
            column: 1,
            size: "small",
            style: {
              "margin-bottom": "16px"
            }
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "代理名称"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _selectedProxy$value;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_selectedProxy$value = selectedProxy.value) === null || _selectedProxy$value === void 0 ? void 0 : _selectedProxy$value.name), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "代理类型"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _selectedProxy$value2;
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: getTypeColor((_selectedProxy$value2 = selectedProxy.value) === null || _selectedProxy$value2 === void 0 ? void 0 : _selectedProxy$value2.type)
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      var _selectedProxy$value3;
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_selectedProxy$value3 = selectedProxy.value) === null || _selectedProxy$value3 === void 0 || (_selectedProxy$value3 = _selectedProxy$value3.type) === null || _selectedProxy$value3 === void 0 ? void 0 : _selectedProxy$value3.toUpperCase()), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["color"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "本地地址"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _selectedProxy$value4, _selectedProxy$value5;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)((_selectedProxy$value4 = selectedProxy.value) === null || _selectedProxy$value4 === void 0 ? void 0 : _selectedProxy$value4.localIP) + ":" + (0,vue_esm_bundler/* toDisplayString */.v_)((_selectedProxy$value5 = selectedProxy.value) === null || _selectedProxy$value5 === void 0 ? void 0 : _selectedProxy$value5.localPort), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                label: "远程端口/域名"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _selectedProxy$value6, _selectedProxy$value7;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_selectedProxy$value6 = selectedProxy.value) === null || _selectedProxy$value6 === void 0 ? void 0 : _selectedProxy$value6.remotePort) || ((_selectedProxy$value7 = selectedProxy.value) === null || _selectedProxy$value7 === void 0 || (_selectedProxy$value7 = _selectedProxy$value7.customDomains) === null || _selectedProxy$value7 === void 0 ? void 0 : _selectedProxy$value7.join(', ')) || '-'), 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "显示名称",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: bindingForm.value.name,
                    "onUpdate:value": _cache[16] || (_cache[16] = function ($event) {
                      return bindingForm.value.name = $event;
                    }),
                    placeholder: "便于识别的名称"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "有效期",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_group, {
                    value: bindingForm.value.expireType,
                    "onUpdate:value": _cache[18] || (_cache[18] = function ($event) {
                      return bindingForm.value.expireType = $event;
                    }),
                    style: {
                      "width": "100%"
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
                        direction: "vertical",
                        style: {
                          "width": "100%"
                        }
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                            value: "1day"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[49] || (_cache[49] = [(0,vue_esm_bundler/* createTextVNode */.eW)("一天", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                            value: "1week"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[50] || (_cache[50] = [(0,vue_esm_bundler/* createTextVNode */.eW)("一周", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                            value: "1month"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[51] || (_cache[51] = [(0,vue_esm_bundler/* createTextVNode */.eW)("一个月", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                            value: "permanent"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[52] || (_cache[52] = [(0,vue_esm_bundler/* createTextVNode */.eW)("长期有效", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio, {
                            value: "custom"
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [_cache[53] || (_cache[53] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 自定义日期 ", -1 /* CACHED */)), bindingForm.value.expireType === 'custom' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_date_picker, {
                                key: 0,
                                value: bindingForm.value.customExpireDate,
                                "onUpdate:value": _cache[17] || (_cache[17] = function ($event) {
                                  return bindingForm.value.customExpireDate = $event;
                                }),
                                "show-time": "",
                                format: "YYYY-MM-DD HH:mm:ss",
                                style: {
                                  "margin-left": "8px",
                                  "width": "240px"
                                },
                                "disabled-date": disabledDate
                              }, null, 8 /* PROPS */, ["value"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                            }),
                            _: 1 /* STABLE */
                          })];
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
                    value: bindingForm.value.comment,
                    "onUpdate:value": _cache[19] || (_cache[19] = function ($event) {
                      return bindingForm.value.comment = $event;
                    }),
                    placeholder: "备注信息（可选）",
                    rows: 3
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "confirmLoading"])]);
    };
  }
});
;// ./src/pages/clients/ClientDetail.vue?vue&type=script&setup=true&lang=js
 
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=f52d7e7e&scoped=true&lang=css
var ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css = __webpack_require__(434);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=f52d7e7e&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options = {};

ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options.styleTagTransform = (styleTagTransform_default());
ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options.setAttributes = (setAttributesWithoutAttributes_default());

      ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options.insert = insertBySelector_default().bind(null, "head");
    
ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options.domAPI = (styleDomAPI_default());
ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options.insertStyleElement = (insertStyleElement_default());

var ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_update = injectStylesIntoStyleTag_default()(ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css/* default */.A, ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css_options);




       /* harmony default export */ const clients_ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css = (ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css/* default */.A && ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css/* default */.A.locals ? ClientDetailvue_type_style_index_0_id_f52d7e7e_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/clients/ClientDetail.vue?vue&type=style&index=0&id=f52d7e7e&scoped=true&lang=css

;// ./src/pages/clients/ClientDetail.vue



;


const ClientDetail_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(ClientDetailvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-f52d7e7e"]])

/* harmony default export */ const ClientDetail = (ClientDetail_exports_);

/***/ }

}]);
//# sourceMappingURL=591.chunk.js.map