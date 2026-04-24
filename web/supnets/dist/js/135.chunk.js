"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[135],{

/***/ 1410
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
.error-page[data-v-3a1c049f] {
  width: 100%;
  min-height: calc(100vh - 48px - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
}
.error-content[data-v-3a1c049f] {
  display: flex;
  align-items: center;
  gap: 64px;
  max-width: 800px;
}
.error-icon[data-v-3a1c049f] {
  font-size: 200px;
  color: var(--primary-500);
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}
.error-info[data-v-3a1c049f] {
  flex: 1;
}
.error-code[data-v-3a1c049f] {
  font-size: 72px;
  font-weight: 800;
  margin: 0 0 8px;
  line-height: 1;
  background: linear-gradient(135deg, #5579f5 0%, #10b981 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.error-title[data-v-3a1c049f] {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 12px;
}
.error-description[data-v-3a1c049f] {
  font-size: 15px;
  color: var(--text-secondary);
  margin: 0 0 32px;
  line-height: 1.6;
}
.error-actions[data-v-3a1c049f] {
  display: flex;
  gap: 16px;
}
@media (max-width: 768px) {
.error-content[data-v-3a1c049f] {
    flex-direction: column;
    gap: 32px;
    text-align: center;
}
.error-icon[data-v-3a1c049f] {
    font-size: 120px;
}
.error-code[data-v-3a1c049f] {
    font-size: 56px;
}
.error-title[data-v-3a1c049f] {
    font-size: 20px;
}
.error-actions[data-v-3a1c049f] {
    justify-content: center;
    flex-wrap: wrap;
}
}
`, "",{"version":3,"sources":["webpack://./src/pages/error/404.vue"],"names":[],"mappings":";AA6CA;EACE,WAAW;EACX,qCAAqC;EACrC,aAAa;EACb,mBAAmB;EACnB,uBAAuB;EACvB,kBAAkB;AACpB;AAEA;EACE,aAAa;EACb,mBAAmB;EACnB,SAAS;EACT,gBAAgB;AAClB;AAEA;EACE,gBAAgB;EAChB,yBAAyB;EACzB,cAAc;EACd,aAAa;EACb,mBAAmB;EACnB,uBAAuB;AACzB;AAEA;EACE,OAAO;AACT;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,eAAe;EACf,cAAc;EACd,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,gBAAgB;AAClB;AAEA;EACE,eAAe;EACf,4BAA4B;EAC5B,gBAAgB;EAChB,gBAAgB;AAClB;AAEA;EACE,aAAa;EACb,SAAS;AACX;AAEA;AACE;IACE,sBAAsB;IACtB,SAAS;IACT,kBAAkB;AACpB;AAEA;IACE,gBAAgB;AAClB;AAEA;IACE,eAAe;AACjB;AAEA;IACE,eAAe;AACjB;AAEA;IACE,uBAAuB;IACvB,eAAe;AACjB;AACF","sourcesContent":["<template>\n  <div class=\"error-page\">\n    <div class=\"error-content\">\n      <div class=\"error-icon\">\n        <ExclamationCircleOutlined />\n      </div>\n      <div class=\"error-info\">\n        <h1 class=\"error-code\">404</h1>\n        <h2 class=\"error-title\">页面不存在</h2>\n        <p class=\"error-description\">抱歉，您访问的页面不存在或已被移动。</p>\n        <div class=\"error-actions\">\n          <a-button type=\"primary\" size=\"large\" @click=\"goHome\">\n            <template #icon><HomeOutlined /></template>\n            返回首页\n          </a-button>\n          <a-button size=\"large\" @click=\"goBack\">\n            <template #icon><ArrowLeftOutlined /></template>\n            返回上页\n          </a-button>\n        </div>\n      </div>\n    </div>\n  </div>\n</template>\n\n<script setup>\nimport { useRouter } from 'vue-router';\nimport { ExclamationCircleOutlined, HomeOutlined, ArrowLeftOutlined } from '@ant-design/icons-vue';\n\nconst router = useRouter();\n\nconst goHome = () => {\n  router.push('/');\n};\n\nconst goBack = () => {\n  if (window.history.length > 1) {\n    router.go(-1);\n  } else {\n    router.push('/');\n  }\n};\n</script>\n\n<style scoped>\n.error-page {\n  width: 100%;\n  min-height: calc(100vh - 48px - 64px);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 24px;\n}\n\n.error-content {\n  display: flex;\n  align-items: center;\n  gap: 64px;\n  max-width: 800px;\n}\n\n.error-icon {\n  font-size: 200px;\n  color: var(--primary-500);\n  line-height: 1;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.error-info {\n  flex: 1;\n}\n\n.error-code {\n  font-size: 72px;\n  font-weight: 800;\n  margin: 0 0 8px;\n  line-height: 1;\n  background: linear-gradient(135deg, #5579f5 0%, #10b981 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.error-title {\n  font-size: 24px;\n  font-weight: 600;\n  color: var(--text-primary);\n  margin: 0 0 12px;\n}\n\n.error-description {\n  font-size: 15px;\n  color: var(--text-secondary);\n  margin: 0 0 32px;\n  line-height: 1.6;\n}\n\n.error-actions {\n  display: flex;\n  gap: 16px;\n}\n\n@media (max-width: 768px) {\n  .error-content {\n    flex-direction: column;\n    gap: 32px;\n    text-align: center;\n  }\n\n  .error-icon {\n    font-size: 120px;\n  }\n\n  .error-code {\n    font-size: 56px;\n  }\n\n  .error-title {\n    font-size: 20px;\n  }\n\n  .error-actions {\n    justify-content: center;\n    flex-wrap: wrap;\n  }\n}\n</style>\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 4135
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ _404)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
// EXTERNAL MODULE: ./node_modules/vue-router/dist/vue-router.mjs + 1 modules
var vue_router = __webpack_require__(4965);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ExclamationCircleOutlined.js + 1 modules
var ExclamationCircleOutlined = __webpack_require__(8632);
;// ./node_modules/@ant-design/icons-svg/es/asn/HomeOutlined.js
// This icon file is generated automatically.
var HomeOutlined = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M946.5 505L560.1 118.8l-25.9-25.9a31.5 31.5 0 00-44.4 0L77.5 505a63.9 63.9 0 00-18.8 46c.4 35.2 29.7 63.3 64.9 63.3h42.5V940h691.8V614.3h43.4c17.1 0 33.2-6.7 45.3-18.8a63.6 63.6 0 0018.7-45.3c0-17-6.7-33.1-18.8-45.2zM568 868H456V664h112v204zm217.9-325.7V868H632V640c0-22.1-17.9-40-40-40H432c-22.1 0-40 17.9-40 40v228H238.1V542.3h-96l370-369.7 23.1 23.1L882 542.3h-96.1z" } }] }, "name": "home", "theme": "outlined" };
/* harmony default export */ const asn_HomeOutlined = (HomeOutlined);

// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/components/AntdIcon.js + 6 modules
var AntdIcon = __webpack_require__(2961);
;// ./node_modules/@ant-design/icons-vue/es/icons/HomeOutlined.js


function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? Object(arguments[i]) : {}; var ownKeys = Object.keys(source); if (typeof Object.getOwnPropertySymbols === 'function') { ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function (sym) { return Object.getOwnPropertyDescriptor(source, sym).enumerable; })); } ownKeys.forEach(function (key) { _defineProperty(target, key, source[key]); }); } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

// GENERATE BY ./scripts/generate.ts
// DON NOT EDIT IT MANUALLY



var HomeOutlined_HomeOutlined = function HomeOutlined(props, context) {
  var p = _objectSpread({}, props, context.attrs);

  return (0,vue_esm_bundler/* createVNode */.bF)(AntdIcon/* default */.A, _objectSpread({}, p, {
    "icon": asn_HomeOutlined
  }), null);
};

HomeOutlined_HomeOutlined.displayName = 'HomeOutlined';
HomeOutlined_HomeOutlined.inheritAttrs = false;
/* harmony default export */ const icons_HomeOutlined = (HomeOutlined_HomeOutlined);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ArrowLeftOutlined.js + 1 modules
var ArrowLeftOutlined = __webpack_require__(6582);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/error/404.vue?vue&type=script&setup=true&lang=js

var _hoisted_1 = {
  "class": "error-page"
};
var _hoisted_2 = {
  "class": "error-content"
};
var _hoisted_3 = {
  "class": "error-icon"
};
var _hoisted_4 = {
  "class": "error-info"
};
var _hoisted_5 = {
  "class": "error-actions"
};


/* harmony default export */ const _404vue_type_script_setup_true_lang_js = ({
  __name: '404',
  setup: function setup(__props) {
    var router = (0,vue_router/* useRouter */.rd)();
    var goHome = function goHome() {
      router.push('/');
    };
    var goBack = function goBack() {
      if (window.history.length > 1) {
        router.go(-1);
      } else {
        router.push('/');
      }
    };
    return function (_ctx, _cache) {
      var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
      return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ExclamationCircleOutlined/* default */.A))]), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [_cache[2] || (_cache[2] = (0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
        "class": "error-code"
      }, "404", -1 /* CACHED */)), _cache[3] || (_cache[3] = (0,vue_esm_bundler/* createElementVNode */.Lk)("h2", {
        "class": "error-title"
      }, "页面不存在", -1 /* CACHED */)), _cache[4] || (_cache[4] = (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
        "class": "error-description"
      }, "抱歉，您访问的页面不存在或已被移动。", -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_5, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        type: "primary",
        size: "large",
        onClick: goHome
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(icons_HomeOutlined))];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[0] || (_cache[0] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 返回首页 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        size: "large",
        onClick: goBack
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)((0,vue_esm_bundler/* unref */.R1)(ArrowLeftOutlined/* default */.A))];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[1] || (_cache[1] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 返回上页 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      })])])])]);
    };
  }
});
;// ./src/pages/error/404.vue?vue&type=script&setup=true&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/error/404.vue?vue&type=style&index=0&id=3a1c049f&scoped=true&lang=css
var _404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css = __webpack_require__(1410);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/error/404.vue?vue&type=style&index=0&id=3a1c049f&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(_404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const error_404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css = (_404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css/* default */.A && _404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css/* default */.A.locals ? _404vue_type_style_index_0_id_3a1c049f_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/error/404.vue?vue&type=style&index=0&id=3a1c049f&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/error/404.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(_404vue_type_script_setup_true_lang_js, [['__scopeId',"data-v-3a1c049f"]])

/* harmony default export */ const _404 = (__exports__);

/***/ }

}]);
//# sourceMappingURL=135.chunk.js.map