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

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import { getAccessControl, updateAccessControl, lookupIP } from '@/api/accessControl';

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

onMounted(load);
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

</style>
