<template>
  <div class="role-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">角色管理</h1>
          <p class="page-subtitle">管理系统角色和权限</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button
              v-if="hasCreatePermission"
              type="primary"
              @click="showCreateModal = true"
              class="btn-primary"
            >
              <template #icon><UserAddOutlined /></template>
              新增角色
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="roles"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewRole(record)">
                详情
              </a-button>
              <a-button
                v-if="hasUpdatePermission"
                type="link"
                size="small"
                @click="editRole(record)"
              >
                编辑
              </a-button>
              <a-button
                v-if="hasDeletePermission"
                type="link"
                size="small"
                danger
                @click="deleteRole(record)"
              >
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建角色对话框 -->
    <CreateRoleModal
      v-if="showCreateModal"
      :visible="showCreateModal"
      @update:visible="showCreateModal = $event"
      @success="handleCreateSuccess"
    />

    <!-- 编辑角色对话框 -->
    <EditRoleModal
      v-if="showEditModal"
      :visible="showEditModal"
      :role="editingRole"
      @update:visible="showEditModal = $event"
      @success="handleEditSuccess"
    />

    <!-- 查看角色详情 -->
    <RoleDetailModal
      v-if="showDetailModal"
      :visible="showDetailModal"
      :role="selectedRole"
      @update:visible="showDetailModal = $event"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { message, Modal } from 'ant-design-vue';
import {
  ReloadOutlined,
  UserOutlined,
  UserAddOutlined
} from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';

// 对话框组件
import CreateRoleModal from './CreateRoleModal.vue';
import EditRoleModal from './EditRoleModal.vue';
import RoleDetailModal from './RoleDetailModal.vue';

// API 接口
import userApi from '@/api/user';

const userStore = useUserStore();

const hasCreatePermission = computed(() => userStore.hasPermission('roles:create'));
const hasUpdatePermission = computed(() => userStore.hasPermission('roles:update'));
const hasDeletePermission = computed(() => userStore.hasPermission('roles:delete'));

// 加载状态
const loading = ref(false);

// 对话框状态
const showCreateModal = ref(false);
const showEditModal = ref(false);
const showDetailModal = ref(false);
const editingRole = ref(null);
const selectedRole = ref(null);

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 角色数据
const roles = ref([]);

// 表格列
const columns = [
  {
    title: '角色代码',
    dataIndex: 'code',
    key: 'code',
    width: 120
  },
  {
    title: '角色名称',
    dataIndex: 'name',
    key: 'name',
    width: 150
  },
  {
    title: '角色描述',
    dataIndex: 'description',
    key: 'description',
    ellipsis: true
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 150,
    customRender: ({ text }) => formatTimestamp(text)
  },
  {
    title: '更新时间',
    dataIndex: 'updatedAt',
    key: 'updatedAt',
    width: 150,
    customRender: ({ text }) => formatTimestamp(text)
  },
  {
    title: '操作',
    key: 'action',
    width: 180,
    fixed: 'right'
  }
];

// 格式化时间戳
const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const response = await userApi.listRoles();
    if (response.code === 200) {
      roles.value = response.data;
      pagination.value.total = response.data.length;
    } else {
      message.error(response.msg || '加载数据失败');
    }
  } catch (error) {
    message.error('加载数据失败');
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// 表格变化
const handleTableChange = (page) => {
  pagination.value.current = page.current;
  pagination.value.pageSize = page.pageSize;
  refreshData();
};

// 创建成功
const handleCreateSuccess = () => {
  showCreateModal.value = false;
  refreshData();
  message.success('角色创建成功');
};

// 编辑成功
const handleEditSuccess = () => {
  showEditModal.value = false;
  refreshData();
  message.success('角色更新成功');
};

// 查看角色
const viewRole = (role) => {
  selectedRole.value = role;
  showDetailModal.value = true;
};

// 编辑角色
const editRole = (role) => {
  editingRole.value = role;
  showEditModal.value = true;
};

// 删除角色
const deleteRole = (role) => {
  Modal.confirm({
    title: '删除角色',
    content: `确定要删除角色 "${role.name}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await userApi.deleteRole(role.id);
        message.success('角色已删除');
        refreshData();
      } catch (error) {
        message.error('操作失败');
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
.role-list-page {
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
