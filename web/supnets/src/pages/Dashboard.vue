<template>
  <div class="dashboard-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">网络概览</h1>
          <p class="page-subtitle">实时监控 SupNet 网络状态</p>
        </div>
        <div class="header-right">
          <a-space size="large">
            <a-button type="primary" @click="refreshData" size="large" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新数据
            </a-button>
            <a-switch v-model:checked="autoRefresh" checked-children="自动刷新" un-checked-children="关闭刷新" />
          </a-space>
        </div>
      </div>
    </div>

    <!-- KPI 指标卡片 -->
    <a-row :gutter="[20, 20]" class="kpi-cards">
      <a-col :xs="24" :sm="12" :md="6" v-for="stat in statistics" :key="stat.title">
        <a-card class="stat-card" :class="{ 'stat-card-anomaly': stat.isAnomaly }">
          <div class="stat-content">
            <div class="stat-icon" :style="{ background: stat.color + '1A' }">
              <component :is="stat.icon" :style="{ color: stat.color, fontSize: '28px' }" />
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-title">{{ stat.title }}</div>
              <div class="stat-trend" :class="stat.trend > 0 ? 'trend-up' : 'trend-down'" v-if="stat.trend !== undefined">
                <ArrowUpOutlined v-if="stat.trend > 0" />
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
          <template #extra>
            <a-button type="link" @click="goToClients">查看全部</a-button>
          </template>
          <a-table
            :columns="clientColumns"
            :data-source="recentClients"
            :pagination="false"
            :loading="loading"
            row-key="id"
            size="middle"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'status'">
                <a-badge :status="record.status === 'online' ? 'success' : 'default'" :text="record.status === 'online' ? '在线' : '离线'" />
              </template>
              <template v-else-if="column.key === 'traffic'">
                <div class="traffic-info">
                  <span class="traffic-up">↑ {{ formatBytes(record.trafficIn) }}</span>
                  <span class="traffic-down">↓ {{ formatBytes(record.trafficOut) }}</span>
                </div>
              </template>
              <template v-else-if="column.key === 'connections'">
                <a-tag color="blue">{{ record.connectionCount || 0 }}</a-tag>
              </template>
              <template v-else-if="column.key === 'proxyCount'">
                <a-tag color="cyan">{{ record.proxyCount || 0 }}</a-tag>
              </template>
              <template v-else-if="column.key === 'machineCode'">
                <a-tooltip :title="record.machineCode || '-'">
                  <span style="font-family: monospace; font-size: 12px;">
                    {{ record.machineCode ? (record.machineCode.length > 16 ? record.machineCode.substring(0, 16) + '...' : record.machineCode) : '-' }}
                  </span>
                </a-tooltip>
              </template>
              <template v-else-if="column.key === 'lastHeartbeat'">
                <a-tag :color="getHeartbeatColor(record.lastHeartbeatMs)">{{ formatHeartbeatTime(record.lastHeartbeatMs) }}</a-tag>
              </template>
            </template>
          </a-table>
          <a-empty v-if="recentClients.length === 0 && !loading" description="暂无在线客户端" />
        </a-card>
      </a-col>
    </a-row>

    <!-- 网络流量图表 -->
    <a-row :gutter="[20, 20]" class="chart-section">
      <a-col :xs="24" :lg="16">
        <a-card class="chart-card" title="流量趋势" :bordered="false">
          <template #extra>
            <a-radio-group v-model:value="trendPeriod" size="small">
              <a-radio-button value="1h">1小时</a-radio-button>
              <a-radio-button value="6h">6小时</a-radio-button>
              <a-radio-button value="24h">24小时</a-radio-button>
            </a-radio-group>
          </template>
          <div ref="trendChartRef" class="chart-container"></div>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="8">
        <a-card class="chart-card" title="节点分布" :bordered="false">
          <div ref="pieChartRef" class="chart-container"></div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 快捷入口 -->
    <a-row :gutter="[20, 20]" class="quick-actions">
      <a-col :xs="24">
        <a-card class="quick-card" title="快捷操作" :bordered="false">
          <a-row :gutter="[16, 16]">
            <a-col :xs="12" :sm="8" :md="4" v-for="action in quickActions" :key="action.title">
              <div class="quick-action-item" @click="handleQuickAction(action)">
                <div class="action-icon" :style="{ background: action.color + '1A' }">
                  <component :is="action.icon" :style="{ color: action.color, fontSize: '32px' }" />
                </div>
                <div class="action-title">{{ action.title }}</div>
              </div>
            </a-col>
          </a-row>
        </a-card>
      </a-col>
    </a-row>

    <!-- 系统状态 -->
    <a-row :gutter="[20, 20]" class="status-section">
      <a-col :xs="24">
        <a-card class="status-card" title="系统状态" :bordered="false">
          <a-space direction="vertical" :size="16" style="width: 100%">
            <div class="status-item">
              <span class="status-label">服务器状态</span>
              <a-tag color="success">运行正常</a-tag>
            </div>
            <div class="status-item">
              <span class="status-label">CPU 使用率</span>
              <a-progress :percent="systemStatus.cpu" :stroke-color="getStatusColor(systemStatus.cpu)" size="small" style="width: 200px" />
            </div>
            <div class="status-item">
              <span class="status-label">内存使用率</span>
              <a-progress :percent="systemStatus.memory" :stroke-color="getStatusColor(systemStatus.memory)" size="small" style="width: 200px" />
            </div>
            <div class="status-item">
              <span class="status-label">磁盘使用率</span>
              <a-progress :percent="systemStatus.disk" :stroke-color="getStatusColor(systemStatus.disk)" size="small" style="width: 200px" />
            </div>
          </a-space>
        </a-card>
      </a-col>
    </a-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import {
  ReloadOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
  GlobalOutlined,
  SettingOutlined,
  ApiOutlined,
  SafetyOutlined,
  CloudServerOutlined
} from '@ant-design/icons-vue';
import * as echarts from 'echarts';
import { clientApi } from '@/api/client';

