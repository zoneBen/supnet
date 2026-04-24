"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[918],{

/***/ 9615
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   iP: () => (/* binding */ clientApi)
/* harmony export */ });
/* unused harmony exports ClientInfo, getClientList, disconnectClient, getClientProxies, getProxyInfo, getServerInfo */
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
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
  this.latency = data.latency || data.Latency || 0;
  this.connectTime = data.connectTime || data.ConnectTime || '';
  this.lastActive = data.lastActive || data.LastActive || '';
  this.proxyCount = data.proxyCount || data.ProxyCount || 0;
  this.connectionCount = data.connectionCount || data.ConnectionCount || 0;
});

// 模拟数据生成器
function generateMockClients() {
  var clients = [];
  var names = ['Server-Main', 'Backup-Node-1', 'Backup-Node-2', 'Dev-Machine', 'Test-Client'];
  var oss = ['Linux', 'Windows', 'Darwin'];
  var archs = ['amd64', 'arm64', '386'];
  for (var i = 0; i < 5; i++) {
    clients.push(new ClientInfo({
      id: "client-".concat(i + 1),
      name: names[i] || "Client-".concat(i + 1),
      user: "user".concat(i + 1),
      ip: "192.168.1.".concat(100 + i),
      version: 'v1.0.0',
      hostname: "host-".concat(i + 1),
      os: oss[i % oss.length],
      arch: archs[i % archs.length],
      status: 'online',
      trafficIn: Math.floor(Math.random() * 1024 * 1024 * 100),
      trafficOut: Math.floor(Math.random() * 1024 * 1024 * 500),
      latency: Math.floor(Math.random() * 100),
      connectTime: new Date(Date.now() - Math.random() * 86400000 * 30).toISOString(),
      lastActive: new Date().toISOString(),
      proxyCount: Math.floor(Math.random() * 5) + 1,
      connectionCount: Math.floor(Math.random() * 20)
    }));
  }
  return clients;
}

// API 调用
function fetchAPI(_x) {
  return _fetchAPI.apply(this, arguments);
} // 获取客户端列表
function _fetchAPI() {
  _fetchAPI = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(path) {
    var options,
      baseURL,
      url,
      response,
      _args = arguments;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.n) {
        case 0:
          options = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
          baseURL = '/api';
          url = "".concat(baseURL).concat(path);
          _context.n = 1;
          return fetch(url, _objectSpread({
            headers: _objectSpread({
              'Content-Type': 'application/json'
            }, options.headers)
          }, options));
        case 1:
          response = _context.v;
          if (response.ok) {
            _context.n = 2;
            break;
          }
          throw new Error("HTTP error! status: ".concat(response.status));
        case 2:
          return _context.a(2, response.json());
      }
    }, _callee);
  }));
  return _fetchAPI.apply(this, arguments);
}
function getClientList() {
  return _getClientList.apply(this, arguments);
}

// 断开客户端连接
function _getClientList() {
  _getClientList = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
    var data, _t;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          _context2.n = 1;
          return fetchAPI('/clients');
        case 1:
          data = _context2.v;
          if (!Array.isArray(data)) {
            _context2.n = 2;
            break;
          }
          return _context2.a(2, data.map(function (item) {
            return new ClientInfo(item);
          }));
        case 2:
          return _context2.a(2, []);
        case 3:
          _context2.p = 3;
          _t = _context2.v;
          console.warn('Failed to fetch clients, using mock data:', _t);
          return _context2.a(2, generateMockClients());
      }
    }, _callee2, null, [[0, 3]]);
  }));
  return _getClientList.apply(this, arguments);
}
function disconnectClient(_x2) {
  return _disconnectClient.apply(this, arguments);
}

// 获取客户端代理列表
function _disconnectClient() {
  _disconnectClient = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(clientId) {
    var _t2;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          _context3.p = 0;
          _context3.n = 1;
          return fetchAPI("/clients/".concat(clientId, "/disconnect"), {
            method: 'POST'
          });
        case 1:
          return _context3.a(2, {
            success: true
          });
        case 2:
          _context3.p = 2;
          _t2 = _context3.v;
          console.warn('Failed to disconnect client:', _t2);
          return _context3.a(2, {
            success: true
          });
      }
    }, _callee3, null, [[0, 2]]);
  }));
  return _disconnectClient.apply(this, arguments);
}
function getClientProxies(_x3) {
  return _getClientProxies.apply(this, arguments);
}

// 获取代理信息
function _getClientProxies() {
  _getClientProxies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(runId) {
    var _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _context4.p = 0;
          _context4.n = 1;
          return fetchAPI("/getProxsByRunId?runId=".concat(encodeURIComponent(runId)));
        case 1:
          return _context4.a(2, _context4.v);
        case 2:
          _context4.p = 2;
          _t3 = _context4.v;
          console.warn('Failed to fetch client proxies:', _t3);
          return _context4.a(2, []);
      }
    }, _callee4, null, [[0, 2]]);
  }));
  return _getClientProxies.apply(this, arguments);
}
function getProxyInfo(_x4, _x5) {
  return _getProxyInfo.apply(this, arguments);
}

// 获取服务器信息
function _getProxyInfo() {
  _getProxyInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(type, name) {
    var _t4;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          _context5.p = 0;
          _context5.n = 1;
          return fetchAPI("/proxy/".concat(type, "/").concat(name));
        case 1:
          return _context5.a(2, _context5.v);
        case 2:
          _context5.p = 2;
          _t4 = _context5.v;
          console.warn('Failed to fetch proxy info:', _t4);
          return _context5.a(2, null);
      }
    }, _callee5, null, [[0, 2]]);
  }));
  return _getProxyInfo.apply(this, arguments);
}
function getServerInfo() {
  return _getServerInfo.apply(this, arguments);
}

// 导出供页面直接使用的 API 对象
function _getServerInfo() {
  _getServerInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
    var _t5;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          _context6.p = 0;
          _context6.n = 1;
          return fetchAPI('/serverinfo');
        case 1:
          return _context6.a(2, _context6.v);
        case 2:
          _context6.p = 2;
          _t5 = _context6.v;
          console.warn('Failed to fetch server info:', _t5);
          return _context6.a(2, {
            version: 'v1.0.0',
            clientCounts: 5,
            totalTrafficIn: 1024 * 1024 * 1024,
            totalTrafficOut: 1024 * 1024 * 1024 * 5
          });
      }
    }, _callee6, null, [[0, 2]]);
  }));
  return _getServerInfo.apply(this, arguments);
}
var clientApi = {
  getList: getClientList,
  disconnect: disconnectClient,
  getClientProxies: getClientProxies,
  getProxyByType: function getProxyByType() {
    return Promise.resolve([]);
  },
  getProxyInfo: getProxyInfo,
  getServerInfo: getServerInfo
};
/* unused harmony default export */ var __WEBPACK_DEFAULT_EXPORT__ = ((/* unused pure expression or super */ null && (clientApi)));

/***/ },

