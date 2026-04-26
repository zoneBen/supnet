<template>
  <div class="proxy-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">代理管理</h1>
          <p class="page-subtitle">管理 SupNet 的代理服务器和配置</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索代理名称、类型或用户"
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
              <ApiOutlined style="color: #10b981; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.active }}</div>
              <div class="stat-small-title">运行中代理</div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(85, 121, 245, 0.1)">
              <GlobalOutlined style="color: #5579f5; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.total }}</div>
              <div class="stat-small-title">总代理数</div>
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
    </a-row>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="filteredProxies"
        :pagination="pagination"
        :loading="loading"
        row-key="name"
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
                <div class="name-sub">{{ record.user || '默认用户' }}</div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-badge
              :status="record.status === 'online' ? 'success' : 'error'"
              :text="record.status === 'online' ? '运行中' : '离线'"
            />
          </template>
          <template v-else-if="column.key === 'type'">
            <a-tag :color="getTypeColor(record.type)">{{ getTypeText(record.type) }}</a-tag>
          </template>
          <template v-else-if="column.key === 'traffic'">
            <div class="traffic-info">
              <div class="traffic-item">
                <span class="traffic-label">↑ 上行</span>
                <span class="traffic-value">{{ formatBytes(record.todayTrafficIn || 0) }}</span>
              </div>
              <div class="traffic-item">
                <span class="traffic-label">↓ 下行</span>
                <span class="traffic-value">{{ formatBytes(record.todayTrafficOut || 0) }}</span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'connections'">
            <a-tag color="blue">{{ record.curConns || 0 }}</a-tag>
          </template>
          <template v-else-if="column.key === 'machineCode'">
            <a-tooltip :title="record.machineCode || '-'">
              <span style="font-family: monospace; font-size: 12px;">
                {{ record.machineCode ? (record.machineCode.length > 16 ? record.machineCode.substring(0, 16) + '...' : record.machineCode) : '-' }}
              </span>
            </a-tooltip>
          </template>
          <template v-else-if="column.key === 'machineAlias'">
            <a-tooltip :title="record.machineAlias || ''">
              {{ record.machineAlias || '-' }}
            </a-tooltip>
          </template>
          <template v-else-if="column.key === 'localAddr'">
            <span style="font-family: monospace;">
              {{ record.localIP || '127.0.0.1' }}:{{ record.localPort || 'N/A' }}
            </span>
          </template>
          <template v-else-if="column.key === 'remoteAddr'">
            <span style="font-family: monospace;" v-if="record.remotePort">
              {{ record.remotePort }}
            </span>
            <span v-else>-</span>
          </template>
          <template v-else-if="column.key === 'bandwidth'">
            <span v-if="record.bandwidthLimit">{{ record.bandwidthLimit }}</span>
            <span v-else>-</span>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewDetail(record)">
                详情
              </a-button>
              <a-button type="link" size="small" danger @click="deleteProxy(record)" v-if="record.status === 'offline'">
                删除
              </a-button>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 详情抽屉 -->
    <a-drawer
      v-model:open="detailDrawerVisible"
      title="代理详情"
      width="720"
      :footer-style="{ textAlign: 'right' }"
    >
      <div class="proxy-detail" v-if="selectedProxy">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="代理名称">
            {{ selectedProxy.name }}
          </a-descriptions-item>
          <a-descriptions-item label="用户">
            {{ selectedProxy.user || '默认用户' }}
          </a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-badge
              :status="selectedProxy.status === 'online' ? 'success' : 'error'"
              :text="selectedProxy.status === 'online' ? '运行中' : '离线'"
            />
          </a-descriptions-item>
          <a-descriptions-item label="类型">
            <a-tag :color="getTypeColor(selectedProxy.type)">{{ getTypeText(selectedProxy.type) }}</a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="本地地址">
            <span style="font-family: monospace;">
              {{ selectedProxy.localIP || '127.0.0.1' }}:{{ selectedProxy.localPort || 'N/A' }}
            </span>
          </a-descriptions-item>
          <a-descriptions-item label="远程端口">
            <span style="font-family: monospace;">{{ selectedProxy.remotePort || 'N/A' }}</span>
          </a-descriptions-item>
          <a-descriptions-item label="当前连接数">
            {{ selectedProxy.curConns || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="今日上行流量">
            {{ formatBytes(selectedProxy.todayTrafficIn || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="今日下行流量">
            {{ formatBytes(selectedProxy.todayTrafficOut || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="机器码">
            <a-tooltip :title="selectedProxy.machineCode || '-'">
              <span style="font-family: monospace;">
                {{ selectedProxy.machineCode || '-' }}
              </span>
            </a-tooltip>
          </a-descriptions-item>
          <a-descriptions-item label="别名">
            {{ selectedProxy.machineAlias || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="客户端版本">
            {{ selectedProxy.clientVersion || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="最后启动时间">
            {{ selectedProxy.lastStartTime || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="最后关闭时间">
            {{ selectedProxy.lastCloseTime || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="配置">
            <a-pre>{{ formatConf(selectedProxy.conf) }}</a-pre>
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
  GlobalOutlined,
  CloudServerOutlined,
  ApiOutlined
} from '@ant-design/icons-vue';

// API 导入
import { clientApi } from '@/api/client';

// 搜索文本
const searchText = ref('');

// 加载状态
const loading = ref(false);

// 抽屉状态
const detailDrawerVisible = ref(false);
const selectedProxy = ref(null);

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 代理数据
const proxies = ref([]);

// 统计数据
const stats = ref({
  active: 0,
  total: 0,
  totalTraffic: 0
});

// 表格列
const columns = [
  {
    title: '代理名称',
    key: 'name',
    width: 240
  },
  {
    title: '状态',
    key: 'status',
    width: 100
  },
  {
    title: '类型',
    key: 'type',
    width: 120
  },
  {
    title: '本地地址',
    key: 'localAddr',
    width: 150
  },
  {
    title: '远程端口',
    key: 'remoteAddr',
    width: 120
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
    title: '机器码',
    key: 'machineCode',
    width: 200,
    ellipsis: true
  },
  {
    title: '别名',
    key: 'machineAlias',
    width: 200,
    ellipsis: true
  },
  {
    title: '操作',
    key: 'action',
    width: 120,
    fixed: 'right'
  }
];

// 过滤后的代理
const filteredProxies = computed(() => {
  if (!searchText.value) {
    return proxies.value;
  }
  const search = searchText.value.toLowerCase();
  return proxies.value.filter(
    p => p.name?.toLowerCase().includes(search) ||
         getTypeText(p.type).toLowerCase().includes(search) ||
         p.user?.toLowerCase().includes(search)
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

// 获取类型文本
const getTypeText = (type) => {
  const texts = {
    tcp: 'TCP',
    udp: 'UDP',
    http: 'HTTP',
    https: 'HTTPS',
    tcpmux: 'TCPMux',
    stcp: 'STCP',
    xtcp: 'XTCP'
  };
  return texts[type] || type;
};

// 获取类型颜色
const getTypeColor = (type) => {
  const colors = {
    tcp: 'blue',
    udp: 'orange',
    http: 'green',
    https: 'cyan',
    tcpmux: 'purple',
    stcp: 'red',
    xtcp: 'gold'
  };
  return colors[type] || 'default';
};

// 格式化配置
const formatConf = (conf) => {
  if (!conf) return '{}';
  try {
    return JSON.stringify(conf, null, 2);
  } catch {
    return '{}';
  }
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    // 调用 API 获取代理列表
    const response = await fetch('/api/proxies');
    if (response.ok) {
      const result = await response.json();
      proxies.value = result.proxies || [];
    } else {
      // 模拟数据，实际应调用 API
      const mockData = await new Promise((resolve) => {
        setTimeout(() => {
          resolve([
            {
              name: 'ssh',
              user: 'your_name',
              type: 'tcp',
              status: 'online',
              localIP: '127.0.0.1',
              localPort: 22,
              remotePort: 6001,
              curConns: 5,
              todayTrafficIn: 1024 * 1024 * 100, // 100MB
              todayTrafficOut: 1024 * 1024 * 200, // 200MB
              clientVersion: 'v1.0.0',
              lastStartTime: '2024-04-24 10:00:00',
              lastCloseTime: '-',
              conf: {
                localIP: '127.0.0.1',
                localPort: 22,
                remotePort: 6001,
                bandwidthLimit: '1MB'
              }
            },
            {
              name: 'web01',
              user: 'your_name',
              type: 'http',
              status: 'online',
              localIP: '127.0.0.1',
              localPort: 80,
              remotePort: 0,
              curConns: 12,
              todayTrafficIn: 1024 * 1024 * 500, // 500MB
              todayTrafficOut: 1024 * 1024 * 2000, // 2GB
              clientVersion: 'v1.0.0',
              lastStartTime: '2024-04-24 09:30:00',
              lastCloseTime: '-',
              conf: {
                localIP: '127.0.0.1',
                localPort: 80,
                subdomain: 'web01',
                customDomains: ['web01.yourdomain.com'],
                locations: ['/', '/pic']
              }
            },
            {
              name: 'dns',
              user: 'your_name',
              type: 'udp',
              status: 'online',
              localIP: '114.114.114.114',
              localPort: 53,
              remotePort: 6002,
              curConns: 8,
              todayTrafficIn: 1024 * 1024 * 50, // 50MB
              todayTrafficOut: 1024 * 1024 * 100, // 100MB
              clientVersion: 'v1.0.0',
              lastStartTime: '2024-04-24 11:00:00',
              lastCloseTime: '-',
              conf: {
                localIP: '114.114.114.114',
                localPort: 53,
                remotePort: 6002
              }
            },
            {
              name: 'secret_tcp',
              user: 'your_name',
              type: 'stcp',
              status: 'online',
              localIP: '127.0.0.1',
              localPort: 22,
              remotePort: 0,
              curConns: 2,
              todayTrafficIn: 1024 * 1024 * 20, // 20MB
              todayTrafficOut: 1024 * 1024 * 50, // 50MB
              clientVersion: 'v1.0.0',
              lastStartTime: '2024-04-24 08:45:00',
              lastCloseTime: '-',
              conf: {
                localIP: '127.0.0.1',
                localPort: 22,
                secretKey: 'abcdefg'
              }
            },
            {
              name: 'p2p_tcp',
              user: 'your_name',
              type: 'xtcp',
              status: 'offline',
              localIP: '127.0.0.1',
              localPort: 22,
              remotePort: 0,
              curConns: 0,
              todayTrafficIn: 0,
              todayTrafficOut: 0,
              clientVersion: '-',
              lastStartTime: '-',
              lastCloseTime: '2024-04-24 10:30:00',
              conf: {
                localIP: '127.0.0.1',
                localPort: 22,
                secretKey: 'abcdefg'
              }
            }
          ]);
        }, 500);
      });

      proxies.value = mockData;
    }

    pagination.value.total = proxies.value.length;

    // 更新统计
    stats.value.active = proxies.value.filter(p => p.status === 'online').length;
    stats.value.total = proxies.value.length;
    stats.value.totalTraffic = proxies.value.reduce((sum, p) => sum + (p.todayTrafficIn || 0) + (p.todayTrafficOut || 0), 0);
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
  selectedProxy.value = record;
  detailDrawerVisible.value = true;
};

// 删除代理
const deleteProxy = (record) => {
  Modal.confirm({
    title: '删除代理',
    content: `确定要删除代理 "${record.name}" 吗？此操作不可恢复。`,
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        // 模拟 API 调用
        await new Promise((resolve) => {
          setTimeout(() => {
            const index = proxies.value.findIndex(p => p.name === record.name);
            if (index > -1) {
              proxies.value.splice(index, 1);
              pagination.value.total = proxies.value.length;
            }
            resolve();
          }, 1000);
        });
        message.success('删除成功');
        // 更新统计
        stats.value.total = proxies.value.length;
        stats.value.active = proxies.value.filter(p => p.status === 'online').length;
        stats.value.totalTraffic = proxies.value.reduce((sum, p) => sum + (p.todayTrafficIn || 0) + (p.todayTrafficOut || 0), 0);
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
.proxy-list-page {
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

.proxy-detail {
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
