<template>
  <div class="project-detail-page">
    <!-- 页面头部 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <a-button type="text" @click="goBack" class="back-btn">
            <template #icon><ArrowLeftOutlined /></template>
            返回列表
          </a-button>
          <h1 class="page-title">
            <span v-if="project">{{ project.title }}</span>
            <span v-else>加载中...</span>
          </h1>
          <a-tag v-if="project" color="blue" class="project-code">{{ project.code }}</a-tag>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-button @click="refreshData" class="btn-secondary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button
              v-if="hasManagePermission"
              type="primary"
              @click="openEditModal"
              class="btn-primary"
            >
              <template #icon><EditOutlined /></template>
              编辑项目
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <a-spin :spinning="loading" tip="加载中...">
      <div v-if="project" class="detail-content">
        <!-- 基本信息卡片 -->
        <a-card class="info-card" :bordered="false">
          <template #title>
            <span class="card-title">基本信息</span>
          </template>
          <a-descriptions :column="2" bordered size="middle">
            <a-descriptions-item label="项目标题">{{ project.title }}</a-descriptions-item>
            <a-descriptions-item label="项目 CODE">
              <a-tag color="blue">{{ project.code }}</a-tag>
            </a-descriptions-item>
            <a-descriptions-item label="简介">{{ project.brief || '-' }}</a-descriptions-item>
            <a-descriptions-item label="设备数量">
              <a-tag color="cyan">{{ project.devices?.length || 0 }} 台</a-tag>
            </a-descriptions-item>
            <a-descriptions-item label="创建日期">{{ formatTimestamp(project.createdAt) }}</a-descriptions-item>
            <a-descriptions-item label="上次维护日期">{{ formatTimestamp(project.lastMaintainedAt) }}</a-descriptions-item>
            <a-descriptions-item label="描述" :span="2">{{ project.description || '-' }}</a-descriptions-item>
          </a-descriptions>
        </a-card>

        <!-- 设备列表卡片 -->
        <a-card class="info-card" :bordered="false">
          <template #title>
            <span class="card-title">设备列表</span>
            <a-tag color="cyan">{{ project.devices?.length || 0 }} 台</a-tag>
          </template>
          <a-table
            :data-source="project.devices || []"
            :pagination="false"
            size="middle"
            row-key="id"
            class="devices-table"
          >
            <a-table-column title="设备 CODE" data-index="code" key="code" width="120" />
            <a-table-column title="IP 地址" data-index="ip" key="ip" width="140" />
            <a-table-column title="SSH 端口" data-index="sshPort" key="sshPort" width="90" />
            <a-table-column title="SSH 用户" data-index="sshUser" key="sshUser" width="110" />
            <a-table-column title="部署的应用" key="apps">
              <template #default="{ record }">
                <a-space wrap>
                  <a-tag v-for="app in record.apps || []" :key="app.id" color="geekblue">
                    {{ app.name }}（{{ app.code }}）
                  </a-tag>
                  <span v-if="!(record.apps || []).length">-</span>
                </a-space>
              </template>
            </a-table-column>
            <a-table-column title="备注" data-index="remark" key="remark" ellipsis />
          </a-table>
        </a-card>

        <!-- 维护记录卡片 -->
        <a-card class="info-card" :bordered="false">
          <template #title>
            <span class="card-title">维护记录</span>
            <a-tag color="blue">{{ maintenancePagination.total }} 条</a-tag>
          </template>
          <template #extra>
            <a-button
              v-if="hasManagePermission"
              type="primary"
              size="small"
              @click="openCreateRecord"
            >
              <template #icon><PlusOutlined /></template>
              新增记录
            </a-button>
          </template>

          <a-table
            :data-source="maintenanceRecords"
            :pagination="maintenancePagination"
            :loading="maintenanceLoading"
            row-key="id"
            @change="handleMaintenanceTableChange"
            class="maintenance-table"
          >
            <a-table-column title="维护日期" data-index="maintenanceDate" key="maintenanceDate" width="120">
              <template #default="{ text }">{{ formatDate(text) }}</template>
            </a-table-column>
            <a-table-column title="维护人员" data-index="maintainerName" key="maintainerName" width="120">
              <template #default="{ text }">{{ text || '-' }}</template>
            </a-table-column>
            <a-table-column title="状态" key="status" width="90">
              <template #default="{ record }">
                <a-tag :color="record.status === 1 ? 'green' : 'orange'">
                  {{ record.status === 1 ? '已处理' : '未处理' }}
                </a-tag>
              </template>
            </a-table-column>
            <a-table-column title="处理意见" key="resolutionOpinion" width="100">
              <template #default="{ record }">
                <a-tag :color="resolutionColor(record.resolutionOpinion)">
                  {{ resolutionText(record.resolutionOpinion) }}
                </a-tag>
              </template>
            </a-table-column>
            <a-table-column title="问题描述" data-index="problemDescription" key="problemDescription" ellipsis />
            <a-table-column title="解决方案" data-index="solution" key="solution" ellipsis />
            <a-table-column title="操作" key="action" width="140" v-if="hasManagePermission">
              <template #default="{ record }">
                <a-space size="small">
                  <a-button type="link" size="small" @click="editRecord(record)">
                    编辑
                  </a-button>
                  <a-button type="link" size="small" danger @click="deleteRecord(record)">
                    删除
                  </a-button>
                </a-space>
              </template>
            </a-table-column>
          </a-table>
        </a-card>
      </div>
    </a-spin>

    <!-- 编辑项目弹窗（复用 ProjectList 中的逻辑，这里独立实现） -->
    <a-modal
      v-model:open="showEditModal"
      title="编辑项目"
      @ok="handleEditSubmit"
      @cancel="showEditModal = false"
      :confirm-loading="editSubmitting"
      ok-text="确定"
      cancel-text="取消"
      width="960px"
      :mask-closable="false"
    >
      <a-form :model="editForm" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="项目标题" required>
              <a-input v-model:value="editForm.title" placeholder="如：城市大脑" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="项目 CODE" required>
              <a-input v-model:value="editForm.code" placeholder="如：csdn（用于代理命名）" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="简介">
          <a-input v-model:value="editForm.brief" placeholder="一句话简介" />
        </a-form-item>
        <a-form-item label="描述">
          <a-textarea v-model:value="editForm.description" placeholder="项目详细描述" :rows="2" />
        </a-form-item>

        <a-divider orientation="left">设备列表</a-divider>

        <div class="devices-section">
          <a-button type="dashed" block @click="addDevice">
            <template #icon><PlusOutlined /></template>
            添加设备
          </a-button>

          <a-table
            :data-source="editForm.devices"
            :pagination="false"
            size="small"
            row-key="uid"
            class="devices-table"
            :scroll="{ x: 900 }"
          >
            <a-table-column title="CODE" key="code" width="110">
              <template #default="{ record }">
                <a-input v-model:value="record.code" placeholder="设备编号" size="small" />
              </template>
            </a-table-column>
            <a-table-column title="IP" key="ip" width="130">
              <template #default="{ record }">
                <a-input v-model:value="record.ip" placeholder="192.168.x.x" size="small" />
              </template>
            </a-table-column>
            <a-table-column title="SSH 端口" key="sshPort" width="90">
              <template #default="{ record }">
                <a-input-number v-model:value="record.sshPort" :min="1" :max="65535" size="small" style="width: 100%" />
              </template>
            </a-table-column>
            <a-table-column title="SSH 用户" key="sshUser" width="100">
              <template #default="{ record }">
                <a-input v-model:value="record.sshUser" size="small" />
              </template>
            </a-table-column>
            <a-table-column title="SSH 密码" key="sshPassword" width="120">
              <template #default="{ record }">
                <a-input-password v-model:value="record.sshPassword" size="small" />
              </template>
            </a-table-column>
            <a-table-column title="部署的应用" key="apps" width="200">
              <template #default="{ record }">
                <a-select
                  v-model:value="record.appIds"
                  mode="multiple"
                  size="small"
                  placeholder="选择应用"
                  style="width: 100%"
                  :options="appOptions"
                />
              </template>
            </a-table-column>
            <a-table-column title="备注" key="remark" width="120">
              <template #default="{ record }">
                <a-input v-model:value="record.remark" size="small" />
              </template>
            </a-table-column>
            <a-table-column title="操作" key="action" width="60">
              <template #default="{ index }">
                <a-button type="link" danger size="small" @click="removeDevice(index)">
                  删除
                </a-button>
              </template>
            </a-table-column>
          </a-table>
        </div>
      </a-form>
    </a-modal>

    <!-- 维护记录创建/编辑弹窗 -->
    <a-modal
      v-model:open="showRecordModal"
      :title="editingRecord ? '编辑维护记录' : '新增维护记录'"
      @ok="handleRecordSubmit"
      @cancel="showRecordModal = false"
      :confirm-loading="recordSubmitting"
      ok-text="确定"
      cancel-text="取消"
      width="640px"
      :mask-closable="false"
    >
      <a-form :model="recordForm" layout="vertical">
        <a-form-item label="项目名称">
          <a-input v-model:value="recordForm.projectName" disabled />
        </a-form-item>
        <a-form-item label="维护人员">
          <a-input v-model:value="recordForm.maintainerName" placeholder="维护人员姓名" />
        </a-form-item>
        <a-form-item label="维护日期" required>
          <a-input v-model:value="recordForm._maintenanceDate" placeholder="如：20260825" maxlength="8" style="width: 100%" />
        </a-form-item>
        <a-form-item label="问题描述">
          <a-textarea v-model:value="recordForm.problemDescription" placeholder="描述维护时发现的问题" :rows="3" />
        </a-form-item>
        <a-form-item label="解决方案">
          <a-textarea v-model:value="recordForm.solution" placeholder="解决方案详情" :rows="3" />
        </a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="状态">
              <a-select v-model:value="recordForm.status">
                <a-select-option :value="0">未处理</a-select-option>
                <a-select-option :value="1">已处理</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="处理意见">
              <a-select v-model:value="recordForm.resolutionOpinion">
                <a-select-option :value="0">待解决</a-select-option>
                <a-select-option :value="1">待观望</a-select-option>
                <a-select-option :value="2">已解决</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="备注">
          <a-textarea v-model:value="recordForm.remark" placeholder="备注信息" :rows="2" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message, Modal } from 'ant-design-vue';
