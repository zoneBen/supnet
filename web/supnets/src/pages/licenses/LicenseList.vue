<template>
  <div class="license-page">
    <a-alert
      type="info"
      show-icon
      message="SupNet 授权只作用于服务端 supnets"
      description="授权限制本机可同时接入的 supnetc 客户端数量，以及可建立的端口转发数量。supnetc 无需授权。"
      class="license-tip"
    />

    <a-row :gutter="16">
      <a-col :xs="24" :lg="9">
        <a-card :bordered="false" class="machine-card">
          <template #title>
            <span class="card-eyebrow">MACHINE FINGERPRINT</span>
            <div class="card-title">本机机器码</div>
          </template>
          <div class="machine-code" :title="machineCode">{{ machineCode || '生成中…' }}</div>
          <div class="machine-meta">
            <span>{{ profile.hostname || '-' }}</span>
            <span>{{ profile.os || '-' }}/{{ profile.arch || '-' }}</span>
          </div>
          <a-space wrap class="machine-actions">
            <a-button :disabled="!machineCode" @click="copyMachineCode">
              <template #icon><CopyOutlined /></template>
              复制
            </a-button>
            <a-button type="primary" :disabled="!machineCode" @click="exportMachineCode">
              <template #icon><DownloadOutlined /></template>
              导出机器码
            </a-button>
          </a-space>
          <p class="hint">
            导出的 <code>.supm</code> 文件使用 AES-256-GCM 加密，需在签发工具中导入。更换主板、网卡或系统标识后机器码会变化。
          </p>
        </a-card>
      </a-col>

      <a-col :xs="24" :lg="15">
        <a-card :bordered="false" class="status-card">
          <template #title>
            <span class="card-eyebrow">AUTHORIZATION</span>
            <div class="card-title">授权状态</div>
          </template>
          <template #extra>
            <a-space>
              <a-button :loading="loading" @click="refresh">
                <template #icon><ReloadOutlined /></template>
                刷新
              </a-button>
              <a-button type="primary" :loading="importing" @click="pickLicense">
                <template #icon><UploadOutlined /></template>
                导入授权文件
              </a-button>
            </a-space>
          </template>

          <div class="status-head">
            <a-tag :color="authorized ? 'green' : (config.requireLicense ? 'red' : 'orange')" class="status-tag">
              {{ authorized ? '已授权' : (config.requireLicense ? '未授权 · 强制校验' : '未授权 · 默认额度') }}
            </a-tag>
            <a-tag v-if="config.enabled" color="blue">授权校验已启用</a-tag>
            <a-tag v-else>授权校验已关闭</a-tag>
          </div>

          <a-descriptions :column="{ xs: 1, md: 2 }" size="small" class="status-desc">
            <a-descriptions-item label="许可证 ID">
              {{ activeLicense ? activeLicense.id : '—' }}
            </a-descriptions-item>
            <a-descriptions-item label="产品">
              {{ activeLicense ? (activeLicense.product || 'supnet') : '—' }}
            </a-descriptions-item>
            <a-descriptions-item label="生效时间">
              {{ activeLicense && activeLicense.notBefore ? formatTime(activeLicense.notBefore) : '立即生效' }}
            </a-descriptions-item>
            <a-descriptions-item label="到期时间">
              {{ activeLicense && activeLicense.expiresAt ? formatTime(activeLicense.expiresAt) : '永久' }}
            </a-descriptions-item>
            <a-descriptions-item label="绑定机器码">
              {{ activeLicense && activeLicense.machineCode ? activeLicense.machineCode : '未绑定' }}
            </a-descriptions-item>
            <a-descriptions-item label="授权备注">
              {{ activeLicense && activeLicense.comment ? activeLicense.comment : '—' }}
            </a-descriptions-item>
          </a-descriptions>

          <a-row :gutter="16" class="quota-row">
            <a-col :xs="24" :md="12">
              <div class="quota-head">
                <span>客户端额度（按机器码）</span>
                <strong>{{ connectedClients }} / {{ maxClients > 0 ? maxClients : '不限' }}</strong>
              </div>
              <a-progress
                :percent="quotaPercent(connectedClients, maxClients)"
                :show-info="false"
                :status="quotaPercent(connectedClients, maxClients) >= 100 ? 'exception' : 'normal'"
                size="small"
              />
            </a-col>
            <a-col :xs="24" :md="12">
              <div class="quota-head">
                <span>端口转发额度（当前转发数）</span>
                <strong>{{ activeProxies }} / {{ maxProxies > 0 ? maxProxies : '不限' }}</strong>
              </div>
              <a-progress
                :percent="quotaPercent(activeProxies, maxProxies)"
                :show-info="false"
                :status="quotaPercent(activeProxies, maxProxies) >= 100 ? 'exception' : 'normal'"
                size="small"
              />
            </a-col>
          </a-row>
        </a-card>
      </a-col>
    </a-row>

    <a-card :bordered="false" class="history-card" title="授权记录">
      <a-table
        :columns="columns"
        :data-source="licenses"
        :loading="loading"
        :row-key="(r) => r.id"
        :pagination="{ pageSize: 8, hideOnSinglePage: true }"
        size="middle"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'id'">
            <div class="license-id">{{ record.id }}</div>
            <div v-if="record.machineCode" class="license-code">{{ record.machineCode }}</div>
          </template>
          <template v-else-if="column.key === 'limits'">
            <div>{{ record.maxClients || config.maxClientsDefault || 20 }} 客户端</div>
            <div class="muted">{{ record.maxProxies || config.maxProxiesDefault || 100 }} 转发</div>
          </template>
          <template v-else-if="column.key === 'expires'">
            <div>{{ record.expiresAt ? formatTime(record.expiresAt) : '永久' }}</div>
            <div v-if="record.expiresAt" class="muted" :class="{ danger: isExpired(record) }">
              {{ expiryText(record) }}
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '启用' : '停用' }}
            </a-tag>
            <a-tag v-if="config.activeLicenseId === record.id" color="blue">当前</a-tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space>
              <a v-if="config.activeLicenseId !== record.id" @click="activate(record.id)">设为当前</a>
              <a-popconfirm title="删除该授权记录？" @confirm="remove(record.id)">
                <a class="danger">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <input ref="licenseInput" type="file" accept=".sigil,.bin" class="hidden-input" @change="onLicenseFile" />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue';
