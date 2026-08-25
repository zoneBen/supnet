"use strict";
(self["webpackChunksupnets_web"] = self["webpackChunksupnets_web"] || []).push([[168],{

/***/ 5394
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
.maintenance-record-list-page[data-v-cc116714] {
  width: 100%;
}
.page-header-section[data-v-cc116714] {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}
.header-content[data-v-cc116714] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}
.header-left[data-v-cc116714] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.page-title[data-v-cc116714] {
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
.page-subtitle[data-v-cc116714] {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}
.header-right[data-v-cc116714] {
  display: flex;
  align-items: center;
}
.table-card[data-v-cc116714] {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
}
.project-name[data-v-cc116714] {
  font-weight: 500;
  color: var(--text-primary);
}
.btn-primary[data-v-cc116714] {
  border-radius: 8px;
}
.btn-secondary[data-v-cc116714] {
  border-radius: 8px;
}
`, "",{"version":3,"sources":["webpack://./src/pages/maintenance/MaintenanceRecordList.vue"],"names":[],"mappings":";AAoWA;EACE,WAAW;AACb;AAEA;EACE,+FAA+F;EAC/F,qCAAqC;EACrC,mBAAmB;EACnB,kBAAkB;EAClB,mBAAmB;AACrB;AAEA;EACE,aAAa;EACb,8BAA8B;EAC9B,mBAAmB;EACnB,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,sBAAsB;EACtB,QAAQ;AACV;AAEA;EACE,eAAe;EACf,gBAAgB;EAChB,0BAA0B;EAC1B,SAAS;EACT,gBAAgB;EAChB,6DAA6D;EAC7D,6BAA6B;EAC7B,oCAAoC;EACpC,qBAAqB;AACvB;AAEA;EACE,4BAA4B;EAC5B,eAAe;EACf,SAAS;AACX;AAEA;EACE,aAAa;EACb,mBAAmB;AACrB;AAEA;EACE,mBAAmB;EACnB,qCAAqC;EACrC,4BAA4B;AAC9B;AAEA;EACE,gBAAgB;EAChB,0BAA0B;AAC5B;AAEA;EACE,kBAAkB;AACpB;AAEA;EACE,kBAAkB;AACpB","sourcesContent":["<template>\n  <div class=\"maintenance-record-list-page\">\n    <div class=\"page-header-section\">\n      <div class=\"header-content\">\n        <div class=\"header-left\">\n          <h1 class=\"page-title\">维护记录</h1>\n          <p class=\"page-subtitle\">记录每次项目维护的详情，维护项目时自动生成，可手动补充完善</p>\n        </div>\n        <div class=\"header-right\">\n          <a-space size=\"middle\">\n            <a-input-search\n              v-model:value=\"searchText\"\n              placeholder=\"搜索项目名称或维护人员\"\n              style=\"width: 280px\"\n              @search=\"handleSearch\"\n            />\n            <a-button @click=\"refreshData\" class=\"btn-secondary\">\n              <template #icon><ReloadOutlined /></template>\n              刷新\n            </a-button>\n            <a-button type=\"primary\" @click=\"openCreateModal\" v-if=\"hasManagePermission\" class=\"btn-primary\">\n              <template #icon><PlusOutlined /></template>\n              新增记录\n            </a-button>\n          </a-space>\n        </div>\n      </div>\n    </div>\n\n    <a-card class=\"table-card\" :bordered=\"false\">\n      <a-table\n        :columns=\"columns\"\n        :data-source=\"recordList\"\n        :pagination=\"pagination\"\n        :loading=\"loading\"\n        row-key=\"id\"\n        @change=\"handleTableChange\"\n      >\n        <template #bodyCell=\"{ column, record }\">\n          <template v-if=\"column.key === 'projectName'\">\n            <span class=\"project-name\">{{ record.projectName }}</span>\n          </template>\n          <template v-else-if=\"column.key === 'maintainerName'\">\n            <span>{{ record.maintainerName || '-' }}</span>\n          </template>\n          <template v-else-if=\"column.key === 'status'\">\n            <a-tag :color=\"record.status === 1 ? 'green' : 'red'\">\n              {{ record.status === 1 ? '已处理' : '未处理' }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'resolutionOpinion'\">\n            <a-tag :color=\"resolutionColor(record.resolutionOpinion)\">\n              {{ resolutionText(record.resolutionOpinion) }}\n            </a-tag>\n          </template>\n          <template v-else-if=\"column.key === 'maintenanceDate'\">\n            {{ formatDate(record.maintenanceDate) }}\n          </template>\n          <template v-else-if=\"column.key === 'action'\">\n            <a-space size=\"small\">\n              <a-button type=\"link\" size=\"small\" @click=\"editRecord(record)\" v-if=\"hasManagePermission\">\n                编辑\n              </a-button>\n              <a-button type=\"link\" size=\"small\" danger @click=\"deleteRecord(record)\" v-if=\"hasManagePermission\">\n                删除\n              </a-button>\n            </a-space>\n          </template>\n        </template>\n      </a-table>\n    </a-card>\n\n    <!-- 创建/编辑弹窗 -->\n    <a-modal\n      v-model:open=\"showModal\"\n      :title=\"editingRecord ? '编辑维护记录' : '新增维护记录'\"\n      @ok=\"handleSubmit\"\n      @cancel=\"showModal = false\"\n      :confirmLoading=\"submitting\"\n      ok-text=\"确定\"\n      cancel-text=\"取消\"\n      width=\"640px\"\n    >\n      <a-form :model=\"form\" layout=\"vertical\">\n        <a-form-item label=\"项目名称\" required>\n          <a-input v-model:value=\"form.projectName\" placeholder=\"如：城市大脑\" />\n        </a-form-item>\n        <a-form-item label=\"维护人员\">\n          <a-input v-model:value=\"form.maintainerName\" placeholder=\"维护人员姓名\" />\n        </a-form-item>\n        <a-form-item label=\"维护日期\" required>\n          <a-input v-model:value=\"form._maintenanceDate\" placeholder=\"如：20260825\" maxlength=\"8\" style=\"width: 100%\" />\n        </a-form-item>\n        <a-form-item label=\"问题描述\">\n          <a-textarea v-model:value=\"form.problemDescription\" placeholder=\"描述维护时发现的问题\" :rows=\"3\" />\n        </a-form-item>\n        <a-form-item label=\"解决方案\">\n          <a-textarea v-model:value=\"form.solution\" placeholder=\"解决方案详情\" :rows=\"3\" />\n        </a-form-item>\n        <a-row :gutter=\"16\">\n          <a-col :span=\"12\">\n            <a-form-item label=\"状态\">\n              <a-select v-model:value=\"form.status\">\n                <a-select-option :value=\"0\">未处理</a-select-option>\n                <a-select-option :value=\"1\">已处理</a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n          <a-col :span=\"12\">\n            <a-form-item label=\"处理意见\">\n              <a-select v-model:value=\"form.resolutionOpinion\">\n                <a-select-option :value=\"0\">待解决</a-select-option>\n                <a-select-option :value=\"1\">待观望</a-select-option>\n                <a-select-option :value=\"2\">已解决</a-select-option>\n              </a-select>\n            </a-form-item>\n          </a-col>\n        </a-row>\n        <a-form-item label=\"备注\">\n          <a-textarea v-model:value=\"form.remark\" placeholder=\"备注信息\" :rows=\"2\" />\n        </a-form-item>\n      </a-form>\n    </a-modal>\n  </div>\n</template>\n\n<script>\nimport { ref, reactive, computed, onMounted } from 'vue';\nimport { message } from 'ant-design-vue';\nimport { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';\nimport { useUserStore } from '@/stores/user';\nimport { listMaintenanceRecords, createMaintenanceRecord, updateMaintenanceRecord, deleteMaintenanceRecord } from '@/api/maintenance';\n\nexport default {\n  name: 'MaintenanceRecordList',\n  components: { ReloadOutlined, PlusOutlined },\n  setup() {\n    const userStore = useUserStore();\n    const recordList = ref([]);\n    const loading = ref(false);\n    const showModal = ref(false);\n    const submitting = ref(false);\n    const editingRecord = ref(null);\n    const searchText = ref('');\n\n    const pagination = reactive({\n      current: 1,\n      pageSize: 20,\n      total: 0,\n      showSizeChanger: true,\n      showTotal: (total) => `共 ${total} 条`,\n    });\n\n    const hasManagePermission = computed(() => userStore.hasPermission('maintenance:manage'));\n\n    const columns = [\n      { title: '项目名称', key: 'projectName', dataIndex: 'projectName', ellipsis: true },\n      { title: '维护人员', key: 'maintainerName', dataIndex: 'maintainerName', width: 120 },\n      { title: '状态', key: 'status', dataIndex: 'status', width: 90 },\n      { title: '处理意见', key: 'resolutionOpinion', dataIndex: 'resolutionOpinion', width: 100 },\n      { title: '维护日期', key: 'maintenanceDate', dataIndex: 'maintenanceDate', width: 120 },\n      { title: '操作', key: 'action', width: 140 },\n    ];\n\n    const form = reactive({\n      projectName: '',\n      maintainerName: '',\n      problemDescription: '',\n      solution: '',\n      status: 0,\n      resolutionOpinion: 0,\n      remark: '',\n      maintenanceDate: null,\n      _maintenanceDate: null,\n    });\n\n    const resetForm = () => {\n      form.projectName = '';\n      form.maintainerName = userStore.realName || '';\n      form.problemDescription = '';\n      form.solution = '';\n      form.status = 0;\n      form.resolutionOpinion = 0;\n      form.remark = '';\n      form.maintenanceDate = null;\n      form._maintenanceDate = null;\n    };\n\n    const resolutionColor = (val) => {\n      const colors = { 0: 'orange', 1: 'blue', 2: 'green' };\n      return colors[val] || 'default';\n    };\n\n    const resolutionText = (val) => {\n      const texts = { 0: '待解决', 1: '待观望', 2: '已解决' };\n      return texts[val] || '-';\n    };\n\n    const formatDate = (val) => {\n      if (!val) return '-';\n      const s = String(val);\n      if (s.length === 8) {\n        return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;\n      }\n      return s;\n    };\n\n    const fetchData = async () => {\n      loading.value = true;\n      try {\n        const res = await listMaintenanceRecords({\n          page: pagination.current,\n          pageSize: pagination.pageSize,\n          keyword: searchText.value || undefined,\n        });\n        recordList.value = res.data || [];\n        pagination.total = res.total || 0;\n      } catch (error) {\n        console.error('获取维护记录失败:', error);\n      } finally {\n        loading.value = false;\n      }\n    };\n\n    const refreshData = () => {\n      pagination.current = 1;\n      fetchData();\n    };\n\n    const handleSearch = () => {\n      pagination.current = 1;\n      fetchData();\n    };\n\n    const handleTableChange = (pag) => {\n      pagination.current = pag.current;\n      pagination.pageSize = pag.pageSize;\n      fetchData();\n    };\n\n    const openCreateModal = () => {\n      editingRecord.value = null;\n      resetForm();\n      showModal.value = true;\n    };\n\n    const editRecord = (record) => {\n      editingRecord.value = record;\n      form.projectName = record.projectName;\n      form.maintainerName = record.maintainerName || '';\n      form.problemDescription = record.problemDescription || '';\n      form.solution = record.solution || '';\n      form.status = record.status ?? 0;\n      form.resolutionOpinion = record.resolutionOpinion ?? 0;\n      form.remark = record.remark || '';\n      form.maintenanceDate = record.maintenanceDate;\n      form._maintenanceDate = formatDate(record.maintenanceDate);\n      showModal.value = true;\n    };\n\n    const handleSubmit = async () => {\n      if (!form.projectName) {\n        message.warning('请输入项目名称');\n        return;\n      }\n      if (!form._maintenanceDate) {\n        message.warning('请选择维护日期');\n        return;\n      }\n\n      submitting.value = true;\n      try {\n        const dateStr = String(form._maintenanceDate);\n        const dateInt = parseInt(dateStr.replace(/-/g, ''), 10);\n\n        const data = {\n          projectName: form.projectName,\n          maintainerName: form.maintainerName,\n          problemDescription: form.problemDescription,\n          solution: form.solution,\n          status: form.status,\n          resolutionOpinion: form.resolutionOpinion,\n          remark: form.remark,\n          maintenanceDate: dateInt,\n        };\n\n        if (editingRecord.value) {\n          await updateMaintenanceRecord(editingRecord.value.id, data);\n          message.success('更新成功');\n        } else {\n          await createMaintenanceRecord(data);\n          message.success('创建成功');\n        }\n\n        showModal.value = false;\n        fetchData();\n      } catch (error) {\n        message.error(error.message || '操作失败');\n      } finally {\n        submitting.value = false;\n      }\n    };\n\n    const deleteRecord = (record) => {\n      const modal = require('ant-design-vue').Modal;\n      modal.confirm({\n        title: '确认删除',\n        content: `确定要删除项目「${record.projectName}」的维护记录吗？`,\n        okText: '确定',\n        cancelText: '取消',\n        okType: 'danger',\n        onOk: async () => {\n          try {\n            await deleteMaintenanceRecord(record.id);\n            message.success('删除成功');\n            fetchData();\n          } catch (error) {\n            message.error(error.message || '删除失败');\n          }\n        },\n      });\n    };\n\n    onMounted(() => {\n      fetchData();\n    });\n\n    return {\n      userStore,\n      recordList,\n      loading,\n      showModal,\n      submitting,\n      editingRecord,\n      searchText,\n      pagination,\n      hasManagePermission,\n      columns,\n      form,\n      resolutionColor,\n      resolutionText,\n      formatDate,\n      fetchData,\n      refreshData,\n      handleSearch,\n      handleTableChange,\n      openCreateModal,\n      editRecord,\n      handleSubmit,\n      deleteRecord,\n    };\n  },\n};\n</script>\n\n<style scoped>\n.maintenance-record-list-page {\n  width: 100%;\n}\n\n.page-header-section {\n  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);\n  border: 1px solid var(--border-light);\n  margin-bottom: 24px;\n  padding: 32px 28px;\n  border-radius: 16px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.header-left {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.page-title {\n  font-size: 28px;\n  font-weight: 700;\n  color: var(--text-primary);\n  margin: 0;\n  line-height: 1.2;\n  background: linear-gradient(135deg, #1f2937 0%, #5579f5 100%);\n  -webkit-background-clip: text;\n  -webkit-text-fill-color: transparent;\n  background-clip: text;\n}\n\n.page-subtitle {\n  color: var(--text-secondary);\n  font-size: 15px;\n  margin: 0;\n}\n\n.header-right {\n  display: flex;\n  align-items: center;\n}\n\n.table-card {\n  border-radius: 16px;\n  border: 1px solid var(--border-light);\n  box-shadow: var(--shadow-sm);\n}\n\n.project-name {\n  font-weight: 500;\n  color: var(--text-primary);\n}\n\n.btn-primary {\n  border-radius: 8px;\n}\n\n.btn-secondary {\n  border-radius: 8px;\n}\n</style>"],"sourceRoot":""}]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 6168
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": () => (/* binding */ MaintenanceRecordList)
});

// EXTERNAL MODULE: ./node_modules/vue/dist/vue.esm-bundler.js + 6 modules
var vue_esm_bundler = __webpack_require__(1425);
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=template&id=cc116714&scoped=true
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }

var _hoisted_1 = {
  "class": "maintenance-record-list-page"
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
  key: 0,
  "class": "project-name"
};
var _hoisted_6 = {
  key: 1
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  var _component_a_input_search = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input-search");
  var _component_ReloadOutlined = (0,vue_esm_bundler/* resolveComponent */.g2)("ReloadOutlined");
  var _component_a_button = (0,vue_esm_bundler/* resolveComponent */.g2)("a-button");
  var _component_PlusOutlined = (0,vue_esm_bundler/* resolveComponent */.g2)("PlusOutlined");
  var _component_a_space = (0,vue_esm_bundler/* resolveComponent */.g2)("a-space");
  var _component_a_tag = (0,vue_esm_bundler/* resolveComponent */.g2)("a-tag");
  var _component_a_table = (0,vue_esm_bundler/* resolveComponent */.g2)("a-table");
  var _component_a_card = (0,vue_esm_bundler/* resolveComponent */.g2)("a-card");
  var _component_a_input = (0,vue_esm_bundler/* resolveComponent */.g2)("a-input");
  var _component_a_form_item = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form-item");
  var _component_a_textarea = (0,vue_esm_bundler/* resolveComponent */.g2)("a-textarea");
  var _component_a_select_option = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select-option");
  var _component_a_select = (0,vue_esm_bundler/* resolveComponent */.g2)("a-select");
  var _component_a_col = (0,vue_esm_bundler/* resolveComponent */.g2)("a-col");
  var _component_a_row = (0,vue_esm_bundler/* resolveComponent */.g2)("a-row");
  var _component_a_form = (0,vue_esm_bundler/* resolveComponent */.g2)("a-form");
  var _component_a_modal = (0,vue_esm_bundler/* resolveComponent */.g2)("a-modal");
  return (0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("div", _hoisted_1, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_2, [(0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_3, [_cache[13] || (_cache[13] = (0,vue_esm_bundler/* createElementVNode */.Lk)("div", {
    "class": "header-left"
  }, [(0,vue_esm_bundler/* createElementVNode */.Lk)("h1", {
    "class": "page-title"
  }, "维护记录"), (0,vue_esm_bundler/* createElementVNode */.Lk)("p", {
    "class": "page-subtitle"
  }, "记录每次项目维护的详情，维护项目时自动生成，可手动补充完善")], -1 /* CACHED */)), (0,vue_esm_bundler/* createElementVNode */.Lk)("div", _hoisted_4, [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_space, {
    size: "middle"
  }, {
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input_search, {
        value: $setup.searchText,
        "onUpdate:value": _cache[0] || (_cache[0] = function ($event) {
          return $setup.searchText = $event;
        }),
        placeholder: "搜索项目名称或维护人员",
        style: {
          "width": "280px"
        },
        onSearch: $setup.handleSearch
      }, null, 8 /* PROPS */, ["value", "onSearch"]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_button, {
        onClick: $setup.refreshData,
        "class": "btn-secondary"
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_ReloadOutlined)];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[11] || (_cache[11] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 刷新 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["onClick"]), $setup.hasManagePermission ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
        key: 0,
        type: "primary",
        onClick: $setup.openCreateModal,
        "class": "btn-primary"
      }, {
        icon: (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_PlusOutlined)];
        }),
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [_cache[12] || (_cache[12] = (0,vue_esm_bundler/* createTextVNode */.eW)(" 新增记录 ", -1 /* CACHED */))];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
    }),
    _: 1 /* STABLE */
  })])])]), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_card, {
    "class": "table-card",
    bordered: false
  }, {
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_table, {
        columns: $setup.columns,
        "data-source": $setup.recordList,
        pagination: $setup.pagination,
        loading: $setup.loading,
        "row-key": "id",
        onChange: $setup.handleTableChange
      }, {
        bodyCell: (0,vue_esm_bundler/* withCtx */.k6)(function (_ref) {
          var column = _ref.column,
            record = _ref.record;
          return [column.key === 'projectName' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_5, (0,vue_esm_bundler/* toDisplayString */.v_)(record.projectName), 1 /* TEXT */)) : column.key === 'maintainerName' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)("span", _hoisted_6, (0,vue_esm_bundler/* toDisplayString */.v_)(record.maintainerName || '-'), 1 /* TEXT */)) : column.key === 'status' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
            key: 2,
            color: record.status === 1 ? 'green' : 'red'
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)(record.status === 1 ? '已处理' : '未处理'), 1 /* TEXT */)];
            }),
            _: 2 /* DYNAMIC */
          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'resolutionOpinion' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_tag, {
            key: 3,
            color: $setup.resolutionColor(record.resolutionOpinion)
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)($setup.resolutionText(record.resolutionOpinion)), 1 /* TEXT */)];
            }),
            _: 2 /* DYNAMIC */
          }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["color"])) : column.key === 'maintenanceDate' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createElementBlock */.CE)(vue_esm_bundler/* Fragment */.FK, {
            key: 4
          }, [(0,vue_esm_bundler/* createTextVNode */.eW)((0,vue_esm_bundler/* toDisplayString */.v_)($setup.formatDate(record.maintenanceDate)), 1 /* TEXT */)], 64 /* STABLE_FRAGMENT */)) : column.key === 'action' ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_space, {
            key: 5,
            size: "small"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [$setup.hasManagePermission ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 0,
                type: "link",
                size: "small",
                onClick: function onClick($event) {
                  return $setup.editRecord(record);
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[14] || (_cache[14] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 编辑 ", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true), $setup.hasManagePermission ? ((0,vue_esm_bundler/* openBlock */.uX)(), (0,vue_esm_bundler/* createBlock */.Wv)(_component_a_button, {
                key: 1,
                type: "link",
                size: "small",
                danger: "",
                onClick: function onClick($event) {
                  return $setup.deleteRecord(record);
                }
              }, {
                "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                  return _toConsumableArray(_cache[15] || (_cache[15] = [(0,vue_esm_bundler/* createTextVNode */.eW)(" 删除 ", -1 /* CACHED */)]));
                }),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
            }),
            _: 2 /* DYNAMIC */
          }, 1024 /* DYNAMIC_SLOTS */)) : (0,vue_esm_bundler/* createCommentVNode */.Q3)("v-if", true)];
        }),
        _: 1 /* STABLE */
      }, 8 /* PROPS */, ["columns", "data-source", "pagination", "loading", "onChange"])];
    }),
    _: 1 /* STABLE */
  }), (0,vue_esm_bundler/* createCommentVNode */.Q3)(" 创建/编辑弹窗 "), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_modal, {
    open: $setup.showModal,
    "onUpdate:open": _cache[9] || (_cache[9] = function ($event) {
      return $setup.showModal = $event;
    }),
    title: $setup.editingRecord ? '编辑维护记录' : '新增维护记录',
    onOk: $setup.handleSubmit,
    onCancel: _cache[10] || (_cache[10] = function ($event) {
      return $setup.showModal = false;
    }),
    confirmLoading: $setup.submitting,
    "ok-text": "确定",
    "cancel-text": "取消",
    width: "640px"
  }, {
    "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
      return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form, {
        model: $setup.form,
        layout: "vertical"
      }, {
        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "项目名称",
            required: ""
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: $setup.form.projectName,
                "onUpdate:value": _cache[1] || (_cache[1] = function ($event) {
                  return $setup.form.projectName = $event;
                }),
                placeholder: "如：城市大脑"
              }, null, 8 /* PROPS */, ["value"])];
            }),
            _: 1 /* STABLE */
          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_form_item, {
            label: "维护人员"
          }, {
            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
              return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_input, {
                value: $setup.form.maintainerName,
                "onUpdate:value": _cache[2] || (_cache[2] = function ($event) {
                  return $setup.form.maintainerName = $event;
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
                value: $setup.form._maintenanceDate,
                "onUpdate:value": _cache[3] || (_cache[3] = function ($event) {
                  return $setup.form._maintenanceDate = $event;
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
                value: $setup.form.problemDescription,
                "onUpdate:value": _cache[4] || (_cache[4] = function ($event) {
                  return $setup.form.problemDescription = $event;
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
                value: $setup.form.solution,
                "onUpdate:value": _cache[5] || (_cache[5] = function ($event) {
                  return $setup.form.solution = $event;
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
                        value: $setup.form.status,
                        "onUpdate:value": _cache[6] || (_cache[6] = function ($event) {
                          return $setup.form.status = $event;
                        })
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: 0
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[16] || (_cache[16] = [(0,vue_esm_bundler/* createTextVNode */.eW)("未处理", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: 1
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[17] || (_cache[17] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已处理", -1 /* CACHED */)]));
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
                        value: $setup.form.resolutionOpinion,
                        "onUpdate:value": _cache[7] || (_cache[7] = function ($event) {
                          return $setup.form.resolutionOpinion = $event;
                        })
                      }, {
                        "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                          return [(0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: 0
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[18] || (_cache[18] = [(0,vue_esm_bundler/* createTextVNode */.eW)("待解决", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: 1
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[19] || (_cache[19] = [(0,vue_esm_bundler/* createTextVNode */.eW)("待观望", -1 /* CACHED */)]));
                            }),
                            _: 1 /* STABLE */
                          }), (0,vue_esm_bundler/* createVNode */.bF)(_component_a_select_option, {
                            value: 2
                          }, {
                            "default": (0,vue_esm_bundler/* withCtx */.k6)(function () {
                              return _toConsumableArray(_cache[20] || (_cache[20] = [(0,vue_esm_bundler/* createTextVNode */.eW)("已解决", -1 /* CACHED */)]));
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
                value: $setup.form.remark,
                "onUpdate:value": _cache[8] || (_cache[8] = function ($event) {
                  return $setup.form.remark = $event;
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
  }, 8 /* PROPS */, ["open", "title", "onOk", "confirmLoading"])]);
}
;// ./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=template&id=cc116714&scoped=true

// EXTERNAL MODULE: ./node_modules/ant-design-vue/es/message/index.js
var message = __webpack_require__(8787);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/ReloadOutlined.js + 1 modules
var ReloadOutlined = __webpack_require__(6198);
// EXTERNAL MODULE: ./node_modules/@ant-design/icons-vue/es/icons/PlusOutlined.js + 1 modules
var PlusOutlined = __webpack_require__(5510);
// EXTERNAL MODULE: ./src/stores/user.js
var user = __webpack_require__(8041);
// EXTERNAL MODULE: ./src/utils/request.js
var request = __webpack_require__(8070);
;// ./src/api/maintenance.js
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
          return request/* default */.A.get('/maintenance-records', {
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
          return request/* default */.A.get("/maintenance-records/".concat(id));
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
          return request/* default */.A.post('/maintenance-records', data);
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
          return request/* default */.A.put("/maintenance-records/".concat(id), data);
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
          return request/* default */.A["delete"]("/maintenance-records/".concat(id));
        case 1:
          res = _context5.v;
          return _context5.a(2, res);
      }
    }, _callee5);
  }));
  return _deleteMaintenanceRecord.apply(this, arguments);
}
/* harmony default export */ const maintenance = ({
  list: listMaintenanceRecords,
  get: getMaintenanceRecord,
  create: createMaintenanceRecord,
  update: updateMaintenanceRecord,
  "delete": deleteMaintenanceRecord
});
;// ./node_modules/babel-loader/lib/index.js??clonedRuleSet-1.use!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=script&lang=js
function MaintenanceRecordListvue_type_script_lang_js_regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u), MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u, o, "Generator"), MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u, n, function () { return this; }), MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (MaintenanceRecordListvue_type_script_lang_js_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, MaintenanceRecordListvue_type_script_lang_js_regeneratorDefine2(e, r, n, t); }
function MaintenanceRecordListvue_type_script_lang_js_asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function MaintenanceRecordListvue_type_script_lang_js_asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { MaintenanceRecordListvue_type_script_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { MaintenanceRecordListvue_type_script_lang_js_asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }





/* harmony default export */ const MaintenanceRecordListvue_type_script_lang_js = ({
  name: 'MaintenanceRecordList',
  components: {
    ReloadOutlined: ReloadOutlined/* default */.A,
    PlusOutlined: PlusOutlined/* default */.A
  },
  setup: function setup() {
    var userStore = (0,user/* useUserStore */.k)();
    var recordList = (0,vue_esm_bundler/* ref */.KR)([]);
    var loading = (0,vue_esm_bundler/* ref */.KR)(false);
    var showModal = (0,vue_esm_bundler/* ref */.KR)(false);
    var submitting = (0,vue_esm_bundler/* ref */.KR)(false);
    var editingRecord = (0,vue_esm_bundler/* ref */.KR)(null);
    var searchText = (0,vue_esm_bundler/* ref */.KR)('');
    var pagination = (0,vue_esm_bundler/* reactive */.Kh)({
      current: 1,
      pageSize: 20,
      total: 0,
      showSizeChanger: true,
      showTotal: function showTotal(total) {
        return "\u5171 ".concat(total, " \u6761");
      }
    });
    var hasManagePermission = (0,vue_esm_bundler/* computed */.EW)(function () {
      return userStore.hasPermission('maintenance:manage');
    });
    var columns = [{
      title: '项目名称',
      key: 'projectName',
      dataIndex: 'projectName',
      ellipsis: true
    }, {
      title: '维护人员',
      key: 'maintainerName',
      dataIndex: 'maintainerName',
      width: 120
    }, {
      title: '状态',
      key: 'status',
      dataIndex: 'status',
      width: 90
    }, {
      title: '处理意见',
      key: 'resolutionOpinion',
      dataIndex: 'resolutionOpinion',
      width: 100
    }, {
      title: '维护日期',
      key: 'maintenanceDate',
      dataIndex: 'maintenanceDate',
      width: 120
    }, {
      title: '操作',
      key: 'action',
      width: 140
    }];
    var form = (0,vue_esm_bundler/* reactive */.Kh)({
      projectName: '',
      maintainerName: '',
      problemDescription: '',
      solution: '',
      status: 0,
      resolutionOpinion: 0,
      remark: '',
      maintenanceDate: null,
      _maintenanceDate: null
    });
    var resetForm = function resetForm() {
      form.projectName = '';
      form.maintainerName = userStore.realName || '';
      form.problemDescription = '';
      form.solution = '';
      form.status = 0;
      form.resolutionOpinion = 0;
      form.remark = '';
      form.maintenanceDate = null;
      form._maintenanceDate = null;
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
    var formatDate = function formatDate(val) {
      if (!val) return '-';
      var s = String(val);
      if (s.length === 8) {
        return "".concat(s.slice(0, 4), "-").concat(s.slice(4, 6), "-").concat(s.slice(6, 8));
      }
      return s;
    };
    var fetchData = /*#__PURE__*/function () {
      var _ref = MaintenanceRecordListvue_type_script_lang_js_asyncToGenerator(/*#__PURE__*/MaintenanceRecordListvue_type_script_lang_js_regenerator().m(function _callee() {
        var res, _t;
        return MaintenanceRecordListvue_type_script_lang_js_regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              loading.value = true;
              _context.p = 1;
              _context.n = 2;
              return listMaintenanceRecords({
                page: pagination.current,
                pageSize: pagination.pageSize,
                keyword: searchText.value || undefined
              });
            case 2:
              res = _context.v;
              recordList.value = res.data || [];
              pagination.total = res.total || 0;
              _context.n = 4;
              break;
            case 3:
              _context.p = 3;
              _t = _context.v;
              console.error('获取维护记录失败:', _t);
            case 4:
              _context.p = 4;
              loading.value = false;
              return _context.f(4);
            case 5:
              return _context.a(2);
          }
        }, _callee, null, [[1, 3, 4, 5]]);
      }));
      return function fetchData() {
        return _ref.apply(this, arguments);
      };
    }();
    var refreshData = function refreshData() {
      pagination.current = 1;
      fetchData();
    };
    var handleSearch = function handleSearch() {
      pagination.current = 1;
      fetchData();
    };
    var handleTableChange = function handleTableChange(pag) {
      pagination.current = pag.current;
      pagination.pageSize = pag.pageSize;
      fetchData();
    };
    var openCreateModal = function openCreateModal() {
      editingRecord.value = null;
      resetForm();
      showModal.value = true;
    };
    var editRecord = function editRecord(record) {
      var _record$status, _record$resolutionOpi;
      editingRecord.value = record;
      form.projectName = record.projectName;
      form.maintainerName = record.maintainerName || '';
      form.problemDescription = record.problemDescription || '';
      form.solution = record.solution || '';
      form.status = (_record$status = record.status) !== null && _record$status !== void 0 ? _record$status : 0;
      form.resolutionOpinion = (_record$resolutionOpi = record.resolutionOpinion) !== null && _record$resolutionOpi !== void 0 ? _record$resolutionOpi : 0;
      form.remark = record.remark || '';
      form.maintenanceDate = record.maintenanceDate;
      form._maintenanceDate = formatDate(record.maintenanceDate);
      showModal.value = true;
    };
    var handleSubmit = /*#__PURE__*/function () {
      var _ref2 = MaintenanceRecordListvue_type_script_lang_js_asyncToGenerator(/*#__PURE__*/MaintenanceRecordListvue_type_script_lang_js_regenerator().m(function _callee2() {
        var dateStr, dateInt, data, _t2;
        return MaintenanceRecordListvue_type_script_lang_js_regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              if (form.projectName) {
                _context2.n = 1;
                break;
              }
              message/* default */.Ay.warning('请输入项目名称');
              return _context2.a(2);
            case 1:
              if (form._maintenanceDate) {
                _context2.n = 2;
                break;
              }
              message/* default */.Ay.warning('请选择维护日期');
              return _context2.a(2);
            case 2:
              submitting.value = true;
              _context2.p = 3;
              dateStr = String(form._maintenanceDate);
              dateInt = parseInt(dateStr.replace(/-/g, ''), 10);
              data = {
                projectName: form.projectName,
                maintainerName: form.maintainerName,
                problemDescription: form.problemDescription,
                solution: form.solution,
                status: form.status,
                resolutionOpinion: form.resolutionOpinion,
                remark: form.remark,
                maintenanceDate: dateInt
              };
              if (!editingRecord.value) {
                _context2.n = 5;
                break;
              }
              _context2.n = 4;
              return updateMaintenanceRecord(editingRecord.value.id, data);
            case 4:
              message/* default */.Ay.success('更新成功');
              _context2.n = 7;
              break;
            case 5:
              _context2.n = 6;
              return createMaintenanceRecord(data);
            case 6:
              message/* default */.Ay.success('创建成功');
            case 7:
              showModal.value = false;
              fetchData();
              _context2.n = 9;
              break;
            case 8:
              _context2.p = 8;
              _t2 = _context2.v;
              message/* default */.Ay.error(_t2.message || '操作失败');
            case 9:
              _context2.p = 9;
              submitting.value = false;
              return _context2.f(9);
            case 10:
              return _context2.a(2);
          }
        }, _callee2, null, [[3, 8, 9, 10]]);
      }));
      return function handleSubmit() {
        return _ref2.apply(this, arguments);
      };
    }();
    var deleteRecord = function deleteRecord(record) {
      var modal = (__webpack_require__(1031)/* .Modal */ .aF);
      modal.confirm({
        title: '确认删除',
        content: "\u786E\u5B9A\u8981\u5220\u9664\u9879\u76EE\u300C".concat(record.projectName, "\u300D\u7684\u7EF4\u62A4\u8BB0\u5F55\u5417\uFF1F"),
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: function () {
          var _onOk = MaintenanceRecordListvue_type_script_lang_js_asyncToGenerator(/*#__PURE__*/MaintenanceRecordListvue_type_script_lang_js_regenerator().m(function _callee3() {
            var _t3;
            return MaintenanceRecordListvue_type_script_lang_js_regenerator().w(function (_context3) {
              while (1) switch (_context3.p = _context3.n) {
                case 0:
                  _context3.p = 0;
                  _context3.n = 1;
                  return deleteMaintenanceRecord(record.id);
                case 1:
                  message/* default */.Ay.success('删除成功');
                  fetchData();
                  _context3.n = 3;
                  break;
                case 2:
                  _context3.p = 2;
                  _t3 = _context3.v;
                  message/* default */.Ay.error(_t3.message || '删除失败');
                case 3:
                  return _context3.a(2);
              }
            }, _callee3, null, [[0, 2]]);
          }));
          function onOk() {
            return _onOk.apply(this, arguments);
          }
          return onOk;
        }()
      });
    };
    (0,vue_esm_bundler/* onMounted */.sV)(function () {
      fetchData();
    });
    return {
      userStore: userStore,
      recordList: recordList,
      loading: loading,
      showModal: showModal,
      submitting: submitting,
      editingRecord: editingRecord,
      searchText: searchText,
      pagination: pagination,
      hasManagePermission: hasManagePermission,
      columns: columns,
      form: form,
      resolutionColor: resolutionColor,
      resolutionText: resolutionText,
      formatDate: formatDate,
      fetchData: fetchData,
      refreshData: refreshData,
      handleSearch: handleSearch,
      handleTableChange: handleTableChange,
      openCreateModal: openCreateModal,
      editRecord: editRecord,
      handleSubmit: handleSubmit,
      deleteRecord: deleteRecord
    };
  }
});
;// ./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=script&lang=js
 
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
// EXTERNAL MODULE: ./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=style&index=0&id=cc116714&scoped=true&lang=css
var MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css = __webpack_require__(5394);
;// ./node_modules/style-loader/dist/cjs.js!./node_modules/css-loader/dist/cjs.js!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[9].use[0]!./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=style&index=0&id=cc116714&scoped=true&lang=css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());

      options.insert = insertBySelector_default().bind(null, "head");
    
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css/* default */.A, options);




       /* harmony default export */ const maintenance_MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css = (MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css/* default */.A && MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css/* default */.A.locals ? MaintenanceRecordListvue_type_style_index_0_id_cc116714_scoped_true_lang_css/* default */.A.locals : undefined);

;// ./src/pages/maintenance/MaintenanceRecordList.vue?vue&type=style&index=0&id=cc116714&scoped=true&lang=css

// EXTERNAL MODULE: ./node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(6262);
;// ./src/pages/maintenance/MaintenanceRecordList.vue




;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.A)(MaintenanceRecordListvue_type_script_lang_js, [['render',render],['__scopeId',"data-v-cc116714"]])

/* harmony default export */ const MaintenanceRecordList = (__exports__);

/***/ }

}]);
//# sourceMappingURL=168.chunk.js.map