const router = useRouter();

// 自动刷新
const autoRefresh = ref(false);
const trendPeriod = ref('1h');
const loading = ref(false);

// 图表 DOM 引用
const trendChartRef = ref(null);
const pieChartRef = ref(null);

// 图表实例
let trendChart = null;
let pieChart = null;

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
    title: '活跃节点',
    value: '0',
    trend: 0,
    color: '#5579f5',
    icon: GlobalOutlined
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
    dataIndex: 'name',
    key: 'name'
  },
  {
    title: 'IP 地址',
    dataIndex: 'ip',
    key: 'ip'
  },
  {
    title: '状态',
    key: 'status'
  },
  {
    title: '流量',
    key: 'traffic'
  },
  {
    title: '连接数',
    key: 'connections'
  },
  {
    title: '转发端口数',
    key: 'proxyCount'
  },
  {
    title: '机器码',
    key: 'machineCode',
    ellipsis: true
  },
  {
    title: '上次心跳',
    key: 'lastHeartbeat'
  },
  {
    title: '连接时间',
    dataIndex: 'connectTime',
    key: 'connectTime'
  }
];

// 最近客户端
const recentClients = ref([]);

// 快捷入口
const quickActions = ref([
  { title: '客户端管理', icon: UserOutlined, color: '#5579f5', action: 'clients' },
  { title: '代理配置', icon: SettingOutlined, color: '#10b981', action: 'proxies' },
  { title: '网络监控', icon: ApiOutlined, color: '#f59e0b', action: 'monitor' },
  { title: '安全设置', icon: SafetyOutlined, color: '#ef4444', action: 'security' }
]);

// 系统状态
const systemStatus = ref({
  cpu: 45,
  memory: 62,
  disk: 38
});

// 字节格式化
const formatBytes = (bytes) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 获取心跳时间颜色
const getHeartbeatColor = (ms) => {
  if (ms === undefined || ms === null) return 'default';
  if (ms < 60000) return 'success';  // 1分钟内
  if (ms < 300000) return 'warning';  // 5分钟内
  return 'error';  // 超过5分钟
};

// 格式化心跳时间显示
const formatHeartbeatTime = (ms) => {
  console.log(ms);
  if (ms === undefined || ms === null) return '-';
  if (ms < 1000) return ms + 'ms';
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return minutes + 'm' + seconds + 's';
};

// 获取状态颜色
const getStatusColor = (percent) => {
  if (percent < 60) return '#10b981';
  if (percent < 80) return '#f59e0b';
  return '#ef4444';
};