/***/ 4866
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
.dashboard-page[data-v-7c768e9c] {
  width: 100%;
}
.page-header-section[data-v-7c768e9c] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}
.header-content[data-v-7c768e9c] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-7c768e9c] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-title[data-v-7c768e9c] {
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
.page-subtitle[data-v-7c768e9c] {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}
.header-right[data-v-7c768e9c] {
  display: flex;
  align-items: center;
}
.btn-primary {
&[data-v-7c768e9c] {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-7c768e9c]:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
}
.kpi-cards[data-v-7c768e9c] {
  margin-bottom: 24px;
}
.stat-card {
&[data-v-7c768e9c] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  overflow: hidden;
  position: relative;
  }
&[data-v-7c768e9c]::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--gradient-primary);
}
&[data-v-7c768e9c]:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-4px);
}
&.stat-card-anomaly {
&[data-v-7c768e9c] {
    border-color: var(--error-500);
    }
&[data-v-7c768e9c]::before {
      background: var(--gradient-error);
}
}
.stat-content[data-v-7c768e9c] {
    display: flex;
    gap: 20px;
    align-items: center;
}
.stat-icon {
&[data-v-7c768e9c] {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    }
&[data-v-7c768e9c]::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);
}
}
.stat-info {
&[data-v-7c768e9c] {
    flex: 1;
    }
.stat-value[data-v-7c768e9c] {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 4px;
      line-height: 1.2;
}
.stat-title[data-v-7c768e9c] {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 8px;
      font-weight: 500;
}
.stat-trend {
&[data-v-7c768e9c] {
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 6px;
      display: inline-flex;
      }
&.trend-up[data-v-7c768e9c] {
        color: var(--success-500);
        background: rgba(16, 185, 129, 0.1);
}
&.trend-down[data-v-7c768e9c] {
        color: var(--error-500);
        background: rgba(239, 68, 68, 0.1);
}
.trend-label[data-v-7c768e9c] {
        color: var(--text-tertiary);
        margin-left: 6px;
}
}
}
}
.clients-section[data-v-7c768e9c] {
  margin-bottom: 24px;
}
.clients-card {
&[data-v-7c768e9c] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-7c768e9c]:hover {
    box-shadow: var(--shadow-md);
}
.ant-card-head {
&[data-v-7c768e9c] {
    border-bottom: 1px solid var(--border-light);
    padding: 20px 24px;
    }
.ant-card-head-title[data-v-7c768e9c] {
      font-weight: 600;
      font-size: 15px;
      color: var(--text-primary);
}
}
.ant-card-body[data-v-7c768e9c] {
    padding: 24px;
}
}
.traffic-info {
&[data-v-7c768e9c] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  }
.traffic-up[data-v-7c768e9c] {
    color: #5579f5;
}
.traffic-down[data-v-7c768e9c] {
    color: #10b981;
}
}
.chart-section[data-v-7c768e9c] {
  margin-bottom: 24px;
}
.chart-card {
&[data-v-7c768e9c] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-7c768e9c]:hover {
    box-shadow: var(--shadow-md);
}
.ant-card-head {
&[data-v-7c768e9c] {
    border-bottom: 1px solid var(--border-light);
    padding: 20px 24px;
    }
.ant-card-head-title[data-v-7c768e9c] {
      font-weight: 600;
      font-size: 15px;
      color: var(--text-primary);
}
}
.ant-card-body[data-v-7c768e9c] {
    padding: 24px;
}
}
.chart-container[data-v-7c768e9c] {
  width: 100%;
  height: 320px;
}
.quick-actions[data-v-7c768e9c] {
  margin-bottom: 24px;
}
.quick-card {
&[data-v-7c768e9c] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-7c768e9c]:hover {
    box-shadow: var(--shadow-md);
}
.ant-card-head {
&[data-v-7c768e9c] {
    border-bottom: 1px solid var(--border-light);
    padding: 20px 24px;
    }
.ant-card-head-title[data-v-7c768e9c] {
      font-weight: 600;
      font-size: 15px;
      color: var(--text-primary);
}
}
}
.quick-action-item {
&[data-v-7c768e9c] {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all var(--transition-normal);
  background: var(--bg-primary);
  border: 1px solid transparent;
  }
&[data-v-7c768e9c]:hover {
    background: var(--bg-tertiary);
    border-color: var(--primary-200);
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
}
.action-icon {
&[data-v-7c768e9c] {
    width: 64px;
    height: 64px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 14px;
    position: relative;
    overflow: hidden;
    }
&[data-v-7c768e9c]::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
}
}
.action-title[data-v-7c768e9c] {
    font-size: 14px;
    color: var(--text-primary);
    font-weight: 500;
}
}
.status-section[data-v-7c768e9c] {
  margin-bottom: 24px;
}
.status-card {
&[data-v-7c768e9c] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  }
&[data-v-7c768e9c]:hover {
    box-shadow: var(--shadow-md);
}
.ant-card-head {
&[data-v-7c768e9c] {
    border-bottom: 1px solid var(--border-light);
    padding: 20px 24px;
    }
.ant-card-head-title[data-v-7c768e9c] {
      font-weight: 600;
      font-size: 15px;
      color: var(--text-primary);
}
}
.ant-card-body[data-v-7c768e9c] {
    padding: 24px;
}
}
.status-item {
&[data-v-7c768e9c] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-light);
  }
