<template>
  <div class="port-range-list-page">
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">端口段配置</h1>
          <p class="page-subtitle">管理系统可用的代理端口段范围</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="openCreateModal" class="btn-primary">
              <template #icon><PlusOutlined /></template>
              新增端口段
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="portRanges"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'portRange'">
            <span class="port-range-text">
              {{ record.startPort }} - {{ record.endPort }}
            </span>
            <span class="port-count">
              ({{ record.endPort - record.startPort + 1 }} 个端口)
            </span>
          </template>
          <template v-else-if="column.key === 'protocol'">
            <a-tag :color="getProtocolColor(record.protocol)">
              {{ getProtocolName(record.protocol) }}
            </a-tag>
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
              <a-button type="link" size="small" @click="editRecord(record)">
                编辑
              </a-button>
              <a-button type="link" size="small" danger @click="deleteRecord(record)">
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建/编辑端口段弹窗 -->
    <a-modal
      v-model:open="showModal"
      :title="editingRecord ? '编辑端口段' : '新增端口段'"
      @ok="handleSubmit"
      @cancel="showModal = false"
      :confirmLoading="submitting"
      ok-text="确定"
      cancel-text="取消"
    >
      <a-form :model="form" layout="vertical" ref="formRef">
        <a-form-item label="名称" required>
          <a-input v-model:value="form.name" placeholder="请输入端口段名称" />
        </a-form-item>
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="起始端口" required>
              <a-input-number
                v-model:value="form.startPort"
                :min="1"
                :max="65535"
                style="width: 100%"
                placeholder="起始端口"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="结束端口" required>
              <a-input-number
                v-model:value="form.endPort"
                :min="1"
                :max="65535"
                style="width: 100%"
                placeholder="结束端口"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="协议类型">
          <a-select v-model:value="form.protocol" style="width: 100%">
            <a-select-option value="all">全部协议</a-select-option>
            <a-select-option value="tcp">仅 TCP</a-select-option>
            <a-select-option value="udp">仅 UDP</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="状态">
          <a-switch v-model:checked="form.enabled" checked-children="启用" un-checked-children="禁用" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { message, Modal } from 'ant-design-vue';
import { ReloadOutlined, PlusOutlined } from '@ant-design/icons-vue';
import portRangeApi from '@/api/portRange';

const loading = ref(false);
const submitting = ref(false);
const portRanges = ref([]);
const showModal = ref(false);
const editingRecord = ref(null);
const formRef = ref(null);

const form = ref({
  name: '',
  startPort: 6000,
  endPort: 6999,
  protocol: 'all',
  enabled: true,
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
  { title: '名称', dataIndex: 'name', key: 'name', width: 200 },
  { title: '端口范围', key: 'portRange', width: 280 },
  { title: '协议', key: 'protocol', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '创建时间', key: 'createdAt', width: 180 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' },
];

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

const getProtocolColor = (protocol) => {
  const colors = {
    all: 'blue',
    tcp: 'green',
    udp: 'orange',
  };
  return colors[protocol] || 'default';
};

const getProtocolName = (protocol) => {
  const names = {
    all: '全部协议',
    tcp: 'TCP',
    udp: 'UDP',
  };
  return names[protocol] || protocol;
};

const refreshData = async () => {
  loading.value = true;
  try {
    const res = await portRangeApi.list({
      page: pagination.value.current,
      pageSize: pagination.value.pageSize,
    });
    if (res.code === 200) {
      portRanges.value = res.data || [];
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

const handleTableChange = (page) => {
  pagination.value.current = page.current;
  pagination.value.pageSize = page.pageSize;
  refreshData();
};

const openCreateModal = () => {
  editingRecord.value = null;
  form.value = {
    name: '',
    startPort: 6000,
    endPort: 6999,
    protocol: 'all',
    enabled: true,
  };
  showModal.value = true;
};

const editRecord = (record) => {
  editingRecord.value = record;
  form.value = {
    name: record.name,
    startPort: record.startPort,
    endPort: record.endPort,
    protocol: record.protocol,
    enabled: record.enabled,
  };
  showModal.value = true;
};

const handleSubmit = async () => {
  if (!form.value.name) {
    message.error('请输入端口段名称');
    return;
  }
  if (!form.value.startPort || !form.value.endPort) {
    message.error('请输入端口范围');
    return;
  }
  if (form.value.startPort > form.value.endPort) {
    message.error('起始端口不能大于结束端口');
    return;
  }

  submitting.value = true;
  try {
    if (editingRecord.value) {
      await portRangeApi.update(editingRecord.value.id, form.value);
      message.success('更新成功');
    } else {
      await portRangeApi.create(form.value);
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
    title: '删除端口段',
    content: `确定要删除端口段 "${record.name}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await portRangeApi.delete(record.id);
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
.port-range-list-page {
  width: 100%;
}

.port-range-text {
  font-weight: 600;
  font-family: monospace;
  color: #1a1a2e;
}

.port-count {
  margin-left: 8px;
  color: #8c8c8c;
  font-size: 12px;
}

.table-card {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  border-radius: 8px;
}
</style>
