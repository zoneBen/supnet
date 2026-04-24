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
              placeholder="搜索代理名称或 IP"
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
              <GlobalOutlined style="color: #10b981; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.active }}</div>
              <div class="stat-small-title">活跃代理</div>
            </div>
          </div>
        </a-card>
      </a-col>
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(85, 121, 245, 0.1)">
              <ApiOutlined style="color: #5579f5; fontSize: '24px'" />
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
              :status="record.status === 'active' ? 'success' : record.status === 'warning' ? 'warning' : 'error'"
              :text="getStatusText(record.status)"
            />
          </template>
          <template v-else-if="column.key === 'type'">
            <a-tag :color="getTypeColor(record.type)">{{ getTypeText(record.type) }}</a-tag>
          </template>
          <template v-else-if="column.key === 'traffic'">
            <div class="traffic-info">
              <div class="traffic-item">
                <span class="traffic-label">↑ 上行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficUp || 0) }}</span>
              </div>
              <div class="traffic-item">
                <span class="traffic-label">↓ 下行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficDown || 0) }}</span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'latency'">
            <a-tag :color="getLatencyColor(record.latency)">{{ record.latency }}ms</a-tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-button type="link" size="small" @click="viewDetail(record)">
                详情
              </a-button>
              <a-button type="link" size="small" @click="toggleProxy(record)" v-if="record.status !== 'error'">
                {{ record.status === 'active' ? '停止' : '启动' }}
              </a-button>
              <a-button type="link" size="small" danger @click="deleteProxy(record)" v-if="record.status !== 'active'">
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
      width="520"
      :footer-style="{ textAlign: 'right' }"
    >
      <div class="proxy-detail" v-if="selectedProxy">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="代理名称">
            {{ selectedProxy.name }}
          </a-descriptions-item>
          <a-descriptions-item label="IP 地址">
            {{ selectedProxy.ip }}
          </a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-badge
              :status="selectedProxy.status === 'active' ? 'success' : selectedProxy.status === 'warning' ? 'warning' : 'error'"
              :text="getStatusText(selectedProxy.status)"
            />
          </a-descriptions-item>
          <a-descriptions-item label="类型">
            <a-tag :color="getTypeColor(selectedProxy.type)">{{ getTypeText(selectedProxy.type) }}</a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="延迟">
            <a-tag :color="getLatencyColor(selectedProxy.latency)">
              {{ selectedProxy.latency }}ms
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="端口">
            {{ selectedProxy.port }}
          </a-descriptions-item>
          <a-descriptions-item label="协议">
            {{ selectedProxy.protocol || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="连接数">
            {{ selectedProxy.connections || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="上行流量">
            {{ formatBytes(selectedProxy.trafficUp || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="下行流量">
            {{ formatBytes(selectedProxy.trafficDown || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="创建时间">
            {{ selectedProxy.createTime || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="更新时间">
            {{ selectedProxy.updateTime || '-' }}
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
    title: '流量',
    key: 'traffic',
    width: 200
  },
  {
    title: '延迟',
    key: 'latency',
    width: 100
  },
  {
    title: '连接数',
    dataIndex: 'connections',
    key: 'connections',
    width: 100
  },
  {
    title: '操作',
    key: 'action',
    width: 180,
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
    p => p.name?.toLowerCase().includes(search) || p.ip?.toLowerCase().includes(search)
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

// 获取状态文本
const getStatusText = (status) => {
  const texts = {
    active: '运行中',
    warning: '警告',
    error: '错误',
    inactive: '已停止'
  };
  return texts[status] || '未知';
};

// 获取类型文本
const getTypeText = (type) => {
  const texts = {
    http: 'HTTP',
    https: 'HTTPS',
    socks5: 'SOCKS5',
    trojan: 'Trojan',
    vmess: 'VMess'
  };
  return texts[type] || type;
};

// 获取类型颜色
const getTypeColor = (type) => {
  const colors = {
    http: 'blue',
    https: 'green',
    socks5: 'orange',
    trojan: 'purple',
    vmess: 'cyan'
  };
  return colors[type] || 'default';
};

// 获取延迟颜色
const getLatencyColor = (latency) => {
  if (latency === undefined || latency === null) return 'default';
  if (latency < 50) return 'success';
  if (latency < 100) return 'warning';
  return 'error';
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    // 模拟数据，实际应调用 API
    const mockData = await new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            name: 'US-California',
            ip: '192.168.1.101',
            status: 'active',
            type: 'http',
            port: 8080,
            protocol: 'HTTP/2',
            latency: 85,
            connections: 25,
            trafficUp: 1024 * 1024 * 100, // 100MB
            trafficDown: 1024 * 1024 * 500, // 500MB
            createTime: '2024-04-24 10:00:00',
            updateTime: '2024-04-24 14:30:00'
          },
          {
            id: '2',
            name: 'Japan-Tokyo',
            ip: '192.168.1.102',
            status: 'warning',
            type: 'https',
            port: 443,
            protocol: 'HTTP/2',
            latency: 120,
            connections: 18,
            trafficUp: 1024 * 1024 * 80, // 80MB
            trafficDown: 1024 * 1024 * 400, // 400MB
            createTime: '2024-04-23 09:30:00',
            updateTime: '2024-04-24 14:25:00'
          },
          {
            id: '3',
            name: 'Singapore',
            ip: '192.168.1.103',
            status: 'active',
            type: 'socks5',
            port: 1080,
            protocol: 'SOCKS5',
            latency: 150,
            connections: 32,
            trafficUp: 1024 * 1024 * 120, // 120MB
            trafficDown: 1024 * 1024 * 600, // 600MB
            createTime: '2024-04-22 14:15:00',
            updateTime: '2024-04-24 14:28:00'
          },
          {
            id: '4',
            name: 'Germany-Frankfurt',
            ip: '192.168.1.104',
            status: 'inactive',
            type: 'trojan',
            port: 443,
            protocol: 'TLS',
            latency: 0,
            connections: 0,
            trafficUp: 0,
            trafficDown: 0,
            createTime: '2024-04-21 11:00:00',
            updateTime: '2024-04-24 14:00:00'
          },
          {
            id: '5',
            name: 'HongKong',
            ip: '192.168.1.105',
            status: 'active',
            type: 'vmess',
            port: 8080,
            protocol: 'VMess',
            latency: 65,
            connections: 15,
            trafficUp: 1024 * 1024 * 50, // 50MB
            trafficDown: 1024 * 1024 * 250, // 250MB
            createTime: '2024-04-20 08:45:00',
            updateTime: '2024-04-24 14:32:00'
          }
        ]);
      }, 500);
    });

    proxies.value = mockData;
    pagination.value.total = mockData.length;

    // 更新统计
    stats.value.active = mockData.filter(p => p.status === 'active').length;
    stats.value.total = mockData.length;
    stats.value.totalTraffic = mockData.reduce((sum, p) => sum + (p.trafficUp || 0) + (p.trafficDown || 0), 0);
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

// 启动/停止代理
const toggleProxy = (record) => {
  const action = record.status === 'active' ? '停止' : '启动';
  Modal.confirm({
    title: `${action}代理`,
    content: `确定要${action}代理 "${record.name}" 吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      try {
        // 模拟 API 调用
        await new Promise((resolve) => {
          setTimeout(() => {
            record.status = record.status === 'active' ? 'inactive' : 'active';
            resolve();
          }, 1000);
        });
        message.success(`${action}成功`);
        // 更新统计
        stats.value.active = proxies.value.filter(p => p.status === 'active').length;
      } catch (error) {
        message.error('操作失败');
        console.error(error);
      }
    }
  });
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
            const index = proxies.value.findIndex(p => p.id === record.id);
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
        stats.value.active = proxies.value.filter(p => p.status === 'active').length;
        stats.value.totalTraffic = proxies.value.reduce((sum, p) => sum + (p.trafficUp || 0) + (p.trafficDown || 0), 0);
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
