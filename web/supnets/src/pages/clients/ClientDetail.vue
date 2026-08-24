<template>
  <div class="client-detail-page">
    <!-- 面包屑 -->
    <a-page-header
      class="page-header"
      :title="'客户端详情'"
      :sub-title="clientInfo.name || '加载中...'"
      @back="goBack"
    >
      <template #extra>
        <a-space>
          <a-tag :color="clientInfo.status === 'online' ? 'green' : 'red'">
            {{ clientInfo.status === 'online' ? '在线' : '离线' }}
          </a-tag>
          <a-button @click="goBack">返回列表</a-button>
        </a-space>
      </template>
    </a-page-header>

    <!-- 基础信息卡片 -->
    <a-card class="info-card" title="基础信息">
      <a-descriptions bordered :column="3" size="default">
        <a-descriptions-item label="客户端名称">{{ clientInfo.name || '-' }}</a-descriptions-item>
        <a-descriptions-item label="IP 地址">{{ clientInfo.ip || '-' }}</a-descriptions-item>
        <a-descriptions-item label="状态">
          <a-tag :color="clientInfo.status === 'online' ? 'green' : 'red'">
            {{ clientInfo.status === 'online' ? '在线' : '离线' }}
          </a-tag>
        </a-descriptions-item>
        <a-descriptions-item label="版本">{{ clientInfo.version || '-' }}</a-descriptions-item>
        <a-descriptions-item label="机器码">
          <a-text copyable>{{ clientInfo.machineCode || '-' }}</a-text>
        </a-descriptions-item>
        <a-descriptions-item label="别名">{{ clientInfo.machineAlias || '-' }}</a-descriptions-item>
        <a-descriptions-item label="上次心跳">{{ formatLastHeartbeat(clientInfo.lastHeartbeatMs) }}</a-descriptions-item>
        <a-descriptions-item label="连接时间">{{ clientInfo.connectTime || '-' }}</a-descriptions-item>
        <a-descriptions-item label="最后活跃">{{ clientInfo.lastActive || '-' }}</a-descriptions-item>
        <a-descriptions-item label="上行流量">{{ formatTraffic(clientInfo.trafficOut) }}</a-descriptions-item>
        <a-descriptions-item label="下行流量">{{ formatTraffic(clientInfo.trafficIn) }}</a-descriptions-item>
        <a-descriptions-item label="当前连接数">{{ clientInfo.connectionCount || 0 }}</a-descriptions-item>
        <a-descriptions-item label="转发端口数">{{ clientInfo.proxyCount || 0 }}</a-descriptions-item>
        <a-descriptions-item label="操作系统">{{ clientInfo.os || '-' }}</a-descriptions-item>
        <a-descriptions-item label="架构">{{ clientInfo.arch || '-' }}</a-descriptions-item>
        <a-descriptions-item label="主机名">{{ clientInfo.hostname || '-' }}</a-descriptions-item>
        <a-descriptions-item label="用户">{{ clientInfo.user || '-' }}</a-descriptions-item>
      </a-descriptions>

      <template #extra>
        <a-space>
          <a-button
            v-if="hasShellPermission"
            type="primary"
            @click="openShell"
            :disabled="clientInfo.status !== 'online'"
          >
            <template #icon><component :is="ConsoleSqlOutlined" /></template>
            Shell终端
          </a-button>
          <a-button
            v-if="hasDisconnectPermission"
            danger
            @click="handleDisconnect"
            :disabled="clientInfo.status !== 'online'"
          >
            断开连接
          </a-button>
        </a-space>
      </template>
    </a-card>

    <!-- 代理列表 -->
    <a-card class="proxy-card" title="代理列表">
      <template #extra>
        <a-button
          type="primary"
          v-if="hasManageProxyPermission"
          @click="openAddProxyModal"
        >
          <template #icon><component :is="PlusOutlined" /></template>
          添加代理
        </a-button>
      </template>

      <a-table
        :columns="proxyColumns"
        :data-source="proxyList"
        :loading="proxyLoading"
        :pagination="{
          current: proxyPage,
          pageSize: proxyPageSize,
          total: proxyTotal,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 个代理`,
          pageSizeOptions: ['10', '20', '50', '100']
        }"
        @change="handleProxyPageChange"
        row-key="name"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'localAddr'">
            {{ record.localIP }}:{{ record.localPort }}
          </template>
          <template v-else-if="column.key === 'type'">
            <a-tag :color="getTypeColor(record.type)">{{ record.type?.toUpperCase() }}</a-tag>
          </template>
          <template v-else-if="column.key === 'remote'">
            {{ record.remotePort || record.customDomains?.join(', ') || '-' }}
          </template>
          <template v-else-if="column.key === 'trafficIn'">
            {{ formatTraffic(record.todayTrafficIn) }}
          </template>
          <template v-else-if="column.key === 'trafficOut'">
            {{ formatTraffic(record.todayTrafficOut) }}
          </template>
          <template v-else-if="column.key === 'status'">
            <a-badge
              :status="record.status === 'online' ? 'success' : 'default'"
              :text="record.status === 'online' ? '运行中' : '已停止'"
            />
          </template>
          <template v-else-if="column.key === 'action'">
            <a-popconfirm
              title="确认删除此代理？"
              ok-text="确认"
              cancel-text="取消"
              @confirm="handleDeleteProxy(record.name)"
            >
              <a-button type="link" danger size="small" v-if="hasManageProxyPermission">删除</a-button>
            </a-popconfirm>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 添加代理弹窗 -->
    <a-modal
      v-model:open="showAddProxyModal"
      title="添加代理"
      :footer="null"
      width="600px"
      @ok="handleAddProxy"
    >
      <a-form :model="proxyForm" layout="vertical">
        <a-form-item label="代理类型">
          <a-select v-model:value="proxyForm.type" placeholder="选择代理类型">
            <a-select-option value="tcp">TCP</a-select-option>
            <a-select-option value="udp">UDP</a-select-option>
            <a-select-option value="http">HTTP</a-select-option>
            <a-select-option value="https">HTTPS</a-select-option>
            <a-select-option value="stcp">STCP</a-select-option>
            <a-select-option value="xtcp">XTCP</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="代理名称">
          <a-input v-model:value="proxyForm.name" placeholder="请输入代理名称" />
        </a-form-item>
        <a-form-item label="本地 IP">
          <a-input v-model:value="proxyForm.localIP" placeholder="默认 127.0.0.1" />
        </a-form-item>
        <a-form-item label="本地端口">
          <a-input-number v-model:value="proxyForm.localPort" :min="1" :max="65535" style="width: 100%" placeholder="本地服务端口" />
        </a-form-item>
        <a-form-item v-if="['tcp', 'udp'].includes(proxyForm.type)" label="远程端口">
          <a-input-number v-model:value="proxyForm.remotePort" :min="1" :max="65535" style="width: 100%" placeholder="服务器端暴露端口" />
        </a-form-item>
        <a-form-item v-if="['http', 'https'].includes(proxyForm.type)" label="自定义域名">
          <a-select
            v-model:value="proxyForm.customDomains"
            mode="tags"
            placeholder="输入域名后回车"
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" block @click="handleAddProxy" :loading="addProxyLoading">
            确认添加
          </a-button>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import { ConsoleSqlOutlined, PlusOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import clientApi from '@/api/client';

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const clientId = computed(() => route.params.id);
const clientInfo = ref({});
const proxyList = ref([]);
const proxyLoading = ref(false);
const proxyPage = ref(1);
const proxyPageSize = ref(20);
const proxyTotal = ref(0);
const showAddProxyModal = ref(false);
const addProxyLoading = ref(false);
const lastRemotePort = ref(6000);
const proxyForm = ref({
  type: 'tcp',
  name: '',
  localIP: '127.0.0.1',
  localPort: null,
  remotePort: null,
  customDomains: []
});

// 简单的字符串 hash 函数（djb2）
const simpleHash = (str) => {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) + str.charCodeAt(i);
    hash = hash & hash;
  }
  // 转为 16 进制并取后 8 位
  return Math.abs(hash).toString(16).padStart(8, '0').slice(-8);
};

// IP 地址补零（127.0.0.1 → 127000000001）
const padIP = (ip) => {
  if (!ip) return '';
  return ip.split('.').map(seg => seg.padStart(3, '0')).join('');
};

// 生成默认代理名称
const generateProxyName = () => {
  const machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;
  const type = proxyForm.value.type || 'tcp';
  const localIP = proxyForm.value.localIP || '127.0.0.1';
  const localPort = proxyForm.value.localPort;

  if (!localPort) return '';

  const hash = simpleHash(`${machineCode}${localIP}${type}`);
  const paddedIP = padIP(localIP);
  return `${hash}_${paddedIP}_${localPort}`;
};

// 获取已使用的远程端口集合
const getUsedRemotePorts = () => {
  const ports = new Set();
  for (const pxy of proxyList.value) {
    if (pxy.remotePort) {
      ports.add(pxy.remotePort);
    }
  }
  return ports;
};

// 自动分配远程端口
const autoAssignRemotePort = () => {
  const usedPorts = getUsedRemotePorts();
  let port = lastRemotePort.value + 1;
  while (usedPorts.has(port) && port < 65535) {
    port++;
  }
  return port <= 65535 ? port : lastRemotePort.value + 1;
};

// 打开添加代理弹窗
const openAddProxyModal = () => {
  proxyForm.value = {
    type: 'tcp',
    name: '',
    localIP: '127.0.0.1',
    localPort: null,
    remotePort: autoAssignRemotePort(),
    customDomains: []
  };
  showAddProxyModal.value = true;
};

const hasShellPermission = computed(() => userStore.hasPermission('clients:shell'));
const hasDisconnectPermission = computed(() => userStore.hasPermission('clients:disconnect'));
const hasManageProxyPermission = computed(() => userStore.hasPermission('proxies:manage'));

const proxyColumns = [
  { title: '代理名称', dataIndex: 'name', key: 'name', width: 180 },
  { title: '本地地址', key: 'localAddr', width: 160 },
  { title: '类型', key: 'type', width: 100 },
  { title: '远程端口/地址', key: 'remote', width: 200 },
  { title: '连接数', dataIndex: 'curConns', key: 'curConns', width: 100 },
  { title: '入站流量', key: 'trafficIn', width: 120 },
  { title: '出站流量', key: 'trafficOut', width: 120 },
  { title: '状态', key: 'status', width: 100 },
  { title: '操作', key: 'action', width: 100, fixed: 'right' }
];

const getTypeColor = (type) => {
  const colors = {
    tcp: 'blue',
    udp: 'cyan',
    http: 'green',
    https: 'purple',
    stcp: 'orange',
    xtcp: 'red',
    tcpmux: 'geekblue'
  };
  return colors[type] || 'default';
};

const formatTraffic = (bytes) => {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
};

const formatLastHeartbeat = (ms) => {
  if (!ms) return '-';
  const diff = Date.now() - ms;
  if (diff < 60000) return Math.floor(diff / 1000) + ' 秒前';
  if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
  return Math.floor(diff / 3600000) + ' 小时前';
};

const fetchClientDetail = async () => {
  try {
    const res = await clientApi.getClientDetail(clientId.value);
    clientInfo.value = res.data || {};
  } catch (err) {
    message.error('获取客户端信息失败');
  }
};

const fetchProxies = async () => {
  proxyLoading.value = true;
  try {
    const result = await clientApi.getClientProxiesV2(clientId.value, {
      page: proxyPage.value,
      pageSize: proxyPageSize.value
    });
    proxyList.value = result.data || [];
    proxyTotal.value = result.total || 0;
  } catch (err) {
    // 部分 API 可能还没实现，静默失败
    proxyList.value = [];
    proxyTotal.value = 0;
  } finally {
    proxyLoading.value = false;
  }
};

const handleProxyPageChange = (page, pageSize) => {
  proxyPage.value = page;
  proxyPageSize.value = pageSize;
  fetchProxies();
};

const handleAddProxy = async () => {
  if (!proxyForm.value.name) {
    message.error('请输入代理名称');
    return;
  }
  if (!proxyForm.value.localPort) {
    message.error('请输入本地端口');
    return;
  }
  try {
    addProxyLoading.value = true;
    await clientApi.addClientProxy(clientId.value, proxyForm.value);
    message.success('代理添加成功');
    if (proxyForm.value.remotePort) {
      lastRemotePort.value = proxyForm.value.remotePort;
    }
    showAddProxyModal.value = false;
    fetchProxies();
  } catch (err) {
    message.error(err.message || '添加失败');
  } finally {
    addProxyLoading.value = false;
  }
};

// 监听表单变化，自动生成代理名称
watch(
  () => [proxyForm.value.type, proxyForm.value.localIP, proxyForm.value.localPort, showAddProxyModal.value],
  () => {
    if (showAddProxyModal.value && proxyForm.value.localPort) {
      proxyForm.value.name = generateProxyName();
    }
  }
);

const handleDeleteProxy = async (name) => {
  try {
    await clientApi.deleteClientProxy(clientId.value, name);
    message.success('删除成功');
    fetchProxies();
  } catch (err) {
    message.error(err.message || '删除失败');
  }
};

const handleDisconnect = async () => {
  try {
    await clientApi.disconnect(clientId.value);
    message.success('已断开连接');
    fetchClientDetail();
  } catch (err) {
    message.error(err.message || '操作失败');
  }
};

const openShell = () => {
  // 复用 ClientList 的 shell 逻辑，这里简化处理
  message.info('Shell 终端功能开发中');
};

const goBack = () => {
  router.push('/clients');
};

onMounted(() => {
  fetchClientDetail();
  fetchProxies();
});
</script>

<style scoped>
.client-detail-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  background: #fff;
  margin: -24px -24px 0;
  padding: 16px 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.info-card {
  .ant-card-head {
    min-height: 48px;
  }
}

.proxy-card {
  .ant-card-head {
    min-height: 48px;
  }
}
</style>
