<template>
  <a-modal
    :visible="visible"
    title="角色详情"
    :footer="null"
    width="700px"
    @cancel="handleCancel"
  >
    <div v-if="role" class="role-detail">
      <a-card size="small" class="detail-card" title="基本信息">
        <a-descriptions :column="1" bordered size="small">
          <a-descriptions-item label="角色代码">{{ role.code }}</a-descriptions-item>
          <a-descriptions-item label="角色名称">{{ role.name }}</a-descriptions-item>
          <a-descriptions-item label="角色描述">{{ role.description || '-' }}</a-descriptions-item>
          <a-descriptions-item label="创建时间">{{ formatTimestamp(role.createdAt) }}</a-descriptions-item>
          <a-descriptions-item label="更新时间">{{ formatTimestamp(role.updatedAt) }}</a-descriptions-item>
        </a-descriptions>
      </a-card>

      <a-card size="small" class="detail-card" title="权限信息">
        <div v-if="loading" class="permissions-loading">
          <a-spin tip="加载中..." />
        </div>
        <div v-else-if="groupedPermissions.length > 0" class="permissions-list">
          <div v-for="group in groupedPermissions" :key="group.module" class="permission-group">
            <div class="group-title">
              <SafetyOutlined />
              <span>{{ moduleLabels[group.module] || group.module }}</span>
              <a-tag color="blue" class="group-count">{{ group.permissions.length }}</a-tag>
            </div>
            <div class="group-items">
              <a-tag
                v-for="perm in group.permissions"
                :key="perm.id"
                :color="perm.type === 'menu' ? 'green' : 'orange'"
                class="perm-tag"
              >
                <template v-if="perm.type === 'menu'">
                  <MenuOutlined />
                </template>
                <template v-else>
                  <SettingOutlined />
                </template>
                {{ perm.name }}
              </a-tag>
            </div>
          </div>
        </div>
        <a-empty v-else description="暂无权限" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
      </a-card>
    </div>
    <a-empty v-else description="角色数据加载失败" />
  </a-modal>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { SafetyOutlined, MenuOutlined, SettingOutlined } from '@ant-design/icons-vue';
import { Empty } from 'ant-design-vue';
import userApi from '@/api/user';

const moduleLabels = {
  dashboard: '仪表盘',
  clients: '客户端',
  proxies: '代理管理',
  users: '用户管理',
  roles: '角色管理',
  'machine-aliases': '机器码别名',
  'port-ranges': '端口段配置',
  apps: '应用管理',
  projects: '项目管理',
  maintenance: '维护记录'
};

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  role: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['update:visible']);

const loading = ref(false);
const rolePermissions = ref([]);

const groupedPermissions = computed(() => {
  const map = {};
  for (const perm of rolePermissions.value) {
    if (!map[perm.module]) {
      map[perm.module] = [];
    }
    map[perm.module].push(perm);
  }
  return Object.entries(map)
    .map(([module, permissions]) => ({ module, permissions }))
    .sort((a, b) => a.module.localeCompare(b.module));
});

const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

const loadPermissions = async () => {
  if (!props.role?.id) return;
  loading.value = true;
  try {
    const response = await userApi.getRolePermissions(props.role.id);
    if (response.code === 200) {
      rolePermissions.value = response.data || [];
    } else {
      rolePermissions.value = [];
    }
  } catch (error) {
    rolePermissions.value = [];
    console.error(error);
  } finally {
    loading.value = false;
  }
};

const handleCancel = () => {
  emit('update:visible', false);
};

watch(() => props.visible, (newVal) => {
  if (newVal && props.role) {
    loadPermissions();
  }
}, { immediate: true });

watch(() => props.role, (newVal) => {
  if (newVal && props.visible) {
    loadPermissions();
  }
});
</script>

<style scoped>
.role-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-card {
  border-radius: 8px;
}

.permissions-loading {
  display: flex;
  justify-content: center;
  padding: 32px 0;
}

.permissions-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.permission-group {
  border: 1px solid var(--border-light);
  border-radius: 8px;
  padding: 12px 16px;
  background: var(--bg-secondary);
}

.group-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 14px;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.group-count {
  margin-left: 4px;
}

.group-items {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.perm-tag {
  font-size: 12px;
}
</style>
