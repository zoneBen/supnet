<template>
  <div class="audit-page">
    <div class="page-head">
      <div>
        <div class="eyebrow">SECURITY LEDGER</div>
        <h1>审计日志</h1>
        <p>记录所有登录系统的用户，以及经 supnets 中转后与目标设备建立的连接。</p>
      </div>
      <a-button :loading="loginLoading || connectionLoading" @click="refreshAll">
        <template #icon><ReloadOutlined /></template>
        刷新
      </a-button>
    </div>

    <a-tabs v-model:activeKey="activeTab" class="audit-tabs" @change="onTabChange">
      <a-tab-pane key="logins">
        <template #tab>
          <span class="tab-label"><LoginOutlined /> 登录审计</span>
        </template>

        <a-card :bordered="false" class="audit-card">
          <div class="filters">
            <a-input v-model:value="loginQuery.loginName" placeholder="用户名" allow-clear style="width: 150px" @press-enter="searchLogins" />
            <a-input v-model:value="loginQuery.ip" placeholder="IP 地址" allow-clear style="width: 160px" @press-enter="searchLogins" />
            <a-select v-model:value="loginQuery.status" placeholder="结果" allow-clear style="width: 120px" @change="searchLogins">
              <a-select-option :value="1">成功</a-select-option>
              <a-select-option :value="2">失败</a-select-option>
            </a-select>
            <a-range-picker v-model:value="loginQuery.range" style="width: 250px" @change="searchLogins" />
            <a-button type="primary" @click="searchLogins">查询</a-button>
            <a-button @click="resetLogins">重置</a-button>
          </div>

          <a-table
            :columns="loginColumns"
            :data-source="loginRows"
            :loading="loginLoading"
            :row-key="(r) => r.id"
            :pagination="loginPagination"
            size="middle"
            @change="onLoginTableChange"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'time'">{{ formatTime(record.loginAt) }}</template>
              <template v-else-if="column.key === 'user'">
                <div class="strong">{{ record.loginName || '-' }}</div>
                <div class="muted">{{ record.userId ? shortId(record.userId) : '未匹配用户' }}</div>
              </template>
              <template v-else-if="column.key === 'ip'">
                <div class="mono">{{ record.ip || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'location'">{{ record.location || '-' }}</template>
              <template v-else-if="column.key === 'status'">
                <a-tag :color="record.status === 1 ? 'green' : 'red'">
                  {{ record.status === 1 ? '成功' : '失败' }}
                </a-tag>
              </template>
              <template v-else-if="column.key === 'agent'">
                <a-tooltip :title="record.userAgent">
                  <span class="ellipsis">{{ record.userAgent || '-' }}</span>
                </a-tooltip>
              </template>
            </template>
          </a-table>
        </a-card>
      </a-tab-pane>

      <a-tab-pane key="connections">
        <template #tab>
          <span class="tab-label"><SwapOutlined /> 连接审计</span>
        </template>

        <a-card :bordered="false" class="audit-card">
          <div class="filters">
            <a-input v-model:value="connQuery.sourceIp" placeholder="来源 IP" allow-clear style="width: 150px" @press-enter="searchConns" />
            <a-input v-model:value="connQuery.targetIp" placeholder="目标 IP" allow-clear style="width: 150px" @press-enter="searchConns" />
            <a-input v-model:value="connQuery.proxyName" placeholder="代理名称" allow-clear style="width: 150px" @press-enter="searchConns" />
            <a-select v-model:value="connQuery.proxyType" placeholder="协议" allow-clear style="width: 120px" @change="searchConns">
              <a-select-option value="tcp">TCP</a-select-option>
              <a-select-option value="udp">UDP</a-select-option>
              <a-select-option value="http">HTTP</a-select-option>
              <a-select-option value="https">HTTPS</a-select-option>
              <a-select-option value="stcp">STCP</a-select-option>
              <a-select-option value="tcpmux">TCPMux</a-select-option>
            </a-select>
            <a-select v-model:value="connQuery.status" placeholder="状态" allow-clear style="width: 120px" @change="searchConns">
              <a-select-option value="active">进行中</a-select-option>
              <a-select-option value="closed">已关闭</a-select-option>
              <a-select-option value="interrupted">异常中断</a-select-option>
            </a-select>
            <a-range-picker v-model:value="connQuery.range" style="width: 250px" @change="searchConns" />
            <a-button type="primary" @click="searchConns">查询</a-button>
            <a-button @click="resetConns">重置</a-button>
          </div>

          <a-table
            :columns="connColumns"
            :data-source="connRows"
            :loading="connectionLoading"
            :row-key="(r) => r.id"
            :pagination="connPagination"
            :scroll="{ x: 1500 }"
            size="middle"
            @change="onConnTableChange"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'time'">
                <div>{{ formatTime(record.startedAt) }}</div>
                <div class="muted">{{ formatDuration(record) }}</div>
              </template>
              <template v-else-if="column.key === 'source'">
                <div class="mono">{{ record.sourceIp || record.sourceAddr || '-' }}</div>
                <div class="muted">{{ record.sourceLocation || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'relay'">
                <div class="strong">{{ record.clientName || record.runId || '-' }}</div>
                <div class="muted mono">{{ record.machineCode || record.runId || '-' }}</div>
                <div class="muted mono">{{ record.clientAddr || '-' }}</div>
                <div class="muted">{{ record.clientLocation || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'target'">
                <div class="mono">{{ targetText(record) }}</div>
                <div class="muted">{{ record.targetLocation || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'protocol'">
                <a-tag>{{ (record.proxyType || '-').toUpperCase() }}</a-tag>
              </template>
              <template v-else-if="column.key === 'proxy'">
                <span class="mono">{{ record.proxyName || '-' }}</span>
              </template>
              <template v-else-if="column.key === 'traffic'">
                <div><span class="traffic-label">入</span> {{ formatBytes(record.trafficIn) }}</div>
                <div><span class="traffic-label out">出</span> {{ formatBytes(record.trafficOut) }}</div>
              </template>
              <template v-else-if="column.key === 'status'">
                <a-tooltip v-if="record.error" :title="record.error">
                  <a-tag :color="connStatusColor(record.status)">{{ connStatusText(record.status) }}</a-tag>
                </a-tooltip>
                <a-tag v-else :color="connStatusColor(record.status)">{{ connStatusText(record.status) }}</a-tag>
              </template>
            </template>
          </a-table>
        </a-card>
      </a-tab-pane>

      <a-tab-pane key="clientAccess">
        <template #tab>
          <span class="tab-label"><SafetyCertificateOutlined /> 准入审计</span>
        </template>

        <a-card :bordered="false" class="audit-card">
          <div class="filters">
            <a-input v-model:value="accessQuery.machineCode" placeholder="机器码" allow-clear style="width: 220px" @press-enter="searchAccess" />
            <a-input v-model:value="accessQuery.ip" placeholder="客户端 IP" allow-clear style="width: 160px" @press-enter="searchAccess" />
            <a-select v-model:value="accessQuery.category" placeholder="限制类型" allow-clear style="width: 150px" @change="searchAccess">
              <a-select-option value="ip-access">访问控制</a-select-option>
              <a-select-option value="blacklist">黑名单</a-select-option>
              <a-select-option value="quota">客户端额度</a-select-option>
              <a-select-option value="license">授权校验</a-select-option>
              <a-select-option value="user-access">用户访问</a-select-option>
            </a-select>
            <a-range-picker v-model:value="accessQuery.range" style="width: 250px" @change="searchAccess" />
            <a-button type="primary" @click="searchAccess">查询</a-button>
            <a-button @click="resetAccess">重置</a-button>
          </div>

          <a-table
            :columns="accessColumns"
            :data-source="accessRows"
            :loading="accessLoading"
            :row-key="(r) => r.id"
            :pagination="accessPagination"
            :scroll="{ x: 1200 }"
            size="middle"
            @change="onAccessTableChange"
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'time'">{{ formatTime(record.createdAt) }}</template>
              <template v-else-if="column.key === 'identity'">
                <div class="mono">{{ record.machineCode || record.proxyName || '-' }}</div>
                <div class="muted">{{ record.hostname || (record.proxyType ? record.proxyType.toUpperCase() : '-') }}</div>
                <div class="muted mono">{{ record.runId || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'ip'">
                <div class="mono">{{ record.ip || '-' }}</div>
                <div class="muted">{{ record.location || '-' }}</div>
              </template>
              <template v-else-if="column.key === 'category'">
                <a-tag :color="accessCategoryColor(record.category)">{{ accessCategoryText(record.category) }}</a-tag>
              </template>
              <template v-else-if="column.key === 'result'">
                <a-tag :color="record.result === 1 ? 'green' : 'red'">
                  {{ record.result === 1 ? '允许' : '拒绝' }}
                </a-tag>
              </template>
              <template v-else-if="column.key === 'reason'">
                <span class="muted">{{ record.reason || '-' }}</span>
              </template>
            </template>
          </a-table>
        </a-card>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import {
  ReloadOutlined,
  LoginOutlined,
  SwapOutlined,
  SafetyCertificateOutlined
} from '@ant-design/icons-vue';
import { listLoginAudits, listConnectionAudits, listClientAccessAudits } from '@/api/audit';

const activeTab = ref('logins');
const loginLoading = ref(false);
const connectionLoading = ref(false);
const accessLoading = ref(false);
const loginRows = ref([]);
const connRows = ref([]);
const accessRows = ref([]);
const loginTotal = ref(0);
const connTotal = ref(0);
const accessTotal = ref(0);

const loginQuery = reactive({
  page: 1,
  pageSize: 20,
  loginName: '',
  ip: '',
  status: undefined,
  range: null
});

const connQuery = reactive({
  page: 1,
  pageSize: 20,
  sourceIp: '',
  targetIp: '',
  proxyName: '',
  proxyType: undefined,
  status: undefined,
  range: null
});

const accessQuery = reactive({
  page: 1,
  pageSize: 20,
  machineCode: '',
  ip: '',
  category: undefined,
  range: null
});

const loginColumns = [
  { title: '时间', key: 'time', width: 180 },
  { title: '用户', key: 'user', width: 170 },
  { title: 'IP', key: 'ip', width: 150 },
  { title: '归属地', key: 'location', width: 180 },
  { title: '结果', key: 'status', width: 90 },
  { title: '说明', dataIndex: 'message', key: 'message', ellipsis: true },
  { title: '终端', key: 'agent', width: 240 }
];

const connColumns = [
  { title: '开始时间 / 时长', key: 'time', width: 180, fixed: 'left' },
  { title: '来源', key: 'source', width: 190 },
  { title: '中转客户端', key: 'relay', width: 220 },
  { title: '目标设备', key: 'target', width: 190 },
  { title: '协议', key: 'protocol', width: 100 },
  { title: '代理', key: 'proxy', width: 160 },
  { title: '流量（入 / 出）', key: 'traffic', width: 150 },
  { title: '状态', key: 'status', width: 110 }
];

const accessColumns = [
  { title: '时间', key: 'time', width: 180, fixed: 'left' },
  { title: '客户端', key: 'identity', width: 280 },
  { title: 'IP / 归属地', key: 'ip', width: 190 },
  { title: '限制类型', key: 'category', width: 130 },
  { title: '结果', key: 'result', width: 90 },
  { title: '原因', key: 'reason' }
];

const loginPagination = computed(() => ({
  current: loginQuery.page,
  pageSize: loginQuery.pageSize,
  total: loginTotal.value,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
}));

const connPagination = computed(() => ({
  current: connQuery.page,
  pageSize: connQuery.pageSize,
  total: connTotal.value,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
}));

const accessPagination = computed(() => ({
  current: accessQuery.page,
  pageSize: accessQuery.pageSize,
  total: accessTotal.value,
  showSizeChanger: true,
  showTotal: (total) => `共 ${total} 条`
}));

function rangeParams(range) {
  if (!range || range.length !== 2) return {};
  return {
    start: Math.floor(range[0].valueOf() / 1000),
    end: Math.floor(range[1].valueOf() / 1000) + 86399
  };
}

async function loadLogins() {
  loginLoading.value = true;
  try {
    const data = await listLoginAudits({
      page: loginQuery.page,
      pageSize: loginQuery.pageSize,
      loginName: loginQuery.loginName || undefined,
      ip: loginQuery.ip || undefined,
      status: loginQuery.status,
      ...rangeParams(loginQuery.range)
    });
    loginRows.value = data.list || [];
    loginTotal.value = data.total || 0;
  } catch (err) {
    message.error(err.message || '加载登录审计失败');
  } finally {
    loginLoading.value = false;
  }
}

async function loadConnections() {
  connectionLoading.value = true;
  try {
    const data = await listConnectionAudits({
      page: connQuery.page,
      pageSize: connQuery.pageSize,
      sourceIp: connQuery.sourceIp || undefined,
      targetIp: connQuery.targetIp || undefined,
      proxyName: connQuery.proxyName || undefined,
      proxyType: connQuery.proxyType,
      status: connQuery.status,
      ...rangeParams(connQuery.range)
    });
    connRows.value = data.list || [];
    connTotal.value = data.total || 0;
  } catch (err) {
    message.error(err.message || '加载连接审计失败');
  } finally {
    connectionLoading.value = false;
  }
}

async function loadClientAccess() {
  accessLoading.value = true;
  try {
    const data = await listClientAccessAudits({
      page: accessQuery.page,
      pageSize: accessQuery.pageSize,
      machineCode: accessQuery.machineCode || undefined,
      ip: accessQuery.ip || undefined,
      category: accessQuery.category,
      ...rangeParams(accessQuery.range)
    });
    accessRows.value = data.list || [];
    accessTotal.value = data.total || 0;
  } catch (err) {
    message.error(err.message || '加载准入审计失败');
  } finally {
    accessLoading.value = false;
  }
}

function searchLogins() {
  loginQuery.page = 1;
  loadLogins();
}

function searchConns() {
  connQuery.page = 1;
  loadConnections();
}

function searchAccess() {
  accessQuery.page = 1;
  loadClientAccess();
}

function resetLogins() {
  loginQuery.loginName = '';
  loginQuery.ip = '';
  loginQuery.status = undefined;
  loginQuery.range = null;
  searchLogins();
}

function resetConns() {
  connQuery.sourceIp = '';
  connQuery.targetIp = '';
  connQuery.proxyName = '';
  connQuery.proxyType = undefined;
  connQuery.status = undefined;
  connQuery.range = null;
  searchConns();
}

function resetAccess() {
  accessQuery.machineCode = '';
  accessQuery.ip = '';
  accessQuery.category = undefined;
  accessQuery.range = null;
  searchAccess();
}

function onLoginTableChange(pagination) {
  loginQuery.page = pagination.current;
  loginQuery.pageSize = pagination.pageSize;
  loadLogins();
}

function onConnTableChange(pagination) {
  connQuery.page = pagination.current;
  connQuery.pageSize = pagination.pageSize;
  loadConnections();
}

function onAccessTableChange(pagination) {
  accessQuery.page = pagination.current;
  accessQuery.pageSize = pagination.pageSize;
  loadClientAccess();
}

function refreshAll() {
  if (activeTab.value === 'logins') {
    loadLogins();
  } else if (activeTab.value === 'connections') {
    loadConnections();
  } else {
    loadClientAccess();
  }
}

function onTabChange(key) {
  if (key === 'connections' && connRows.value.length === 0) {
    loadConnections();
  } else if (key === 'logins' && loginRows.value.length === 0) {
    loadLogins();
  } else if (key === 'clientAccess' && accessRows.value.length === 0) {
    loadClientAccess();
  }
}

function formatTime(ts) {
  if (!ts) return '-';
  return new Date(ts * 1000).toLocaleString();
}

function formatDuration(record) {
  const end = record.endedAt || Math.floor(Date.now() / 1000);
  const seconds = Math.max(0, end - (record.startedAt || end));
  if (seconds < 60) return `${seconds} 秒`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
  return `${Math.floor(seconds / 3600)} 时 ${Math.floor((seconds % 3600) / 60)} 分`;
}

function formatBytes(value) {
  const n = Number(value || 0);
  if (n <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let size = n;
  let index = 0;
  while (size >= 1024 && index < units.length - 1) {
    size /= 1024;
    index += 1;
  }
  return `${size.toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function targetText(record) {
  const ip = record.targetIp || record.targetAddr || '-';
  return record.targetPort ? `${ip}:${record.targetPort}` : ip;
}

function shortId(id) {
  return id ? `${id.slice(0, 8)}…` : '-';
}

function connStatusText(status) {
  return { active: '进行中', closed: '已关闭', interrupted: '异常中断' }[status] || status || '-';
}

function connStatusColor(status) {
  return { active: 'processing', closed: 'green', interrupted: 'red' }[status] || 'default';
}

function accessCategoryText(category) {
  return {
    'ip-access': '访问控制',
    blacklist: '黑名单',
    quota: '客户端额度',
    license: '授权校验',
    'user-access': '用户访问'
  }[category] || category || '-';
}

function accessCategoryColor(category) {
  return {
    'ip-access': 'orange',
    blacklist: 'red',
    quota: 'gold',
    license: 'purple',
    'user-access': 'volcano'
  }[category] || 'default';
}

onMounted(loadLogins);
</script>

<style scoped>
.audit-page {
  padding: 24px;
}

.page-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 16px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 0.18em;
  color: rgba(15, 23, 42, 0.45);
  font-weight: 600;
}

.page-head h1 {
  margin: 4px 0 6px;
  font-size: 24px;
  font-weight: 650;
  color: #0f172a;
}

.page-head p {
  margin: 0;
  color: rgba(15, 23, 42, 0.55);
  font-size: 13px;
}

.audit-tabs :deep(.ant-tabs-nav) {
  margin-bottom: 16px;
}

.tab-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.audit-card {
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.strong {
  font-weight: 600;
  color: #0f172a;
}

.muted {
  font-size: 12px;
  color: rgba(15, 23, 42, 0.45);
}

.mono {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
}

.ellipsis {
  display: inline-block;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
}

.traffic-label {
  display: inline-block;
  min-width: 18px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 600;
}

.traffic-label.out {
  color: #b45309;
}
</style>
