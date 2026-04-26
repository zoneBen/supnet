"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[792],{

/***/ 4561
(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/pinia/dist/pinia.mjs + 1 modules
var pinia = __webpack_require__(1774);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs + 1 modules
var vue_router = __webpack_require__(4965);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/DashboardOutlined.js + 1 modules
var DashboardOutlined = __webpack_require__(8423);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/UserOutlined.js + 1 modules
var UserOutlined = __webpack_require__(9309);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SettingOutlined.js + 1 modules
var SettingOutlined = __webpack_require__(3799);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/TeamOutlined.js + 1 modules
var TeamOutlined = __webpack_require__(8000);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/SafetyCertificateOutlined.js + 1 modules
var SafetyCertificateOutlined = __webpack_require__(7144);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/TagsOutlined.js + 1 modules
var TagsOutlined = __webpack_require__(2403);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/MenuUnfoldOutlined.js + 1 modules
var MenuUnfoldOutlined = __webpack_require__(246);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/BellOutlined.js + 1 modules
var BellOutlined = __webpack_require__(2593);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/layouts/LayoutContainer.vue?vue&type=script&setup=true&lang=js
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

var _hoisted_1 = {
  "class": "logo"
};
var _hoisted_2 = {
  href: "#",
  "class": "logo-link"
};
var _hoisted_3 = {
  key: 0,
  "class": "logo-text"
};
var _hoisted_4 = {
  key: 1,
  "class": "logo-icon"
};
var _hoisted_5 = {
  "class": "header-content"
};
var _hoisted_6 = {
  "class": "header-left"
};
var _hoisted_7 = {
  "class": "header-right"
};
var _hoisted_8 = {
  "class": "status-indicator"
};
var _hoisted_9 = {
  "class": "content-wrapper"
};
var _hoisted_10 = {
  "class": "footer-content"
};
var _hoisted_11 = {
  "class": "footer-info"
};



/* harmony default export */ const LayoutContainervue_type_script_setup_true_lang_js = ({
  __name: 'LayoutContainer',
  setup: function setup(__props) {
    var router = (0,vue_router/* useRouter */.rd)();
    var route = (0,vue_router/* useRoute */.lq)();
    var collapsed = (0,vue_esm_bundler/* ref */.KR)(false);
    var selectedKeys = (0,vue_esm_bundler/* ref */.KR)([route.path]);
    var notifications = (0,vue_esm_bundler/* ref */.KR)(0);
    var lastUpdateTime = (0,vue_esm_bundler/* ref */.KR)('');
    var isMobile = (0,vue_esm_bundler/* ref */.KR)(false);
    var handleSelect = function handleSelect(info) {
      selectedKeys.value = [info.key];
      var menuPath = info.key;
      if (menuPath) {
        router.push(menuPath);
      }
    };
    var toggleCollapse = function toggleCollapse() {
      collapsed.value = !collapsed.value;
    };
    var updateTime = function updateTime() {
      var now = new Date();
      lastUpdateTime.value = now.toLocaleString();
    };
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      updateTime();
      var timeInterval = setInterval(updateTime, 60000);
      var handleResize = function handleResize() {
        isMobile.value = window.innerWidth < 768;
      };
      handleResize();
      window.addEventListener('resize', handleResize);
      selectedKeys.value = [route.path];
      (0,vue_esm_bundler/* onUnmounted */.hi)(function () {
        clearInterval(timeInterval);
        window.removeEventListener('resize', handleResize);
      });
    });
    return function (_ctx, _cache) {
      var _component_a_menu_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-menu-item");
      var _component_a_menu = (0,vue_esm_bundler/* resolveComponent */.g2)("a-menu");
      var _component_a_layout_sider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-layout-sider");
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      var _component_a_badge = (0,vue_esm_bundler/* resolveComponent */.g2)("a-badge");
      var _component_a_layout_header = (0,vue_esm_bundler/* resolveComponent */.g2)("a-layout-header");
      var _component_a_layout_content = (0,vue_esm_bundler/* resolveComponent */.g2)("a-layout-content");
      var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
      var _component_a_layout_footer = (0,vue_esm_bundler/* resolveComponent */.g2)("a-layout-footer");
      var _component_a_layout = (0,vue_esm_bundler/* resolveComponent */.g2)("a-layout");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_layout, {
        "class": "admin-layout"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 侧边栏 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_layout_sider, {
            collapsed: collapsed.value,
            "onUpdate:collapsed": _cache[0] || (_cache[0] = function ($event) {
              return collapsed.value = $event;
            }),
            width: 240,
            breakpoint: isMobile.value ? 'xs' : false,
            "class": "admin-sidebar",
            trigger: null
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("a", _hoisted_2, [!collapsed.value ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_3, "SupNet 管理后台")) : ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_4, "SN"))])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu, {
                mode: "inline",
                theme: "dark",
                "selected-keys": selectedKeys.value,
                "class": "admin-menu",
                onSelect: handleSelect
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/dashboard",
                    path: "/dashboard"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(DashboardOutlined/* default */.A)))), _cache[1] || (_cache[1] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "概览", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/clients",
                    path: "/clients"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(UserOutlined/* default */.A)))), _cache[2] || (_cache[2] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "在线客户端", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/proxies",
                    path: "/proxies"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(SettingOutlined/* default */.A)))), _cache[3] || (_cache[3] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "代理管理", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/users",
                    path: "/users"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(TeamOutlined/* default */.A)))), _cache[4] || (_cache[4] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "用户管理", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/roles",
                    path: "/roles"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(SafetyCertificateOutlined/* default */.A)))), _cache[5] || (_cache[5] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "角色管理", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_menu_item, {
                    key: "/machine-aliases",
                    path: "/machine-aliases"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)((0,vue_esm_bundler/* resolveDynamicComponent */.$y)((0,vue_esm_bundler/* unref */.R1)(TagsOutlined/* default */.A)))), _cache[6] || (_cache[6] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "机器码别名", -1 /* CACHED */))];
                    }),
                    _: 1 /* STABLE */
                  })];
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["selected-keys"])];
            }),
            _: 1 /* STABLE */
          }, 8 /* PROPS */, ["collapsed", "breakpoint"]), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 主内容区 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_layout, {
            "class": "main-layout"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createCommentVNode */.Q3)(" 顶部导航栏 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_layout_header, {
                "class": "admin-header"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_6, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                    type: "text",
                    onClick: toggleCollapse,
                    "class": "sidebar-trigger",
                    icon: (0,vue_esm_bundler.h)((0,vue_esm_bundler/* unref */.R1)(MenuUnfoldOutlined/* default */.A))
                  }, null, 8 /* PROPS */, ["icon"])]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_7, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_badge, {
                    count: notifications.value,
                    "overflow-count": 99
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
                        type: "text",
                        "class": "header-icon",
                        icon: (0,vue_esm_bundler.h)((0,vue_esm_bundler/* unref */.R1)(BellOutlined/* default */.A))
                      }, null, 8 /* PROPS */, ["icon"])];
                    }),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["count"]), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_8, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_badge, {
                    status: "success",
                    text: "服务运行中"
                  })])])])];
                }),
                _: 1 /* STABLE */
              }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 页面内容 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_layout_content, {
                "class": "admin-content"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_9, [(0,vue_esm_bundler/* renderSlot */.RG)(_ctx.$slots, "default")])];
                }),
                _: 3 /* FORWARDED */
              }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 底部状态栏 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_layout_footer, {
                "class": "admin-footer"
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_10, [_cache[9] || (_cache[9] = (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "© 2024 SupNet", -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", _hoisted_11, [_cache[8] || (_cache[8] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 系统状态: ", -1 /* CACHED */)), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_tag, {
                    color: "success"
                  }, {
                    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                      return _toConsumableArray(_cache[7] || (_cache[7] = [(0,vue_esm_bundler/* createTextVNode */.eW)("运行正常", -1 /* CACHED */)]));
                    }),
                    _: 1 /* STABLE */
                  })]), (0,vue_esm_bundler/* createElementVNode */.Lk)("span", null, "最后更新: " + (0,vue_esm_bundler/* toDisplayString */.v_)(lastUpdateTime.value), 1 /* TEXT */)])];
                }),
                _: 1 /* STABLE */
              })];
            }),
            _: 3 /* FORWARDED */
          })];
        }),
        _: 3 /* FORWARDED */
      });
    };
  }
});
;// ./src/layouts/LayoutContainer.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/layouts/LayoutContainer.vue?vue&type=style&index=0&id=701167eb&scoped=true&lang=css
var LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css = __webpack_require__(8953);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/layouts/LayoutContainer.vue?vue&type=style&index=0&id=701167eb&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const layouts_LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css = (LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css/* default */.A && LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css/* default */.A.locals ? LayoutContainervue_type_style_index_0_id_701167eb_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/layouts/LayoutContainer.vue?vue&type=style&index=0&id=701167eb&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/layouts/LayoutContainer.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(LayoutContainervue_type_script_setup_true_lang_js, [['__scopeId',"data-v-701167eb"]])

/* harmony default export */ const LayoutContainer = (__exports__);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/layouts/MainLayout.vue?vue&type=script&setup=true&lang=js


/* harmony default export */ const MainLayoutvue_type_script_setup_true_lang_js = ({
  __name: 'MainLayout',
  setup: function setup(__props) {
    return function (_ctx, _cache) {
      var _component_router_view = (0,vue_esm_bundler/* resolveComponent */.g2)("router-view");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(LayoutContainer, null, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_router_view)];
        }),
        _: 1 /* STABLE */
      });
    };
  }
});
;// ./src/layouts/MainLayout.vue?vue&type=script&setup=true&lang=js
 