import { message } from 'ant-design-vue';
import {
  CopyOutlined,
  DownloadOutlined,
  ReloadOutlined,
  UploadOutlined
} from '@ant-design/icons-vue';
import {
  getLicenseStatus,
  listLicenses,
  importLicense,
  activateLicense,
  deleteLicense,
  downloadMachineCode
} from '@/api/license';

const loading = ref(false);
const importing = ref(false);
const licenses = ref([]);
const licenseInput = ref(null);

const status = reactive({
  config: {},
  active: null,
  machineCode: '',
  profile: {},
  connectedClients: 0,
  activeProxies: 0,
  effectiveMaxClients: 0,
  effectiveMaxProxies: 0,
  limitsEnabled: true
});

const config = computed(() => status.config || {});
const profile = computed(() => status.profile || {});
const machineCode = computed(() => status.machineCode || '');
const activeLicense = computed(() => {
  const activeId = config.value.activeLicenseId;
  if (activeId) {
    const found = licenses.value.find((item) => item.id === activeId);
    if (found) return found;
  }
  return status.active || null;
});
const authorized = computed(() => Boolean(activeLicense.value) && activeLicense.value.status === 1 && !isExpired(activeLicense.value));
const effectiveLicense = computed(() => (authorized.value ? activeLicense.value : null));
const maxClients = computed(() => {
  if (status.limitsEnabled === false) return 0;
  if (status.effectiveMaxClients > 0) return status.effectiveMaxClients;
  return effectiveLicense.value?.maxClients || config.value.maxClientsDefault || 0;
});
const maxProxies = computed(() => {
  if (status.limitsEnabled === false) return 0;
  if (status.effectiveMaxProxies > 0) return status.effectiveMaxProxies;
  return effectiveLicense.value?.maxProxies || config.value.maxProxiesDefault || 0;
});
// These must be top-level bindings for the template. The counters are the
// same quota usage values the server enforces.
const connectedClients = computed(() => status.connectedClients || 0);
const activeProxies = computed(() => status.activeProxies || 0);

const columns = [
  { title: '许可证', key: 'id', ellipsis: true },
  { title: '额度', key: 'limits', width: 150 },
  { title: '有效期', key: 'expires', width: 190 },
  { title: '状态', key: 'status', width: 130 },
  { title: '操作', key: 'action', width: 130 }
];

function formatTime(ts) {
  if (!ts) return '-';
  return new Date(ts * 1000).toLocaleString();
}

function isExpired(record) {
  return Boolean(record?.expiresAt && Date.now() / 1000 > record.expiresAt);
}

function expiryText(record) {
  if (!record?.expiresAt) return '永久';
  if (isExpired(record)) return '已过期';
  const days = Math.ceil((record.expiresAt - Date.now() / 1000) / 86400);
  return `${days} 天后到期`;
}

function quotaPercent(used, max) {
  if (!max || max <= 0) return 0;
  return Math.min(100, Math.round((used / max) * 100));
}

