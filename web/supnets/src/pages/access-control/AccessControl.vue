<template>
  <div class="access-control-page">
    <a-card title="区域与 IP 段访问控制" :bordered="false">
      <template #extra>
        <a-space>
          <a-button :loading="loading" @click="load">刷新</a-button>
          <a-button type="primary" :loading="saving" @click="save">保存</a-button>
        </a-space>
      </template>

      <a-alert
        type="info"
        show-icon
        message="开启后，仅对用户访问转发端口的连接生效，不影响 supnetc 客户端登录；规则按 拒绝优先 → 允许 → 白名单兜底 的顺序生效。"
        style="margin-bottom: 16px"
      />

      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :xs="24" :md="8">
            <a-form-item label="启用访问控制">
              <a-switch v-model:checked="form.enable" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="8">
            <a-form-item label="白名单模式">
              <a-switch v-model:checked="form.whitelistMode" />
              <span class="hint">未命中允许规则的 IP 将被拒绝</span>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="8">
            <a-form-item label="同时限制内网 / 回环地址">
              <a-switch v-model:checked="form.denyPrivate" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row :gutter="16">
          <a-col :xs="24" :md="12">
            <a-form-item label="区域白名单（每行一条，前缀匹配）">
              <a-textarea v-model:value="regionAllowText" :rows="5" placeholder="中国&#10;中国-江苏" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="12">
            <a-form-item label="区域黑名单（每行一条，前缀匹配）">
              <a-textarea v-model:value="regionDenyText" :rows="5" placeholder="美国&#10;中国-新疆" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row :gutter="16">
          <a-col :xs="24" :md="12">
            <a-form-item label="IP 段白名单（CIDR，每行一条）">
              <a-textarea v-model:value="cidrAllowText" :rows="5" placeholder="10.0.0.0/8&#10;192.168.0.0/16" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="12">
            <a-form-item label="IP 段黑名单（CIDR，每行一条）">
              <a-textarea v-model:value="cidrDenyText" :rows="5" placeholder="8.8.8.0/24" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <a-card title="IP 归属查询" :bordered="false" style="margin-top: 16px">
      <a-space>
        <a-input
          v-model:value="lookupIp"
          placeholder="例如 8.8.8.8"
          style="width: 260px"
          @pressEnter="lookup"
        />
        <a-button type="primary" :loading="looking" @click="lookup">查询</a-button>
      </a-space>
      <a-descriptions v-if="lookupResult" :column="1" style="margin-top: 16px" bordered size="small">
        <a-descriptions-item label="IP">{{ lookupResultIp }}</a-descriptions-item>
        <a-descriptions-item label="国家 / 地区">{{ lookupResult.country || '-' }}</a-descriptions-item>
        <a-descriptions-item label="详细区域">{{ lookupResult.area || '-' }}</a-descriptions-item>
      </a-descriptions>
    </a-card>

    <a-card title="客户端准入（按机器码）" :bordered="false" style="margin-top: 16px">
      <template #extra>
        <a-space>
          <a-input-search
            v-model:value="accessKeyword"
            placeholder="搜索机器码 / 主机名 / IP"
            allow-clear
            style="width: 260px"
          />
          <a-button :loading="accessLoading" @click="loadClients">刷新</a-button>
          <a-button type="primary" @click="openAccessModal()">添加准入</a-button>
        </a-space>
      </template>

      <a-alert
        type="info"
        show-icon
        message="客户端数量以机器码为计数凭证：同一机器码重连不会重复占用额度。授信客户端不占用客户端额度，拉黑客户端会被立即拒绝并记入审计日志。"
        style="margin-bottom: 16px"
      />

      <a-table
        :columns="accessColumns"
        :data-source="filteredClientAccess"
        :loading="accessLoading"
        :pagination="{ pageSize: 10, hideOnSinglePage: true }"
        row-key="id"
        size="middle"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'machineCode'">
            <a-tooltip :title="record.machineCode">
              <span class="mono">{{ record.machineCode }}</span>
            </a-tooltip>
            <div class="muted">{{ record.lastHostname || '-' }}</div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-tag :color="accessStatusColor(record.status)">
              {{ accessStatusText(record.status) }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'lastSeen'">
            <div>{{ formatAccessTime(record.lastSeenAt) }}</div>
            <div class="muted">{{ record.lastIp || '-' }} {{ record.lastLocation || '' }}</div>
          </template>
          <template v-else-if="column.key === 'remark'">
            <span class="muted">{{ record.remark || '-' }}</span>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a v-if="record.status !== 2" @click="setAccessStatus(record, 2)">授信</a>
              <a v-if="record.status !== 3" class="danger" @click="setAccessStatus(record, 3)">拉黑</a>
              <a v-if="record.status !== 1" @click="setAccessStatus(record, 1)">恢复正常</a>
              <a class="danger" @click="removeAccess(record)">删除</a>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal
      v-model:open="accessModalVisible"
      title="添加客户端准入"
      ok-text="保存"
      cancel-text="取消"
      :confirm-loading="accessSaving"
      @ok="saveAccess"
    >
      <a-form layout="vertical">
        <a-form-item label="机器码" required>
          <a-input v-model:value="accessForm.machineCode" placeholder="supnetc 上报的机器码" />
        </a-form-item>
        <a-form-item label="准入状态">
          <a-select v-model:value="accessForm.status">
            <a-select-option :value="1">普通（占用客户端额度）</a-select-option>
            <a-select-option :value="2">授信（不占用额度）</a-select-option>
            <a-select-option :value="3">拉黑（拒绝连接）</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="备注">
          <a-textarea v-model:value="accessForm.remark" :rows="2" maxlength="200" show-count />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { message, Modal } from 'ant-design-vue';
import {
  getAccessControl,
  updateAccessControl,
  lookupIP,
  listClientAccess,
  createClientAccess,
  updateClientAccess,
  deleteClientAccess
} from '@/api/accessControl';

const form = ref({
  enable: false,
  whitelistMode: false,
  denyPrivate: false
});
const regionAllowText = ref('');
const regionDenyText = ref('');
const cidrAllowText = ref('');
const cidrDenyText = ref('');

const loading = ref(false);
const saving = ref(false);
const looking = ref(false);
const lookupIp = ref('');
const lookupResultIp = ref('');
const lookupResult = ref(null);

const accessRows = ref([]);
const accessLoading = ref(false);
const accessKeyword = ref('');
const accessModalVisible = ref(false);
const accessSaving = ref(false);
const accessForm = ref({ machineCode: '', status: 1, remark: '' });

const accessColumns = [
  { title: '机器码 / 主机名', key: 'machineCode', width: 260 },
  { title: '状态', key: 'status', width: 110 },
  { title: '最近连接', key: 'lastSeen', width: 220 },
  { title: '备注', key: 'remark' },
  { title: '操作', key: 'action', width: 220 }
];

const filteredClientAccess = computed(() => {
  const keyword = (accessKeyword.value || '').trim().toLowerCase();
  if (!keyword) return accessRows.value;
  return accessRows.value.filter((row) => {
    return (
      (row.machineCode || '').toLowerCase().includes(keyword) ||
      (row.lastHostname || '').toLowerCase().includes(keyword) ||
      (row.lastIp || '').toLowerCase().includes(keyword)
    );
  });
});

function accessStatusText(status) {
  return { 1: '普通', 2: '授信', 3: '拉黑' }[status] || '未知';
}

function accessStatusColor(status) {
  return { 1: 'default', 2: 'green', 3: 'red' }[status] || 'default';
}

function formatAccessTime(ts) {
  if (!ts) return '-';
  return new Date(ts * 1000).toLocaleString();
}

function splitLines(text) {
  return (text || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);
}

async function load() {
  loading.value = true;
  try {
    const cfg = await getAccessControl();
    form.value = {
      enable: !!cfg.enable,
      whitelistMode: !!cfg.whitelistMode,
      denyPrivate: !!cfg.denyPrivate
    };
    regionAllowText.value = (cfg.regionAllow || []).join('\n');
    regionDenyText.value = (cfg.regionDeny || []).join('\n');
    cidrAllowText.value = (cfg.cidrAllow || []).join('\n');
    cidrDenyText.value = (cfg.cidrDeny || []).join('\n');
  } catch (err) {
    message.error(err.message || '加载失败');
  } finally {
    loading.value = false;
  }
}

async function save() {
  saving.value = true;
  try {
    await updateAccessControl({
      enable: form.value.enable,
      whitelistMode: form.value.whitelistMode,
      denyPrivate: form.value.denyPrivate,
      regionAllow: splitLines(regionAllowText.value),
      regionDeny: splitLines(regionDenyText.value),
      cidrAllow: splitLines(cidrAllowText.value),
      cidrDeny: splitLines(cidrDenyText.value)
    });
    message.success('访问控制规则已保存');
  } catch (err) {
    message.error(err.message || '保存失败');
  } finally {
    saving.value = false;
  }
}

async function lookup() {
  const ip = (lookupIp.value || '').trim();
  if (!ip) {
    message.warning('请输入 IP 地址');
    return;
  }
  looking.value = true;
  try {
    lookupResult.value = await lookupIP(ip);
    lookupResultIp.value = ip;
  } catch (err) {
    lookupResult.value = null;
    message.error(err.message || '查询失败');
  } finally {
    looking.value = false;
  }
}

async function loadClients() {
  accessLoading.value = true;
  try {
    accessRows.value = await listClientAccess();
  } catch (err) {
    message.error(err.message || '加载客户端准入失败');
  } finally {
    accessLoading.value = false;
  }
}

function openAccessModal() {
  accessForm.value = { machineCode: '', status: 1, remark: '' };
  accessModalVisible.value = true;
}

async function saveAccess() {
  const machineCode = (accessForm.value.machineCode || '').trim();
  if (!machineCode) {
    message.warning('请输入机器码');
    return;
  }
  accessSaving.value = true;
  try {
    await createClientAccess({
      machineCode,
      status: accessForm.value.status,
      remark: accessForm.value.remark
    });
    message.success('客户端准入已保存');
    accessModalVisible.value = false;
    await loadClients();
  } catch (err) {
    message.error(err.message || '保存失败');
  } finally {
    accessSaving.value = false;
  }
}

async function setAccessStatus(record, status) {
  try {
    await updateClientAccess(record.id, { status, remark: record.remark || '' });
    message.success('状态已更新');
    await loadClients();
  } catch (err) {
    message.error(err.message || '更新失败');
  }
}

function removeAccess(record) {
  Modal.confirm({
    title: '删除准入记录',
    content: `确定删除机器码 ${record.machineCode} 的准入记录吗？`,
    okText: '删除',
    okType: 'danger',
    cancelText: '取消',
    onOk: async () => {
      try {
        await deleteClientAccess(record.id);
        message.success('记录已删除');
        await loadClients();
      } catch (err) {
        message.error(err.message || '删除失败');
      }
    }
  });
}

onMounted(() => {
  load();
  loadClients();
});
</script>

<style scoped>
.access-control-page {
  padding: 24px;
}
.hint {
  margin-left: 8px;
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}

.mono {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-size: 12px;
  word-break: break-all;
}

.muted {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
}

.danger {
  color: #cf1322;
}
</style>
