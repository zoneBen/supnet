<template>
  <div class="license-page">
    <a-card title="授权配置" :bordered="false">
      <template #extra>
        <a-button type="primary" :loading="savingConfig" @click="saveConfig">保存配置</a-button>
      </template>
      <a-form layout="vertical">
        <a-row :gutter="16">
          <a-col :xs="24" :md="6">
            <a-form-item label="启用授权">
              <a-switch v-model:checked="config.enabled" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="6">
            <a-form-item label="强制要求许可证">
              <a-switch v-model:checked="config.requireLicense" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="6">
            <a-form-item label="默认最大客户端数">
              <a-input-number v-model:value="config.maxClientsDefault" :min="0" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="6">
            <a-form-item label="默认最大端口转发数">
              <a-input-number v-model:value="config.maxProxiesDefault" :min="0" style="width: 100%" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="16">
          <a-col :xs="24" :md="12">
            <a-form-item label="可信签发公钥（SEC1 未压缩 hex）">
              <a-textarea v-model:value="config.trustedPublicKey" :rows="2" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="6">
            <a-form-item label="可信 Key ID">
              <a-input v-model:value="config.trustedKeyId" />
            </a-form-item>
          </a-col>
          <a-col :xs="24" :md="6">
            <a-form-item label="Core SM3（可选固定）">
              <a-input v-model:value="config.coreSm3" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <a-card title="许可证" :bordered="false" style="margin-top: 16px">
      <template #extra>
        <a-space>
          <a-button @click="openCreate">新增</a-button>
          <a-button @click="openImport">导入 .sigil</a-button>
          <a-button :loading="loading" @click="loadLicenses">刷新</a-button>
        </a-space>
      </template>
      <a-table :columns="columns" :data-source="licenses" :row-key="(r) => r.id" size="middle">
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '启用' : '停用' }}
            </a-tag>
            <a-tag v-if="config.activeLicenseId === record.id" color="blue">当前</a-tag>
          </template>
          <template v-else-if="column.key === 'expires'">
            {{ record.expiresAt ? formatTime(record.expiresAt) : '永久' }}
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space>
              <a v-if="config.activeLicenseId !== record.id" @click="activate(record.id)">设为当前</a>
              <a @click="openEdit(record)">编辑</a>
              <a-popconfirm title="删除该许可证？" @confirm="remove(record.id)">
                <a class="danger">删除</a>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <a-modal v-model:open="editorOpen" :title="editing ? '编辑许可证' : '新增许可证'" @ok="submitEditor" :confirm-loading="submitting">
      <a-form layout="vertical">
        <a-form-item label="许可证 ID" required>
          <a-input v-model:value="editor.id" :disabled="editing" />
        </a-form-item>
        <a-row :gutter="12">
          <a-col :span="12">
            <a-form-item label="产品">
              <a-input v-model:value="editor.product" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="状态">
              <a-select v-model:value="editor.status">
                <a-select-option :value="1">启用</a-select-option>
                <a-select-option :value="2">停用</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="12">
          <a-col :span="12">
            <a-form-item label="最大客户端数"><a-input-number v-model:value="editor.maxClients" :min="0" style="width: 100%" /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="最大端口转发数"><a-input-number v-model:value="editor.maxProxies" :min="0" style="width: 100%" /></a-form-item>
          </a-col>
        </a-row>
        <a-row :gutter="12">
          <a-col :span="12">
            <a-form-item label="生效时间戳"><a-input-number v-model:value="editor.notBefore" :min="0" style="width: 100%" /></a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="过期时间戳（0=永久）"><a-input-number v-model:value="editor.expiresAt" :min="0" style="width: 100%" /></a-form-item>
          </a-col>
        </a-row>
        <a-form-item label="机器码（可选）"><a-input v-model:value="editor.machineCode" /></a-form-item>
        <a-form-item label="备注"><a-input v-model:value="editor.comment" /></a-form-item>
      </a-form>
    </a-modal>

    <a-modal v-model:open="importOpen" title="导入 .sigil 许可证" @ok="submitImport" :confirm-loading="importing">
      <a-form layout="vertical">
        <a-form-item label="sigil 内容（base64 或 hex）" required>
          <a-textarea v-model:value="importForm.license" :rows="6" placeholder="粘贴 .sigil 文件的 base64/hex 内容" />
        </a-form-item>
        <a-form-item label="备注"><a-input v-model:value="importForm.comment" /></a-form-item>
        <a-form-item label="导入后设为当前授权">
          <a-switch v-model:checked="importForm.activate" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import {
  getLicenseConfig,
  updateLicenseConfig,
  listLicenses,
  createLicense,
  updateLicense,
  deleteLicense,
  importLicense,
  activateLicense
} from '@/api/license';

