<template>
  <div class="dashboard-page">
    <!-- 页面头部 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">概览</h1>
          <p class="page-subtitle">实时监控连接状态与流量数据</p>
        </div>
        <div class="header-right">
          <a-space>
            <a-tooltip title="自动刷新">
              <a-switch v-model:checked="autoRefresh" checked-children="开" un-checked-children="关" />
            </a-tooltip>
            <a-button @click="refreshData" :loading="loading">
              <template #icon><ReloadOutlined /></template>
              刷新
            </a-button>
          </a-space>
        </div>
      </div>
    </div>

    <!-- KPI 卡片 -->
    <a-row :gutter="[20, 20]" class="kpi-cards">
      <a-col :xs="24" :sm="12" :md="8" v-for="(stat, index) in statistics" :key="index">
        <a-card class="stat-card" :bordered="false" :class="{ 'stat-card-anomaly': stat.trend < 0 }">
          <div class="stat-content">
            <div class="stat-icon" :style="{ background: stat.color + '20' }">
              <component :is="stat.icon" :style="{ color: stat.color, fontSize: '32px' }" />
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-title">{{ stat.title }}</div>
              <div v-if="stat.trend !== undefined" class="stat-trend" :class="stat.trend >= 0 ? 'trend-up' : 'trend-down'">
                <ArrowUpOutlined v-if="stat.trend >= 0" />
                <ArrowDownOutlined v-else />
                <span>{{ Math.abs(stat.trend) }}%</span>
                <span class="trend-label">较昨日</span>
              </div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import {
  ReloadOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  CloudServerOutlined,
  ApiOutlined
} from '@ant-design/icons-vue';
import { clientApi } from '@/api/client';

const autoRefresh = ref(false);
const loading = ref(false);

// KPI 统计数据
const statistics = ref([
  {
    title: '在线客户端',
    value: '0',
    trend: 0,
    color: '#10b981',
    icon: UserOutlined
  },
  {
    title: '总流量',
    value: '0 B',
    trend: 0,
    color: '#f59e0b',
    icon: CloudServerOutlined
  },
  {
    title: '转发端口数',
    value: '0',
    color: '#6366f1',
    icon: ApiOutlined
  }
]);

// 字节格式化
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 全量客户端数据（用于 KPI 统计）
const allClients = ref([]);

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const data = await clientApi.getList();
    allClients.value = Array.isArray(data) ? data : [];

    // KPI 统计
    statistics.value[0].value = allClients.value.length.toString();
    const totalTraffic = allClients.value.reduce((sum, c) => sum + (c.trafficIn || 0) + (c.trafficOut || 0), 0);
    statistics.value[1].value = formatBytes(totalTraffic);
    const totalProxies = allClients.value.reduce((sum, c) => sum + (c.proxyCount || 0), 0);
    statistics.value[2].value = totalProxies.toString();
  } catch (error) {
    console.error('刷新数据失败:', error);
  } finally {
    loading.value = false;
  }
};

let autoRefreshTimer = null;

onMounted(() => {
  refreshData();

  autoRefreshTimer = setInterval(() => {
    if (autoRefresh.value) {
      refreshData();
    }
  }, 30000);
});

onUnmounted(() => {
  clearInterval(autoRefreshTimer);
});
</script>

<style scoped>
.dashboard-page {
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

.kpi-cards {
  margin-bottom: 24px;
}

.stat-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  overflow: hidden;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: var(--gradient-primary);
  }

  &:hover {
    box-shadow: var(--shadow-lg);
    transform: translateY(-4px);
  }

  &.stat-card-anomaly {
    border-color: var(--error-500);

    &::before {
      background: var(--gradient-error);
    }
  }

  .stat-content {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .stat-icon {
    width: 64px;
    height: 64px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 100%);
    }
  }

  .stat-info {
    flex: 1;

    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 4px;
      line-height: 1.2;
    }

    .stat-title {
      font-size: 14px;
      color: var(--text-secondary);
      margin-bottom: 8px;
      font-weight: 500;
    }

    .stat-trend {
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 3px 8px;
      border-radius: 6px;
      display: inline-flex;

      &.trend-up {
        color: var(--success-500);
        background: rgba(16, 185, 129, 0.1);
      }

      &.trend-down {
        color: var(--error-500);
        background: rgba(239, 68, 68, 0.1);
      }

      .trend-label {
        color: var(--text-tertiary);
        margin-left: 6px;
      }
    }
  }
}

@media (max-width: 768px) {
  .page-header-section {
    padding: 24px 20px;
  }

  .page-title {
    font-size: 22px;
  }

  .stat-content {
    flex-direction: column;
    text-align: center;
  }

  .stat-value {
    font-size: 20px !important;
  }
}
</style>
