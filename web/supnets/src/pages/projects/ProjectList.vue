<template>
  <div class="project-list-page">
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">项目管理</h1>
          <p class="page-subtitle">管理项目及其设备，维护时按部署应用批量生成代理</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索项目标题或 CODE"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button @click="refreshData" class="btn-secondary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="openCreateModal" v-if="hasManagePermission" class="btn-primary">
              <template #icon><PlusOutlined /></template>
              新增项目
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="projectList"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'code'">
            <a-tag color="blue">{{ record.code }}</a-tag>
          </template>
          <template v-else-if="column.key === 'deviceCount'">
            <a-tag color="cyan">{{ record.devices?.length || 0 }} 台设备</a-tag>
          </template>
          <template v-else-if="column.key === 'createdAt'">
            {{ formatTimestamp(record.createdAt) }}
          </template>
          <template v-else-if="column.key === 'lastMaintainedAt'">
            {{ formatTimestamp(record.lastMaintainedAt) }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewDetail(record)">
                详情
              </a-button>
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

    <!-- 创建/编辑项目弹窗 -->
    <a-modal
      v-model:open="showModal"
      :title="editingRecord ? '编辑项目' : '新增项目'"
      @ok="handleSubmit"
      @cancel="showModal = false"
      :confirmLoading="submitting"
      ok-text="确定"
      cancel-text="取消"
      width="960px"
    >
      <a-form :model="form" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="项目标题" required>
              <a-input v-model:value="form.title" placeholder="如：城市大脑" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="项目 CODE" required>
              <a-input v-model:value="form.code" placeholder="如：csdn（用于代理命名）" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="简介">
          <a-input v-model:value="form.brief" placeholder="一句话简介" />
        </a-form-item>
        <a-form-item label="描述">
          <a-textarea v-model:value="form.description" placeholder="项目详细描述" :rows="2" />
        </a-form-item>

        <a-divider orientation="left">设备列表</a-divider>

        <div class="devices-section">
          <a-button type="dashed" block @click="addDevice" v-if="hasManagePermission">
            <template #icon><PlusOutlined /></template>
            添加设备
          </a-button>

          <a-table
            :data-source="form.devices"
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
            <a-table-column title="操作" key="action" width="60" v-if="hasManagePermission">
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

    <!-- 详情抽屉 -->
    <a-drawer v-model:open="detailDrawerVisible" title="项目详情" width="640">
      <div v-if="detailRecord">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="项目标题">{{ detailRecord.title }}</a-descriptions-item>
          <a-descriptions-item label="项目 CODE">
            <a-tag color="blue">{{ detailRecord.code }}</a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="简介">{{ detailRecord.brief || '-' }}</a-descriptions-item>
          <a-descriptions-item label="描述">{{ detailRecord.description || '-' }}</a-descriptions-item>
          <a-descriptions-item label="创建日期">{{ formatTimestamp(detailRecord.createdAt) }}</a-descriptions-item>
          <a-descriptions-item label="上次维护日期">{{ formatTimestamp(detailRecord.lastMaintainedAt) }}</a-descriptions-item>
        </a-descriptions>

        <h4 style="margin: 20px 0 12px">设备列表（{{ detailRecord.devices?.length || 0 }}）</h4>
        <a-collapse v-model:activeKey="detailActiveKeys">
          <a-collapse-panel
            v-for="device in detailRecord.devices || []"
            :key="device.id"
            :header="`${device.code || '-'} — ${device.ip || '-'}`"
          >
            <a-descriptions :column="1" size="small" bordered>
              <a-descriptions-item label="SSH">{{ device.sshUser || '-' }}@{{ device.ip || '-' }}:{{ device.sshPort || '-' }}</a-descriptions-item>
              <a-descriptions-item label="备注">{{ device.remark || '-' }}</a-descriptions-item>
              <a-descriptions-item label="部署的应用">
                <a-space wrap>
                  <a-tag v-for="app in device.apps || []" :key="app.id" color="geekblue">
                    {{ app.name }}（{{ app.code }}）
                  </a-tag>
                  <span v-if="!(device.apps || []).length">-</span>
                </a-space>
              </a-descriptions-item>
            </a-descriptions>
          </a-collapse-panel>
        </a-collapse>
      </div>
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { message, Modal } from 'ant-design-vue';
import { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import projectApi from '@/api/project';
import appApi from '@/api/app';

const userStore = useUserStore();
const hasManagePermission = computed(() => userStore.hasPermission('projects:manage'));

const loading = ref(false);
const submitting = ref(false);
const projectList = ref([]);
const searchText = ref('');
const showModal = ref(false);
const detailDrawerVisible = ref(false);
const detailRecord = ref(null);
const detailActiveKeys = ref([]);
const editingRecord = ref(null);
const appOptions = ref([]);

const form = ref({
  title: '',
  code: '',
  brief: '',
  description: '',
  devices: [],
});

const pagination = ref({
  current: 1,
  pageSize: 20,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`,
});

const columns = [
  { title: '项目标题', dataIndex: 'title', key: 'title', width: 180 },
  { title: '项目 CODE', key: 'code', width: 130 },
  { title: '简介', dataIndex: 'brief', key: 'brief', ellipsis: true },
  { title: '设备数', key: 'deviceCount', width: 110 },
  { title: '创建日期', key: 'createdAt', width: 180 },
  { title: '上次维护日期', key: 'lastMaintainedAt', width: 180 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' },
];

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

const refreshData = async () => {
  loading.value = true;
  try {
    const res = await projectApi.list({
      page: pagination.value.current,
      pageSize: pagination.value.pageSize,
      keyword: searchText.value,
    });
    if (res.code === 200) {
      projectList.value = res.data || [];
      pagination.value.total = res.total || 0;
    } else {
      message.error(res.msg || '加载失败');
    }
  } catch (err) {
    message.error('加载失败');
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  pagination.value.current = 1;
  refreshData();
};

const handleTableChange = (page) => {
  pagination.value.current = page.current;
  pagination.value.pageSize = page.pageSize;
  refreshData();
};

const loadAppOptions = async () => {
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

const openCreateModal = async () => {
  editingRecord.value = null;
  form.value = { title: '', code: '', brief: '', description: '', devices: [] };
  showModal.value = true;
  if (appOptions.value.length === 0) await loadAppOptions();
};

const editRecord = async (record) => {
  editingRecord.value = record;
  try {
    const res = await projectApi.get(record.id);
    if (res.code === 200 && res.data) {
      const data = res.data;
      form.value = {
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
      showModal.value = true;
      if (appOptions.value.length === 0) await loadAppOptions();
    }
  } catch (err) {
    message.error('加载项目详情失败');
  }
};

const addDevice = () => {
  form.value.devices.push(emptyDevice());
};

const removeDevice = (index) => {
  form.value.devices.splice(index, 1);
};

const viewDetail = (record) => {
  detailRecord.value = record;
  detailDrawerVisible.value = true;
  detailActiveKeys.value = [];
  projectApi.get(record.id).then((res) => {
    if (res.code === 200 && res.data) {
      detailRecord.value = res.data;
      detailActiveKeys.value = (res.data.devices || []).map((d) => d.id);
    }
  });
};

const handleSubmit = async () => {
  if (!form.value.title.trim()) {
    message.error('请输入项目标题');
    return;
  }
  if (!form.value.code.trim()) {
    message.error('请输入项目 CODE');
    return;
  }
  for (const d of form.value.devices) {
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
    title: form.value.title,
    code: form.value.code,
    brief: form.value.brief,
    description: form.value.description,
    devices: form.value.devices.map((d) => ({
      code: d.code,
      ip: d.ip,
      sshPort: d.sshPort,
      sshUser: d.sshUser,
      sshPassword: d.sshPassword,
      remark: d.remark,
      appIds: d.appIds,
    })),
  };

  submitting.value = true;
  try {
    if (editingRecord.value) {
      await projectApi.update(editingRecord.value.id, payload);
      message.success('更新成功');
    } else {
      await projectApi.create(payload);
      message.success('创建成功');
    }
    showModal.value = false;
    refreshData();
  } catch (err) {
    message.error(err.message || '操作失败');
  } finally {
    submitting.value = false;
  }
};

const deleteRecord = (record) => {
  Modal.confirm({
    title: '删除项目',
    content: `确定要删除项目 "${record.title}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await projectApi.delete(record.id);
        message.success('删除成功');
        refreshData();
      } catch (err) {
        message.error('删除失败');
      }
    },
  });
};

onMounted(() => {
  refreshData();
});
</script>

<style scoped>
.project-list-page {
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

.table-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  .ant-card-body {
    padding: 24px;
  }
}

.devices-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.devices-table {
  margin-top: 8px;
}
</style>