// 初始化趋势图
const initTrendChart = () => {
  if (!trendChartRef.value) return;

  trendChart = echarts.init(trendChartRef.value);

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e5e7eb',
      textStyle: {
        color: '#1f2937'
      }
    },
    legend: {
      data: ['上行流量', '下行流量'],
      textStyle: {
        color: '#6b7280'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
      axisLine: {
        lineStyle: {
          color: '#e5e7eb'
        }
      },
      axisLabel: {
        color: '#6b7280'
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: false
      },
      splitLine: {
        lineStyle: {
          color: '#f3f4f6'
        }
      },
      axisLabel: {
        color: '#6b7280'
      }
    },
    series: [
      {
        name: '上行流量',
        type: 'line',
        smooth: true,
        data: [120, 132, 101, 134, 90, 230, 210],
        itemStyle: {
          color: '#5579f5'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(85, 121, 245, 0.3)' },
            { offset: 1, color: 'rgba(85, 121, 245, 0.05)' }
          ])
        },
        emphasis: {
          focus: 'series'
        }
      },
      {
        name: '下行流量',
        type: 'line',
        smooth: true,
        data: [220, 182, 191, 234, 290, 330, 310],
        itemStyle: {
          color: '#10b981'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(16, 185, 129, 0.3)' },
            { offset: 1, color: 'rgba(16, 185, 129, 0.05)' }
          ])
        },
        emphasis: {
          focus: 'series'
        }
      }
    ]
  };

  trendChart.setOption(option);
};

// 初始化饼图
const initPieChart = () => {
  if (!pieChartRef.value) return;

  pieChart = echarts.init(pieChartRef.value);

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e5e7eb',
      textStyle: {
        color: '#1f2937'
      }
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      textStyle: {
        color: '#6b7280'
      }
    },
    series: [
      {
        name: '节点分布',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold',
            color: '#1f2937'
          }
        },
        labelLine: {
          show: false
        },
        data: [
          { value: 5, name: '北京', itemStyle: { color: '#5579f5' } },
          { value: 3, name: '上海', itemStyle: { color: '#10b981' } },
          { value: 2, name: '广州', itemStyle: { color: '#f59e0b' } },
          { value: 1, name: '深圳', itemStyle: { color: '#ef4444' } }
        ]
      }
    ]
  };

  pieChart.setOption(option);
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const clients = await clientApi.getList();
    recentClients.value = clients.slice(0, 5);

    // 更新统计数据
    statistics.value[0].value = clients.length.toString();
    const totalTraffic = clients.reduce((sum, c) => sum + (c.trafficIn || 0) + (c.trafficOut || 0), 0);
    statistics.value[2].value = formatBytes(totalTraffic);
    const totalProxies = clients.reduce((sum, c) => sum + (c.proxyCount || 0), 0);
    statistics.value[3].value = totalProxies.toString();
    statistics.value[1].value = '11';
  } catch (error) {
    console.error('刷新数据失败:', error);
  } finally {
    loading.value = false;
  }
};

// 跳转到客户端页面
const goToClients = () => {
  router.push('/clients');
};

// 处理快捷操作
const handleQuickAction = (action) => {
  if (action.action === 'clients') {
    router.push('/clients');
  } else if (action.action === 'proxies') {
    router.push('/proxies');
  }
};

let autoRefreshTimer = null;

onMounted(() => {
  nextTick(() => {
    initTrendChart();
    initPieChart();
  });

  // 加载数据
  refreshData();

  // 监听窗口大小变化，调整图表大小
  const handleResize = () => {
    trendChart?.resize();
    pieChart?.resize();
  };

  window.addEventListener('resize', handleResize);

  // 自动刷新
  autoRefreshTimer = setInterval(() => {
    if (autoRefresh.value) {
      refreshData();
    }
  }, 30000);

  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
    clearInterval(autoRefreshTimer);
    trendChart?.dispose();
    pieChart?.dispose();
  });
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

.chart-section {
  margin-bottom: 24px;
}

.chart-card {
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

.chart-container {
  width: 100%;
  height: 320px;
}

.quick-actions {
  margin-bottom: 24px;
}

.quick-card {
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
}

.quick-action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 28px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all var(--transition-normal);
  background: var(--bg-primary);
  border: 1px solid transparent;

  &:hover {
    background: var(--bg-tertiary);
    border-color: var(--primary-200);
    transform: translateY(-3px);
    box-shadow: var(--shadow-md);
  }

  .action-icon {
    width: 64px;
    height: 64px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 14px;
    position: relative;
    overflow: hidden;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
    }
  }

  .action-title {
    font-size: 14px;
    color: var(--text-primary);
    font-weight: 500;
  }
}

.status-section {
  margin-bottom: 24px;
}

.status-card {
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

.status-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-light);

  &:last-child {
    border-bottom: none;
  }

  .status-label {
    font-weight: 500;
    color: var(--text-secondary);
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

  .chart-container {
    height: 280px;
  }

  .status-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
