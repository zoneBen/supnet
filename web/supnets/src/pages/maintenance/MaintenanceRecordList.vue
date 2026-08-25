<template>
  <div class="maintenance-record-list-page">
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">维护记录</h1>
          <p class="page-subtitle">记录每次项目维护的详情，维护项目时自动生成，可手动补充完善</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索项目名称或维护人员"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button @click="refreshData" class="btn-secondary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="openCreateModal" v-if="hasManagePermission" class="btn-primary">
              <template #icon><PlusOutlined /></template>
              新增记录
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="recordList"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'projectName'">
            <span class="project-name">{{ record.projectName }}</span>
          </template>
          <template v-else-if="column.key === 'maintainerName'">
            <span>{{ record.maintainerName || '-' }}</span>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '已处理' : '未处理' }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'resolutionOpinion'">
            <a-tag :color="resolutionColor(record.resolutionOpinion)">
              {{ resolutionText(record.resolutionOpinion) }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'maintenanceDate'">
            {{ formatDate(record.maintenanceDate) }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="editRecord(record)" v-if="hasManagePermission">
                编辑
              </a-button>
              <a-button type="link" size="small" danger @click="deleteRecord(record)" v-if="hasManagePermission">
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建/编辑弹窗 -->
    <a-modal
      v-model:open="showModal"
      :title="editingRecord ? '编辑维护记录' : '新增维护记录'"
      @ok="handleSubmit"
      @cancel="showModal = false"
      :confirmLoading="submitting"
      ok-text="确定"
      cancel-text="取消"
      width="640px"
    >
      <a-form :model="form" layout="vertical">
        <a-form-item label="项目名称" required>
          <a-input v-model:value="form.projectName" placeholder="如：城市大脑" />
        </a-form-item>
        <a-form-item label="维护人员">
          <a-input v-model:value="form.maintainerName" placeholder="维护人员姓名" />
        </a-form-item>
        <a-form-item label="维护日期" required>
          <a-input v-model:value="form._maintenanceDate" placeholder="如：20260825" maxlength="8" style="width: 100%" />
        </a-form-item>
        <a-form-item label="问题描述">
          <a-textarea v-model:value="form.problemDescription" placeholder="描述维护时发现的问题" :rows="3" />
        </a-form-item>
        <a-form-item label="解决方案">
          <a-textarea v-model:value="form.solution" placeholder="解决方案详情" :rows="3" />
        </a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="状态">
              <a-select v-model:value="form.status">
                <a-select-option :value="0">未处理</a-select-option>
                <a-select-option :value="1">已处理</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="处理意见">
              <a-select v-model:value="form.resolutionOpinion">
                <a-select-option :value="0">待解决</a-select-option>
                <a-select-option :value="1">待观望</a-select-option>
                <a-select-option :value="2">已解决</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="备注">
          <a-textarea v-model:value="form.remark" placeholder="备注信息" :rows="2" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { ref, reactive, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import { listMaintenanceRecords, createMaintenanceRecord, updateMaintenanceRecord, deleteMaintenanceRecord } from '@/api/maintenance';

export default {
  name: 'MaintenanceRecordList',
  components: { ReloadOutlined, PlusOutlined },
  setup() {
    const userStore = useUserStore();
    const recordList = ref([]);
    const loading = ref(false);
    const showModal = ref(false);
    const submitting = ref(false);
    const editingRecord = ref(null);
    const searchText = ref('');

    const pagination = reactive({
      current: 1,
      pageSize: 20,
      total: 0,
      showSizeChanger: true,
      showTotal: (total) => `共 ${total} 条`,
    });

    const hasManagePermission = computed(() => userStore.hasPermission('maintenance:manage'));

    const columns = [
      { title: '项目名称', key: 'projectName', dataIndex: 'projectName', ellipsis: true },
      { title: '维护人员', key: 'maintainerName', dataIndex: 'maintainerName', width: 120 },
      { title: '状态', key: 'status', dataIndex: 'status', width: 90 },
      { title: '处理意见', key: 'resolutionOpinion', dataIndex: 'resolutionOpinion', width: 100 },
      { title: '维护日期', key: 'maintenanceDate', dataIndex: 'maintenanceDate', width: 120 },
      { title: '操作', key: 'action', width: 140 },
    ];

    const form = reactive({
      projectName: '',
      maintainerName: '',
      problemDescription: '',
      solution: '',
      status: 0,
      resolutionOpinion: 0,
      remark: '',
      maintenanceDate: null,
      _maintenanceDate: null,
    });

    const resetForm = () => {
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

    const resolutionColor = (val) => {
      const colors = { 0: 'orange', 1: 'blue', 2: 'green' };
      return colors[val] || 'default';
    };

    const resolutionText = (val) => {
      const texts = { 0: '待解决', 1: '待观望', 2: '已解决' };
      return texts[val] || '-';
    };

    const formatDate = (val) => {
      if (!val) return '-';
      const s = String(val);
      if (s.length === 8) {
        return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
      }
      return s;
    };

    const fetchData = async () => {
      loading.value = true;
      try {
        const res = await listMaintenanceRecords({
          page: pagination.current,
          pageSize: pagination.pageSize,
          keyword: searchText.value || undefined,
        });
        recordList.value = res.data || [];
        pagination.total = res.total || 0;
      } catch (error) {
        console.error('获取维护记录失败:', error);
      } finally {
        loading.value = false;
      }
    };

    const refreshData = () => {
      pagination.current = 1;
      fetchData();
    };

    const handleSearch = () => {
      pagination.current = 1;
      fetchData();
    };

    const handleTableChange = (pag) => {
      pagination.current = pag.current;
      pagination.pageSize = pag.pageSize;
      fetchData();
    };

    const openCreateModal = () => {
      editingRecord.value = null;
      resetForm();
      showModal.value = true;
    };

    const editRecord = (record) => {
      editingRecord.value = record;
      form.projectName = record.projectName;
      form.maintainerName = record.maintainerName || '';
      form.problemDescription = record.problemDescription || '';
      form.solution = record.solution || '';
      form.status = record.status ?? 0;
      form.resolutionOpinion = record.resolutionOpinion ?? 0;
      form.remark = record.remark || '';
      form.maintenanceDate = record.maintenanceDate;
      form._maintenanceDate = formatDate(record.maintenanceDate);
      showModal.value = true;
    };

    const handleSubmit = async () => {
      if (!form.projectName) {
        message.warning('请输入项目名称');
        return;
      }
      if (!form._maintenanceDate) {
        message.warning('请选择维护日期');
        return;
      }

      submitting.value = true;
      try {
        const dateStr = String(form._maintenanceDate);
        const dateInt = parseInt(dateStr.replace(/-/g, ''), 10);

        const data = {
          projectName: form.projectName,
          maintainerName: form.maintainerName,
          problemDescription: form.problemDescription,
          solution: form.solution,
          status: form.status,
          resolutionOpinion: form.resolutionOpinion,
          remark: form.remark,
          maintenanceDate: dateInt,
        };

        if (editingRecord.value) {
          await updateMaintenanceRecord(editingRecord.value.id, data);
          message.success('更新成功');
        } else {
          await createMaintenanceRecord(data);
          message.success('创建成功');
        }

        showModal.value = false;
        fetchData();
      } catch (error) {
        message.error(error.message || '操作失败');
      } finally {
        submitting.value = false;
      }
    };

    const deleteRecord = (record) => {
      const modal = require('ant-design-vue').Modal;
      modal.confirm({
        title: '确认删除',
        content: `确定要删除项目「${record.projectName}」的维护记录吗？`,
        okText: '确定',
        cancelText: '取消',
        okType: 'danger',
        onOk: async () => {
          try {
            await deleteMaintenanceRecord(record.id);
            message.success('删除成功');
            fetchData();
          } catch (error) {
            message.error(error.message || '删除失败');
          }
        },
      });
    };

    onMounted(() => {
      fetchData();
    });

    return {
      userStore,
      recordList,
      loading,
      showModal,
      submitting,
      editingRecord,
      searchText,
      pagination,
      hasManagePermission,
      columns,
      form,
      resolutionColor,
      resolutionText,
      formatDate,
      fetchData,
      refreshData,
      handleSearch,
      handleTableChange,
      openCreateModal,
      editRecord,
      handleSubmit,
      deleteRecord,
    };
  },
};
</script>

<style scoped>
.maintenance-record-list-page {
  width: 100%;
}

.page-header-section {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 32px 28px;
  border-radius: 16px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.page-title {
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

.page-subtitle {
  color: var(--text-secondary);
  font-size: 15px;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
}

.table-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
}

.project-name {
  font-weight: 500;
  color: var(--text-primary);
}

.btn-primary {
  border-radius: 8px;
}

.btn-secondary {
  border-radius: 8px;
}
</style>