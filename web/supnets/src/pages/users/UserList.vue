<template>
  <div class="user-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">用户管理</h1>
          <p class="page-subtitle">管理系统用户和权限</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索用户名或真实姓名"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
            <a-button type="primary" @click="showCreateModal = true" class="btn-primary">
              <template #icon><UserAddOutlined /></template>
              新增用户
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <a-row :gutter="[20, 20]" class="stats-cards">
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(16, 185, 129, 0.1)">
              <UserOutlined style="color: #10b981; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.total }}</div>
              <div class="stat-small-title">总用户数</div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(85, 121, 245, 0.1)">
              <CheckCircleOutlined style="color: #5579f5; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.normal }}</div>
              <div class="stat-small-title">正常用户</div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(245, 158, 11, 0.1)">
              <CloseCircleOutlined style="color: #f59e0b; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.frozen + stats.expired }}</div>
              <div class="stat-small-title">异常用户</div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="filteredUsers"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'loginName'">
            <div class="name-cell">
              <div class="avatar">
                {{ record.loginName?.charAt(0)?.toUpperCase() || '?' }}
              </div>
              <div class="name-info">
                <div class="name-text">{{ record.loginName }}</div>
                <div class="name-sub">{{ record.realName }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-tag :color="getStatusColor(record.status)">{{ getStatusText(record.status) }}</a-tag>
          </template>
          <template v-else-if="column.key === 'validity'">
            <div class="validity-info">
              <div>{{ formatTimestamp(record.validFrom) }}</div>
              <div class="validity-separator">至</div>
              <div>{{ formatTimestamp(record.validTo) }}</div>
            </div>
          </template>
          <template v-else-if="column.key === 'roles'">
            <a-space wrap>
              <a-tag v-for="role in record.roles" :key="role.id" color="blue">
                {{ role.name }}
              </a-tag>
            </a-space>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewUser(record)">
                详情
              </a-button>
              <a-button type="link" size="small" @click="editUser(record)">
                编辑
              </a-button>
              <template v-if="record.status === 1">
                <a-button type="link" size="small" danger @click="freezeUser(record)">
                  冻结
                </a-button>
              </template>
              <template v-else-if="record.status === 2">
                <a-button type="link" size="small" @click="unfreezeUser(record)">
                  解冻
                </a-button>
              </template>
              <a-button type="link" size="small" danger @click="deleteUser(record)">
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建用户对话框 -->
    <CreateUserModal
      v-if="showCreateModal"
      :visible="showCreateModal"
      @update:visible="showCreateModal = $event"
      @success="handleCreateSuccess"
    />

    <!-- 编辑用户对话框 -->
    <EditUserModal
      v-if="showEditModal"
      :visible="showEditModal"
      :user="editingUser"
      @update:visible="showEditModal = $event"
      @success="handleEditSuccess"
    />

    <!-- 查看用户详情 -->
    <UserDetailModal
      v-if="showDetailModal"
      :visible="showDetailModal"
      :user="selectedUser"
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
  CheckCircleOutlined,
  CloseCircleOutlined,
  UserAddOutlined
} from '@ant-design/icons-vue';

// 对话框组件
import CreateUserModal from './CreateUserModal.vue';
import EditUserModal from './EditUserModal.vue';
import UserDetailModal from './UserDetailModal.vue';

// API 接口
import userApi from '@/api/user';

// 搜索文本
const searchText = ref('');

// 加载状态
const loading = ref(false);

// 对话框状态
const showCreateModal = ref(false);
const showEditModal = ref(false);
const showDetailModal = ref(false);
const editingUser = ref(null);
const selectedUser = ref(null);

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 用户数据
const users = ref([]);

// 统计数据
const stats = ref({
  total: 0,
  normal: 0,
  frozen: 0,
  expired: 0
});

// 表格列
const columns = [
  {
    title: '登录名',
    key: 'loginName',
    width: 240
  },
  {
    title: '真实姓名',
    dataIndex: 'realName',
    key: 'realName',
    width: 120
  },
  {
    title: '电话',
    dataIndex: 'phone',
    key: 'phone',
    width: 120
  },
  {
    title: '状态',
    key: 'status',
    width: 100
  },
  {
    title: '有效期',
    key: 'validity',
    width: 200
  },
  {
    title: '角色',
    key: 'roles',
    width: 200
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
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

// 过滤后的用户
const filteredUsers = computed(() => {
  if (!searchText.value) {
    return users.value;
  }
  const search = searchText.value.toLowerCase();
  return users.value.filter(
    u => u.loginName?.toLowerCase().includes(search) ||
         u.realName?.toLowerCase().includes(search) ||
         u.phone?.toLowerCase().includes(search)
  );
});

// 格式化时间戳
const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

// 获取状态颜色
const getStatusColor = (status) => {
  switch (status) {
    case 1:
      return 'success';
    case 2:
      return 'error';
    case 3:
      return 'warning';
    default:
      return 'default';
  }
};

// 获取状态文本
const getStatusText = (status) => {
  switch (status) {
    case 1:
      return '正常';
    case 2:
      return '冻结';
    case 3:
      return '过期';
    default:
      return '未知';
  }
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const params = {
      page: pagination.value.current,
      pageSize: pagination.value.pageSize,
      keyword: searchText.value
    };
    const response = await userApi.listUsers(params);
    if (response.code === 200) {
      users.value = response.data;
      pagination.value.total = response.total;

      // 更新统计
      stats.value.total = response.total;
      stats.value.normal = response.data.filter(u => u.status === 1).length;
      stats.value.frozen = response.data.filter(u => u.status === 2).length;
      stats.value.expired = response.data.filter(u => u.status === 3).length;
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

// 搜索
const handleSearch = () => {
  pagination.value.current = 1;
  refreshData();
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
  message.success('用户创建成功');
};

// 编辑成功
const handleEditSuccess = () => {
  showEditModal.value = false;
  refreshData();
  message.success('用户更新成功');
};

// 查看用户
const viewUser = (user) => {
  selectedUser.value = user;
  showDetailModal.value = true;
};

// 编辑用户
const editUser = (user) => {
  editingUser.value = user;
  showEditModal.value = true;
};

// 冻结用户
const freezeUser = (user) => {
  Modal.confirm({
    title: '冻结用户',
    content: `确定要冻结用户 "${user.loginName}" 吗？`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await userApi.setUserStatus(user.id, 2);
        message.success('用户已冻结');
        refreshData();
      } catch (error) {
        message.error('操作失败');
      }
    }
  });
};

// 解冻用户
const unfreezeUser = (user) => {
  Modal.confirm({
    title: '解冻用户',
    content: `确定要解冻用户 "${user.loginName}" 吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      try {
        await userApi.setUserStatus(user.id, 1);
        message.success('用户已解冻');
        refreshData();
      } catch (error) {
        message.error('操作失败');
      }
    }
  });
};

// 删除用户
const deleteUser = (user) => {
  Modal.confirm({
    title: '删除用户',
    content: `确定要删除用户 "${user.loginName}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await userApi.deleteUser(user.id);
        message.success('用户已删除');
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
.user-list-page {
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

.name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--gradient-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 16px;
  flex-shrink: 0;
}

.name-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.name-text {
  font-weight: 500;
  color: var(--text-primary);
}

.name-sub {
  font-size: 13px;
  color: var(--text-tertiary);
}

.validity-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}

.validity-separator {
  color: var(--text-tertiary);
  text-align: center;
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
