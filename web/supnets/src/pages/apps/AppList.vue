<template>
  <div class="app-list-page">
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">应用管理</h1>
          <p class="page-subtitle">管理预设应用模板，快速为客户端批量创建代理</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索应用名称或 CODE"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="openCreateModal" v-if="hasManagePermission" class="btn-primary">
              <template #icon><PlusOutlined /></template>
              新增应用
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="appList"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'code'">
            <a-tag color="blue">{{ record.code }}</a-tag>
          </template>
          <template v-else-if="column.key === 'portCount'">
            <a-tag color="cyan">{{ record.ports?.length || 0 }} 个端口</a-tag>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-tag :color="record.enabled ? 'green' : 'default'">
              {{ record.enabled ? '启用' : '禁用' }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'createdAt'">
            {{ formatTimestamp(record.createdAt) }}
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

    <!-- 创建/编辑应用弹窗 -->
    <a-modal
      v-model:open="showModal"
      :title="editingRecord ? '编辑应用' : '新增应用'"
      @ok="handleSubmit"
      @cancel="showModal = false"
      :confirmLoading="submitting"
      ok-text="确定"
      cancel-text="取消"
      width="800px"
    >
      <a-form :model="form" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="应用名称" required>
              <a-input v-model:value="form.name" placeholder="请输入应用名称" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="CODE 前缀" required>
              <a-input v-model:value="form.code" placeholder="代理名称前缀，如 MYAPP" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="排序">
              <a-input-number v-model:value="form.sortOrder" :min="0" style="width: 100%" placeholder="数字越小越靠前" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="状态">
              <a-switch v-model:checked="form.enabled" checked-children="启用" un-checked-children="禁用" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="描述">
          <a-textarea v-model:value="form.description" placeholder="请输入应用描述" :rows="2" />
        </a-form-item>

        <a-divider orientation="left">端口配置</a-divider>

        <div class="ports-section">
          <a-button type="dashed" block @click="addPort" v-if="hasManagePermission">
            <template #icon><PlusOutlined /></template>
            添加端口
          </a-button>

          <a-table
            :data-source="form.ports"
            :pagination="false"
            size="small"
            row-key="id"
            class="ports-table"
          >
            <template #bodyCell="{ column, record, index }">
              <template v-if="column.key === 'name'">
                <a-input v-model:value="record.name" placeholder="端口名称" size="small" />
              </template>
              <template v-else-if="column.key === 'proxyType'">
                <a-select v-model:value="record.proxyType" size="small" style="width: 100%">
                  <a-select-option value="tcp">TCP</a-select-option>
                  <a-select-option value="udp">UDP</a-select-option>
                  <a-select-option value="http">HTTP</a-select-option>
                  <a-select-option value="https">HTTPS</a-select-option>
                  <a-select-option value="stcp">STCP</a-select-option>
                  <a-select-option value="xtcp">XTCP</a-select-option>
                </a-select>
              </template>
              <template v-else-if="column.key === 'port'">
                <a-input-number v-model:value="record.port" :min="1" :max="65535" size="small" style="width: 100%" placeholder="本地端口" />
              </template>
              <template v-else-if="column.key === 'description'">
                <a-input v-model:value="record.description" placeholder="描述" size="small" />
              </template>
              <template v-else-if="column.key === 'sortOrder'">
                <a-input-number v-model:value="record.sortOrder" :min="0" size="small" style="width: 80px" />
              </template>
              <template v-else-if="column.key === 'action'">
                <a-button type="link" danger size="small" @click="removePort(index)">
                  删除
                </a-button>
              </template>
            </template>
            <template #columns>
              <a-table-column title="端口名称" key="name" width="160" />
              <a-table-column title="代理类型" key="proxyType" width="100" />
              <a-table-column title="本地端口" key="port" width="120" />
              <a-table-column title="描述" key="description" />
              <a-table-column title="排序" key="sortOrder" width="80" />
              <a-table-column title="操作" key="action" width="60" v-if="hasManagePermission" />
            </template>
          </a-table>
        </div>
      </a-form>
    </a-modal>

    <!-- 详情弹窗 -->
    <a-drawer
      v-model:open="detailDrawerVisible"
      title="应用详情"
      width="560"
    >
      <div v-if="detailRecord">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="应用名称">{{ detailRecord.name }}</a-descriptions-item>
          <a-descriptions-item label="CODE 前缀">
            <a-tag color="blue">{{ detailRecord.code }}</a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="描述">{{ detailRecord.description || '-' }}</a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-tag :color="detailRecord.enabled ? 'green' : 'default'">
              {{ detailRecord.enabled ? '启用' : '禁用' }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="端口数">{{ detailRecord.ports?.length || 0 }}</a-descriptions-item>
          <a-descriptions-item label="创建时间">{{ formatTimestamp(detailRecord.createdAt) }}</a-descriptions-item>
        </a-descriptions>

        <h4 style="margin: 20px 0 12px">端口列表</h4>
        <a-table
          :data-source="detailRecord.ports || []"
          :pagination="false"
          size="small"
          row-key="id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'proxyType'">
              <a-tag :color="getTypeColor(record.proxyType)">{{ record.proxyType?.toUpperCase() }}</a-tag>
            </template>
          </template>
          <template #columns>
            <a-table-column title="名称" dataIndex="name" key="name" />
            <a-table-column title="类型" key="proxyType" width="80" />
            <a-table-column title="本地端口" dataIndex="port" key="port" width="100" />
            <a-table-column title="描述" dataIndex="description" key="description" />
          </template>
        </a-table>
      </div>
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { message, Modal } from 'ant-design-vue';
import { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import appApi from '@/api/app';

const userStore = useUserStore();
const hasManagePermission = computed(() => userStore.hasPermission('apps:manage'));

const loading = ref(false);
const submitting = ref(false);
const appList = ref([]);
const searchText = ref('');
const showModal = ref(false);
const detailDrawerVisible = ref(false);
const detailRecord = ref(null);
const editingRecord = ref(null);

const form = ref({
  name: '',
  code: '',
  description: '',
  icon: '',
  sortOrder: 0,
  enabled: true,
  ports: []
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
  { title: '应用名称', dataIndex: 'name', key: 'name', width: 200 },
  { title: 'CODE 前缀', key: 'code', width: 150 },
  { title: '端口数量', key: 'portCount', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '排序', dataIndex: 'sortOrder', key: 'sortOrder', width: 80 },
  { title: '创建时间', key: 'createdAt', width: 180 },
  { title: '操作', key: 'action', width: 180, fixed: 'right' },
];

const getTypeColor = (type) => {
  const colors = {
    tcp: 'blue',
    udp: 'cyan',
    http: 'green',
    https: 'purple',
    stcp: 'orange',
    xtcp: 'red',
  };
  return colors[type] || 'default';
};

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

const refreshData = async () => {
  loading.value = true;
  try {
    const res = await appApi.list({
      page: pagination.value.current,
      pageSize: pagination.value.pageSize,
      keyword: searchText.value,
    });
    if (res.code === 200) {
      appList.value = res.data || [];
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

const openCreateModal = () => {
  editingRecord.value = null;
  form.value = {
    name: '',
    code: '',
    description: '',
    icon: '',
    sortOrder: 0,
    enabled: true,
    ports: []
  };
  showModal.value = true;
};

const viewDetail = (record) => {
  detailRecord.value = record;
  detailDrawerVisible.value = true;
  if (!record.ports || record.ports.length === 0) {
    appApi.get(record.id).then(res => {
      if (res.code === 200 && res.data) {
        detailRecord.value = res.data;
      }
    });
  }
};

const editRecord = (record) => {
  editingRecord.value = record;
  appApi.get(record.id).then(res => {
    if (res.code === 200 && res.data) {
      const data = res.data;
      form.value = {
        name: data.name,
        code: data.code,
        description: data.description || '',
        icon: data.icon || '',
        sortOrder: data.sortOrder || 0,
        enabled: data.enabled,
        ports: (data.ports || []).map(p => ({
          id: p.id,
          name: p.name,
          description: p.description || '',
          proxyType: p.proxyType,
          port: p.port,
          sortOrder: p.sortOrder || 0,
        }))
      };
      showModal.value = true;
    }
  });
};

const addPort = () => {
  form.value.ports.push({
    id: Date.now().toString(),
    name: '',
    description: '',
    proxyType: 'tcp',
    port: null,
    sortOrder: form.value.ports.length,
  });
};

const removePort = (index) => {
  form.value.ports.splice(index, 1);
};

const handleSubmit = async () => {
  if (!form.value.name.trim()) {
    message.error('请输入应用名称');
    return;
  }
  if (!form.value.code.trim()) {
    message.error('请输入 CODE 前缀');
    return;
  }
  if (form.value.ports.length === 0) {
    message.error('请至少添加一个端口');
    return;
  }
  for (const p of form.value.ports) {
    if (!p.name.trim()) {
      message.error('请填写所有端口的名称');
      return;
    }
    if (!p.port) {
      message.error('请填写所有端口的本地端口');
      return;
    }
  }

  submitting.value = true;
  try {
    if (editingRecord.value) {
      await appApi.update(editingRecord.value.id, form.value);
      message.success('更新成功');
    } else {
      await appApi.create(form.value);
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
    title: '删除应用',
    content: `确定要删除应用 "${record.name}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await appApi.delete(record.id);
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
.app-list-page {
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

.table-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  .ant-card-body {
    padding: 24px;
  }
}

.ports-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ports-table {
  margin-top: 8px;
}
</style>
