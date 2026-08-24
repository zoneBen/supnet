<template>
  <div class="machine-alias-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">机器码别名管理</h1>
          <p class="page-subtitle">管理所有客户端机器码的别名和描述</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索机器码或别名"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="showCreateModal" class="btn-primary">
              <template #icon><PlusOutlined /></template>
              新增别名
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="filteredMachineAliases"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'machineCode'">
            <a-tooltip :title="record.machineCode">
              <span style="font-family: monospace; font-size: 12px;">
                {{ record.machineCode.length > 20 ? record.machineCode.substring(0, 20) + '...' : record.machineCode }}
              </span>
            </a-tooltip>
          </template>
          <template v-else-if="column.key === 'description'">
            <a-tooltip :title="record.description">
              <span style="max-width: 200px; display: inline-block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                {{ record.description || '-' }}
              </span>
            </a-tooltip>
          </template>
          <template v-else-if="column.key === 'createdAt'">
            {{ formatDate(record.createdAt) }}
          </template>
          <template v-else-if="column.key === 'updatedAt'">
            {{ formatDate(record.updatedAt) }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="editMachineAlias(record)">
                编辑
              </a-button>
              <a-button type="link" size="small" danger @click="deleteMachineAlias(record)">
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 新增/编辑机器码别名模态框 -->
    <a-modal
      v-model:open="aliasModalVisible"
      :title="editingAlias ? '编辑机器码别名' : '新增机器码别名'"
      ok-text="保存"
      cancel-text="取消"
      @ok="saveMachineAlias"
      width="500px"
    >
      <a-form
        ref="aliasFormRef"
        :model="aliasForm"
        layout="vertical"
      >
        <a-form-item label="机器码" name="machineCode">
          <a-input
            v-model:value="aliasForm.machineCode"
            placeholder="请输入机器码"
            :disabled="editingAlias"
            maxlength="100"
            show-count
          />
        </a-form-item>
        <a-form-item label="别名" name="alias">
          <a-input
            v-model:value="aliasForm.alias"
            placeholder="请输入别名"
            maxlength="50"
            show-count
          />
        </a-form-item>
        <a-form-item label="描述" name="description">
          <a-textarea
            v-model:value="aliasForm.description"
            placeholder="请输入描述"
            maxlength="200"
            show-count
            :rows="3"
          />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { message, Modal } from 'ant-design-vue';
import {
  ReloadOutlined,
  PlusOutlined
} from '@ant-design/icons-vue';
import { machineAliasApi } from '@/api/machineAlias';

// 搜索文本
const searchText = ref('');

// 加载状态
const loading = ref(false);

// 别名数据
const machineAliases = ref([]);

// 表格列
const columns = [
  {
    title: '机器码',
    key: 'machineCode',
    width: 250,
    ellipsis: true
  },
  {
    title: '别名',
    dataIndex: 'alias',
    key: 'alias',
    width: 150
  },
  {
    title: '描述',
    key: 'description',
    width: 200,
    ellipsis: true
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 150
  },
  {
    title: '更新时间',
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    width: 150
  },
  {
    title: '操作',
    key: 'action',
    width: 120,
    fixed: 'right'
  }
];

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 模态框状态
const aliasModalVisible = ref(false);
const editingAlias = ref(null);
const aliasFormRef = ref(null);
const aliasForm = ref({
  id: '',
  machineCode: '',
  alias: '',
  description: '',
});

// 过滤后的机器码别名
const filteredMachineAliases = computed(() => {
  if (!searchText.value) {
    return machineAliases.value;
  }
  const search = searchText.value.toLowerCase();
  return machineAliases.value.filter(
    a => a.machineCode.toLowerCase().includes(search) || a.alias.toLowerCase().includes(search)
  );
});

// 日期格式化
const formatDate = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp);
  return date.toLocaleString('zh-CN');
};

// 加载数据
const refreshData = async () => {
  loading.value = true;
  try {
    const data = await machineAliasApi.getList();
    machineAliases.value = data;
    pagination.value.total = data.length;
  } catch (error) {
    message.error('加载数据失败');
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// 搜索
const handleSearch = () => {
  pagination.value.current = 1;
};

// 表格变化
const handleTableChange = (page) => {
  pagination.value.current = page.current;
  pagination.value.pageSize = page.pageSize;
};

// 显示新增模态框
const showCreateModal = () => {
  editingAlias.value = null;
  aliasForm.value = {
    id: '',
    machineCode: '',
    alias: '',
    description: '',
  };
  aliasModalVisible.value = true;
};

// 编辑机器码别名
const editMachineAlias = (record) => {
  editingAlias.value = record;
  aliasForm.value = {
    id: record.id,
    machineCode: record.machineCode,
    alias: record.alias,
    description: record.description,
  };
  aliasModalVisible.value = true;
};

// 保存机器码别名
const saveMachineAlias = async () => {
  try {
    if (!aliasForm.value.machineCode.trim()) {
      message.warning('请输入机器码');
      return;
    }
    if (!aliasForm.value.alias.trim()) {
      message.warning('请输入别名');
      return;
    }

    if (editingAlias.value) {
      // 更新现有别名
      await machineAliasApi.update(aliasForm.value.id, {
        alias: aliasForm.value.alias,
        description: aliasForm.value.description,
      });
      message.success('别名更新成功');
    } else {
      // 创建新别名
      await machineAliasApi.create({
        machineCode: aliasForm.value.machineCode,
        alias: aliasForm.value.alias,
        description: aliasForm.value.description,
      });
      message.success('别名创建成功');
    }

    aliasModalVisible.value = false;
    // 重新加载数据
    refreshData();
  } catch (error) {
    message.error(error.message || '保存失败');
    console.error(error);
  }
};

// 删除机器码别名
const deleteMachineAlias = (record) => {
  Modal.confirm({
    title: '删除别名',
    content: `确定要删除机器码 "${record.machineCode}" 的别名 "${record.alias}" 吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      try {
        await machineAliasApi.delete(record.id);
        message.success('别名删除成功');
        refreshData();
      } catch (error) {
        message.error('删除失败');
        console.error(error);
      }
    }
  });
};

let refreshTimer = null;

onMounted(() => {
  refreshData();

  // 每30秒自动刷新
  refreshTimer = setInterval(refreshData, 30000);

  onUnmounted(() => {
    if (refreshTimer) {
      clearInterval(refreshTimer);
    }
  });
});
</script>

<style scoped>
.machine-alias-list-page {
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

.stats-cards {
  margin-bottom: 24px;
}

.stat-small-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);

  &:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }
}

.stat-small-content {
  display: flex;
  gap: 16px;
  align-items: center;
}

.stat-small-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-small-info {
  flex: 1;
}

.stat-small-value {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.2;
}

.stat-small-title {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.table-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);

  .ant-card-body {
    padding: 24px;
  }
}

@media (max-width: 768px) {
  .page-header-section {
    padding: 24px 20px;
  }

  .page-title {
    font-size: 22px;
  }

  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .header-right {
    flex-direction: column;
  }
}
</style>