&[data-v-7c768e9c]:last-child {
    border-bottom: none;
}
.status-label[data-v-7c768e9c] {
    font-weight: 500;
    color: var(--text-secondary);
}
}
@media (max-width: 768px) {
.page-header-section[data-v-7c768e9c] {
    padding: 24px 20px;
}
.page-title[data-v-7c768e9c] {
    font-size: 22px;
}
.stat-content[data-v-7c768e9c] {
    flex-direction: column;
    text-align: center;
}
.stat-value[data-v-7c768e9c] {
    font-size: 20px !important;
}
.chart-container[data-v-7c768e9c] {
    height: 280px;
}
.status-item[data-v-7c768e9c] {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
}
}
`, "",{"version":3,"sources":["webpack://./src/pages/Dashboard.vue","<no source>"],"names":[],"mappings":";AAigBA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,4BAA4B;EAC5B,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,mBAAmB;AACrB;AAEA;ACljBA;EDmjBE,mCAAmC;EACnC,YAAY;EACZ,4BAA4B;EAC5B,wCAAA;EArgBA;AAugBA;IACE,2BAA2B;IAC3B,4BAA4B;AAC9B;AACF;AAEA;EACE,mBAAmB;AACrB;AAEA;AClkBA;EDmkBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAwC;EACxC,gBAAgB;EAChB,kBAAA;EAtgBA;AAwgBA;IACE,WAAW;IACX,kBAAkB;IAClB,MAAM;IACN,OAAO;IACP,QAAQ;IACR,WAAW;IACX,mCAAmC;AACrC;AAEA;IACE,4BAA4B;IAC5B,2BAA2B;AAC7B;AAEA;ACzlBF;ID0lBI,8BAAA;IAvgBA;AAygBA;MACE,iCAAiC;AACnC;AACF;AAEA;IACE,aAAa;IACb,SAAS;IACT,mBAAmB;AACrB;AAEA;ACvmBF;IDwmBI,WAAW;IACX,YAAY;IACZ,mBAAmB;IACnB,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,kBAAkB;IAClB,gBAAA;IAxgBA;AA0gBA;MACE,WAAW;MACX,kBAAkB;MAClB,QAAQ;MACR,kFAAkF;AACpF;AACF;AAEA;ACznBF;ID0nBI,OAAA;IAxgBA;AA0gBA;MACE,eAAe;MACf,gBAAgB;MAChB,0BAA0B;MAC1B,kBAAkB;MAClB,gBAAgB;AAClB;AAEA;MACE,eAAe;MACf,4BAA4B;MAC5B,kBAAkB;MAClB,gBAAgB;AAClB;AAEA;AC3oBJ;MD4oBM,eAAe;MACf,aAAa;MACb,mBAAmB;MACnB,QAAQ;MACR,gBAAgB;MAChB,kBAAkB;MAClB,oBAAA;MAzgBA;AA2gBA;QACE,yBAAyB;QACzB,mCAAmC;AACrC;AAEA;QACE,uBAAuB;QACvB,kCAAkC;AACpC;AAEA;QACE,2BAA2B;QAC3B,gBAAgB;AAClB;AACF;AACF;AACF;AAEA;EACE,mBAAmB;AACrB;AAEA;AC1qBA;ED2qBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAA;EA5gBA;AA8gBA;IACE,4BAA4B;AAC9B;AAEA;ACprBF;IDqrBI,4CAA4C;IAC5C,kBAAA;IA5gBA;AA8gBA;MACE,gBAAgB;MAChB,eAAe;MACf,0BAA0B;AAC5B;AACF;AAEA;IACE,aAAa;AACf;AACF;AAEA;ACpsBA;EDqsBE,aAAa;EACb,sBAAsB;EACtB,QAAQ;EACR,eAAA;EA7gBA;AA+gBA;IACE,cAAc;AAChB;AAEA;IACE,cAAc;AAChB;AACF;AAEA;EACE,mBAAmB;AACrB;AAEA;ACvtBA;EDwtBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAA;EA/gBA;AAihBA;IACE,4BAA4B;AAC9B;AAEA;ACjuBF;IDkuBI,4CAA4C;IAC5C,kBAAA;IA/gBA;AAihBA;MACE,gBAAgB;MAChB,eAAe;MACf,0BAA0B;AAC5B;AACF;AAEA;IACE,aAAa;AACf;AACF;AAEA;EACE,WAAW;EACX,aAAa;AACf;AAEA;EACE,mBAAmB;AACrB;AAEA;AC1vBA;ED2vBE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAA;EAlhBA;AAohBA;IACE,4BAA4B;AAC9B;AAEA;ACpwBF;IDqwBI,4CAA4C;IAC5C,kBAAA;IAlhBA;AAohBA;MACE,gBAAgB;MAChB,eAAe;MACf,0BAA0B;AAC5B;AACF;AACF;AAEA;AChxBA;EDixBE,aAAa;EACb,sBAAsB;EACtB,mBAAmB;EACnB,uBAAuB;EACvB,kBAAkB;EAClB,mBAAmB;EACnB,eAAe;EACf,wCAAwC;EACxC,6BAA6B;EAC7B,6BAAA;EAlhBA;AAohBA;IACE,8BAA8B;IAC9B,gCAAgC;IAChC,2BAA2B;IAC3B,4BAA4B;AAC9B;AAEA;ACnyBF;IDoyBI,WAAW;IACX,YAAY;IACZ,mBAAmB;IACnB,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,mBAAmB;IACnB,kBAAkB;IAClB,gBAAA;IAlhBA;AAohBA;MACE,WAAW;MACX,kBAAkB;MAClB,QAAQ;MACR,kFAAkF;AACpF;AACF;AAEA;IACE,eAAe;IACf,0BAA0B;IAC1B,gBAAgB;AAClB;AACF;AAEA;EACE,mBAAmB;AACrB;AAEA;ACj0BA;EDk0BE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;EAC5B,wCAAA;EAphBA;AAshBA;IACE,4BAA4B;AAC9B;AAEA;AC30BF;ID40BI,4CAA4C;IAC5C,kBAAA;IAphBA;AAshBA;MACE,gBAAgB;MAChB,eAAe;MACf,0BAA0B;AAC5B;AACF;AAEA;IACE,aAAa;AACf;AACF;AAEA;AC31BA;ED41BE,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,eAAe;EACf,4CAAA;EArhBA;AAuhBA;IACE,mBAAmB;AACrB;AAEA;IACE,gBAAgB;IAChB,4BAA4B;AAC9B;AACF;AAEA;AACE;IACE,kBAAkB;AACpB;AAEA;IACE,eAAe;AACjB;AAEA;IACE,sBAAsB;IACtB,kBAAkB;AACpB;AAEA;IACE,0BAA0B;AAC5B;AAEA;IACE,aAAa;AACf;AAEA;IACE,sBAAsB;IACtB,uBAAuB;IACvB,QAAQ;AACV;AACF","sourcesContent":["<template>\n  <div class=\"dashboard-page\">\n    <!-- 页面标题 -->\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">网络概览</h1>\n          <p class=\"page-subtitle\">实时监控 SupNet 网络状态</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"large\">\n            <a-button type=\"primary\" @click=\"refreshData\" size=\"large\" class=\"btn-primary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新数据\n            </a-button>\n            <a-switch v-model:checked=\"autoRefresh\" checked-children=\"自动刷新\" un-checked-children=\"关闭刷新\" />\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <!-- KPI 指标卡片 -->\n    <a-row :gutter=\"[20, 20]\" class=\"kpi-cards\">\n      <a-col :xs=\"24\" :sm=\"12\" :md=\"6\" v-for=\"stat in statistics\" :key=\"stat.title\">\n        <a-card class=\"stat-card\" :class=\"{ 'stat-card-anomaly': stat.isAnomaly }\">\n          <div class=\"stat-content\">\n            <div class=\"stat-icon\" :style=\"{ background: stat.color + '1A' }\">\n              <component :is=\"stat.icon\" :style=\"{ color: stat.color, fontSize: '28px' }\" />\n            </div>\n            <div class=\"stat-info\">\n              <div class=\"stat-value\">{{ stat.value }}</div>\n              <div class=\"stat-title\">{{ stat.title }}</div>\n              <div class=\"stat-trend\" :class=\"stat.trend > 0 ? 'trend-up' : 'trend-down'\" v-if=\"stat.trend !== undefined\">\n                <ArrowUpOutlined v-if=\"stat.trend > 0\" />\n                <ArrowDownOutlined v-else />\n                <span>{{ Math.abs(stat.trend) }}%</span>\n                <span class=\"trend-label\">较昨日</span>\n              </div>\n            </div>\n          </div>\n        </a-card>\n      </a-col>\n    </a-row>\n\n    <!-- 在线客户端列表 -->\n    <a-row :gutter=\"[20, 20]\" class=\"clients-section\">\n      <a-col :xs=\"24\">\n        <a-card class=\"clients-card\" title=\"在线客户端\" :bordered=\"false\">\n          <template #extra>\n            <a-button type=\"link\" @click=\"goToClients\">查看全部</a-button>\n          </template>\n          <a-table\n            :columns=\"clientColumns\"\n            :data-source=\"recentClients\"\n            :pagination=\"false\"\n            :loading=\"loading\"\n            row-key=\"id\"\n            size=\"middle\"\n          >\n            <template #bodyCell=\"{ column, record }\">\n              <template v-if=\"column.key === 'status'\">\n                <a-badge :status=\"record.status === 'online' ? 'success' : 'default'\" :text=\"record.status === 'online' ? '在线' : '离线'\" />\n              </template>\n              <template v-else-if=\"column.key === 'traffic'\">\n                <div class=\"traffic-info\">\n                  <span class=\"traffic-up\">↑ {{ formatBytes(record.trafficUp) }}</span>\n                  <span class=\"traffic-down\">↓ {{ formatBytes(record.trafficDown) }}</span>\n                </div>\n              </template>\n              <template v-else-if=\"column.key === 'latency'\">\n                <a-tag :color=\"getLatencyColor(record.latency)\">{{ record.latency }}ms</a-tag>\n              </template>\n            </template>\n          </a-table>\n          <a-empty v-if=\"recentClients.length === 0 && !loading\" description=\"暂无在线客户端\" />\n        </a-card>\n      </a-col>\n    </a-row>\n\n    <!-- 网络流量图表 -->\n    <a-row :gutter=\"[20, 20]\" class=\"chart-section\">\n      <a-col :xs=\"24\" :lg=\"16\">\n        <a-card class=\"chart-card\" title=\"流量趋势\" :bordered=\"false\">\n          <template #extra>\n            <a-radio-group v-model:value=\"trendPeriod\" size=\"small\">\n              <a-radio-button value=\"1h\">1小时</a-radio-button>\n              <a-radio-button value=\"6h\">6小时</a-radio-button>\n              <a-radio-button value=\"24h\">24小时</a-radio-button>\n            </a-radio-group>\n          </template>\n          <div ref=\"trendChartRef\" class=\"chart-container\"></div>\n        </a-card>\n      </a-col>\n\n      <a-col :xs=\"24\" :lg=\"8\">\n        <a-card class=\"chart-card\" title=\"节点分布\" :bordered=\"false\">\n          <div ref=\"pieChartRef\" class=\"chart-container\"></div>\n        </a-card>\n      </a-col>\n    </a-row>\n\n    <!-- 快捷入口 -->\n    <a-row :gutter=\"[20, 20]\" class=\"quick-actions\">\n      <a-col :xs=\"24\">\n        <a-card class=\"quick-card\" title=\"快捷操作\" :bordered=\"false\">\n          <a-row :gutter=\"[16, 16]\">\n            <a-col :xs=\"12\" :sm=\"8\" :md=\"4\" v-for=\"action in quickActions\" :key=\"action.title\">\n              <div class=\"quick-action-item\" @click=\"handleQuickAction(action)\">\n                <div class=\"action-icon\" :style=\"{ background: action.color + '1A' }\">\n                  <component :is=\"action.icon\" :style=\"{ color: action.color, fontSize: '32px' }\" />\n                </div>\n                <div class=\"action-title\">{{ action.title }}</div>\n              </div>\n            </a-col>\n          </a-row>\n        </a-card>\n      </a-col>\n    </a-row>\n\n    <!-- 系统状态 -->\n    <a-row :gutter=\"[20, 20]\" class=\"status-section\">\n      <a-col :xs=\"24\">\n        <a-card class=\"status-card\" title=\"系统状态\" :bordered=\"false\">\n          <a-space direction=\"vertical\" :size=\"16\" style=\"width: 100%\">\n            <div class=\"status-item\">\n              <span class=\"status-label\">服务器状态</span>\n              <a-tag color=\"success\">运行正常</a-tag>\n            </div>\n            <div class=\"status-item\">\n              <span class=\"status-label\">CPU 使用率</span>\n              <a-progress :percent=\"systemStatus.cpu\" :stroke-color=\"getStatusColor(systemStatus.cpu)\" size=\"small\" style=\"width: 200px\" />\n            </div>\n            <div class=\"status-item\">\n              <span class=\"status-label\">内存使用率</span>\n              <a-progress :percent=\"systemStatus.memory\" :stroke-color=\"getStatusColor(systemStatus.memory)\" size=\"small\" style=\"width: 200px\" />\n            </div>\n            <div class=\"status-item\">\n              <span class=\"status-label\">磁盘使用率</span>\n              <a-progress :percent=\"systemStatus.disk\" :stroke-color=\"getStatusColor(systemStatus.disk)\" size=\"small\" style=\"width: 200px\" />\n            </div>\n          </a-space>\n        </a-card>\n      </a-col>\n    </a-row>\n  </div>\n</template>\n\n<script setup>\nimport { ref, onMounted, onUnmounted, nextTick } from 'vue';\nimport { useRouter } from 'vue-router';\nimport {\n  ReloadOutlined,\n  ArrowUpOutlined,\n  ArrowDownOutlined,\n  UserOutlined,\n  GlobalOutlined,\n  SettingOutlined,\n  ApiOutlined,\n  SafetyOutlined,\n  CloudServerOutlined\n} from '@ant-design/icons-vue';\nimport * as echarts from 'echarts';\nimport { clientApi } from '@/api/client';\n\nconst router = useRouter();\n\n// 自动刷新\nconst autoRefresh = ref(false);\nconst trendPeriod = ref('1h');\nconst loading = ref(false);\n\n// 图表 DOM 引用\nconst trendChartRef = ref(null);\nconst pieChartRef = ref(null);\n\n// 图表实例\nlet trendChart = null;\nlet pieChart = null;\n\n// KPI 统计数据\nconst statistics = ref([\n  {\n    title: '在线客户端',\n    value: '0',\n    trend: 0,\n    color: '#10b981',\n    icon: UserOutlined\n  },\n  {\n    title: '活跃节点',\n    value: '0',\n    trend: 0,\n    color: '#5579f5',\n    icon: GlobalOutlined\n  },\n  {\n    title: '总流量',\n    value: '0 B',\n    trend: 0,\n    color: '#f59e0b',\n    icon: CloudServerOutlined\n  },\n  {\n    title: '平均延迟',\n    value: '0ms',\n    color: '#8b5cf6',\n    icon: ApiOutlined\n  }\n]);\n\n// 客户端表格列\nconst clientColumns = [\n  {\n    title: '客户端名称',\n    dataIndex: 'name',\n    key: 'name'\n  },\n  {\n    title: 'IP 地址',\n    dataIndex: 'ip',\n    key: 'ip'\n  },\n  {\n    title: '状态',\n    key: 'status'\n  },\n  {\n    title: '流量',\n    key: 'traffic'\n  },\n  {\n    title: '延迟',\n    key: 'latency'\n  },\n  {\n    title: '连接时间',\n    dataIndex: 'connectTime',\n    key: 'connectTime'\n  }\n];\n\n// 最近客户端\nconst recentClients = ref([]);\n\n// 快捷入口\nconst quickActions = ref([\n  { title: '客户端管理', icon: UserOutlined, color: '#5579f5', action: 'clients' },\n  { title: '代理配置', icon: SettingOutlined, color: '#10b981', action: 'proxies' },\n  { title: '网络监控', icon: ApiOutlined, color: '#f59e0b', action: 'monitor' },\n  { title: '安全设置', icon: SafetyOutlined, color: '#ef4444', action: 'security' }\n]);\n\n// 系统状态\nconst systemStatus = ref({\n  cpu: 45,\n  memory: 62,\n  disk: 38\n});\n\n// 字节格式化\nconst formatBytes = (bytes) => {\n  if (bytes === 0) return '0 B';\n  const k = 1024;\n  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];\n  const i = Math.floor(Math.log(bytes) / Math.log(k));\n  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];\n};\n\n// 获取延迟颜色\nconst getLatencyColor = (latency) => {\n  if (latency < 50) return 'success';\n  if (latency < 100) return 'warning';\n  return 'error';\n};\n\n// 获取状态颜色\nconst getStatusColor = (percent) => {\n  if (percent < 60) return '#10b981';\n  if (percent < 80) return '#f59e0b';\n  return '#ef4444';\n};\n\n// 初始化趋势图\nconst initTrendChart = () => {\n  if (!trendChartRef.value) return;\n\n  trendChart = echarts.init(trendChartRef.value);\n\n  const option = {\n    tooltip: {\n      trigger: 'axis',\n      backgroundColor: 'rgba(255, 255, 255, 0.95)',\n      borderColor: '#e5e7eb',\n      textStyle: {\n        color: '#1f2937'\n      }\n    },\n    legend: {\n      data: ['上行流量', '下行流量'],\n      textStyle: {\n        color: '#6b7280'\n      }\n    },\n    grid: {\n      left: '3%',\n      right: '4%',\n      bottom: '3%',\n      containLabel: true\n    },\n    xAxis: {\n      type: 'category',\n      boundaryGap: false,\n      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],\n      axisLine: {\n        lineStyle: {\n          color: '#e5e7eb'\n        }\n      },\n      axisLabel: {\n        color: '#6b7280'\n      }\n    },\n    yAxis: {\n      type: 'value',\n      axisLine: {\n        show: false\n      },\n      splitLine: {\n        lineStyle: {\n          color: '#f3f4f6'\n        }\n      },\n      axisLabel: {\n        color: '#6b7280'\n      }\n    },\n    series: [\n      {\n        name: '上行流量',\n        type: 'line',\n        smooth: true,\n        data: [120, 132, 101, 134, 90, 230, 210],\n        itemStyle: {\n          color: '#5579f5'\n        },\n        areaStyle: {\n          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [\n            { offset: 0, color: 'rgba(85, 121, 245, 0.3)' },\n            { offset: 1, color: 'rgba(85, 121, 245, 0.05)' }\n          ])\n        },\n        emphasis: {\n          focus: 'series'\n        }\n      },\n      {\n        name: '下行流量',\n        type: 'line',\n        smooth: true,\n        data: [220, 182, 191, 234, 290, 330, 310],\n        itemStyle: {\n          color: '#10b981'\n        },\n        areaStyle: {\n          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [\n            { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },\n            { offset: 1, color: 'rgba(16, 185, 129, 0.05)' }\n          ])\n        },\n        emphasis: {\n          focus: 'series'\n        }\n      }\n    ]\n  };\n\n  trendChart.setOption(option);\n};\n\n// 初始化饼图\nconst initPieChart = () => {\n  if (!pieChartRef.value) return;\n\n  pieChart = echarts.init(pieChartRef.value);\n\n  const option = {\n    tooltip: {\n      trigger: 'item',\n      backgroundColor: 'rgba(255, 255, 255, 0.95)',\n      borderColor: '#e5e7eb',\n      textStyle: {\n        color: '#1f2937'\n      }\n    },\n    legend: {\n      orient: 'vertical',\n      left: 'left',\n      textStyle: {\n        color: '#6b7280'\n      }\n    },\n    series: [\n      {\n        name: '节点分布',\n        type: 'pie',\n        radius: ['40%', '70%'],\n        avoidLabelOverlap: false,\n        itemStyle: {\n          borderRadius: 10,\n          borderColor: '#fff',\n          borderWidth: 2\n        },\n        label: {\n          show: false,\n          position: 'center'\n        },\n        emphasis: {\n          label: {\n            show: true,\n            fontSize: 20,\n            fontWeight: 'bold',\n            color: '#1f2937'\n          }\n        },\n        labelLine: {\n          show: false\n        },\n        data: [\n          { value: 5, name: '北京', itemStyle: { color: '#5579f5' } },\n          { value: 3, name: '上海', itemStyle: { color: '#10b981' } },\n          { value: 2, name: '广州', itemStyle: { color: '#f59e0b' } },\n          { value: 1, name: '深圳', itemStyle: { color: '#ef4444' } }\n        ]\n      }\n    ]\n  };\n\n  pieChart.setOption(option);\n};\n\n// 刷新数据\nconst refreshData = async () => {\n  loading.value = true;\n  try {\n    const clients = await clientApi.getList();\n    recentClients.value = clients.slice(0, 5);\n\n    // 更新统计数据\n    statistics.value[0].value = clients.length.toString();\n    const totalTraffic = clients.reduce((sum, c) => sum + (c.trafficUp || 0) + (c.trafficDown || 0), 0);\n    statistics.value[2].value = formatBytes(totalTraffic);\n    const avgLatency = clients.length > 0\n      ? Math.round(clients.reduce((sum, c) => sum + (c.latency || 0), 0) / clients.length)\n      : 0;\n    statistics.value[3].value = avgLatency + 'ms';\n    statistics.value[1].value = '11';\n  } catch (error) {\n    console.error('刷新数据失败:', error);\n  } finally {\n    loading.value = false;\n  }\n};\n\n// 跳转到客户端页面\nconst goToClients = () => {\n  router.push('/clients');\n};\n\n// 处理快捷操作\nconst handleQuickAction = (action) => {\n  if (action.action === 'clients') {\n    router.push('/clients');\n  } else if (action.action === 'proxies') {\n    router.push('/proxies');\n  }\n};\n\nlet autoRefreshTimer = null;\n\nonMounted(() => {\n  nextTick(() => {\n    initTrendChart();\n    initPieChart();\n  });\n\n  // 加载数据\n  refreshData();\n\n  // 监听窗口大小变化，调整图表大小\n  const handleResize = () => {\n    trendChart?.resize();\n    pieChart?.resize();\n  };\n\n  window.addEventListener('resize', handleResize);\n\n  // 自动刷新\n  autoRefreshTimer = setInterval(() => {\n    if (autoRefresh.value) {\n      refreshData();\n    }\n  }, 30000);\n\n  onUnmounted(() => {\n    window.removeEventListener('resize', handleResize);\n    clearInterval(autoRefreshTimer);\n    trendChart?.dispose();\n    pieChart?.dispose();\n  });\n});\n</script>\n\n<style scoped>\n.dashboard-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 32px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.page-title {\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.page-subtitle {\n  color: var(--text-secondary);\n  font-size: 15px;\n  margin: 0;\n}\n\n.header-right {\n  display: flex;\n  align-items: center;\n}\n\n.btn-primary {\n  background: var(--gradient-primary);\n  border: none;\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    transform: translateY(-1px);\n    box-shadow: var(--shadow-md);\n  }\n}\n\n.kpi-cards {\n  margin-bottom: 24px;\n}\n\n.stat-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n  overflow: hidden;\n  position: relative;\n\n  &::before {\n    content: '';\n    position: absolute;\n    top: 0;\n    left: 0;\n    right: 0;\n    height: 3px;\n    background: var(--gradient-primary);\n  }\n\n  &:hover {\n    box-shadow: var(--shadow-lg);\n    transform: translateY(-4px);\n  }\n\n  &.stat-card-anomaly {\n    border-color: var(--error-500);\n\n    &::before {\n      background: var(--gradient-error);\n    }\n  }\n\n  .stat-content {\n    display: flex;\n    gap: 20px;\n    align-items: center;\n  }\n\n  .stat-icon {\n    width: 64px;\n    height: 64px;\n    border-radius: 12px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    position: relative;\n    overflow: hidden;\n\n    &::after {\n      content: '';\n      position: absolute;\n      inset: 0;\n      background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);\n    }\n  }\n\n  .stat-info {\n    flex: 1;\n\n    .stat-value {\n      font-size: 24px;\n      font-weight: 700;\n      color: var(--text-primary);\n      margin-bottom: 4px;\n      line-height: 1.2;\n    }\n\n    .stat-title {\n      font-size: 14px;\n      color: var(--text-secondary);\n      margin-bottom: 8px;\n      font-weight: 500;\n    }\n\n    .stat-trend {\n      font-size: 13px;\n      display: flex;\n      align-items: center;\n      gap: 4px;\n      padding: 3px 8px;\n      border-radius: 6px;\n      display: inline-flex;\n\n      &.trend-up {\n        color: var(--success-500);\n        background: rgba(16, 185, 129, 0.1);\n      }\n\n      &.trend-down {\n        color: var(--error-500);\n        background: rgba(239, 68, 68, 0.1);\n      }\n\n      .trend-label {\n        color: var(--text-tertiary);\n        margin-left: 6px;\n      }\n    }\n  }\n}\n\n.clients-section {\n  margin-bottom: 24px;\n}\n\n.clients-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    box-shadow: var(--shadow-md);\n  }\n\n  .ant-card-head {\n    border-bottom: 1px solid var(--border-light);\n    padding: 20px 24px;\n\n    .ant-card-head-title {\n      font-weight: 600;\n      font-size: 15px;\n      color: var(--text-primary);\n    }\n  }\n\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n.traffic-info {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  font-size: 13px;\n\n  .traffic-up {\n    color: #5579f5;\n  }\n\n  .traffic-down {\n    color: #10b981;\n  }\n}\n\n.chart-section {\n  margin-bottom: 24px;\n}\n\n.chart-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    box-shadow: var(--shadow-md);\n  }\n\n  .ant-card-head {\n    border-bottom: 1px solid var(--border-light);\n    padding: 20px 24px;\n\n    .ant-card-head-title {\n      font-weight: 600;\n      font-size: 15px;\n      color: var(--text-primary);\n    }\n  }\n\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n.chart-container {\n  width: 100%;\n  height: 320px;\n}\n\n.quick-actions {\n  margin-bottom: 24px;\n}\n\n.quick-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    box-shadow: var(--shadow-md);\n  }\n\n  .ant-card-head {\n    border-bottom: 1px solid var(--border-light);\n    padding: 20px 24px;\n\n    .ant-card-head-title {\n      font-weight: 600;\n      font-size: 15px;\n      color: var(--text-primary);\n    }\n  }\n}\n\n.quick-action-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 28px 20px;\n  border-radius: 12px;\n  cursor: pointer;\n  transition: all var(--transition-normal);\n  background: var(--bg-primary);\n  border: 1px solid transparent;\n\n  &:hover {\n    background: var(--bg-tertiary);\n    border-color: var(--primary-200);\n    transform: translateY(-3px);\n    box-shadow: var(--shadow-md);\n  }\n\n  .action-icon {\n    width: 64px;\n    height: 64px;\n    border-radius: 14px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-bottom: 14px;\n    position: relative;\n    overflow: hidden;\n\n    &::after {\n      content: '';\n      position: absolute;\n      inset: 0;\n      background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);\n    }\n  }\n\n  .action-title {\n    font-size: 14px;\n    color: var(--text-primary);\n    font-weight: 500;\n  }\n}\n\n.status-section {\n  margin-bottom: 24px;\n}\n\n.status-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n  transition: all var(--transition-normal);\n\n  &:hover {\n    box-shadow: var(--shadow-md);\n  }\n\n  .ant-card-head {\n    border-bottom: 1px solid var(--border-light);\n    padding: 20px 24px;\n\n    .ant-card-head-title {\n      font-weight: 600;\n      font-size: 15px;\n      color: var(--text-primary);\n    }\n  }\n\n  .ant-card-body {\n    padding: 24px;\n  }\n}\n\n.status-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--border-light);\n\n  &:last-child {\n    border-bottom: none;\n  }\n\n  .status-label {\n    font-weight: 500;\n    color: var(--text-secondary);\n  }\n}\n\n@media (max-width: 768px) {\n  .page-header-section {\n    padding: 24px 20px;\n  }\n\n  .page-title {\n    font-size: 22px;\n  }\n\n  .stat-content {\n    flex-direction: column;\n    text-align: center;\n  }\n\n  .stat-value {\n    font-size: 20px !important;\n  }\n\n  .chart-container {\n    height: 280px;\n  }\n\n  .status-item {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 8px;\n  }\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 5918
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ Dashboard)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs + 1 modules
var vue_router = __webpack_require__(4965);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/UserOutlined.js + 1 modules
var UserOutlined = __webpack_require__(9309);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/GlobalOutlined.js + 1 modules
var GlobalOutlined = __webpack_require__(2006);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/CloudServerOutlined.js + 1 modules
var CloudServerOutlined = __webpack_require__(1907);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ApiOutlined.js + 1 modules
var ApiOutlined = __webpack_require__(3025);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SettingOutlined.js + 1 modules
var SettingOutlined = __webpack_require__(3799);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SafetyOutlined.js + 1 modules
var SafetyOutlined = __webpack_require__(9455);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ArrowUpOutlined.js + 1 modules
var ArrowUpOutlined = __webpack_require__(817);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ArrowDownOutlined.js + 1 modules
var ArrowDownOutlined = __webpack_require__(6054);
// EXTERNAL MODULE: ./node_modules/echarts/index.js + 573 modules
var echarts = __webpack_require__(7551);
// EXTERNAL MODULE: ./src/api/client.js
var client = __webpack_require__(9615);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/Dashboard.vue?vue&type=script&setup=true&lang=js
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
  "class": "dashboard-page"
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
  "class": "stat-content"
};
var _hoisted_6 = {
  "class": "stat-info"
};
var _hoisted_7 = {
  "class": "stat-value"
};
var _hoisted_8 = {
  "class": "stat-title"
};
var _hoisted_9 = {
  key: 1,
  "class": "traffic-info"
};
var _hoisted_10 = {
  "class": "traffic-up"
};
var _hoisted_11 = {
  "class": "traffic-down"
};
var _hoisted_12 = ["onClick"];
var _hoisted_13 = {
  "class": "action-title"
};
var _hoisted_14 = {
  "class": "status-item"
};
var _hoisted_15 = {
  "class": "status-item"
};
var _hoisted_16 = {
  "class": "status-item"
};
var _hoisted_17 = {
  "class": "status-item"
};





/* harmony default export */ const Dashboardvue_type_script_setup_true_lang_js = ({
  __name: 'Dashboard',
  setup: function setup(__props) {
    var router = (0,vue_router/* useRouter */.rd)();

    // 自动刷新
    var autoRefresh = (0,vue_esm_bundler/* ref */.KR)(false);
    var trendPeriod = (0,vue_esm_bundler/* ref */.KR)('1h');
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);

    // 图表 DOM 引用
    var trendChartRef = (0,vue_esm_bundler/* ref */.KR)(null);
    var pieChartRef = (0,vue_esm_bundler/* ref */.KR)(null);

    // 图表实例
    var trendChart = null;
    var pieChart = null;

    // KPI 统计数据
    var statistics = (0,vue_esm_bundler/* ref */.KR)([{
      title: '在线客户端',
      value: '0',
      trend: 0,
      color: '#10b981',
      icon: UserOutlined/* default */.A
    }, {
      title: '活跃节点',
      value: '0',
      trend: 0,
      color: '#5579f5',
      icon: GlobalOutlined/* default */.A
    }, {
      title: '总流量',
      value: '0 B',
      trend: 0,
      color: '#f59e0b',
      icon: CloudServerOutlined/* default */.A
    }, {
      title: '平均延迟',
      value: '0ms',
      color: '#8b5cf6',
      icon: ApiOutlined/* default */.A
    }]);

    // 客户端表格列
    var clientColumns = [{
      title: '客户端名称',
      dataIndex: 'name',
      key: 'name'
    }, {
      title: 'IP 地址',
      dataIndex: 'ip',
      key: 'ip'
    }, {
      title: '状态',
      key: 'status'
    }, {
      title: '流量',
      key: 'traffic'
    }, {
      title: '延迟',
      key: 'latency'
    }, {
      title: '连接时间',
      dataIndex: 'connectTime',
      key: 'connectTime'
    }];

    // 最近客户端
    var recentClients = (0,vue_esm_bundler/* ref */.KR)([]);

    // 快捷入口
    var quickActions = (0,vue_esm_bundler/* ref */.KR)([{
      title: '客户端管理',
      icon: UserOutlined/* default */.A,
      color: '#5579f5',
      action: 'clients'
    }, {
      title: '代理配置',
      icon: SettingOutlined/* default */.A,
      color: '#10b981',
      action: 'proxies'
    }, {
      title: '网络监控',
      icon: ApiOutlined/* default */.A,
      color: '#f59e0b',
      action: 'monitor'
    }, {
      title: '安全设置',
      icon: SafetyOutlined/* default */.A,
      color: '#ef4444',
      action: 'security'
    }]);

    // 系统状态
    var systemStatus = (0,vue_esm_bundler/* ref */.KR)({
      cpu: 45,
      memory: 62,
      disk: 38
    });

    // 字节格式化
    var formatBytes = function formatBytes(bytes) {
      if (bytes === 0) return '0 B';
      var k = 1024;
      var sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
      var i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    // 获取延迟颜色
    var getLatencyColor = function getLatencyColor(latency) {
      if (latency < 50) return 'success';
      if (latency < 100) return 'warning';
      return 'error';
    };

    // 获取状态颜色
    var getStatusColor = function getStatusColor(percent) {
      if (percent < 60) return '#10b981';
      if (percent < 80) return '#f59e0b';
      return '#ef4444';
    };

    // 初始化趋势图
    var initTrendChart = function initTrendChart() {
      if (!trendChartRef.value) return;
      trendChart = echarts/* init */.Ts(trendChartRef.value);
      var option = {
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e5e7eb',
          textStyle: {
            color: '#1f2937'
          }
        },
        legend: {
          data: ['上行流量', '下行流量'],
          textStyle: {
            color: '#6b7280'
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
          axisLine: {
            lineStyle: {
              color: '#e5e7eb'
            }
          },
          axisLabel: {
            color: '#6b7280'
          }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: false
          },
          splitLine: {
            lineStyle: {
              color: '#f3f4f6'
            }
          },
          axisLabel: {
            color: '#6b7280'
          }
        },
        series: [{
          name: '上行流量',
          type: 'line',
          smooth: true,
          data: [120, 132, 101, 134, 90, 230, 210],
          itemStyle: {
            color: '#5579f5'
          },
          areaStyle: {
            color: new echarts/* graphic.LinearGradient */.fA.W4(0, 0, 0, 1, [{
              offset: 0,
              color: 'rgba(85, 121, 245, 0.3)'
            }, {
              offset: 1,
              color: 'rgba(85, 121, 245, 0.05)'
            }])
          },
          emphasis: {
            focus: 'series'
          }
        }, {
          name: '下行流量',
          type: 'line',
          smooth: true,
          data: [220, 182, 191, 234, 290, 330, 310],
          itemStyle: {
            color: '#10b981'
          },
          areaStyle: {
            color: new echarts/* graphic.LinearGradient */.fA.W4(0, 0, 0, 1, [{
              offset: 0,
              color: 'rgba(16, 185, 129, 0.3)'
            }, {
              offset: 1,
              color: 'rgba(16, 185, 129, 0.05)'
            }])
          },
          emphasis: {
            focus: 'series'
          }
        }]
      };
      trendChart.setOption(option);
    };

    // 初始化饼图
    var initPieChart = function initPieChart() {
      if (!pieChartRef.value) return;
      pieChart = echarts/* init */.Ts(pieChartRef.value);
      var option = {
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#e5e7eb',
          textStyle: {
            color: '#1f2937'
          }
        },
        legend: {
          orient: 'vertical',
          left: 'left',
          textStyle: {
            color: '#6b7280'
          }
        },
        series: [{
          name: '节点分布',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: 'bold',
              color: '#1f2937'
            }
          },
          labelLine: {
            show: false
          },
          data: [{
            value: 5,
            name: '北京',
            itemStyle: {
              color: '#5579f5'
            }
          }, {
            value: 3,
            name: '上海',
            itemStyle: {
              color: '#10b981'
            }
          }, {
            value: 2,
            name: '广州',
            itemStyle: {
              color: '#f59e0b'
            }
          }, {
            value: 1,
            name: '深圳',
            itemStyle: {
              color: '#ef4444'
            }
          }]
        }]
      };
      pieChart.setOption(option);
    };

    // 刷新数据
    var refreshData = /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        var clients, totalTraffic, avgLatency, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return client/* clientApi */.iP.getList();
            case 2:
              clients = _context.v;
              recentClients.value = clients.slice(0, 5);

              // 更新统计数据
              statistics.value[0].value = clients.length.toString();
              totalTraffic = clients.reduce(function (sum, c) {
                return sum + (c.trafficUp || 0) + (c.trafficDown || 0);
              }, 0);
              statistics.value[2].value = formatBytes(totalTraffic);
              avgLatency = clients.length > 0 ? Math.round(clients.reduce(function (sum, c) {
                return sum + (c.latency || 0);
              }, 0) / clients.length) : 0;
              statistics.value[3].value = avgLatency + 'ms';
              statistics.value[1].value = '11';
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              console.error('刷新数据失败:', _t);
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

    // 跳转到客户端页面
    var goToClients = function goToClients() {
      router.push('/clients');
    };

    // 处理快捷操作
    var handleQuickAction = function handleQuickAction(action) {
      if (action.action === 'clients') {
        router.push('/clients');
      } else if (action.action === 'proxies') {
        router.push('/proxies');
      }
    };
    var autoRefreshTimer = null;
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      (0,vue_esm_bundler/* nextTick */.dY)(function () {
        initTrendChart();
        initPieChart();
      });

      // 加载数据
      refreshData();

      // 监听窗口大小变化，调整图表大小
      var handleResize = function handleResize() {
        var _trendChart, _pieChart;
        (_trendChart = trendChart) === null || _trendChart === void 0 || _trendChart.resize();
        (_pieChart = pieChart) === null || _pieChart === void 0 || _pieChart.resize();
      };
      window.addEventListener('resize', handleResize);

      // 自动刷新
      autoRefreshTimer = setInterval(function () {
        if (autoRefresh.value) {
          refreshData();
        }
      }, 30000);
      (0,vue_esm_bundler/* onUnmounted */.hi)(function () {
        var _trendChart2, _pieChart2;
        window.removeEventListener('resize', handleResize);
        clearInterval(autoRefreshTimer);
        (_trendChart2 = trendChart) === null || _trendChart2 === void 0 || _trendChart2.dispose();
        (_pieChart2 = pieChart) === null || _pieChart2 === void 0 || _pieChart2.dispose();
      });
    });
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_switch = (0,vue_esm_bundler/* resolveComponent */.g2)("a-switch");
      var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
      var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
      var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
      var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
      var _component_a_badge = (0,vue_esm_bundler/* resolveComponent */.g2)("a-badge");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
      var _component_a_empty = (0,vue_esm_bundler/* resolveComponent */.g2)("a-empty");
      var _component_a_radio_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio-button");
      var _component_a_radio_group = (0,vue_esm_bundler/* resolveComponent */.g2)("a-radio-group");
      var _component_a_progress = (0,vue_esm_bundler/* resolveComponent */.g2)("a-progress");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 页面标题 "), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[3] || (_cache[3] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
        "class": "header-left"
      }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "page-title"
      }, "网络概览"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "page-subtitle"
      }, "实时监控 SupNet 网络状态")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
        size: "large"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
            type: "primary",
            onClick: refreshData,
            size: "large",
            "class": "btn-primary"
          }, {
            icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ReloadOutlined/* default */.A))];
            }),
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [_cache[2] || (_cache[2] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新数据 ", -1 /* CACHED */))];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_switch, {
            checked: autoRefresh.value,
            "onUpdate:checked": _cache[0] || (_cache[0] = function ($event) {
              return autoRefresh.value = $event;
            }),
            "checked-children": "自动刷新",
            "un-checked-children": "关闭刷新"
          }, null, 8 /* PROPS */, ["checked"])];
        }),
        _: 1 /* STABLE */
      })])])]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" KPI 指标卡片 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
        gutter: [20, 20],
        "class": "kpi-cards"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(statistics.value, function (stat) {
            return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_col, {
              xs: 24,
              sm: 12,
              md: 6,
              key: stat.title
            }, {
              "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                  "class": (0,vue_esm_bundler/* normalizeClass */.C4)(["stat-card", {
                    'stat-card-anomaly': stat.isAnomaly
                  }])
                }, {
                  "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                    return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
                      "class": "stat-icon",
                      style: (0,vue_esm_bundler/* normalizeStyle */.Tr)({
                        background: stat.color + '1A'
                      })
                    }, [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)(stat.icon), {
                      style: (0,vue_esm_bundler/* normalizeStyle */.Tr)({
                        color: stat.color,
                        fontSize: '28px'
                      })
                    }, null, 8 /* PROPS */, ["style"]))], 4 /* STYLE */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, (0,vue_esm_bundler/* toDisplayString */.v_)(stat.value), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_8, (0,vue_esm_bundler/* toDisplayString */.v_)(stat.title), 1 /* TEXT */), stat.trend !== undefined ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", {
                      key: 0,
                      "class": (0,vue_esm_bundler/* normalizeClass */.C4)(["stat-trend", stat.trend > 0 ? 'trend-up' : 'trend-down'])
                    }, [stat.trend > 0 ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* unref */.R1)(ArrowUpOutlined/* default */.A), {
                      key: 0
                    })) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* unref */.R1)(ArrowDownOutlined/* default */.A), {
                      key: 1
                    })), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, (0,vue_esm_bundler/* toDisplayString */.v_)(Math.abs(stat.trend)) + "%", 1 /* TEXT */), _cache[4] || (_cache[4] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                      "class": "trend-label"
                    }, "较昨日", -1 /* CACHED */))], 2 /* CLASS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)])])];
                  }),
                  _: 2 /* DYNAMIC */
                }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["class"])];
              }),
              _: 2 /* DYNAMIC */
            }, 1024 /* DYNAMIC_SLOTS */);
          }), 128 /* KEYED_FRAGMENT */))];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 在线客户端列表 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
        gutter: [20, 20],
        "class": "clients-section"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
            xs: 24
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                "class": "clients-card",
                title: "在线客户端",
                bordered: false
              }, {
                extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "link",
                    onClick: goToClients
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[5] || (_cache[5] = [(0,vue_esm_bundler/* createTextVNode */.eW)("查看全部", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
                    columns: clientColumns,
                    "data-source": recentClients.value,
                    pagination: false,
                    loading: loading.value,
                    "row-key": "id",
                    size: "middle"
                  }, {
                    bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref2) {
                      var column = _ref2.column,
                        record = _ref2.record;
                      return [column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_badge, {
                        key: 0,
                        status: record.status === 'online' ? 'success' : 'default',
                        text: record.status === 'online' ? '在线' : '离线'
                      }, null, 8 /* PROPS */, ["status", "text"])) : column.key === 'traffic' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_9, [(0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_10, "↑ " + (0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.trafficUp)), 1 /* TEXT */), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_11, "↓ " + (0,vue_esm_bundler/* toDisplayString */.v_)(formatBytes(record.trafficDown)), 1 /* TEXT */)])) : column.key === 'latency' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
                        key: 2,
                        color: getLatencyColor(record.latency)
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.latency) + "ms", 1 /* TEXT */)];
                        }),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["data-source", "loading"]), recentClients.value.length === 0 && !loading.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_empty, {
                    key: 0,
                    description: "暂无在线客户端"
                  })) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 网络流量图表 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
        gutter: [20, 20],
        "class": "chart-section"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
            xs: 24,
            lg: 16
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                "class": "chart-card",
                title: "流量趋势",
                bordered: false
              }, {
                extra: (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_group, {
                    value: trendPeriod.value,
                    "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                      return trendPeriod.value = $event;
                    }),
                    size: "small"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_button, {
                        value: "1h"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[6] || (_cache[6] = [(0,vue_esm_bundler/* createTextVNode */.eW)("1小时", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_button, {
                        value: "6h"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[7] || (_cache[7] = [(0,vue_esm_bundler/* createTextVNode */.eW)("6小时", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_radio_button, {
                        value: "24h"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[8] || (_cache[8] = [(0,vue_esm_bundler/* createTextVNode */.eW)("24小时", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["value"])];
                }),
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
                    ref_key: "trendChartRef",
                    ref: trendChartRef,
                    "class": "chart-container"
                  }, null, 512 /* NEED_PATCH */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
            xs: 24,
            lg: 8
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                "class": "chart-card",
                title: "节点分布",
                bordered: false
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
                    ref_key: "pieChartRef",
                    ref: pieChartRef,
                    "class": "chart-container"
                  }, null, 512 /* NEED_PATCH */)];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 1 /* STABLE */
          })];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 快捷入口 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
        gutter: [20, 20],
        "class": "quick-actions"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
            xs: 24
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                "class": "quick-card",
                title: "快捷操作",
                bordered: false
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
                    gutter: [16, 16]
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(true), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, null, (0,vue_esm_bundler/* renderList */.pI)(quickActions.value, function (action) {
                        return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_col, {
                          xs: 12,
                          sm: 8,
                          md: 4,
                          key: action.title
                        }, {
                          "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                            return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
                              "class": "quick-action-item",
                              onClick: function onClick($event) {
                                return handleQuickAction(action);
                              }
                            }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
                              "class": "action-icon",
                              style: (0,vue_esm_bundler/* normalizeStyle */.Tr)({
                                background: action.color + '1A'
                              })
                            }, [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)(action.icon), {
                              style: (0,vue_esm_bundler/* normalizeStyle */.Tr)({
                                color: action.color,
                                fontSize: '32px'
                              })
                            }, null, 8 /* PROPS */, ["style"]))], 4 /* STYLE */), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_13, (0,vue_esm_bundler/* toDisplayString */.v_)(action.title), 1 /* TEXT */)], 8 /* PROPS */, _hoisted_12)];
                          }),
                          _: 2 /* DYNAMIC */
                        }, 1024 /* DYNAMIC_SLOTS */);
                      }), 128 /* KEYED_FRAGMENT */))];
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
      }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 系统状态 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_row, {
        gutter: [20, 20],
        "class": "status-section"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_col, {
            xs: 24
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
                "class": "status-card",
                title: "系统状态",
                bordered: false
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
                    direction: "vertical",
                    size: 16,
                    style: {
                      "width": "100%"
                    }
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_14, [_cache[10] || (_cache[10] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "status-label"
                      }, "服务器状态", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                        color: "success"
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return _toConsumableArray(_cache[9] || (_cache[9] = [(0,vue_esm_bundler/* createTextVNode */.eW)("运行正常", -1 /* CACHED */)]));
                        }),
                        _: 1 /* STABLE */
                      })]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_15, [_cache[11] || (_cache[11] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "status-label"
                      }, "CPU 使用率", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_progress, {
                        percent: systemStatus.value.cpu,
                        "stroke-color": getStatusColor(systemStatus.value.cpu),
                        size: "small",
                        style: {
                          "width": "200px"
                        }
                      }, null, 8 /* PROPS */, ["percent", "stroke-color"])]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_16, [_cache[12] || (_cache[12] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "status-label"
                      }, "内存使用率", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_progress, {
                        percent: systemStatus.value.memory,
                        "stroke-color": getStatusColor(systemStatus.value.memory),
                        size: "small",
                        style: {
                          "width": "200px"
                        }
                      }, null, 8 /* PROPS */, ["percent", "stroke-color"])]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_17, [_cache[13] || (_cache[13] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", {
                        "class": "status-label"
                      }, "磁盘使用率", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_progress, {
                        percent: systemStatus.value.disk,
                        "stroke-color": getStatusColor(systemStatus.value.disk),
                        size: "small",
                        style: {
                          "width": "200px"
                        }
                      }, null, 8 /* PROPS */, ["percent", "stroke-color"])])];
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
      })]);
    };
  }
});
;// ./src/pages/Dashboard.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/Dashboard.vue?vue&type=style&index=0&id=7c768e9c&scoped=true&lang=css
var Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css = __webpack_require__(4866);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/Dashboard.vue?vue&type=style&index=0&id=7c768e9c&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const pages_Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css = (Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css/* default */.A && Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css/* default */.A.locals ? Dashboardvue_type_style_index_0_id_7c768e9c_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/Dashboard.vue?vue&type=style&index=0&id=7c768e9c&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/Dashboard.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(Dashboardvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-7c768e9c"]])

/* harmony default export */ const Dashboard = (__exports__);

/***/ }

}]);
//# sourceMappingURL=918.chunk.js.map