const config = reactive({
  enabled: false,
  requireLicense: false,
  activeLicenseId: '',
  trustedPublicKey: '',
  trustedKeyId: '',
  coreSm3: '',
  maxClientsDefault: 0,
  maxProxiesDefault: 0
});
const licenses = ref([]);
const loading = ref(false);
const savingConfig = ref(false);

const editorOpen = ref(false);
const editing = ref(false);
const submitting = ref(false);
const editor = reactive({});

const importOpen = ref(false);
const importing = ref(false);
const importForm = reactive({ license: '', comment: '', activate: true });

const columns = [
  { title: '许可证 ID', dataIndex: 'id', key: 'id', ellipsis: true },
  { title: '产品', dataIndex: 'product', key: 'product', width: 120 },
  { title: '最大客户端', dataIndex: 'maxClients', key: 'maxClients', width: 110 },
  { title: '最大端口转发', dataIndex: 'maxProxies', key: 'maxProxies', width: 120 },
  { title: '有效期', key: 'expires', width: 180 },
  { title: '状态', key: 'status', width: 90 },
  { title: '操作', key: 'action', width: 120 }
];

function formatTime(ts) {
  if (!ts) return '-';
  return new Date(ts * 1000).toLocaleString();
}

async function loadConfig() {
  try {
    const cfg = await getLicenseConfig();
    Object.assign(config, cfg || {});
  } catch (err) {
    message.error(err.message || '加载授权配置失败');
  }
}

async function saveConfig() {
  savingConfig.value = true;
  try {
    await updateLicenseConfig({ ...config });
    message.success('授权配置已保存');
  } catch (err) {
    message.error(err.message || '保存失败');
  } finally {
    savingConfig.value = false;
  }
}

async function loadLicenses() {
  loading.value = true;
  try {
    licenses.value = await listLicenses();
  } catch (err) {
    message.error(err.message || '加载许可证失败');
  } finally {
    loading.value = false;
  }
}

function resetEditor(data) {
  Object.keys(editor).forEach((k) => delete editor[k]);
  Object.assign(editor, {
    id: '',
    product: 'supnet',
    status: 1,
    maxClients: 0,
    maxProxies: 0,
    notBefore: 0,
    expiresAt: 0,
    machineCode: '',
    comment: '',
    ...data
  });
}

function openCreate() {
  editing.value = false;
  resetEditor({});
  editorOpen.value = true;
}

function openEdit(record) {
  editing.value = true;
  resetEditor(record);
  editorOpen.value = true;
}

async function submitEditor() {
  if (!editor.id) {
    message.warning('许可证 ID 不能为空');
    return;
  }
  submitting.value = true;
  try {
    if (editing.value) {
      await updateLicense(editor.id, { ...editor });
    } else {
      await createLicense({ ...editor });
    }
    message.success('已保存');
    editorOpen.value = false;
    await Promise.all([loadConfig(), loadLicenses()]);
  } catch (err) {
    message.error(err.message || '保存失败');
  } finally {
    submitting.value = false;
  }
}

async function remove(id) {
  try {
    await deleteLicense(id);
    message.success('已删除');
    await Promise.all([loadConfig(), loadLicenses()]);
  } catch (err) {
    message.error(err.message || '删除失败');
  }
}

function openImport() {
  importForm.license = '';
  importForm.comment = '';
  importForm.activate = true;
  importOpen.value = true;
}

async function activate(id) {
  try {
    await activateLicense(id);
    message.success('已设为当前授权');
    await Promise.all([loadConfig(), loadLicenses()]);
  } catch (err) {
    message.error(err.message || '启用失败');
  }
}

async function submitImport() {
  if (!importForm.license.trim()) {
    message.warning('请粘贴 .sigil 内容');
    return;
  }
  importing.value = true;
  try {
    await importLicense({
      license: importForm.license.trim(),
      comment: importForm.comment,
      activate: importForm.activate
    });
    message.success('导入成功');
    importOpen.value = false;
    await Promise.all([loadConfig(), loadLicenses()]);
  } catch (err) {
    message.error(err.message || '导入失败');
  } finally {
    importing.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadConfig(), loadLicenses()]);
});
</script>

<style scoped>
.license-page {
  padding: 24px;
}
.danger {
  color: #cf1322;
}
</style>