;// ./src/layouts/MainLayout.vue



const MainLayout_exports_ = MainLayoutvue_type_script_setup_true_lang_js;

/* harmony default export */ const MainLayout = (MainLayout_exports_);
;// ./src/router/index.js


var routes = [{
  path: '/',
  component: MainLayout,
  redirect: '/dashboard',
  children: [{
    path: 'dashboard',
    name: 'Dashboard',
    component: function component() {
      return Promise.all(/* import() */[__webpack_require__.e(685), __webpack_require__.e(983)]).then(__webpack_require__.bind(__webpack_require__, 8983));
    }
  }, {
    path: 'clients',
    name: 'Clients',
    component: function component() {
      return Promise.all(/* import() */[__webpack_require__.e(580), __webpack_require__.e(921)]).then(__webpack_require__.bind(__webpack_require__, 8921));
    }
  }, {
    path: 'proxies',
    name: 'Proxies',
    component: function component() {
      return __webpack_require__.e(/* import() */ 611).then(__webpack_require__.bind(__webpack_require__, 6611));
    }
  }, {
    path: 'users',
    name: 'Users',
    component: function component() {
      return __webpack_require__.e(/* import() */ 415).then(__webpack_require__.bind(__webpack_require__, 2415));
    }
  }, {
    path: 'roles',
    name: 'Roles',
    component: function component() {
      return __webpack_require__.e(/* import() */ 515).then(__webpack_require__.bind(__webpack_require__, 5515));
    }
  }, {
    path: 'machine-aliases',
    name: 'MachineAliases',
    component: function component() {
      return __webpack_require__.e(/* import() */ 164).then(__webpack_require__.bind(__webpack_require__, 3164));
    }
  }]
}, {
  path: '/404',
  name: 'NotFound',
  component: function component() {
    return __webpack_require__.e(/* import() */ 135).then(__webpack_require__.bind(__webpack_require__, 4135));
  }
}, {
  path: '/:pathMatch(.*)*',
  redirect: '/404'
}];
var router = (0,vue_router/* createRouter */.aE)({
  history: (0,vue_router/* createWebHistory */.LA)('/static/'),
  routes: routes
});
/* harmony default export */ const src_router = (router);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/index.js + 958 modules
var es = __webpack_require__(6354);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/dist/reset.css
var dist_reset = __webpack_require__(8440);
// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/theme/index.js + 5 modules
var theme = __webpack_require__(3659);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/App.vue?vue&type=script&setup=true&lang=js

