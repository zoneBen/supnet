"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[615],{

/***/ 9615
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ay: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   ai: () => (/* binding */ getClientList),
/* harmony export */   iP: () => (/* binding */ clientApi)
/* harmony export */ });
/* unused harmony exports ClientInfo, disconnectClient, getClientProxies, getProxyInfo, getServerInfo */
/* harmony import */ var _utils_request__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8070);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }


// ClientInfo 客户端信息
var ClientInfo = /*#__PURE__*/_createClass(function ClientInfo() {
  var data = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  _classCallCheck(this, ClientInfo);
  this.id = data.id || data.ID || '';
  this.name = data.name || data.Name || '';
  this.user = data.user || data.User || '';
  this.ip = data.ip || data.IP || '';
  this.version = data.version || data.Version || '';
  this.hostname = data.hostname || data.Hostname || '';
  this.os = data.os || data.Os || data.OS || '';
  this.arch = data.arch || data.Arch || '';
  this.status = data.status || data.Status || 'offline';
  this.trafficIn = data.trafficIn || data.TrafficIn || 0;
  this.trafficOut = data.trafficOut || data.TrafficOut || 0;
  this.lastHeartbeatMs = data.lastHeartbeatMs || data.LastHeartbeatMs || 0;
  this.connectTime = data.connectTime || data.ConnectTime || '';
  this.lastActive = data.lastActive || data.LastActive || '';
  this.proxyCount = data.proxyCount || data.ProxyCount || 0;
  this.connectionCount = data.connectionCount || data.ConnectionCount || 0;
  this.machineCode = data.machineCode || data.MachineCode || '';
  this.machineAlias = data.machineAlias || data.MachineAlias || '';
  this.networkInfo = data.networkInfo || data.NetworkInfo || null;
});

// 旧 API（GeneralResponse 格式，兼容 dashboard API）
function fetchAPI(_x) {
  return _fetchAPI.apply(this, arguments);
} // 获取客户端列表
function _fetchAPI() {
  _fetchAPI = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(path) {
    var options,
      baseURL,
      method,
      url,
      sep,
      token,
      headers,
      response,
      text,
      data,
      _args1 = arguments,
      _t,
      _t2;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          options = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : {};
          baseURL = '/api';
          method = (options.method || 'GET').toUpperCase();
          url = "".concat(baseURL).concat(path);
          if (method === 'GET') {
            sep = url.includes('?') ? '&' : '?';
            url += "".concat(sep, "_t=").concat(Date.now());
          }
          token = localStorage.getItem('supnet_token');
          headers = _objectSpread({
            'Content-Type': 'application/json'
          }, options.headers);
          if (token) {
            headers.Authorization = "Bearer ".concat(token);
          }
          _context1.n = 1;
          return fetch(url, _objectSpread({
            headers: headers
          }, options));
        case 1:
          response = _context1.v;
          if (!(response.status === 401)) {
            _context1.n = 2;
            break;
          }
          localStorage.removeItem('supnet_token');
          localStorage.removeItem('supnet_user');
          if (window.location.pathname !== '/static/login') {
            window.location.href = '/static/login';
          }
          throw new Error('未授权，请重新登录');
        case 2:
          if (response.ok) {
            _context1.n = 3;
            break;
          }
          throw new Error("HTTP error! status: ".concat(response.status));
        case 3:
          _context1.n = 4;
          return response.text();
        case 4:
          text = _context1.v;
          _context1.p = 5;
          // 尝试解析为 JSON
          data = JSON.parse(text); // 检查是否是 GeneralResponse 包装的响应
          // GeneralResponse 结构通常包含 Code 和 Msg 字段
          if (!(data && typeof data.Code === 'number' && data.Msg !== undefined)) {
            _context1.n = 9;
            break;
          }
          if (!(typeof data.Msg === 'string')) {
            _context1.n = 8;
            break;
          }
          _context1.p = 6;
          return _context1.a(2, JSON.parse(data.Msg));
        case 7:
          _context1.p = 7;
          _t = _context1.v;
          return _context1.a(2, data.Msg);
        case 8:
          return _context1.a(2, data.Msg);
        case 9:
          return _context1.a(2, data);
        case 10:
          _context1.p = 10;
          _t2 = _context1.v;
          if (!(typeof text === 'string' && text.trim())) {
            _context1.n = 11;
            break;
          }
          return _context1.a(2, {
            rawText: text,
            parsed: false
          });
        case 11:
          return _context1.a(2, {});
      }
    }, _callee1, null, [[6, 7], [5, 10]]);
  }));
  return _fetchAPI.apply(this, arguments);
}
function getClientList() {
  return _getClientList.apply(this, arguments);
}