import {
  ArrowLeftOutlined,
  ReloadOutlined,
  EditOutlined,
  PlusOutlined
} from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import projectApi from '@/api/project';
import appApi from '@/api/app';
import maintenanceApi from '@/api/maintenance';

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const hasManagePermission = computed(() => userStore.hasPermission('projects:manage'));

const loading = ref(false);
const project = ref(null);
const appOptions = ref([]);

// 维护记录
const maintenanceRecords = ref([]);
const maintenanceLoading = ref(false);
const maintenancePagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`,
});

// 编辑项目弹窗
const showEditModal = ref(false);
const editSubmitting = ref(false);
const editForm = ref({
  title: '',
  code: '',
  brief: '',
  description: '',
  devices: [],
});

// 维护记录弹窗
const showRecordModal = ref(false);
const recordSubmitting = ref(false);
const editingRecord = ref(null);
const recordForm = ref({
  projectName: '',
  maintainerName: '',
  problemDescription: '',
  solution: '',
  status: 0,
  resolutionOpinion: 0,
  remark: '',
  maintenanceDate: null,
  _maintenanceDate: '',
});

const projectId = computed(() => route.params.id);

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

const formatDate = (val) => {
  if (!val) return '-';
  const s = String(val);
  if (s.length === 8) {
    return `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}`;
  }
  return s;
};

const resolutionColor = (val) => {
  const colors = { 0: 'orange', 1: 'blue', 2: 'green' };
  return colors[val] || 'default';
};

const resolutionText = (val) => {
  const texts = { 0: '待解决', 1: '待观望', 2: '已解决' };
  return texts[val] || '-';
};

const loadProject = async () => {
  loading.value = true;
  try {
    const res = await projectApi.get(projectId.value);
    if (res.code === 200 && res.data) {
      project.value = res.data;
    } else {
      message.error(res.msg || '加载项目详情失败');
    }
  } catch (err) {
    message.error('加载项目详情失败');
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const loadMaintenanceRecords = async () => {
  maintenanceLoading.value = true;
  try {
    const res = await maintenanceApi.list({
      page: maintenancePagination.value.current,
      pageSize: maintenancePagination.value.pageSize,
      projectId: projectId.value,
    });
    if (res.code === 200) {
      maintenanceRecords.value = res.data || [];
      maintenancePagination.value.total = res.total || 0;
    }
  } catch (err) {
    console.error('加载维护记录失败:', err);
  } finally {
    maintenanceLoading.value = false;
  }
};

const loadAppOptions = async () => {
  if (appOptions.value.length > 0) return;
  try {
    const res = await appApi.listAll();
    if (res.code === 200) {
      appOptions.value = (res.data || []).map((a) => ({
        label: `${a.name} (${a.code})`,
        value: a.id,
      }));
    }
  } catch (err) {
    console.error('加载应用列表失败:', err);
  }
};

const refreshData = () => {
  loadProject();
  loadMaintenanceRecords();
};

const handleMaintenanceTableChange = (pag) => {
  maintenancePagination.value.current = pag.current;
  maintenancePagination.value.pageSize = pag.pageSize;
  loadMaintenanceRecords();
};

const goBack = () => {
  router.push('/projects');
};

// --- 编辑项目 ---

const openEditModal = async () => {
  await loadAppOptions();
  const data = project.value;
  editForm.value = {
    title: data.title,
    code: data.code,
    brief: data.brief || '',
    description: data.description || '',
    devices: (data.devices || []).map((d) => ({
      uid: d.id,
      code: d.code,
      ip: d.ip,
      sshPort: d.sshPort || 22,
      sshUser: d.sshUser || '',
      sshPassword: d.sshPassword || '',
      remark: d.remark || '',
      appIds: (d.apps || []).map((a) => a.id),
    })),
  };
  showEditModal.value = true;
};

const emptyDevice = () => ({
  uid: Date.now().toString() + Math.random().toString(36).slice(2, 6),
  code: '',
  ip: '',
  sshPort: 22,
  sshUser: '',
  sshPassword: '',
  remark: '',
  appIds: [],
});

const addDevice = () => {
  editForm.value.devices.push(emptyDevice());
};

const removeDevice = (index) => {
  editForm.value.devices.splice(index, 1);
};

const handleEditSubmit = async () => {
  if (!editForm.value.title.trim()) {
    message.error('请输入项目标题');
    return;
  }
  if (!editForm.value.code.trim()) {
    message.error('请输入项目 CODE');
    return;
  }
  for (const d of editForm.value.devices) {
    if (!d.code.trim()) {
      message.error('请填写所有设备的 CODE');
      return;
    }
    if (!d.ip.trim()) {
      message.error('请填写所有设备的 IP');
      return;
    }
  }

  const payload = {
    title: editForm.value.title,
    code: editForm.value.code,
    brief: editForm.value.brief,
    description: editForm.value.description,
    devices: editForm.value.devices.map((d) => ({
      code: d.code,
      ip: d.ip,
      sshPort: d.sshPort,
      sshUser: d.sshUser,
      sshPassword: d.sshPassword,
      remark: d.remark,
      appIds: d.appIds,
    })),
  };

  editSubmitting.value = true;
  try {
    await projectApi.update(projectId.value, payload);
    message.success('更新成功');
    showEditModal.value = false;
    loadProject();
  } catch (err) {
    message.error(err.message || '操作失败');
  } finally {
    editSubmitting.value = false;
  }
};

// --- 维护记录 CRUD ---

const resetRecordForm = () => {
  recordForm.value = {
    projectName: project.value?.title || '',
    maintainerName: userStore.realName || '',
    problemDescription: '',
    solution: '',
    status: 0,
    resolutionOpinion: 0,
    remark: '',
    maintenanceDate: null,
    _maintenanceDate: '',
  };
};

const openCreateRecord = () => {
  editingRecord.value = null;
  resetRecordForm();
  showRecordModal.value = true;
};

const editRecord = (record) => {
  editingRecord.value = record;
  recordForm.value = {
    projectName: record.projectName,
    maintainerName: record.maintainerName || '',
    problemDescription: record.problemDescription || '',
    solution: record.solution || '',
    status: record.status ?? 0,
    resolutionOpinion: record.resolutionOpinion ?? 0,
    remark: record.remark || '',
    maintenanceDate: record.maintenanceDate,
    _maintenanceDate: formatDate(record.maintenanceDate),
  };
  showRecordModal.value = true;
};

const handleRecordSubmit = async () => {
  if (!recordForm.value._maintenanceDate) {
    message.warning('请填写维护日期');
    return;
  }

  recordSubmitting.value = true;
  try {
    const dateStr = String(recordForm.value._maintenanceDate);
    const dateInt = parseInt(dateStr.replace(/-/g, ''), 10);

    const data = {
      projectId: projectId.value,
      projectName: recordForm.value.projectName,
      maintainerName: recordForm.value.maintainerName,
      problemDescription: recordForm.value.problemDescription,
      solution: recordForm.value.solution,
      status: recordForm.value.status,
      resolutionOpinion: recordForm.value.resolutionOpinion,
      remark: recordForm.value.remark,
      maintenanceDate: dateInt,
    };

    if (editingRecord.value) {
      await maintenanceApi.update(editingRecord.value.id, data);
      message.success('更新成功');
    } else {
      await maintenanceApi.create(data);
      message.success('创建成功');
    }

    showRecordModal.value = false;
    loadMaintenanceRecords();
    loadProject();
  } catch (err) {
    message.error(err.message || '操作失败');
  } finally {
    recordSubmitting.value = false;
  }
};

const deleteRecord = (record) => {
  Modal.confirm({
    title: '确认删除',
    content: `确定要删除这条维护记录吗？`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await maintenanceApi.delete(record.id);
        message.success('删除成功');
        loadMaintenanceRecords();
      } catch (err) {
        message.error('删除失败');
      }
    },
  });
};

onMounted(() => {
  loadProject();
  loadMaintenanceRecords();
});
</script>

<style scoped>
.project-detail-page {
  width: 100%;
}

.page-header-section {
  background: linear-gradient(135deg, rgba(85, 121, 245, 0.05) 0%, rgba(16, 185, 129, 0.05) 100%);
  border: 1px solid var(--border-light);
  margin-bottom: 24px;
  padding: 24px 28px;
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
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.back-btn {
  color: var(--text-secondary);
  padding: 4px 8px;
  margin-left: -8px;
}

.page-title {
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

.project-code {
  margin-left: 4px;
}

.header-right {
  display: flex;
  align-items: center;
}

.btn-primary {
  background: var(--gradient-primary);
  border: none;
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  &:hover {
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }
}

.btn-secondary {
  transition: all var(--transition-normal);
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  :deep(.ant-card-head) {
    border-bottom: 1px solid var(--border-light);
  }
  :deep(.ant-card-body) {
    padding: 20px 24px;
  }
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
  margin-right: 8px;
}

.devices-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.devices-table {
  margin-top: 8px;
}

.maintenance-table {
  margin-top: 4px;
}

@media (max-width: 768px) {
  .page-header-section {
    padding: 20px;
  }

  .page-title {
    font-size: 20px;
  }

  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .header-right {
    justify-content: flex-end;
  }
}
</style>
