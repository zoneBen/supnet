<template>
  <div class="client-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">在线客户端</h1>
          <p class="page-subtitle">管理所有连接到 SupNet 的客户端</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索客户端名称或 IP"
              style="width: 280px"
              @search="handleSearch"
            />
            <a-button type="primary" @click="refreshData" class="btn-primary">
              <template #icon><ReloadOutlined /></template>
              刷新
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
              <div class="stat-small-value">{{ stats.online }}</div>
              <div class="stat-small-title">在线客户端</div>
            </div>
          </div>
        </a-card>
      </a-col>

      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(245, 158, 11, 0.1)">
              <CloudServerOutlined style="color: #f59e0b; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ formatBytes(stats.totalTraffic) }}</div>
              <div class="stat-small-title">总流量</div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(99, 102, 241, 0.1)">
              <ApiOutlined style="color: #6366f1; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.totalProxies }}</div>
              <div class="stat-small-title">转发端口数</div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="filteredClients"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            <div class="name-cell">
              <div class="avatar">
                {{ record.name?.charAt(0)?.toUpperCase() || '?' }}
              </div>
              <div class="name-info">
                <div class="name-text">{{ record.name }}</div>
                <div class="name-sub">{{ record.ip }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-badge
              :status="record.status === 'online' ? 'success' : 'default'"
              :text="record.status === 'online' ? '在线' : '离线'"
            />
          </template>
          <template v-else-if="column.key === 'traffic'">
            <div class="traffic-info">
              <div class="traffic-item">
                <span class="traffic-label">↑ 上行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficIn || 0) }}</span>
              </div>
              <div class="traffic-item">
                <span class="traffic-label">↓ 下行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficOut || 0) }}</span>
              </div>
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
            <a-tag :color="getHeartbeatColor(record.lastHeartbeatMs)">
              {{ formatHeartbeatTime(record.lastHeartbeatMs) }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'version'">
            <a-tag color="blue">{{ record.version || '-' }}</a-tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewDetail(record)">
                详情
              </a-button>
              <a-button type="link" size="small" danger @click="handleDisconnect(record)" v-if="record.status === 'online'">
                断开
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 详情抽屉 -->
    <a-drawer
      v-model:open="detailDrawerVisible"
      title="客户端详情"
      width="520"
      :footer-style="{ textAlign: 'right' }"
    >
      <div class="client-detail" v-if="selectedClient">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="客户端名称">
            {{ selectedClient.name }}
          </a-descriptions-item>
          <a-descriptions-item label="IP 地址">
            {{ selectedClient.ip }}
          </a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-badge
              :status="selectedClient.status === 'online' ? 'success' : 'default'"
              :text="selectedClient.status === 'online' ? '在线' : '离线'"
            />
          </a-descriptions-item>
          <a-descriptions-item label="版本">
            {{ selectedClient.version || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="上次心跳">
            <a-tag :color="getHeartbeatColor(selectedClient.lastHeartbeatMs)">
              {{ formatHeartbeatTime(selectedClient.lastHeartbeatMs) }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="连接时间">
            {{ selectedClient.connectTime || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="最后活跃">
            {{ selectedClient.lastActive || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="上行流量">
            {{ formatBytes(selectedClient.trafficIn || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="下行流量">
            {{ formatBytes(selectedClient.trafficOut || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="当前连接数">
            {{ selectedClient.connectionCount || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="转发端口数">
            {{ selectedClient.proxyCount || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="机器码">
            <a-tooltip :title="selectedClient.machineCode || '-'">
              <span style="font-family: monospace;">
                {{ selectedClient.machineCode || '-' }}
              </span>
            </a-tooltip>
          </a-descriptions-item>
        </a-descriptions>
      </div>
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { message, Modal } from 'ant-design-vue';
import {
  ReloadOutlined,
  UserOutlined,
  GlobalOutlined,
  CloudServerOutlined,
  ApiOutlined
} from '@ant-design/icons-vue';
import { clientApi } from '@/api/client';

// 搜索文本
const searchText = ref('');

// 加载状态
const loading = ref(false);

// 抽屉状态
const detailDrawerVisible = ref(false);
const selectedClient = ref(null);

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 客户端数据
const clients = ref([]);

// 统计数据
const stats = ref({
  online: 0,
  total: 0,
  totalTraffic: 0,
  totalProxies: 0
});

// 表格列
const columns = [
  {
    title: '客户端',
    dataIndex: 'name',
    key: 'name',
    width: 240
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 100
  },
  {
    title: '流量',
    key: 'traffic',
    width: 200
  },
  {
    title: '连接数',
    key: 'connections',
    width: 100
  },
  {
    title: '转发端口数',
    key: 'proxyCount',
    width: 120
  },
  {
    title: '机器码',
    key: 'machineCode',
    width: 200,
    ellipsis: true
  },
  {
    title: '上次心跳',
    key: 'lastHeartbeat',
    width: 120
  },
  {
    title: '版本',
    key: 'version',
    width: 100
  },
  {
    title: '连接时间',
    dataIndex: 'connectTime',
    key: 'connectTime',
    width: 180
  },
  {
    title: '操作',
    key: 'action',
    width: 150,
    fixed: 'right'
  }
];

// 过滤后的客户端
const filteredClients = computed(() => {
  if (!searchText.value) {
    return clients.value;
  }
  const search = searchText.value.toLowerCase();
  return clients.value.filter(
    c => c.name?.toLowerCase().includes(search) || c.ip?.toLowerCase().includes(search)
  );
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
  if (ms === undefined || ms === null) return '-';
  if (ms < 1000) return ms + 'ms';
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return minutes + 'm' + seconds + 's';
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const data = await clientApi.getList();
    console.log('API response data:', data); // 调试信息
    clients.value = data;
    pagination.value.total = data.length;

    // 更新统计
    stats.value.online = data.filter(c => c.status === 'online').length;
    stats.value.total = data.length;
    stats.value.totalTraffic = data.reduce((sum, c) => sum + (c.trafficIn || 0) + (c.trafficOut || 0), 0);
    stats.value.totalProxies = data.reduce((sum, c) => sum + (c.proxyCount || 0), 0);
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

// 查看详情
const viewDetail = (record) => {
  selectedClient.value = record;
  detailDrawerVisible.value = true;
};

// 断开连接
const handleDisconnect = (record) => {
  Modal.confirm({
    title: '断开连接',
    content: `确定要断开客户端 "${record.name}" 的连接吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      try {
        await clientApi.disconnect(record.id);
        message.success('已断开连接');
        refreshData();
      } catch (error) {
        message.error('操作失败');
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
.client-list-page {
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

.traffic-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.traffic-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
}

.traffic-label {
  color: var(--text-tertiary);
}

.traffic-value {
  font-weight: 500;
  color: var(--text-primary);
}

.client-detail {
  .ant-descriptions-item-label {
    width: 120px;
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
