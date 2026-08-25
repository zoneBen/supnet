"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[24],{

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

/***/ 785
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   Uq: () => (/* binding */ updateMaintenanceRecord),
/* harmony export */   _8: () => (/* binding */ deleteMaintenanceRecord),
/* harmony export */   aF: () => (/* binding */ listMaintenanceRecords),
/* harmony export */   dM: () => (/* binding */ createMaintenanceRecord)
/* harmony export */ });
/* unused harmony export getMaintenanceRecord */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }

function listMaintenanceRecords() {
  return _listMaintenanceRecords.apply(this, arguments);
}
function _listMaintenanceRecords() {
  _listMaintenanceRecords = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
    var params,
      res,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          params = _args.length > 0 && _args[0] !== undefined ? _args[0] : {};
          _context.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/maintenance-records', {
            params: params
          });
        case 1:
          res = _context.v;
          return _context.a(2, res);
      }
    }, _callee);
  }));
  return _listMaintenanceRecords.apply(this, arguments);
}
function getMaintenanceRecord(_x) {
  return _getMaintenanceRecord.apply(this, arguments);
}
function _getMaintenanceRecord() {
  _getMaintenanceRecord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id) {
    var res;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.n) {
        case 0:
          _context2.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/maintenance-records/".concat(id));
        case 1:
          res = _context2.v;
          return _context2.a(2, res);
      }
    }, _callee2);
  }));
  return _getMaintenanceRecord.apply(this, arguments);
}
function createMaintenanceRecord(_x2) {
  return _createMaintenanceRecord.apply(this, arguments);
}
function _createMaintenanceRecord() {
  _createMaintenanceRecord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(data) {
    var res;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.n) {
        case 0:
          _context3.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post('/maintenance-records', data);
        case 1:
          res = _context3.v;
          return _context3.a(2, res);
      }
    }, _callee3);
  }));
  return _createMaintenanceRecord.apply(this, arguments);
}
function updateMaintenanceRecord(_x3, _x4) {
  return _updateMaintenanceRecord.apply(this, arguments);
}
function _updateMaintenanceRecord() {
  _updateMaintenanceRecord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, data) {
    var res;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          _context4.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.put("/maintenance-records/".concat(id), data);
        case 1:
          res = _context4.v;
          return _context4.a(2, res);
      }
    }, _callee4);
  }));
  return _updateMaintenanceRecord.apply(this, arguments);
}
function deleteMaintenanceRecord(_x5) {
  return _deleteMaintenanceRecord.apply(this, arguments);
}
function _deleteMaintenanceRecord() {
  _deleteMaintenanceRecord = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(id) {
    var res;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          _context5.n = 1;
          return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/maintenance-records/".concat(id));
        case 1:
          res = _context5.v;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return _deleteMaintenanceRecord.apply(this, arguments);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
  list: listMaintenanceRecords,
  get: getMaintenanceRecord,
  create: createMaintenanceRecord,
  update: updateMaintenanceRecord,
  "delete": deleteMaintenanceRecord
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

/***/ 6249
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
.project-detail-page[data-v-56bcfd66] {
  width: 100%;
}
.page-header-section[data-v-56bcfd66] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 24px 28px;
  border-radius: 16px;
}
.header-content[data-v-56bcfd66] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-56bcfd66] {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.back-btn[data-v-56bcfd66] {
  color: var(--text-secondary);
  padding: 4px 8px;
  margin-left: -8px;
}
.page-title[data-v-56bcfd66] {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.2;
  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.project-code[data-v-56bcfd66] {
  margin-left: 4px;
}
.header-right[data-v-56bcfd66] {
  display: flex;
  align-items: center;
}
.btn-primary {
&[data-v-56bcfd66] {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-56bcfd66]:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
}
.btn-secondary[data-v-56bcfd66] {
  transition: all var(--transition-normal);
}
.detail-content[data-v-56bcfd66] {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.info-card {
&[data-v-56bcfd66] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  }
[data-v-56bcfd66] .ant-card-head {
    border-bottom: 1px solid var(--border-light);
}
[data-v-56bcfd66] .ant-card-body {
    padding: 20px 24px;
}
}
.card-title[data-v-56bcfd66] {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-right: 8px;
}
.devices-section[data-v-56bcfd66] {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.devices-table[data-v-56bcfd66] {
  margin-top: 8px;
}
.maintenance-table[data-v-56bcfd66] {
  margin-top: 4px;
}
@media (max-width: 768px) {
.page-header-section[data-v-56bcfd66] {
    padding: 20px;
}
.page-title[data-v-56bcfd66] {
    font-size: 20px;
}
.header-content[data-v-56bcfd66] {
    flex-direction: column;
    align-items: stretch;
}
.header-right[data-v-56bcfd66] {
    justify-content: flex-end;
}
}
`, "",{"version":3,"sources":["webpack://./src/pages/projects/ProjectDetail.vue","<no source>"],"names":[],"mappings":";AAypBA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,eAAe;AACjB;AAEA;EACE,4BAA4B;EAC5B,gBAAgB;EAChB,iBAAiB;AACnB;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,gBAAgB;AAClB;AAEA;EACE,aAAa;EACb,mBAAmB;AACrB;AAEA;AC/sBA;EDgtBE,mCAAmC;EACnC,YAAY;EACZ,4BAA4B;EAC5B,wCAAA;EA9pBA;AA+pBA;IACE,2BAA2B;IAC3B,4BAA4B;AAC9B;AACF;AAEA;EACE,wCAAwC;AAC1C;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;ACpuBA;EDquBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAAA;EA/pBA;AAgqBA;IACE,4CAA4C;AAC9C;AACA;IACE,kBAAkB;AACpB;AACF;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,iBAAiB;AACnB;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,SAAS;AACX;AAEA;EACE,eAAe;AACjB;AAEA;EACE,eAAe;AACjB;AAEA;AACE;IACE,aAAa;AACf;AAEA;IACE,eAAe;AACjB;AAEA;IACE,sBAAsB;IACtB,oBAAoB;AACtB;AAEA;IACE,yBAAyB;AAC3B;AACF","sourcesContent":["<template>\n  <div class=\"project-detail-page\">\n    <!-- 页面头部 -->\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <a-button type=\"text\" @click=\"goBack\" class=\"back-btn\">\n            <template #icon><ArrowLeftOutlined /></template>\n            返回列表\n          </a-button>\n          <h1 class=\"page-title\">\n            <span v-if=\"project\">{{ project.title }}</span>\n            <span v-else>加载中...</span>\n          </h1>\n          <a-tag v-if=\"project\" color=\"blue\" class=\"project-code\">{{ project.code }}</a-tag>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-button @click=\"refreshData\" class=\"btn-secondary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button\n              v-if=\"hasManagePermission\"\n              type=\"primary\"\n              @click=\"openEditModal\"\n              class=\"btn-primary\"\n            >\n              <template #icon><EditOutlined /></template>\n              编辑项目\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <a-spin :spinning=\"loading\" tip=\"加载中...\">\n      <div v-if=\"project\" class=\"detail-content\">\n        <!-- 基本信息卡片 -->\n        <a-card class=\"info-card\" :bordered=\"false\">\n          <template #title>\n            <span class=\"card-title\">基本信息</span>\n          </template>\n          <a-descriptions :column=\"2\" bordered size=\"middle\">\n            <a-descriptions-item label=\"项目标题\">{{ project.title }}</a-descriptions-item>\n            <a-descriptions-item label=\"项目 CODE\">\n              <a-tag color=\"blue\">{{ project.code }}</a-tag>\n            </a-descriptions-item>\n            <a-descriptions-item label=\"简介\">{{ project.brief || '-' }}</a-descriptions-item>\n            <a-descriptions-item label=\"设备数量\">\n              <a-tag color=\"cyan\">{{ project.devices?.length || 0 }} 台</a-tag>\n            </a-descriptions-item>\n            <a-descriptions-item label=\"创建日期\">{{ formatTimestamp(project.createdAt) }}</a-descriptions-item>\n            <a-descriptions-item label=\"上次维护日期\">{{ formatTimestamp(project.lastMaintainedAt) }}</a-descriptions-item>\n            <a-descriptions-item label=\"描述\" :span=\"2\">{{ project.description || '-' }}</a-descriptions-item>\n          </a-descriptions>\n        </a-card>\n\n        <!-- 设备列表卡片 -->\n        <a-card class=\"info-card\" :bordered=\"false\">\n          <template #title>\n            <span class=\"card-title\">设备列表</span>\n            <a-tag color=\"cyan\">{{ project.devices?.length || 0 }} 台</a-tag>\n          </template>\n          <a-table\n            :data-source=\"project.devices || []\"\n            :pagination=\"false\"\n            size=\"middle\"\n            row-key=\"id\"\n            class=\"devices-table\"\n          >\n            <a-table-column title=\"设备 CODE\" data-index=\"code\" key=\"code\" width=\"120\" />\n            <a-table-column title=\"IP 地址\" data-index=\"ip\" key=\"ip\" width=\"140\" />\n            <a-table-column title=\"SSH 端口\" data-index=\"sshPort\" key=\"sshPort\" width=\"90\" />\n            <a-table-column title=\"SSH 用户\" data-index=\"sshUser\" key=\"sshUser\" width=\"110\" />\n            <a-table-column title=\"部署的应用\" key=\"apps\">\n              <template #default=\"{ record }\">\n                <a-space wrap>\n                  <a-tag v-for=\"app in record.apps || []\" :key=\"app.id\" color=\"geekblue\">\n                    {{ app.name }}（{{ app.code }}）\n                  </a-tag>\n                  <span v-if=\"!(record.apps || []).length\">-</span>\n                </a-space>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"备注\" data-index=\"remark\" key=\"remark\" ellipsis />\n          </a-table>\n        </a-card>\n\n        <!-- 维护记录卡片 -->\n        <a-card class=\"info-card\" :bordered=\"false\">\n          <template #title>\n            <span class=\"card-title\">维护记录</span>\n            <a-tag color=\"blue\">{{ maintenancePagination.total }} 条</a-tag>\n          </template>\n          <template #extra>\n            <a-button\n              v-if=\"hasManagePermission\"\n              type=\"primary\"\n              size=\"small\"\n              @click=\"openCreateRecord\"\n            >\n              <template #icon><PlusOutlined /></template>\n              新增记录\n            </a-button>\n          </template>\n\n          <a-table\n            :data-source=\"maintenanceRecords\"\n            :pagination=\"maintenancePagination\"\n            :loading=\"maintenanceLoading\"\n            row-key=\"id\"\n            @change=\"handleMaintenanceTableChange\"\n            class=\"maintenance-table\"\n          >\n            <a-table-column title=\"维护日期\" data-index=\"maintenanceDate\" key=\"maintenanceDate\" width=\"120\">\n              <template #default=\"{ text }\">{{ formatDate(text) }}</template>\n            </a-table-column>\n            <a-table-column title=\"维护人员\" data-index=\"maintainerName\" key=\"maintainerName\" width=\"120\">\n              <template #default=\"{ text }\">{{ text || '-' }}</template>\n            </a-table-column>\n            <a-table-column title=\"状态\" key=\"status\" width=\"90\">\n              <template #default=\"{ record }\">\n                <a-tag :color=\"record.status === 1 ? 'green' : 'orange'\">\n                  {{ record.status === 1 ? '已处理' : '未处理' }}\n                </a-tag>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"处理意见\" key=\"resolutionOpinion\" width=\"100\">\n              <template #default=\"{ record }\">\n                <a-tag :color=\"resolutionColor(record.resolutionOpinion)\">\n                  {{ resolutionText(record.resolutionOpinion) }}\n                </a-tag>\n              </template>\n            </a-table-column>\n            <a-table-column title=\"问题描述\" data-index=\"problemDescription\" key=\"problemDescription\" ellipsis />\n            <a-table-column title=\"解决方案\" data-index=\"solution\" key=\"solution\" ellipsis />\n            <a-table-column title=\"操作\" key=\"action\" width=\"140\" v-if=\"hasManagePermission\">\n              <template #default=\"{ record }\">\n                <a-space size=\"small\">\n                  <a-button type=\"link\" size=\"small\" @click=\"editRecord(record)\">\n                    编辑\n                  </a-button>\n                  <a-button type=\"link\" size=\"small\" danger @click=\"deleteRecord(record)\">\n                    删除\n                  </a-button>\n                </a-space>\n              </template>\n            </a-table-column>\n          </a-table>\n        </a-card>\n      </div>\n    </a-spin>\n\n    <!-- 编辑项目弹窗（复用 ProjectList 中的逻辑，这里独立实现） -->\n    <a-modal\n      v-model:open=\"showEditModal\"\n      title=\"编辑项目\"\n      @ok=\"handleEditSubmit\"\n      @cancel=\"showEditModal = false\"\n      :confirm-loading=\"editSubmitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n      width=\"960px\"\n      :mask-closable=\"false\"\n    >\n      <a-form :model=\"editForm\" layout=\"vertical\">\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"项目标题\" required>\n              <a-input v-model:value=\"editForm.title\" placeholder=\"如：城市大脑\" />\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"项目 CODE\" required>\n              <a-input v-model:value=\"editForm.code\" placeholder=\"如：csdn（用于代理命名）\" />\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"简介\">\n          <a-input v-model:value=\"editForm.brief\" placeholder=\"一句话简介\" />\n        </a-form-item>\n        <a-form-item label=\"描述\">\n          <a-textarea v-model:value=\"editForm.description\" placeholder=\"项目详细描述\" :rows=\"2\" />\n        </a-form-item>\n\n        <a-divider orientation=\"left\">设备列表</a-divider>\n\n        <div class=\"devices-section\">\n          <a-button type=\"dashed\" block @click=\"addDevice\">\n            <template #icon><PlusOutlined /></template>\n            添加设备\n          </a-button>\n\n          <a-table\n            :data-source=\"editForm.devices\"\n            :pagination=\"false\"\n            size=\"small\"\n            row-key=\"uid\"\n            class=\"devices-table\"\n            :scroll=\"{ x: 900 }\"\n          >\n            <a-table-column title=\"CODE\" key=\"code\" width=\"110\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.code\" placeholder=\"设备编号\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"IP\" key=\"ip\" width=\"130\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.ip\" placeholder=\"192.168.x.x\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 端口\" key=\"sshPort\" width=\"90\">\n              <template #default=\"{ record }\">\n                <a-input-number v-model:value=\"record.sshPort\" :min=\"1\" :max=\"65535\" size=\"small\" style=\"width: 100%\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 用户\" key=\"sshUser\" width=\"100\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.sshUser\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"SSH 密码\" key=\"sshPassword\" width=\"120\">\n              <template #default=\"{ record }\">\n                <a-input-password v-model:value=\"record.sshPassword\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"部署的应用\" key=\"apps\" width=\"200\">\n              <template #default=\"{ record }\">\n                <a-select\n                  v-model:value=\"record.appIds\"\n                  mode=\"multiple\"\n                  size=\"small\"\n                  placeholder=\"选择应用\"\n                  style=\"width: 100%\"\n                  :options=\"appOptions\"\n                />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"备注\" key=\"remark\" width=\"120\">\n              <template #default=\"{ record }\">\n                <a-input v-model:value=\"record.remark\" size=\"small\" />\n              </template>\n            </a-table-column>\n            <a-table-column title=\"操作\" key=\"action\" width=\"60\">\n              <template #default=\"{ index }\">\n                <a-button type=\"link\" danger size=\"small\" @click=\"removeDevice(index)\">\n                  删除\n                </a-button>\n              </template>\n            </a-table-column>\n          </a-table>\n        </div>\n      </a-form>\n    </a-modal>\n\n    <!-- 维护记录创建/编辑弹窗 -->\n    <a-modal\n      v-model:open=\"showRecordModal\"\n      :title=\"editingRecord ? '编辑维护记录' : '新增维护记录'\"\n      @ok=\"handleRecordSubmit\"\n      @cancel=\"showRecordModal = false\"\n      :confirm-loading=\"recordSubmitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n      width=\"640px\"\n      :mask-closable=\"false\"\n    >\n      <a-form :model=\"recordForm\" layout=\"vertical\">\n        <a-form-item label=\"项目名称\">\n          <a-input v-model:value=\"recordForm.projectName\" disabled />\n        </a-form-item>\n        <a-form-item label=\"维护人员\">\n          <a-input v-model:value=\"recordForm.maintainerName\" placeholder=\"维护人员姓名\" />\n        </a-form-item>\n        <a-form-item label=\"维护日期\" required>\n          <a-input v-model:value=\"recordForm._maintenanceDate\" placeholder=\"如：20260825\" maxlength=\"8\" style=\"width: 100%\" />\n        </a-form-item>\n        <a-form-item label=\"问题描述\">\n          <a-textarea v-model:value=\"recordForm.problemDescription\" placeholder=\"描述维护时发现的问题\" :rows=\"3\" />\n        </a-form-item>\n        <a-form-item label=\"解决方案\">\n          <a-textarea v-model:value=\"recordForm.solution\" placeholder=\"解决方案详情\" :rows=\"3\" />\n        </a-form-item>\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"状态\">\n              <a-select v-model:value=\"recordForm.status\">\n                <a-select-option :value=\"0\">未处理</a-select-option>\n                <a-select-option :value=\"1\">已处理</a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"处理意见\">\n              <a-select v-model:value=\"recordForm.resolutionOpinion\">\n                <a-select-option :value=\"0\">待解决</a-select-option>\n                <a-select-option :value=\"1\">待观望</a-select-option>\n                <a-select-option :value=\"2\">已解决</a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"备注\">\n          <a-textarea v-model:value=\"recordForm.remark\" placeholder=\"备注信息\" :rows=\"2\" />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script setup>\nimport { ref, computed, onMounted } from 'vue';\nimport { useRoute, useRouter } from 'vue-router';\nimport { message, Modal } from 'ant-design-vue';\nimport {\n  ArrowLeftOutlined,\n  ReloadOutlined,\n  EditOutlined,\n  PlusOutlined\n} from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport projectApi from '@/api/project';\nimport appApi from '@/api/app';\nimport maintenanceApi from '@/api/maintenance';\n\nconst route = useRoute();\nconst router = useRouter();\nconst userStore = useUserStore();\n\nconst hasManagePermission = computed(() => userStore.hasPermission('projects:manage'));\n\nconst loading = ref(false);\nconst project = ref(null);\nconst appOptions = ref([]);\n\n// 维护记录\nconst maintenanceRecords = ref([]);\nconst maintenanceLoading = ref(false);\nconst maintenancePagination = ref({\n  current: 1,\n  pageSize: 10,\n  total: 0,\n  showSizeChanger: true,\n  showQuickJumper: true,\n  showTotal: (total) => `共 ${total} 条记录`,\n});\n\n// 编辑项目弹窗\nconst showEditModal = ref(false);\nconst editSubmitting = ref(false);\nconst editForm = ref({\n  title: '',\n  code: '',\n  brief: '',\n  description: '',\n  devices: [],\n});\n\n// 维护记录弹窗\nconst showRecordModal = ref(false);\nconst recordSubmitting = ref(false);\nconst editingRecord = ref(null);\nconst recordForm = ref({\n  projectName: '',\n  maintainerName: '',\n  problemDescription: '',\n  solution: '',\n  status: 0,\n  resolutionOpinion: 0,\n  remark: '',\n  maintenanceDate: null,\n  _maintenanceDate: '',\n});\n\nconst projectId = computed(() => route.params.id);\n\nconst formatTimestamp = (timestamp) => {\n  if (!timestamp) return '-';\n  const date = new Date(timestamp * 1000);\n  return date.toLocaleString('zh-CN');\n};\n\nconst formatDate = (val) => {\n  if (!val) return '-';\n  const s = String(val);\n  if (s.length === 8) {\n    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;\n  }\n  return s;\n};\n\nconst resolutionColor = (val) => {\n  const colors = { 0: 'orange', 1: 'blue', 2: 'green' };\n  return colors[val] || 'default';\n};\n\nconst resolutionText = (val) => {\n  const texts = { 0: '待解决', 1: '待观望', 2: '已解决' };\n  return texts[val] || '-';\n};\n\nconst loadProject = async () => {\n  loading.value = true;\n  try {\n    const res = await projectApi.get(projectId.value);\n    if (res.code === 200 && res.data) {\n      project.value = res.data;\n    } else {\n      message.error(res.msg || '加载项目详情失败');\n    }\n  } catch (err) {\n    message.error('加载项目详情失败');\n    console.error(err);\n  } finally {\n    loading.value = false;\n  }\n};\n\nconst loadMaintenanceRecords = async () => {\n  maintenanceLoading.value = true;\n  try {\n    const res = await maintenanceApi.list({\n      page: maintenancePagination.value.current,\n      pageSize: maintenancePagination.value.pageSize,\n      projectId: projectId.value,\n    });\n    if (res.code === 200) {\n      maintenanceRecords.value = res.data || [];\n      maintenancePagination.value.total = res.total || 0;\n    }\n  } catch (err) {\n    console.error('加载维护记录失败:', err);\n  } finally {\n    maintenanceLoading.value = false;\n  }\n};\n\nconst loadAppOptions = async () => {\n  if (appOptions.value.length > 0) return;\n  try {\n    const res = await appApi.listAll();\n    if (res.code === 200) {\n      appOptions.value = (res.data || []).map((a) => ({\n        label: `${a.name} (${a.code})`,\n        value: a.id,\n      }));\n    }\n  } catch (err) {\n    console.error('加载应用列表失败:', err);\n  }\n};\n\nconst refreshData = () => {\n  loadProject();\n  loadMaintenanceRecords();\n};\n\nconst handleMaintenanceTableChange = (pag) => {\n  maintenancePagination.value.current = pag.current;\n  maintenancePagination.value.pageSize = pag.pageSize;\n  loadMaintenanceRecords();\n};\n\nconst goBack = () => {\n  router.push('/projects');\n};\n\n// --- 编辑项目 ---\n\nconst openEditModal = async () => {\n  await loadAppOptions();\n  const data = project.value;\n  editForm.value = {\n    title: data.title,\n    code: data.code,\n    brief: data.brief || '',\n    description: data.description || '',\n    devices: (data.devices || []).map((d) => ({\n      uid: d.id,\n      code: d.code,\n      ip: d.ip,\n      sshPort: d.sshPort || 22,\n      sshUser: d.sshUser || '',\n      sshPassword: d.sshPassword || '',\n      remark: d.remark || '',\n      appIds: (d.apps || []).map((a) => a.id),\n    })),\n  };\n  showEditModal.value = true;\n};\n\nconst emptyDevice = () => ({\n  uid: Date.now().toString() + Math.random().toString(36).slice(2, 6),\n  code: '',\n  ip: '',\n  sshPort: 22,\n  sshUser: '',\n  sshPassword: '',\n  remark: '',\n  appIds: [],\n});\n\nconst addDevice = () => {\n  editForm.value.devices.push(emptyDevice());\n};\n\nconst removeDevice = (index) => {\n  editForm.value.devices.splice(index, 1);\n};\n\nconst handleEditSubmit = async () => {\n  if (!editForm.value.title.trim()) {\n    message.error('请输入项目标题');\n    return;\n  }\n  if (!editForm.value.code.trim()) {\n    message.error('请输入项目 CODE');\n    return;\n  }\n  for (const d of editForm.value.devices) {\n    if (!d.code.trim()) {\n      message.error('请填写所有设备的 CODE');\n      return;\n    }\n    if (!d.ip.trim()) {\n      message.error('请填写所有设备的 IP');\n      return;\n    }\n  }\n\n  const payload = {\n    title: editForm.value.title,\n    code: editForm.value.code,\n    brief: editForm.value.brief,\n    description: editForm.value.description,\n    devices: editForm.value.devices.map((d) => ({\n      code: d.code,\n      ip: d.ip,\n      sshPort: d.sshPort,\n      sshUser: d.sshUser,\n      sshPassword: d.sshPassword,\n      remark: d.remark,\n      appIds: d.appIds,\n    })),\n  };\n\n  editSubmitting.value = true;\n  try {\n    await projectApi.update(projectId.value, payload);\n    message.success('更新成功');\n    showEditModal.value = false;\n    loadProject();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    editSubmitting.value = false;\n  }\n};\n\n// --- 维护记录 CRUD ---\n\nconst resetRecordForm = () => {\n  recordForm.value = {\n    projectName: project.value?.title || '',\n    maintainerName: userStore.realName || '',\n    problemDescription: '',\n    solution: '',\n    status: 0,\n    resolutionOpinion: 0,\n    remark: '',\n    maintenanceDate: null,\n    _maintenanceDate: '',\n  };\n};\n\nconst openCreateRecord = () => {\n  editingRecord.value = null;\n  resetRecordForm();\n  showRecordModal.value = true;\n};\n\nconst editRecord = (record) => {\n  editingRecord.value = record;\n  recordForm.value = {\n    projectName: record.projectName,\n    maintainerName: record.maintainerName || '',\n    problemDescription: record.problemDescription || '',\n    solution: record.solution || '',\n    status: record.status ?? 0,\n    resolutionOpinion: record.resolutionOpinion ?? 0,\n    remark: record.remark || '',\n    maintenanceDate: record.maintenanceDate,\n    _maintenanceDate: formatDate(record.maintenanceDate),\n  };\n  showRecordModal.value = true;\n};\n\nconst handleRecordSubmit = async () => {\n  if (!recordForm.value._maintenanceDate) {\n    message.warning('请填写维护日期');\n    return;\n  }\n\n  recordSubmitting.value = true;\n  try {\n    const dateStr = String(recordForm.value._maintenanceDate);\n    const dateInt = parseInt(dateStr.replace(/-/g, ''), 10);\n\n    const data = {\n      projectId: projectId.value,\n      projectName: recordForm.value.projectName,\n      maintainerName: recordForm.value.maintainerName,\n      problemDescription: recordForm.value.problemDescription,\n      solution: recordForm.value.solution,\n      status: recordForm.value.status,\n      resolutionOpinion: recordForm.value.resolutionOpinion,\n      remark: recordForm.value.remark,\n      maintenanceDate: dateInt,\n    };\n\n    if (editingRecord.value) {\n      await maintenanceApi.update(editingRecord.value.id, data);\n      message.success('更新成功');\n    } else {\n      await maintenanceApi.create(data);\n      message.success('创建成功');\n    }\n\n    showRecordModal.value = false;\n    loadMaintenanceRecords();\n    loadProject();\n  } catch (err) {\n    message.error(err.message || '操作失败');\n  } finally {\n    recordSubmitting.value = false;\n  }\n};\n\nconst deleteRecord = (record) => {\n  Modal.confirm({\n    title: '确认删除',\n    content: `确定要删除这条维护记录吗？`,\n    okText: '确定',\n    cancelText: '取消',\n    okType: 'danger',\n    onOk: async () => {\n      try {\n        await maintenanceApi.delete(record.id);\n        message.success('删除成功');\n        loadMaintenanceRecords();\n      } catch (err) {\n        message.error('删除失败');\n      }\n    },\n  });\n};\n\nonMounted(() => {\n  loadProject();\n  loadMaintenanceRecords();\n});\n</script>\n\n<style scoped>\n.project-detail-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 24px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.back-btn {\n  color: var(--text-secondary);\n  padding: 4px 8px;\n  margin-left: -8px;\n}\n\n.page-title {\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.project-code {\n  margin-left: 4px;\n}\n\n.header-right {\n  display: flex;\n  align-items: center;\n}\n\n.btn-primary {\n  background: var(--gradient-primary);\n  border: none;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n  &:hover {\n    transform: translateY(-1px);\n    box-shadow: var(--shadow-md);\n  }\n}\n\n.btn-secondary {\n  transition: all var(--transition-normal);\n}\n\n.detail-content {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.info-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  :deep(.ant-card-head) {\n    border-bottom: 1px solid var(--border-light);\n  }\n  :deep(.ant-card-body) {\n    padding: 20px 24px;\n  }\n}\n\n.card-title {\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin-right: 8px;\n}\n\n.devices-section {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.devices-table {\n  margin-top: 8px;\n}\n\n.maintenance-table {\n  margin-top: 4px;\n}\n\n@media (max-width: 768px) {\n  .page-header-section {\n    padding: 20px;\n  }\n\n  .page-title {\n    font-size: 20px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .header-right {\n    justify-content: flex-end;\n  }\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4024
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ ProjectDetail)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs + 1 modules
var vue_router = __webpack_require__(4965);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/modal/index.js
var modal = __webpack_require__(1577);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ArrowLeftOutlined.js + 1 modules
var ArrowLeftOutlined = __webpack_require__(6582);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/EditOutlined.js + 1 modules
var EditOutlined = __webpack_require__(3518);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/stores/user.js
var user = __webpack_require__(8041);
// EXTERNAL MODULE: ./src/api/project.js
var api_project = __webpack_require__(2899);
// EXTERNAL MODULE: ./src/api/app.js
var app = __webpack_require__(7317);
// EXTERNAL MODULE: ./src/api/maintenance.js
var maintenance = __webpack_require__(785);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectDetail.vue?vue&type=script&setup=true&lang=js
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
  "class": "project-detail-page"
};
var _hoisted_2 = {
  "class": "page-header-section"
};
var _hoisted_3 = {
  "class": "header-content"
};
var _hoisted_4 = {
  "class": "header-left"
};
var _hoisted_5 = {
  "class": "page-title"
};
var _hoisted_6 = {
  key: 0
};
var _hoisted_7 = {
  key: 1
};
var _hoisted_8 = {
  "class": "header-right"
};
var _hoisted_9 = {
  key: 0,
  "class": "detail-content"
};
var _hoisted_10 = {
  key: 0
};
var _hoisted_11 = {
  "class": "devices-section"
};








/* harmony default export */ const ProjectDetailvue_type_script_setup_true_lang_js = ({
  __name: 'ProjectDetail',
  setup: function setup(__props) {
    var route = (0,vue_router/* useRoute */.lq)();
    var router = (0,vue_router/* useRouter */.rd)();
    var userStore = (0,user/* useUserStore */.k)();
    var hasManagePermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('projects:manage');
    });
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var project = (0,vue_esm_bundler/* ref */.KR)(null);
    var appOptions = (0,vue_esm_bundler/* ref */.KR)([]);

    // 维护记录
    var maintenanceRecords = (0,vue_esm_bundler/* ref */.KR)([]);
    var maintenanceLoading = (0,vue_esm_bundler/* ref */.KR)(false);
    var maintenancePagination = (0,vue_esm_bundler/* ref */.KR)({
      current: 1,
      pageSize: 10,
      total: 0,
      showSizeChanger: true,
      showQuickJumper: true,
      showTotal: function showTotal(total) {
        return "\u5171 ".concat(total, " \u6761\u8BB0\u5F55");
      }
    });

    // 编辑项目弹窗
    var showEditModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var editSubmitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var editForm = (0,vue_esm_bundler/* ref */.KR)({
      title: '',
      code: '',
      brief: '',
      description: '',
      devices: []
    });

    // 维护记录弹窗
    var showRecordModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var recordSubmitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var editingRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var recordForm = (0,vue_esm_bundler/* ref */.KR)({
      projectName: '',
      maintainerName: '',
      problemDescription: '',
      solution: '',
      status: 0,
      resolutionOpinion: 0,
      remark: '',
      maintenanceDate: null,
      _maintenanceDate: ''
    });
    var projectId = (0,vue_esm_bundler/* computed */.EW)(function () {
      return route.params.id;
    });
    var formatTimestamp = function formatTimestamp(timestamp) {
      if (!timestamp) return '-';
      var date = new Date(timestamp * 1000);
      return date.toLocaleString('zh-CN');
    };
    var formatDate = function formatDate(val) {
      if (!val) return '-';
      var s = String(val);
      if (s.length === 8) {
        return "".concat(s.slice(0, 4), "-").concat(s.slice(4, 6), "-").concat(s.slice(6, 8));
      }
      return s;
    };
    var resolutionColor = function resolutionColor(val) {
      var colors = {
        0: 'orange',
        1: 'blue',
        2: 'green'
      };
      return colors[val] || 'default';
    };
    var resolutionText = function resolutionText(val) {
      var texts = {
        0: '待解决',
        1: '待观望',
        2: '已解决'
      };
      return texts[val] || '-';
    };
    var loadProject = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var res, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return api_project/* default */.Ay.get(projectId.value);
            case 2:
              res = _context.v;
              if (res.code === 200 && res.data) {
                project.value = res.data;
              } else {
                message/* default */.Ay.error(res.msg || '加载项目详情失败');
              }
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              message/* default */.Ay.error('加载项目详情失败');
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
      return function loadProject() {
        return _ref.apply(this, arguments);
      };
    }();
    var loadMaintenanceRecords = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
        var res, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              maintenanceLoading.value = true;
              _context2.p = 1;
              _context2.n = 2;
              return maintenance/* default */.Ay.list({
                page: maintenancePagination.value.current,
                pageSize: maintenancePagination.value.pageSize,
                projectId: projectId.value
              });
            case 2:
              res = _context2.v;
              if (res.code === 200) {
                maintenanceRecords.value = res.data || [];
                maintenancePagination.value.total = res.total || 0;
              }
              _context2.n = 4;
              break;
            case 3:
              _context2.p = 3;
              _t2 = _context2.v;
              console.error('加载维护记录失败:', _t2);
            case 4:
              _context2.p = 4;
              maintenanceLoading.value = false;
              return _context2.f(4);
            case 5:
              return _context2.a(2);
          }
        }, _callee2, null, [[1, 3, 4, 5]]);
      }));
      return function loadMaintenanceRecords() {
        return _ref2.apply(this, arguments);
      };
    }();
    var loadAppOptions = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var res, _t3;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              if (!(appOptions.value.length > 0)) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2);
            case 1:
              _context3.p = 1;
              _context3.n = 2;
              return app/* default */.Ay.listAll();
            case 2:
              res = _context3.v;
              if (res.code === 200) {
                appOptions.value = (res.data || []).map(function (a) {
                  return {
                    label: "".concat(a.name, " (").concat(a.code, ")"),
                    value: a.id
                  };
                });
              }
              _context3.n = 4;
              break;
            case 3:
              _context3.p = 3;
              _t3 = _context3.v;
              console.error('加载应用列表失败:', _t3);
            case 4:
              return _context3.a(2);
          }
        }, _callee3, null, [[1, 3]]);
      }));
      return function loadAppOptions() {
        return _ref3.apply(this, arguments);
      };
    }();
    var refreshData = function refreshData() {
      loadProject();
      loadMaintenanceRecords();
    };
    var handleMaintenanceTableChange = function handleMaintenanceTableChange(pag) {
      maintenancePagination.value.current = pag.current;
      maintenancePagination.value.pageSize = pag.pageSize;
      loadMaintenanceRecords();
    };
    var goBack = function goBack() {
      router.push('/projects');
    };

    // --- 编辑项目 ---

    var openEditModal = /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
        var data;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.n) {
            case 0:
              _context4.n = 1;
              return loadAppOptions();
            case 1:
              data = project.value;
              editForm.value = {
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
              showEditModal.value = true;
            case 2:
              return _context4.a(2);
          }
        }, _callee4);
      }));
      return function openEditModal() {
        return _ref4.apply(this, arguments);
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
    var addDevice = function addDevice() {
      editForm.value.devices.push(emptyDevice());
    };
    var removeDevice = function removeDevice(index) {
      editForm.value.devices.splice(index, 1);
    };
    var handleEditSubmit = /*#__PURE__*/function () {
      var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
        var _iterator, _step, d, payload, _t4, _t5;
        return _regenerator().w(function (_context5) {
          while (1) switch (_context5.p = _context5.n) {
            case 0:
              if (editForm.value.title.trim()) {
                _context5.n = 1;
                break;
              }
              message/* default */.Ay.error('请输入项目标题');
              return _context5.a(2);
            case 1:
              if (editForm.value.code.trim()) {
                _context5.n = 2;
                break;
              }
              message/* default */.Ay.error('请输入项目 CODE');
              return _context5.a(2);
            case 2:
              _iterator = _createForOfIteratorHelper(editForm.value.devices);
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
                title: editForm.value.title,
                code: editForm.value.code,
                brief: editForm.value.brief,
                description: editForm.value.description,
                devices: editForm.value.devices.map(function (d) {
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
              editSubmitting.value = true;
              _context5.p = 11;
              _context5.n = 12;
              return api_project/* default */.Ay.update(projectId.value, payload);
            case 12:
              message/* default */.Ay.success('更新成功');
              showEditModal.value = false;
              loadProject();
              _context5.n = 14;
              break;
            case 13:
              _context5.p = 13;
              _t5 = _context5.v;
              message/* default */.Ay.error(_t5.message || '操作失败');
            case 14:
              _context5.p = 14;
              editSubmitting.value = false;
              return _context5.f(14);
            case 15:
              return _context5.a(2);
          }
        }, _callee5, null, [[11, 13, 14, 15], [3, 8, 9, 10]]);
      }));
      return function handleEditSubmit() {
        return _ref5.apply(this, arguments);
      };
    }();

    // --- 维护记录 CRUD ---

    var resetRecordForm = function resetRecordForm() {
      var _project$value;
      recordForm.value = {
        projectName: ((_project$value = project.value) === null || _project$value === void 0 ? void 0 : _project$value.title) || '',
        maintainerName: userStore.realName || '',
        problemDescription: '',
        solution: '',
        status: 0,
        resolutionOpinion: 0,
        remark: '',
        maintenanceDate: null,
        _maintenanceDate: ''
      };
    };
    var openCreateRecord = function openCreateRecord() {
      editingRecord.value = null;
      resetRecordForm();
      showRecordModal.value = true;
    };
    var editRecord = function editRecord(record) {
      var _record$status, _record$resolutionOpi;
      editingRecord.value = record;
      recordForm.value = {
        projectName: record.projectName,
        maintainerName: record.maintainerName || '',
        problemDescription: record.problemDescription || '',
        solution: record.solution || '',
        status: (_record$status = record.status) !== null && _record$status !== void 0 ? _record$status : 0,
        resolutionOpinion: (_record$resolutionOpi = record.resolutionOpinion) !== null && _record$resolutionOpi !== void 0 ? _record$resolutionOpi : 0,
        remark: record.remark || '',
        maintenanceDate: record.maintenanceDate,
        _maintenanceDate: formatDate(record.maintenanceDate)
      };
      showRecordModal.value = true;
    };
    var handleRecordSubmit = /*#__PURE__*/function () {
      var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
        var dateStr, dateInt, data, _t6;
        return _regenerator().w(function (_context6) {
          while (1) switch (_context6.p = _context6.n) {
            case 0:
              if (recordForm.value._maintenanceDate) {
                _context6.n = 1;
                break;
              }
              message/* default */.Ay.warning('请填写维护日期');
              return _context6.a(2);
            case 1:
              recordSubmitting.value = true;
              _context6.p = 2;
              dateStr = String(recordForm.value._maintenanceDate);
              dateInt = parseInt(dateStr.replace(/-/g, ''), 10);
              data = {
                projectId: projectId.value,
                projectName: recordForm.value.projectName,
                maintainerName: recordForm.value.maintainerName,
                problemDescription: recordForm.value.problemDescription,
                solution: recordForm.value.solution,
                status: recordForm.value.status,
                resolutionOpinion: recordForm.value.resolutionOpinion,
                remark: recordForm.value.remark,
                maintenanceDate: dateInt
              };
              if (!editingRecord.value) {
                _context6.n = 4;
                break;
              }
              _context6.n = 3;
              return maintenance/* default */.Ay.update(editingRecord.value.id, data);
            case 3:
              message/* default */.Ay.success('更新成功');
              _context6.n = 6;
              break;
            case 4:
              _context6.n = 5;
              return maintenance/* default */.Ay.create(data);
            case 5:
              message/* default */.Ay.success('创建成功');
            case 6:
              showRecordModal.value = false;
              loadMaintenanceRecords();
              loadProject();
              _context6.n = 8;
              break;
            case 7:
              _context6.p = 7;
              _t6 = _context6.v;
              message/* default */.Ay.error(_t6.message || '操作失败');
            case 8:
              _context6.p = 8;
              recordSubmitting.value = false;
              return _context6.f(8);
            case 9:
              return _context6.a(2);
          }
        }, _callee6, null, [[2, 7, 8, 9]]);
      }));
      return function handleRecordSubmit() {
        return _ref6.apply(this, arguments);
      };
    }();
    var deleteRecord = function deleteRecord(record) {
      modal/* default */.A.confirm({
        title: '确认删除',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u6761\u7EF4\u62A4\u8BB0\u5F55\u5417\uFF1F",
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: function () {
          var _onOk = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
            var _t7;
            return _regenerator().w(function (_context7) {
              while (1) switch (_context7.p = _context7.n) {
                case 0:
                  _context7.p = 0;
                  _context7.n = 1;
                  return maintenance/* default */.Ay["delete"](record.id);
                case 1:
                  message/* default */.Ay.success('删除成功');
                  loadMaintenanceRecords();
                  _context7.n = 3;
                  break;
                case 2:
                  _context7.p = 2;
                  _t7 = _context7.v;
                  message/* default */.Ay.error('删除失败');
                case 3:
                  return _context7.a(2);
              }
            }, _callee7, null, [[0, 2]]);
          }));
          function onOk() {
            return _onOk.apply(this, arguments);
          }
          return onOk;
        }()
      });
    };
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      loadProject();
      loadMaintenanceRecords();
    });
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_descriptions_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions-item");
      var _component_a_descriptions = (0,vue_esm_bundler/* resolveComponent */.g2)("a-descriptions");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_table_column = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table-column");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_spin = (0,vue_esm_bundler/* resolveComponent */.g2)("a-spin");
      var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
      var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
      var _component_a_divider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-divider");
      var _component_a_input_number = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-number");
      var _component_a_input_password = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-password");
      var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
      var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
      var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
      var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 页面头部 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        type: "text",
        onClick: goBack,
        "class": "back-btn"
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ArrowLeftOutlined/* default */.A))];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[16] || (_cache[16] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 返回列表 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createElementVNode */.Lk)("h1", _hoisted_5, [project.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_6, (0,vue_esm_bundler/* toDisplayString */.v_)(project.value.title), 1 /* TEXT */)) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_7, "加载中..."))]), project.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
        key: 0,
        color: "blue",
        "class": "project-code"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(project.value.code), 1 /* TEXT */)];
        }),
        _: 1 /* STABLE */
      })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "middle"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            onClick: refreshData,
            "class": "btn-secondary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[17] || (_cache[17] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          }), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
            key: 0,
            type: "primary",
            onClick: openEditModal,
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(EditOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[18] || (_cache[18] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑项目 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      })])])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_spin, {
        spinning: loading.value,
        tip: "加载中..."
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [project.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_9, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 基本信息卡片 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
            "class": "info-card",
            bordered: false
          }, {
            title: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                "class": "card-title"
              }, "基本信息", -1 /* CACHED */)]));
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions, {
                column: 2,
                bordered: "",
                size: "middle"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "项目标题"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(project.value.title), 1 /* TEXT */)];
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
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(project.value.code), 1 /* TEXT */)];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "简介"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(project.value.brief || '-'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "设备数量"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                        color: "cyan"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          var _project$value$device;
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_project$value$device = project.value.devices) === null || _project$value$device === void 0 ? void 0 : _project$value$device.length) || 0) + " 台", 1 /* TEXT */)];
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "创建日期"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(project.value.createdAt)), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "上次维护日期"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatTimestamp(project.value.lastMaintainedAt)), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_descriptions_item, {
                    label: "描述",
                    span: 2
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(project.value.description || '-'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 设备列表卡片 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
            "class": "info-card",
            bordered: false
          }, {
            title: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[20] || (_cache[20] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                "class": "card-title"
              }, "设备列表", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                color: "cyan"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  var _project$value$device2;
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(((_project$value$device2 = project.value.devices) === null || _project$value$device2 === void 0 ? void 0 : _project$value$device2.length) || 0) + " 台", 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": project.value.devices || [],
                pagination: false,
                size: "middle",
                "row-key": "id",
                "class": "devices-table"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "设备 CODE",
                    "data-index": "code",
                    key: "code",
                    width: "120"
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "IP 地址",
                    "data-index": "ip",
                    key: "ip",
                    width: "140"
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "SSH 端口",
                    "data-index": "sshPort",
                    key: "sshPort",
                    width: "90"
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "SSH 用户",
                    "data-index": "sshUser",
                    key: "sshUser",
                    width: "110"
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "部署的应用",
                    key: "apps"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref7) {
                      var record = _ref7.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
                        wrap: ""
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(record.apps || [], function (app) {
                            return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                              key: app.id,
                              color: "geekblue"
                            }, {
                              "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(app.name) + "（" + (0,vue_esm_bundler/* toDisplayString */.v_)(app.code) + "） ", 1 /* TEXT */)];
                              }),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */);
                          }), 128 /* KEYED_FRAGMENT */)), !(record.apps || []).length ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_10, "-")) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "备注",
                    "data-index": "remark",
                    key: "remark",
                    ellipsis: ""
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["data-source"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 维护记录卡片 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
            "class": "info-card",
            bordered: false
          }, {
            title: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[21] || (_cache[21] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                "class": "card-title"
              }, "维护记录", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                color: "blue"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(maintenancePagination.value.total) + " 条", 1 /* TEXT */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 0,
                type: "primary",
                size: "small",
                onClick: openCreateRecord
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[22] || (_cache[22] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增记录 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": maintenanceRecords.value,
                pagination: maintenancePagination.value,
                loading: maintenanceLoading.value,
                "row-key": "id",
                onChange: handleMaintenanceTableChange,
                "class": "maintenance-table"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "维护日期",
                    "data-index": "maintenanceDate",
                    key: "maintenanceDate",
                    width: "120"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref8) {
                      var text = _ref8.text;
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(formatDate(text)), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "维护人员",
                    "data-index": "maintainerName",
                    key: "maintainerName",
                    width: "120"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref9) {
                      var text = _ref9.text;
                      return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(text || '-'), 1 /* TEXT */)];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "状态",
                    key: "status",
                    width: "90"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref0) {
                      var record = _ref0.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                        color: record.status === 1 ? 'green' : 'orange'
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.status === 1 ? '已处理' : '未处理'), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "处理意见",
                    key: "resolutionOpinion",
                    width: "100"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref1) {
                      var record = _ref1.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                        color: resolutionColor(record.resolutionOpinion)
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(resolutionText(record.resolutionOpinion)), 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "问题描述",
                    "data-index": "problemDescription",
                    key: "problemDescription",
                    ellipsis: ""
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "解决方案",
                    "data-index": "solution",
                    key: "solution",
                    ellipsis: ""
                  }), hasManagePermission.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_table_column, {
                    title: "操作",
                    key: "action",
                    width: "140"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref10) {
                      var record = _ref10.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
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
                              return _toConsumableArray(_cache[23] || (_cache[23] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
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
                              return _toConsumableArray(_cache[24] || (_cache[24] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }, 8 /* PROPS */, ["onClick"])];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */)];
                    }),
                    _: 1 /* STABLE */
                  })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["data-source", "pagination", "loading"])];
            }),
            _: 1 /* STABLE */
          })])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["spinning"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 编辑项目弹窗（复用 ProjectList 中的逻辑，这里独立实现） "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showEditModal.value,
        "onUpdate:open": _cache[4] || (_cache[4] = function ($event) {
          return showEditModal.value = $event;
        }),
        title: "编辑项目",
        onOk: handleEditSubmit,
        onCancel: _cache[5] || (_cache[5] = function ($event) {
          return showEditModal.value = false;
        }),
        "confirm-loading": editSubmitting.value,
        "ok-text": "确定",
        "cancel-text": "取消",
        width: "960px",
        "mask-closable": false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: editForm.value,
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
                            value: editForm.value.title,
                            "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
                              return editForm.value.title = $event;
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
                            value: editForm.value.code,
                            "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                              return editForm.value.code = $event;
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
                    value: editForm.value.brief,
                    "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                      return editForm.value.brief = $event;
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
                    value: editForm.value.description,
                    "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                      return editForm.value.description = $event;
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
                  return _toConsumableArray(_cache[25] || (_cache[25] = [(0,vue_esm_bundler/* createTextVNode */.eW)("设备列表", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_11, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                type: "dashed",
                block: "",
                onClick: addDevice
              }, {
                icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(PlusOutlined/* default */.A))];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [_cache[26] || (_cache[26] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 添加设备 ", -1 /* CACHED */))];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                "data-source": editForm.value.devices,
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref11) {
                      var record = _ref11.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref12) {
                      var record = _ref12.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref13) {
                      var record = _ref13.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref14) {
                      var record = _ref14.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref15) {
                      var record = _ref15.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref16) {
                      var record = _ref16.record;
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
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref17) {
                      var record = _ref17.record;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                        value: record.remark,
                        "onUpdate:value": function onUpdateValue($event) {
                          return record.remark = $event;
                        },
                        size: "small"
                      }, null, 8 /* PROPS */, ["value", "onUpdate:value"])];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_table_column, {
                    title: "操作",
                    key: "action",
                    width: "60"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function (_ref18) {
                      var index = _ref18.index;
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "link",
                        danger: "",
                        size: "small",
                        onClick: function onClick($event) {
                          return removeDevice(index);
                        }
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[27] || (_cache[27] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }, 8 /* PROPS */, ["onClick"])];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["data-source"])])];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "confirm-loading"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 维护记录创建/编辑弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
        open: showRecordModal.value,
        "onUpdate:open": _cache[14] || (_cache[14] = function ($event) {
          return showRecordModal.value = $event;
        }),
        title: editingRecord.value ? '编辑维护记录' : '新增维护记录',
        onOk: handleRecordSubmit,
        onCancel: _cache[15] || (_cache[15] = function ($event) {
          return showRecordModal.value = false;
        }),
        "confirm-loading": recordSubmitting.value,
        "ok-text": "确定",
        "cancel-text": "取消",
        width: "640px",
        "mask-closable": false
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
            model: recordForm.value,
            layout: "vertical"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "项目名称"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: recordForm.value.projectName,
                    "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                      return recordForm.value.projectName = $event;
                    }),
                    disabled: ""
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "维护人员"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: recordForm.value.maintainerName,
                    "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                      return recordForm.value.maintainerName = $event;
                    }),
                    placeholder: "维护人员姓名"
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "维护日期",
                required: ""
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                    value: recordForm.value._maintenanceDate,
                    "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                      return recordForm.value._maintenanceDate = $event;
                    }),
                    placeholder: "如：20260825",
                    maxlength: "8",
                    style: {
                      "width": "100%"
                    }
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "问题描述"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: recordForm.value.problemDescription,
                    "onUpdate:value": _cache[9] || (_cache[9] = function ($event) {
                      return recordForm.value.problemDescription = $event;
                    }),
                    placeholder: "描述维护时发现的问题",
                    rows: 3
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "解决方案"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: recordForm.value.solution,
                    "onUpdate:value": _cache[10] || (_cache[10] = function ($event) {
                      return recordForm.value.solution = $event;
                    }),
                    placeholder: "解决方案详情",
                    rows: 3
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
                        label: "状态"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                            value: recordForm.value.status,
                            "onUpdate:value": _cache[11] || (_cache[11] = function ($event) {
                              return recordForm.value.status = $event;
                            })
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 0
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[28] || (_cache[28] = [(0,vue_esm_bundler/* createTextVNode */.eW)("未处理", -1 /* CACHED */)]));
                                }),
                                _: 1 /* STABLE */
                              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 1
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[29] || (_cache[29] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已处理", -1 /* CACHED */)]));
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
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
                    span: 12
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                        label: "处理意见"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select, {
                            value: recordForm.value.resolutionOpinion,
                            "onUpdate:value": _cache[12] || (_cache[12] = function ($event) {
                              return recordForm.value.resolutionOpinion = $event;
                            })
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 0
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[30] || (_cache[30] = [(0,vue_esm_bundler/* createTextVNode */.eW)("待解决", -1 /* CACHED */)]));
                                }),
                                _: 1 /* STABLE */
                              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 1
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[31] || (_cache[31] = [(0,vue_esm_bundler/* createTextVNode */.eW)("待观望", -1 /* CACHED */)]));
                                }),
                                _: 1 /* STABLE */
                              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                                value: 2
                              }, {
                                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                                  return _toConsumableArray(_cache[32] || (_cache[32] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已解决", -1 /* CACHED */)]));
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
              }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
                label: "备注"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_textarea, {
                    value: recordForm.value.remark,
                    "onUpdate:value": _cache[13] || (_cache[13] = function ($event) {
                      return recordForm.value.remark = $event;
                    }),
                    placeholder: "备注信息",
                    rows: 2
                  }, null, 8 /* PROPS */, ["value"])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["model"])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["open", "title", "confirm-loading"])]);
    };
  }
});
;// ./src/pages/projects/ProjectDetail.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectDetail.vue?vue&type=style&index=0&id=56bcfd66&scoped=true&lang=css
var ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css = __webpack_require__(6249);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/projects/ProjectDetail.vue?vue&type=style&index=0&id=56bcfd66&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const projects_ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css = (ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css/* default */.A && ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css/* default */.A.locals ? ProjectDetailvue_type_style_index_0_id_56bcfd66_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/projects/ProjectDetail.vue?vue&type=style&index=0&id=56bcfd66&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/projects/ProjectDetail.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(ProjectDetailvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-56bcfd66"]])

/* harmony default export */ const ProjectDetail = (__exports__);

/***/ }

}]);
//# sourceMappingURL=24.chunk.js.map