async function loadStatus() {
  const data = await getLicenseStatus();
  status.config = data.config || {};
  status.active = data.active || null;
  status.machineCode = data.machineCode || '';
  status.profile = data.profile || {};
  status.connectedClients = data.connectedClients || 0;
  status.activeProxies = data.activeProxies || 0;
  status.effectiveMaxClients = data.effectiveMaxClients || 0;
  status.effectiveMaxProxies = data.effectiveMaxProxies || 0;
  status.limitsEnabled = data.limitsEnabled !== false;
}

async function loadLicenses() {
  licenses.value = await listLicenses();
}

async function refresh() {
  loading.value = true;
  try {
    await Promise.all([loadStatus(), loadLicenses()]);
  } catch (err) {
    message.error(err.message || '加载授权信息失败');
  } finally {
    loading.value = false;
  }
}

async function copyMachineCode() {
  try {
    await navigator.clipboard.writeText(machineCode.value);
    message.success('机器码已复制');
  } catch {
    message.warning('复制失败，请手动选择机器码');
  }
}

async function exportMachineCode() {
  try {
    const blob = await downloadMachineCode();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const suffix = machineCode.value.replace(/[^A-Z0-9]/gi, '');
    link.href = url;
    link.download = `supnets-machine-${suffix || 'code'}.supm`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    message.success('加密机器码文件已导出');
  } catch (err) {
    message.error(err.message || '导出机器码失败');
  }
}

function pickLicense() {
  licenseInput.value?.click();
}

function readFileBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error('读取文件失败'));
    reader.readAsDataURL(file);
  });
}

async function onLicenseFile(event) {
  const file = event.target.files?.[0];
  event.target.value = '';
  if (!file) return;
  importing.value = true;
  try {
    const license = await readFileBase64(file);
    await importLicense({ license, activate: true, comment: file.name });
    message.success('授权导入成功');
    await refresh();
  } catch (err) {
    message.error(err.message || '授权导入失败');
  } finally {
    importing.value = false;
  }
}

async function activate(id) {
  try {
    await activateLicense(id);
    message.success('已切换当前授权');
    await refresh();
  } catch (err) {
    message.error(err.message || '切换授权失败');
  }
}

async function remove(id) {
  try {
    await deleteLicense(id);
    message.success('授权记录已删除');
    await refresh();
  } catch (err) {
    message.error(err.message || '删除失败');
  }
}

let statusTimer = null;

onMounted(() => {
  refresh();
  // Keep quota usage in sync with the online client/proxy counts.
  statusTimer = setInterval(() => {
    loadStatus().catch(() => {});
  }, 10000);
});

onUnmounted(() => {
  if (statusTimer) {
    clearInterval(statusTimer);
    statusTimer = null;
  }
});
</script>

<style scoped>
.license-page {
  padding: 24px;
}

.license-tip {
  margin-bottom: 16px;
  border-radius: 12px;
}

.machine-card,
.status-card,
.history-card {
  border-radius: 14px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
  height: 100%;
}

.history-card {
  margin-top: 16px;
}

.card-eyebrow {
  display: block;
  font-size: 11px;
  letter-spacing: 0.18em;
  color: rgba(15, 23, 42, 0.45);
  font-weight: 600;
}

.card-title {
  font-size: 18px;
  font-weight: 650;
  color: #0f172a;
  margin-top: 2px;
}

.machine-code {
  margin-top: 8px;
  padding: 16px;
  border-radius: 12px;
  background:
    repeating-linear-gradient(135deg, rgba(15, 23, 42, 0.025) 0 8px, transparent 8px 16px),
    #f8fafc;
  border: 1px dashed rgba(15, 23, 42, 0.18);
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-size: 15px;
  letter-spacing: 0.04em;
  color: #0f172a;
  word-break: break-all;
}

.machine-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
  color: rgba(15, 23, 42, 0.55);
  font-size: 12px;
}

.machine-actions {
  margin-top: 16px;
}

.hint {
  margin: 14px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: rgba(15, 23, 42, 0.55);
}

.hint code {
  background: #f1f5f9;
  padding: 1px 5px;
  border-radius: 4px;
}

.status-head {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

.status-tag {
  font-weight: 600;
}

.status-desc {
  margin-top: 16px;
}

.quota-row {
  margin-top: 18px;
}

.quota-head {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: rgba(15, 23, 42, 0.65);
  margin-bottom: 6px;
}

.quota-head strong {
  color: #0f172a;
}

.license-id {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-weight: 600;
  color: #0f172a;
}

.license-code,
.muted {
  font-size: 12px;
  color: rgba(15, 23, 42, 0.45);
}

.danger {
  color: #cf1322;
}

.hidden-input {
  display: none;
}
</style>
