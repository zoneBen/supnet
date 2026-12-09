<template>
  <div class="download-page">
    <a-card title="下发下载任务" :bordered="false">
      <a-form :model="form" layout="vertical" @finish="submit">
        <a-row :gutter="16">
          <a-col :xs="24" :md="8">
            <a-form-item label="目标客户端" required>
              <a-select
                v-model:value="form.clientId"
                show-search
                placeholder="选择在线客户端"
                option-filter-prop="label"
                :loading="loadingClients"
              >
                <a-select-option
                  v-for="c in clients"
                  :key="c.id"
                  :value="c.id"
                  :label="`${c.name || c.hostname || c.id} (${c.ip || '-'})`"
                >
                  {{ c.name || c.hostname || c.id }} ({{ c.ip || '-' }})
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="16">
            <a-form-item label="下载地址 URL" required>
              <a-input v-model:value="form.url" placeholder="https://example.com/file.tar.gz" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :md="10">
            <a-form-item label="保存路径" required>
              <a-input v-model:value="form.savePath" placeholder="/tmp/file.tar.gz 或 C:\\tmp\\file.zip" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="8">
            <a-form-item label="SHA256 校验（可选）">
              <a-input v-model:value="form.sha256" placeholder="下载完成后校验，不匹配则失败" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="3">
            <a-form-item label="超时（秒）">
              <a-input-number v-model:value="form.timeout" :min="1" :max="86400" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="3">
            <a-form-item label=" ">
              <a-button type="primary" html-type="submit" :loading="submitting" block>下发</a-button>
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <a-card title="下载任务" :bordered="false" style="margin-top: 16px">
      <template #extra>
        <a-space>
          <a-button :loading="loadingTasks" @click="loadTasks">刷新</a-button>
        </a-space>
      </template>
      <a-table
        :columns="columns"
        :data-source="tasks"
        :row-key="(r) => r.taskId"
        :pagination="{ pageSize: 10 }"
        size="middle"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="statusColor(record.status)">{{ statusText(record.status) }}</a-tag>
          </template>
          <template v-else-if="column.key === 'progress'">
            <a-progress
              :percent="record.progress || 0"
              :status="record.status === 'failed' ? 'exception' : record.status === 'success' ? 'success' : 'active'"
              size="small"
            />
          </template>
          <template v-else-if="column.key === 'size'">
            {{ formatBytes(record.received) }}<span v-if="record.total > 0"> / {{ formatBytes(record.total) }}</span>
          </template>
          <template v-else-if="column.key === 'target'">
            <div class="target">{{ record.savePath }}</div>
            <div class="url">{{ record.url }}</div>
            <div v-if="record.error" class="err">{{ record.error }}</div>
          </template>
          <template v-else-if="column.key === 'time'">
            {{ formatTime(record.updatedAt) }}
          </template>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue';
import { message } from 'ant-design-vue';
import { getClientList } from '@/api/client';
import { startDownload, getDownloadTasks } from '@/api/download';

const clients = ref([]);
const tasks = ref([]);
const loadingClients = ref(false);
const loadingTasks = ref(false);
const submitting = ref(false);
let timer = null;

const form = reactive({
  clientId: undefined,
  url: '',
  savePath: '',
  sha256: '',
  timeout: 600
});

const columns = [
  { title: '客户端', dataIndex: 'clientId', key: 'clientId', width: 180, ellipsis: true },
  { title: '目标 / 来源', key: 'target' },
  { title: '状态', key: 'status', width: 100 },
  { title: '进度', key: 'progress', width: 160 },
  { title: '大小', key: 'size', width: 160 },
  { title: '更新时间', key: 'time', width: 180 }
];

function statusText(s) {
  return { pending: '排队中', running: '下载中', success: '成功', failed: '失败' }[s] || s || '-';
}

function statusColor(s) {
  return { pending: 'default', running: 'processing', success: 'success', failed: 'error' }[s] || 'default';
}

function formatBytes(n) {
  if (!n || n <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let v = n;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

function formatTime(ts) {
  if (!ts) return '-';
  return new Date(ts * 1000).toLocaleString();
}

async function loadClients() {
  loadingClients.value = true;
  try {
    const res = await getClientList();
    clients.value = Array.isArray(res) ? res : (res.data || []);
  } catch (err) {
    message.error(err.message || '加载客户端失败');
  } finally {
    loadingClients.value = false;
  }
}

async function loadTasks() {
  loadingTasks.value = true;
  try {
    tasks.value = await getDownloadTasks();
  } catch (err) {
    message.error(err.message || '加载下载任务失败');
  } finally {
    loadingTasks.value = false;
  }
}

async function submit() {
  if (!form.clientId) {
    message.warning('请选择目标客户端');
    return;
  }
  if (!form.url || !form.savePath) {
    message.warning('下载地址与保存路径均为必填');
    return;
  }
  submitting.value = true;
  try {
    await startDownload(form.clientId, {
      url: form.url,
      savePath: form.savePath,
      sha256: form.sha256,
      timeout: form.timeout
    });
    message.success('下载任务已下发');
    form.url = '';
    form.sha256 = '';
    await loadTasks();
  } catch (err) {
    message.error(err.message || '下发失败');
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadClients(), loadTasks()]);
  timer = setInterval(loadTasks, 2000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>

<style scoped>
.download-page {
  padding: 24px;
}
.target {
  font-family: monospace;
}
.url {
  color: rgba(0, 0, 0, 0.45);
  font-size: 12px;
  word-break: break-all;
}
.err {
  color: #cf1322;
  font-size: 12px;
  margin-top: 4px;
}
</style>