var Appvue_type_script_setup_true_lang_js_hoisted_1 = {
  id: "app"
};


/* harmony default export */ const Appvue_type_script_setup_true_lang_js = ({
  __name: 'App',
  setup: function setup(__props) {
    return function (_ctx, _cache) {
      var _component_router_view = (0,vue_esm_bundler/* resolveComponent */.g2)("router-view");
      var _component_a_config_provider = (0,vue_esm_bundler/* resolveComponent */.g2)("a-config-provider");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_config_provider, {
        theme: {
          algorithm: (0,vue_esm_bundler/* unref */.R1)(theme/* default */.A).defaultAlgorithm,
          token: {
            colorPrimary: '#1890FF',
            borderRadius: 8,
            fontSize: 14
          }
        }
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", Appvue_type_script_setup_true_lang_js_hoisted_1, [(0,vue_esm_bundler/* createVNode */.bF)(_component_router_view)])];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["theme"]);
    };
  }
});
;// ./src/App.vue?vue&type=script&setup=true&lang=js
 
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/App.vue?vue&type=style&index=0&id=519a092d&scoped=true&lang=css
var Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css = __webpack_require__(3171);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/App.vue?vue&type=style&index=0&id=519a092d&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options = {};

Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options.styleTagTransform = (styleTagTransform_default());
Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options.setAttributes = (setAttributesWithoutAttributes_default());

      Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options.insert = insertBySelector_default().bind(null, "head");
    
Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options.domAPI = (styleDomAPI_default());
Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options.insertStyleElement = (insertStyleElement_default());

var Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_update = injectStylesIntoStyleTag_default()(Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css/* default */.A, Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css_options);




       /* harmony default export */ const dist_ruleSet_1_rules_9_use_0_src_Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css = (Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css/* default */.A && Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css/* default */.A.locals ? Appvue_type_style_index_0_id_519a092d_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/App.vue?vue&type=style&index=0&id=519a092d&scoped=true&lang=css

;// ./src/App.vue



;


const App_exports_ = /*#__PURE__*/(0,exportHelper/* default */.A)(Appvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-519a092d"]])

/* harmony default export */ const App = (App_exports_);
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./src/assets/styles/global.css
var global = __webpack_require__(2333);
;// ./src/assets/styles/global.css

      
      
      
      
      
      
      
      
      

var global_options = {};

global_options.styleTagTransform = (styleTagTransform_default());
global_options.setAttributes = (setAttributesWithoutAttributes_default());

      global_options.insert = insertBySelector_default().bind(null, "head");
    
global_options.domAPI = (styleDomAPI_default());
global_options.insertStyleElement = (insertStyleElement_default());

var global_update = injectStylesIntoStyleTag_default()(global/* default */.A, global_options);




       /* harmony default export */ const styles_global = (global/* default */.A && global/* default */.A.locals ? global/* default */.A.locals : undefined);

;// ./src/main.js







var app = (0,vue_esm_bundler/* createApp */.Ef)(App);
app.use((0,pinia/* createPinia */.Ey)());
app.use(src_router);
app.use(es/* default */.Ay);
app.mount('#app');

/***/ },

/***/ 3171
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
#app[data-v-519a092d] {
  width: 100%;
  height: 100vh;
}
`, "",{"version":3,"sources":["webpack://./src/App.vue"],"names":[],"mappings":";AAuBA;EACE,WAAW;EACX,aAAa;AACf","sourcesContent":["<template>\n  <a-config-provider\n    :theme=\"{\n      algorithm: theme.defaultAlgorithm,\n      token: {\n        colorPrimary: '#1890FF',\n        borderRadius: 8,\n        fontSize: 14\n      }\n    }\"\n  >\n    <div id=\"app\">\n      <router-view />\n    </div>\n  </a-config-provider>\n</template>\n\n<script setup>\nimport { ref, computed } from 'vue';\nimport { theme } from 'ant-design-vue';\n</script>\n\n<style scoped>\n#app {\n  width: 100%;\n  height: 100vh;\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 8953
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
.admin-layout[data-v-701167eb] {
  height: 100vh;
  width: 100vw;
  display: flex;
  overflow: hidden;
}
.admin-sidebar {
&[data-v-701167eb] {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  flex: 0 0 auto;
  }
.ant-layout-sider-children[data-v-701167eb] {
    display: flex;
    flex-direction: column;
    height: 100%;
}
}
.logo {
&[data-v-701167eb] {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0 20px;
  }
.logo-link {
&[data-v-701167eb] {
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    }
.logo-text[data-v-701167eb] {
      background: linear-gradient(135deg, #ffffff 0%, #93c5fd 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
}
.logo-icon[data-v-701167eb] {
      font-size: 24px;
      font-weight: 700;
      background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
}
}
}
.admin-menu {
&[data-v-701167eb] {
  flex: 1;
  border-right: none;
  overflow-y: auto;
  background: transparent;
  }
.ant-menu-item {
&[data-v-701167eb] {
    margin: 4px 8px;
    border-radius: 8px;
    color: rgba(255, 255, 255, 0.6);
    border: 1px solid transparent;
    }
&[data-v-701167eb]:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.1);
}
&.ant-menu-item-selected[data-v-701167eb] {
      background: linear-gradient(135deg, rgba(85, 121, 245, 0.2) 0%, rgba(61, 91, 224, 0.1) 100%);
      border-color: #1890ff;
      color: #60a5fa;
      font-weight: 500;
}
}
}
.main-layout[data-v-701167eb] {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
  overflow: hidden;
}
.admin-header[data-v-701167eb] {
  background: #fff;
  height: 64px;
  padding: 0 24px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}
.header-content[data-v-701167eb] {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header-left[data-v-701167eb],
.header-right[data-v-701167eb] {
  display: flex;
  align-items: center;
  gap: 20px;
}
.header-icon {
&[data-v-701167eb] {
  color: rgba(0, 0, 0, 0.65);
  font-size: 18px;
  border-radius: 8px;
  transition: all 0.3s;
  }
&[data-v-701167eb]:hover {
    color: #1890ff;
    background: rgba(0, 0, 0, 0.04);
}
}
.admin-content[data-v-701167eb] {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f0f2f5;
  padding: 0;
}
.content-wrapper[data-v-701167eb] {
  width: 100%;
  min-height: 100%;
  padding: 24px;
}
.admin-footer[data-v-701167eb] {
  background: #fff;
  height: 48px;
  padding: 0 24px;
  box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  flex-shrink: 0;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}
.footer-content {
&[data-v-701167eb] {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  }
.footer-info[data-v-701167eb] {
    display: flex;
    align-items: center;
    gap: 8px;
}
}
.sidebar-trigger {
&[data-v-701167eb] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: rgba(0, 0, 0, 0.65);
  border-radius: 8px;
  transition: all 0.3s;
  }
&[data-v-701167eb]:hover {
    color: #1890ff;
    background: rgba(0, 0, 0, 0.04);
}
}
.status-indicator[data-v-701167eb] {
  display: flex;
  align-items: center;
  color: rgba(0, 0, 0, 0.65);
}
`, "",{"version":3,"sources":["webpack://./src/layouts/LayoutContainer.vue","<no source>"],"names":[],"mappings":";AA+JA;EACE,aAAa;EACb,YAAY;EACZ,aAAa;EACb,gBAAgB;AAClB;AAEA;ACtKA;EDuKE,6DAA6D;EAC7D,gDAAgD;EAChD,cAAA;EA7JA;AA+JA;IACE,aAAa;IACb,sBAAsB;IACtB,YAAY;AACd;AACF;AAEA;AClLA;EDmLE,YAAY;EACZ,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,qCAAqC;EACrC,iDAAiD;EACjD,eAAA;EA7JA;AA+JA;AC3LF;ID4LI,WAAW;IACX,eAAe;IACf,gBAAgB;IAChB,qBAAqB;IACrB,aAAa;IACb,mBAAmB;IACnB,uBAAuB;IACvB,SAAA;IA5JA;AA8JA;MACE,6DAA6D;MAC7D,6BAA6B;MAC7B,oCAAoC;MACpC,qBAAqB;AACvB;AAEA;MACE,eAAe;MACf,gBAAgB;MAChB,6DAA6D;MAC7D,6BAA6B;MAC7B,oCAAoC;AACtC;AACF;AACF;AAEA;ACtNA;EDuNE,OAAO;EACP,kBAAkB;EAClB,gBAAgB;EAChB,uBAAA;EA7JA;AA+JA;AC5NF;ID6NI,eAAe;IACf,kBAAkB;IAClB,+BAA+B;IAC/B,6BAAA;IA5JA;AA8JA;MACE,WAAW;MACX,qCAAqC;MACrC,sCAAsC;AACxC;AAEA;MACE,4FAA4F;MAC5F,qBAAqB;MACrB,cAAc;MACd,gBAAgB;AAClB;AACF;AACF;AAEA;EACE,OAAO;EACP,aAAa;EACb,sBAAsB;EACtB,YAAY;EACZ,aAAa;EACb,gBAAgB;AAClB;AAEA;EACE,gBAAgB;EAChB,YAAY;EACZ,eAAe;EACf,yCAAyC;EACzC,aAAa;EACb,mBAAmB;EACnB,cAAc;EACd,4CAA4C;AAC9C;AAEA;EACE,WAAW;EACX,YAAY;EACZ,aAAa;EACb,mBAAmB;EACnB,8BAA8B;AAChC;AAEA;;EAEE,aAAa;EACb,mBAAmB;EACnB,SAAS;AACX;AAEA;ACpRA;EDqRE,0BAA0B;EAC1B,eAAe;EACf,kBAAkB;EAClB,oBAAA;EAjKA;AAmKA;IACE,cAAc;IACd,+BAA+B;AACjC;AACF;AAEA;EACE,OAAO;EACP,gBAAgB;EAChB,kBAAkB;EAClB,mBAAmB;EACnB,UAAU;AACZ;AAEA;EACE,WAAW;EACX,gBAAgB;EAChB,aAAa;AACf;AAEA;EACE,gBAAgB;EAChB,YAAY;EACZ,eAAe;EACf,0CAA0C;EAC1C,aAAa;EACb,mBAAmB;EACnB,cAAc;EACd,yCAAyC;AAC3C;AAEA;ACzTA;ED0TE,WAAW;EACX,YAAY;EACZ,aAAa;EACb,mBAAmB;EACnB,8BAA8B;EAC9B,eAAe;EACf,0BAAA;EApKA;AAsKA;IACE,aAAa;IACb,mBAAmB;IACnB,QAAQ;AACV;AACF;AAEA;ACzUA;ED0UE,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,WAAW;EACX,YAAY;EACZ,0BAA0B;EAC1B,kBAAkB;EAClB,oBAAA;EApKA;AAsKA;IACE,cAAc;IACd,+BAA+B;AACjC;AACF;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,0BAA0B;AAC5B","sourcesContent":["<template>\n  <a-layout class=\"admin-layout\">\n    <!-- 侧边栏 -->\n    <a-layout-sider\n      v-model:collapsed=\"collapsed\"\n      :width=\"240\"\n      :breakpoint=\"isMobile ? 'xs' : false\"\n      class=\"admin-sidebar\"\n      :trigger=\"null\"\n    >\n      <div class=\"logo\">\n        <a href=\"#\" class=\"logo-link\">\n          <span class=\"logo-text\" v-if=\"!collapsed\">SupNet 管理后台</span>\n          <span class=\"logo-icon\" v-else>SN</span>\n        </a>\n      </div>\n\n      <a-menu\n        mode=\"inline\"\n        theme=\"dark\"\n        :selected-keys=\"selectedKeys\"\n        class=\"admin-menu\"\n        @select=\"handleSelect\"\n      >\n        <a-menu-item key=\"/dashboard\" path=\"/dashboard\">\n          <component :is=\"DashboardOutlined\" />\n          <span>概览</span>\n        </a-menu-item>\n        <a-menu-item key=\"/clients\" path=\"/clients\">\n          <component :is=\"UserOutlined\" />\n          <span>在线客户端</span>\n        </a-menu-item>\n        <a-menu-item key=\"/proxies\" path=\"/proxies\">\n          <component :is=\"SettingOutlined\" />\n          <span>代理管理</span>\n        </a-menu-item>\n        <a-menu-item key=\"/users\" path=\"/users\">\n          <component :is=\"TeamOutlined\" />\n          <span>用户管理</span>\n        </a-menu-item>\n        <a-menu-item key=\"/roles\" path=\"/roles\">\n          <component :is=\"SafetyCertificateOutlined\" />\n          <span>角色管理</span>\n        </a-menu-item>\n        <a-menu-item key=\"/machine-aliases\" path=\"/machine-aliases\">\n          <component :is=\"TagsOutlined\" />\n          <span>机器码别名</span>\n        </a-menu-item>\n      </a-menu>\n    </a-layout-sider>\n\n    <!-- 主内容区 -->\n    <a-layout class=\"main-layout\">\n      <!-- 顶部导航栏 -->\n      <a-layout-header class=\"admin-header\">\n        <div class=\"header-content\">\n          <div class=\"header-left\">\n            <a-button\n              type=\"text\"\n              @click=\"toggleCollapse\"\n              class=\"sidebar-trigger\"\n              :icon=\"h(MenuUnfoldOutlined)\"\n            />\n          </div>\n\n          <div class=\"header-right\">\n            <a-badge :count=\"notifications\" :overflow-count=\"99\">\n              <a-button type=\"text\" class=\"header-icon\" :icon=\"h(BellOutlined)\" />\n            </a-badge>\n\n            <span class=\"status-indicator\">\n              <a-badge status=\"success\" text=\"服务运行中\" />\n            </span>\n          </div>\n        </div>\n      </a-layout-header>\n\n      <!-- 页面内容 -->\n      <a-layout-content class=\"admin-content\">\n        <div class=\"content-wrapper\">\n          <slot></slot>\n        </div>\n      </a-layout-content>\n\n      <!-- 底部状态栏 -->\n      <a-layout-footer class=\"admin-footer\">\n        <div class=\"footer-content\">\n          <span>© 2024 SupNet</span>\n          <span class=\"footer-info\">\n            系统状态: <a-tag color=\"success\">运行正常</a-tag>\n          </span>\n          <span>最后更新: {{ lastUpdateTime }}</span>\n        </div>\n      </a-layout-footer>\n    </a-layout>\n  </a-layout>\n</template>\n\n<script setup>\nimport { ref, h, onMounted, onUnmounted } from 'vue';\nimport { useRouter, useRoute } from 'vue-router';\nimport {\n  MenuFoldOutlined,\n  MenuUnfoldOutlined,\n  DashboardOutlined,\n  UserOutlined,\n  SettingOutlined,\n  BellOutlined,\n  TeamOutlined,\n  SafetyCertificateOutlined,\n  TagsOutlined\n} from '@ant-design/icons-vue';\n\nconst router = useRouter();\nconst route = useRoute();\n\nconst collapsed = ref(false);\nconst selectedKeys = ref([route.path]);\nconst notifications = ref(0);\nconst lastUpdateTime = ref('');\nconst isMobile = ref(false);\n\nconst handleSelect = (info) => {\n  selectedKeys.value = [info.key];\n  const menuPath = info.key;\n  if (menuPath) {\n    router.push(menuPath);\n  }\n};\n\nconst toggleCollapse = () => {\n  collapsed.value = !collapsed.value;\n};\n\nconst updateTime = () => {\n  const now = new Date();\n  lastUpdateTime.value = now.toLocaleString();\n};\n\nonMounted(() => {\n  updateTime();\n  const timeInterval = setInterval(updateTime, 60000);\n\n  const handleResize = () => {\n    isMobile.value = window.innerWidth < 768;\n  };\n  handleResize();\n  window.addEventListener('resize', handleResize);\n\n  selectedKeys.value = [route.path];\n\n  onUnmounted(() => {\n    clearInterval(timeInterval);\n    window.removeEventListener('resize', handleResize);\n  });\n});\n</script>\n\n<style scoped>\n.admin-layout {\n  height: 100vh;\n  width: 100vw;\n  display: flex;\n  overflow: hidden;\n}\n\n.admin-sidebar {\n  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);\n  border-right: 1px solid rgba(255, 255, 255, 0.1);\n  flex: 0 0 auto;\n\n  .ant-layout-sider-children {\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n  }\n}\n\n.logo {\n  height: 64px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(255, 255, 255, 0.05);\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  padding: 0 20px;\n\n  .logo-link {\n    color: #fff;\n    font-size: 18px;\n    font-weight: 600;\n    text-decoration: none;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    gap: 12px;\n\n    .logo-text {\n      background: linear-gradient(135deg, #ffffff 0%, #93c5fd 100%);\n      -webkit-background-clip: text;\n      -webkit-text-fill-color: transparent;\n      background-clip: text;\n    }\n\n    .logo-icon {\n      font-size: 24px;\n      font-weight: 700;\n      background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);\n      -webkit-background-clip: text;\n      -webkit-text-fill-color: transparent;\n    }\n  }\n}\n\n.admin-menu {\n  flex: 1;\n  border-right: none;\n  overflow-y: auto;\n  background: transparent;\n\n  .ant-menu-item {\n    margin: 4px 8px;\n    border-radius: 8px;\n    color: rgba(255, 255, 255, 0.6);\n    border: 1px solid transparent;\n\n    &:hover {\n      color: #fff;\n      background: rgba(255, 255, 255, 0.08);\n      border-color: rgba(255, 255, 255, 0.1);\n    }\n\n    &.ant-menu-item-selected {\n      background: linear-gradient(135deg, rgba(85, 121, 245, 0.2) 0%, rgba(61, 91, 224, 0.1) 100%);\n      border-color: #1890ff;\n      color: #60a5fa;\n      font-weight: 500;\n    }\n  }\n}\n\n.main-layout {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  height: 100vh;\n  overflow: hidden;\n}\n\n.admin-header {\n  background: #fff;\n  height: 64px;\n  padding: 0 24px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n}\n\n.header-content {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.header-left,\n.header-right {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n\n.header-icon {\n  color: rgba(0, 0, 0, 0.65);\n  font-size: 18px;\n  border-radius: 8px;\n  transition: all 0.3s;\n\n  &:hover {\n    color: #1890ff;\n    background: rgba(0, 0, 0, 0.04);\n  }\n}\n\n.admin-content {\n  flex: 1;\n  overflow-y: auto;\n  overflow-x: hidden;\n  background: #f0f2f5;\n  padding: 0;\n}\n\n.content-wrapper {\n  width: 100%;\n  min-height: 100%;\n  padding: 24px;\n}\n\n.admin-footer {\n  background: #fff;\n  height: 48px;\n  padding: 0 24px;\n  box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.06);\n  display: flex;\n  align-items: center;\n  flex-shrink: 0;\n  border-top: 1px solid rgba(0, 0, 0, 0.06);\n}\n\n.footer-content {\n  width: 100%;\n  height: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  font-size: 12px;\n  color: rgba(0, 0, 0, 0.45);\n\n  .footer-info {\n    display: flex;\n    align-items: center;\n    gap: 8px;\n  }\n}\n\n.sidebar-trigger {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n  color: rgba(0, 0, 0, 0.65);\n  border-radius: 8px;\n  transition: all 0.3s;\n\n  &:hover {\n    color: #1890ff;\n    background: rgba(0, 0, 0, 0.04);\n  }\n}\n\n.status-indicator {\n  display: flex;\n  align-items: center;\n  color: rgba(0, 0, 0, 0.65);\n}\n</style>\n",null],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 2333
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
___CSS_LOADER_EXPORT___.push([module.id, `:root {
  --primary-50: #e6f7ff;
  --primary-100: #bae7ff;
  --primary-200: #91d5ff;
  --primary-300: #69c0ff;
  --primary-400: #40a9ff;
  --primary-500: #1890ff;
  --primary-600: #096dd9;
  --primary-700: #0050b3;
  --primary-800: #003a8c;
  --primary-900: #002766;

  --success-500: #52c41a;
  --warning-500: #faad14;
  --error-500: #f5222d;
  --info-500: #1890ff;

  --gray-50: #fafafa;
  --gray-100: #f5f5f5;
  --gray-200: #f0f0f0;
  --gray-300: #d9d9d9;
  --gray-400: #bfbfbf;
  --gray-500: #8c8c8c;
  --gray-600: #595959;
  --gray-700: #434343;
  --gray-800: #262626;
  --gray-900: #1f1f1f;

  --bg-primary: #f0f2f5;
  --bg-secondary: #ffffff;
  --bg-tertiary: #fafafa;

  --text-primary: #262626;
  --text-secondary: #595959;
  --text-tertiary: #8c8c8c;
  --text-white: #ffffff;

  --border-light: #d9d9d9;
  --border-medium: #bfbfbf;
  --border-dark: #8c8c8c;

  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;

  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;

  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 200ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);

  --gradient-primary: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);
  --gradient-success: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);
  --gradient-warning: linear-gradient(135deg, #faad14 0%, #d48806 100%);
  --gradient-error: linear-gradient(135deg, #f5222d 0%, #cf1322 100%);
}

* {
  box-sizing: border-box;
}

html, body {
  height: 100%;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-primary);
  background-color: var(--bg-primary);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border-medium);
  border-radius: var(--radius-md);
  transition: background var(--transition-normal);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--border-dark);
}

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.flex {
  display: flex;
}

.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

.flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.flex-col {
  display: flex;
  flex-direction: column;
}

.gap-sm {
  gap: var(--spacing-sm);
}

.gap-md {
  gap: var(--spacing-md);
}

.gap-lg {
  gap: var(--spacing-lg);
}

.p-sm {
  padding: var(--spacing-sm);
}

.p-md {
  padding: var(--spacing-md);
}

.p-lg {
  padding: var(--spacing-lg);
}

.text-gradient-primary {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
`, "",{"version":3,"sources":["webpack://./src/assets/styles/global.css"],"names":[],"mappings":"AAAA;EACE,qBAAqB;EACrB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;EACtB,sBAAsB;;EAEtB,sBAAsB;EACtB,sBAAsB;EACtB,oBAAoB;EACpB,mBAAmB;;EAEnB,kBAAkB;EAClB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;EACnB,mBAAmB;;EAEnB,qBAAqB;EACrB,uBAAuB;EACvB,sBAAsB;;EAEtB,uBAAuB;EACvB,yBAAyB;EACzB,wBAAwB;EACxB,qBAAqB;;EAErB,uBAAuB;EACvB,wBAAwB;EACxB,sBAAsB;;EAEtB,0CAA0C;EAC1C,wEAAwE;EACxE,yEAAyE;EACzE,0EAA0E;;EAE1E,gBAAgB;EAChB,gBAAgB;EAChB,iBAAiB;EACjB,iBAAiB;;EAEjB,iBAAiB;EACjB,iBAAiB;EACjB,kBAAkB;EAClB,kBAAkB;EAClB,kBAAkB;;EAElB,qDAAqD;EACrD,uDAAuD;EACvD,qDAAqD;;EAErD,qEAAqE;EACrE,qEAAqE;EACrE,qEAAqE;EACrE,mEAAmE;AACrE;;AAEA;EACE,sBAAsB;AACxB;;AAEA;EACE,YAAY;EACZ,wGAAwG;EACxG,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,mCAAmC;EACnC,mCAAmC;EACnC,kCAAkC;AACpC;;AAEA;EACE,UAAU;EACV,WAAW;AACb;;AAEA;EACE,uBAAuB;AACzB;;AAEA;EACE,gCAAgC;EAChC,+BAA+B;EAC/B,+CAA+C;AACjD;;AAEA;EACE,8BAA8B;AAChC;;AAEA;EACE,kBAAkB;AACpB;;AAEA;EACE,iBAAiB;AACnB;;AAEA;EACE,gBAAgB;EAChB,uBAAuB;EACvB,mBAAmB;AACrB;;AAEA;EACE,aAAa;AACf;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,uBAAuB;AACzB;;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,8BAA8B;AAChC;;AAEA;EACE,aAAa;EACb,sBAAsB;AACxB;;AAEA;EACE,sBAAsB;AACxB;;AAEA;EACE,sBAAsB;AACxB;;AAEA;EACE,sBAAsB;AACxB;;AAEA;EACE,0BAA0B;AAC5B;;AAEA;EACE,0BAA0B;AAC5B;;AAEA;EACE,0BAA0B;AAC5B;;AAEA;EACE,mCAAmC;EACnC,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB","sourcesContent":[":root {\n  --primary-50: #e6f7ff;\n  --primary-100: #bae7ff;\n  --primary-200: #91d5ff;\n  --primary-300: #69c0ff;\n  --primary-400: #40a9ff;\n  --primary-500: #1890ff;\n  --primary-600: #096dd9;\n  --primary-700: #0050b3;\n  --primary-800: #003a8c;\n  --primary-900: #002766;\n\n  --success-500: #52c41a;\n  --warning-500: #faad14;\n  --error-500: #f5222d;\n  --info-500: #1890ff;\n\n  --gray-50: #fafafa;\n  --gray-100: #f5f5f5;\n  --gray-200: #f0f0f0;\n  --gray-300: #d9d9d9;\n  --gray-400: #bfbfbf;\n  --gray-500: #8c8c8c;\n  --gray-600: #595959;\n  --gray-700: #434343;\n  --gray-800: #262626;\n  --gray-900: #1f1f1f;\n\n  --bg-primary: #f0f2f5;\n  --bg-secondary: #ffffff;\n  --bg-tertiary: #fafafa;\n\n  --text-primary: #262626;\n  --text-secondary: #595959;\n  --text-tertiary: #8c8c8c;\n  --text-white: #ffffff;\n\n  --border-light: #d9d9d9;\n  --border-medium: #bfbfbf;\n  --border-dark: #8c8c8c;\n\n  --shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);\n  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);\n  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.05);\n  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05);\n\n  --radius-sm: 4px;\n  --radius-md: 8px;\n  --radius-lg: 12px;\n  --radius-xl: 16px;\n\n  --spacing-xs: 4px;\n  --spacing-sm: 8px;\n  --spacing-md: 16px;\n  --spacing-lg: 24px;\n  --spacing-xl: 32px;\n\n  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);\n  --transition-normal: 200ms cubic-bezier(0.4, 0, 0.2, 1);\n  --transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);\n\n  --gradient-primary: linear-gradient(135deg, #1890ff 0%, #096dd9 100%);\n  --gradient-success: linear-gradient(135deg, #52c41a 0%, #389e0d 100%);\n  --gradient-warning: linear-gradient(135deg, #faad14 0%, #d48806 100%);\n  --gradient-error: linear-gradient(135deg, #f5222d 0%, #cf1322 100%);\n}\n\n* {\n  box-sizing: border-box;\n}\n\nhtml, body {\n  height: 100%;\n  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--text-primary);\n  background-color: var(--bg-primary);\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n\n::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n::-webkit-scrollbar-thumb {\n  background: var(--border-medium);\n  border-radius: var(--radius-md);\n  transition: background var(--transition-normal);\n}\n\n::-webkit-scrollbar-thumb:hover {\n  background: var(--border-dark);\n}\n\n.text-center {\n  text-align: center;\n}\n\n.text-right {\n  text-align: right;\n}\n\n.text-ellipsis {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.flex {\n  display: flex;\n}\n\n.flex-center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.flex-between {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.flex-col {\n  display: flex;\n  flex-direction: column;\n}\n\n.gap-sm {\n  gap: var(--spacing-sm);\n}\n\n.gap-md {\n  gap: var(--spacing-md);\n}\n\n.gap-lg {\n  gap: var(--spacing-lg);\n}\n\n.p-sm {\n  padding: var(--spacing-sm);\n}\n\n.p-md {\n  padding: var(--spacing-md);\n}\n\n.p-lg {\n  padding: var(--spacing-lg);\n}\n\n.text-gradient-primary {\n  background: var(--gradient-primary);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ }

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, [746], () => (__webpack_exec__(4561)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map