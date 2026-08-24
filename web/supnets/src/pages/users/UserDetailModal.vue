<template>
  <a-modal
    :visible="visible"
    title="用户详情"
    :footer="null"
    width="700px"
    @cancel="handleCancel"
  >
    <div v-if="user" class="user-detail">
      <!-- 用户基本信息卡片 -->
      <a-card size="small" class="detail-card" title="基本信息">
        <a-descriptions :column="2" bordered size="small">
          <a-descriptions-item label="登录名">
            <div class="name-row">
              <div class="avatar small">
                {{ user.loginName?.charAt(0)?.toUpperCase() || '?' }}
              </div>
              <span class="login-name">{{ user.loginName }}</span>
            </div>
          </a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-tag :color="getStatusColor(user.status)">
              {{ getStatusText(user.status) }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="真实姓名">
            {{ user.realName || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="手机号码">
            {{ user.phone || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="有效期开始">
            {{ formatTimestamp(user.validFrom) }}
          </a-descriptions-item>
          <a-descriptions-item label="有效期结束">
            {{ formatTimestamp(user.validTo) }}
          </a-descriptions-item>
          <a-descriptions-item label="创建时间">
            {{ formatTimestamp(user.createdAt) }}
          </a-descriptions-item>
          <a-descriptions-item label="更新时间">
            {{ formatTimestamp(user.updatedAt) }}
          </a-descriptions-item>
        </a-descriptions>
      </a-card>

      <!-- 角色信息卡片 -->
      <a-card size="small" class="detail-card" title="角色信息">
        <div v-if="user.roles && user.roles.length > 0" class="role-list">
          <a-space wrap>
            <a-tag
              v-for="role in user.roles"
              :key="role.id"
              color="blue"
              class="role-tag"
            >
              <template #icon>
                <SafetyCertificateOutlined />
              </template>
              {{ role.name }}
              <span v-if="role.description" class="role-desc">
                ({{ role.description }})
              </span>
            </a-tag>
          </a-space>
        </div>
        <a-empty v-else description="暂无角色" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
      </a-card>

      <!-- 操作历史提示 -->
      <a-alert
        type="info"
        show-icon
        message="提示"
        description="此页面显示用户的详细信息，包括基本信息和角色分配情况。如需修改，请返回列表页面点击编辑按钮。"
      />
    </div>
    <a-empty v-else description="用户数据加载失败" />
  </a-modal>
</template>

<script setup>
import { watch } from 'vue';
import { SafetyCertificateOutlined } from '@ant-design/icons-vue';
import { Empty } from 'ant-design-vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  user: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['update:visible']);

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

// 处理取消按钮
const handleCancel = () => {
  emit('update:visible', false);
};

// 监听可见性变化
watch(() => props.visible, (newVal) => {
  if (!newVal) {
    emit('update:visible', false);
  }
});
</script>

<style scoped>
.user-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-card {
  border-radius: 8px;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar.small {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: var(--gradient-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;
}

.login-name {
  font-weight: 500;
  color: var(--text-primary);
}

.role-list {
  padding: 8px 0;
}

.role-tag {
  padding: 6px 12px;
  font-size: 13px;
}

.role-desc {
  font-size: 12px;
  opacity: 0.8;
  margin-left: 4px;
}
</style>