// 断开客户端连接
function _getClientList() {
  _getClientList = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
    var params,
      url,
      queryParams,
      qs,
      data,
      list,
      _args10 = arguments;
    return _regenerator().w(function (_context10) {
      while (1) switch (_context10.n) {
        case 0:
          params = _args10.length > 0 && _args10[0] !== undefined ? _args10[0] : {};
          url = '/clients';
          queryParams = new URLSearchParams();
          if (params.page) queryParams.set('page', params.page);
          if (params.pageSize) queryParams.set('pageSize', params.pageSize);
          qs = queryParams.toString();
          if (qs) url += '?' + qs;
          _context10.n = 1;
          return fetchAPI(url);
        case 1:
          data = _context10.v;
          if (!(data && !Array.isArray(data) && data.data && Array.isArray(data.data))) {
            _context10.n = 2;
            break;
          }
          return _context10.a(2, {
            data: data.data.map(function (item) {
              return new ClientInfo(item);
            }),
            total: data.total || 0,
            page: data.page || 1,
            pageSize: data.pageSize || 20
          });
        case 2:
          if (!Array.isArray(data)) {
            _context10.n = 4;
            break;
          }
          list = data.map(function (item) {
            return new ClientInfo(item);
          });
          if (!(params.page && params.pageSize)) {
            _context10.n = 3;
            break;
          }
          return _context10.a(2, {
            data: list,
            total: list.length,
            page: 1,
            pageSize: list.length
          });
        case 3:
          return _context10.a(2, list);
        case 4:
          return _context10.a(2, []);
      }
    }, _callee10);
  }));
  return _getClientList.apply(this, arguments);
}
function disconnectClient(_x2) {
  return _disconnectClient.apply(this, arguments);
}

// 获取客户端代理列表
function _disconnectClient() {
  _disconnectClient = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(clientId) {
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          _context11.n = 1;
          return fetchAPI("/clients/".concat(clientId, "/disconnect"), {
            method: 'POST'
          });
        case 1:
          return _context11.a(2, {
            success: true
          });
      }
    }, _callee11);
  }));
  return _disconnectClient.apply(this, arguments);
}
function getClientProxies(_x3) {
  return _getClientProxies.apply(this, arguments);
}

// 获取代理信息
function _getClientProxies() {
  _getClientProxies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(runId) {
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          _context12.n = 1;
          return fetchAPI("/getProxsByRunId?runId=".concat(encodeURIComponent(runId)));
        case 1:
          return _context12.a(2, _context12.v);
      }
    }, _callee12);
  }));
  return _getClientProxies.apply(this, arguments);
}
function getProxyInfo(_x4, _x5) {
  return _getProxyInfo.apply(this, arguments);
}

// 获取服务器信息
function _getProxyInfo() {
  _getProxyInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(type, name) {
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          _context13.n = 1;
          return fetchAPI("/proxy/".concat(type, "/").concat(name));
        case 1:
          return _context13.a(2, _context13.v);
      }
    }, _callee13);
  }));
  return _getProxyInfo.apply(this, arguments);
}
function getServerInfo() {
  return _getServerInfo.apply(this, arguments);
}

// 新 API（标准 {code, msg, data} 格式，使用 axios）
function _getServerInfo() {
  _getServerInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          _context14.n = 1;
          return fetchAPI('/serverinfo');
        case 1:
          return _context14.a(2, _context14.v);
      }
    }, _callee14);
  }));
  return _getServerInfo.apply(this, arguments);
}
var clientApiV2 = {
  // 客户端详情
  getClientDetail: function () {
    var _getClientDetail = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(id) {
      var res;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/clients/".concat(id));
          case 1:
            res = _context.v;
            return _context.a(2, res);
        }
      }, _callee);
    }));
    function getClientDetail(_x6) {
      return _getClientDetail.apply(this, arguments);
    }
    return getClientDetail;
  }(),
  // 客户端代理列表（分页）
  getClientProxiesV2: function () {
    var _getClientProxiesV = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id) {
      var params,
        res,
        _args2 = arguments;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            params = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
            _context2.n = 1;
            return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get("/clients/".concat(id, "/proxies"), {
              params: params
            });
          case 1:
            res = _context2.v;
            return _context2.a(2, res);
        }
      }, _callee2);
    }));
    function getClientProxiesV2(_x7) {
      return _getClientProxiesV.apply(this, arguments);
    }
    return getClientProxiesV2;
  }(),
  // 添加代理
  addClientProxy: function () {
    var _addClientProxy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id, data) {
      var res;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.post("/clients/".concat(id, "/proxies"), data);
          case 1:
            res = _context3.v;
            return _context3.a(2, res.data);
        }
      }, _callee3);
    }));
    function addClientProxy(_x8, _x9) {
      return _addClientProxy.apply(this, arguments);
    }
    return addClientProxy;
  }(),
  // 删除代理
  deleteClientProxy: function () {
    var _deleteClientProxy = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(id, name) {
      var res;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            _context4.n = 1;
            return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A["delete"]("/clients/".concat(id, "/proxies/").concat(encodeURIComponent(name)));
          case 1:
            res = _context4.v;
            return _context4.a(2, res.data);
        }
      }, _callee4);
    }));
    function deleteClientProxy(_x0, _x1) {
      return _deleteClientProxy.apply(this, arguments);
    }
    return deleteClientProxy;
  }(),
  // 系统指标
  getSystemMetrics: function () {
    var _getSystemMetrics = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var res;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.n = 1;
            return _utils_request__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.get('/system/metrics');
          case 1:
            res = _context5.v;
            return _context5.a(2, res);
        }
      }, _callee5);
    }));
    function getSystemMetrics() {
      return _getSystemMetrics.apply(this, arguments);
    }
    return getSystemMetrics;
  }()
};

