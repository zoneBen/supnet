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

    <!-- 在线客户端列表 -->
    <a-row :gutter="[20, 20]" class="clients-section">
      <a-col :xs="24">
        <a-card class="clients-card" title="在线客户端" :bordered="false">
          <a-table
            :columns="clientColumns"
            :data-source="clientList"
            :loading="loading"
            :pagination="{
              current: clientPage,
              pageSize: clientPageSize,
              total: clientTotal,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 个客户端`,
              pageSizeOptions: ['10', '20', '50', '100']
            }"
            @change="handleClientPageChange"
            row-key="id"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'name'">
                <a class="client-name-link" @click="goToClientDetail(record.id)">{{ record.name }}</a>
              </template>
              <template v-else-if="column.key === 'ip'">
                {{ record.ip }}
              </template>
              <template v-else-if="column.key === 'status'">
                <a-badge status="success" text="在线" />
              </template>
              <template v-else-if="column.key === 'traffic'">
                <div class="traffic-info">
                  <span class="traffic-up">↑ {{ formatBytes(record.trafficOut || 0) }}</span>
                  <span class="traffic-down">↓ {{ formatBytes(record.trafficIn || 0) }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'connections'">
                {{ record.connectionCount || 0 }}
              </template>
              <template v-else-if="column.key === 'proxyCount'">
                {{ record.proxyCount || 0 }}
              </template>
              <template v-else-if="column.key === 'machineCode'">
                <a-ellipsis :length="16" :tooltip="record.machineCode">{{ record.machineCode }}</a-ellipsis>
              </template>
              <template v-else-if="column.key === 'lastHeartbeat'">
                <a-badge :status="getHeartbeatColor(record.lastHeartbeatMs)" :text="formatHeartbeatTime(record.lastHeartbeatMs)" />
              </template>
            </template>
          </a-table>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  ReloadOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  CloudServerOutlined,
  ApiOutlined
} from '@ant-design/icons-vue';
import { clientApi } from '@/api/client';

const router = useRouter();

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

// 客户端表格列
const clientColumns = [
  {
    title: '客户端名称',
    key: 'name',
    width: 160
  },
  {
    title: 'IP 地址',
    key: 'ip',
    width: 130
  },
  {
    title: '状态',
    key: 'status',
    width: 90
  },
  {
    title: '流量',
    key: 'traffic',
    width: 160
  },
  {
    title: '连接数',
    key: 'connections',
    width: 90
  },
  {
    title: '转发端口数',
    key: 'proxyCount',
    width: 110
  },
  {
    title: '机器码',
    key: 'machineCode',
    width: 160
  },
  {
    title: '上次心跳',
    key: 'lastHeartbeat',
    width: 140
  }
];

// 客户端列表（分页）
const clientList = ref([]);
const clientPage = ref(1);
const clientPageSize = ref(20);
const clientTotal = ref(0);

// 字节格式化
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 获取心跳颜色
const getHeartbeatColor = (ms) => {
  if (ms === undefined || ms === null || ms === 0) return 'default';
  if (ms < 60000) return 'success';
  if (ms < 300000) return 'warning';
  return 'error';
};

// 格式化心跳时间显示
const formatHeartbeatTime = (ms) => {
  if (ms === undefined || ms === null || ms === 0) return '-';
  if (ms < 1000) return ms + 'ms';
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return minutes + 'm' + seconds + 's';
};

// 全量客户端数据（用于 KPI 统计 + 客户端分页）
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

    // 客户端表格分页（客户端侧分页）
    clientTotal.value = allClients.value.length;
    const start = (clientPage.value - 1) * clientPageSize.value;
    const end = start + clientPageSize.value;
    clientList.value = allClients.value.slice(start, end);
  } catch (error) {
    console.error('刷新数据失败:', error);
  } finally {
    loading.value = false;
  }
};

const handleClientPageChange = (page, pageSize) => {
  clientPage.value = page;
  clientPageSize.value = pageSize;
  refreshData();
};

const goToClientDetail = (id) => {
  router.push(`/clients/${id}`);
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

.clients-section {
  margin-bottom: 24px;
}

.clients-card {
  border-radius: 16px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);

  &:hover {
    box-shadow: var(--shadow-md);
  }

  .ant-card-head {
    border-bottom: 1px solid var(--border-light);
    padding: 20px 24px;

    .ant-card-head-title {
      font-weight: 600;
      font-size: 15px;
      color: var(--text-primary);
    }
  }

  .ant-card-body {
    padding: 24px;
  }
}

.client-name-link {
  color: var(--primary-500);
  cursor: pointer;
  font-weight: 500;

  &:hover {
    color: var(--primary-600);
    text-decoration: underline;
  }
}

.traffic-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;

  .traffic-up {
    color: #5579f5;
  }

  .traffic-down {
    color: #10b981;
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