// 导出供页面直接使用的 API 对象
var clientApi = {
  getList: getClientList,
  disconnect: disconnectClient,
  getClientProxies: getClientProxies,
  getProxyByType: function getProxyByType() {
    return Promise.resolve([]);
  },
  getProxyInfo: getProxyInfo,
  getServerInfo: getServerInfo,
  // Shell 功能接口
  execShellCmd: function () {
    var _execShellCmd = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(clientId, command) {
      var args,
        _args6 = arguments;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            args = _args6.length > 2 && _args6[2] !== undefined ? _args6[2] : [];
            _context6.n = 1;
            return fetchAPI("/clients/".concat(clientId, "/shell/exec"), {
              method: 'POST',
              body: JSON.stringify({
                command: command,
                args: args
              })
            });
          case 1:
            return _context6.a(2, _context6.v);
        }
      }, _callee6);
    }));
    function execShellCmd(_x10, _x11) {
      return _execShellCmd.apply(this, arguments);
    }
    return execShellCmd;
  }(),
  getShellOutput: function () {
    var _getShellOutput = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(clientId, sessionId) {
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            _context7.n = 1;
            return fetchAPI("/clients/".concat(clientId, "/shell/output?sessionID=").concat(sessionId));
          case 1:
            return _context7.a(2, _context7.v);
        }
      }, _callee7);
    }));
    function getShellOutput(_x12, _x13) {
      return _getShellOutput.apply(this, arguments);
    }
    return getShellOutput;
  }(),
  getShellSessions: function () {
    var _getShellSessions = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(clientId) {
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            _context8.n = 1;
            return fetchAPI("/clients/".concat(clientId, "/shell/sessions"));
          case 1:
            return _context8.a(2, _context8.v);
        }
      }, _callee8);
    }));
    function getShellSessions(_x14) {
      return _getShellSessions.apply(this, arguments);
    }
    return getShellSessions;
  }(),
  sendShellInput: function () {
    var _sendShellInput = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(clientId, sessionId, input) {
      return _regenerator().w(function (_context9) {
        while (1) switch (_context9.n) {
          case 0:
            _context9.n = 1;
            return fetchAPI("/clients/".concat(clientId, "/shell/input"), {
              method: 'POST',
              body: JSON.stringify({
                sessionID: sessionId,
                input: input
              })
            });
          case 1:
            return _context9.a(2, _context9.v);
        }
      }, _callee9);
    }));
    function sendShellInput(_x15, _x16, _x17) {
      return _sendShellInput.apply(this, arguments);
    }
    return sendShellInput;
  }(),
  resizeShell: function () {
    var _resizeShell = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(clientId, sessionId, rows, cols) {
      return _regenerator().w(function (_context0) {
        while (1) switch (_context0.n) {
          case 0:
            _context0.n = 1;
            return fetchAPI("/clients/".concat(clientId, "/shell/resize"), {
              method: 'POST',
              body: JSON.stringify({
                sessionID: sessionId,
                rows: rows,
                cols: cols
              })
            });
          case 1:
            return _context0.a(2, _context0.v);
        }
      }, _callee0);
    }));
    function resizeShell(_x18, _x19, _x20, _x21) {
      return _resizeShell.apply(this, arguments);
    }
    return resizeShell;
  }(),
  // v2 新接口
  getClientDetail: clientApiV2.getClientDetail,
  getClientProxiesV2: clientApiV2.getClientProxiesV2,
  addClientProxy: clientApiV2.addClientProxy,
  deleteClientProxy: clientApiV2.deleteClientProxy,
  getSystemMetrics: clientApiV2.getSystemMetrics
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (clientApi);

/***/ }

}]);
//# sourceMappingURL=615.chunk.js.map