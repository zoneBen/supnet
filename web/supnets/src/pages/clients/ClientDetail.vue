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

    <!-- 网络配置 -->
    <a-card v-if="clientInfo.networkInfo" class="network-card" title="网络配置">
      <a-collapse v-model:activeKey="activeNetKeys" :bordered="false">
        <a-collapse-panel key="interfaces" header="网络接口">
          <a-table
            :data-source="clientInfo.networkInfo.interfaces || []"
            :pagination="false"
            size="small"
            row-key="name"
          >
            <a-table-column title="接口名称" dataIndex="name" key="name" width="140" />
            <a-table-column title="状态" key="status" width="80">
              <template #default="{ record }">
                <a-tag :color="record.flags?.includes('up') ? 'green' : 'default'">
                  {{ record.flags?.includes('up') ? '启用' : '禁用' }}
                </a-tag>
              </template>
            </a-table-column>
            <a-table-column title="MTU" dataIndex="mtu" key="mtu" width="80" />
            <a-table-column title="MAC 地址" dataIndex="hwAddr" key="hwAddr" width="160">
              <template #default="{ text }">
                <span style="font-family: monospace; font-size: 12px;">{{ text || '-' }}</span>
              </template>
            </a-table-column>
            <a-table-column title="IP 地址" key="ips">
              <template #default="{ record }">
                <div v-if="record.ips && record.ips.length">
                  <div v-for="(ip, idx) in record.ips" :key="idx" class="ip-row">
                    <span class="ip-addr">{{ ip }}</span>
                    <span class="ip-mask" v-if="record.netmasks && record.netmasks[idx]">
                      / {{ record.netmasks[idx] }}
                    </span>
                  </div>
                </div>
                <span v-else>-</span>
              </template>
            </a-table-column>
            <a-table-column title="标志" key="flags" width="140">
              <template #default="{ record }">
                <a-space size="small" wrap>
                  <a-tag v-for="flag in record.flags" :key="flag" size="small">{{ flag }}</a-tag>
                </a-space>
              </template>
            </a-table-column>
          </a-table>
        </a-collapse-panel>
      </a-collapse>
    </a-card>

    <!-- 代理列表 -->
    <a-card class="proxy-card" title="代理列表">
      <template #extra>
        <a-space size="small">
          <a-button @click="fetchProxies">
            <template #icon><component :is="ReloadOutlined" /></template>
            刷新
          </a-button>
          <a-popconfirm
            v-if="hasManageProxyPermission && proxyList.length > 0"
            title="确认删除该客户端的所有代理？"
            ok-text="确认"
            cancel-text="取消"
            @confirm="handleDeleteAllProxies"
          >
            <a-button danger>
              <template #icon><component :is="DeleteOutlined" /></template>
              全部删除
            </a-button>
          </a-popconfirm>
          <a-button
            type="primary"
            v-if="hasMaintainProjectPermission"
            @click="openMaintainModal"
          >
            <template #icon><component :is="ClusterOutlined" /></template>
            维护项目
          </a-button>
          <a-button
            type="primary"
            v-if="hasManageAppPermission"
            @click="openAddAppModal"
          >
            <template #icon><component :is="AppstoreOutlined" /></template>
            添加应用
          </a-button>
          <a-button
            type="primary"
            v-if="hasManageProxyPermission"
            @click="openAddProxyModal"
          >
            <template #icon><component :is="PlusOutlined" /></template>
            添加代理
          </a-button>
        </a-space>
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
            <a-space size="small">
              <a-button
                type="link"
                size="small"
                v-if="hasManagePortBindingPermission"
                @click="openBindingModal(record)"
              >
                长期
              </a-button>
              <a-popconfirm
                title="确认删除此代理？"
                ok-text="确认"
                cancel-text="取消"
                @confirm="handleDeleteProxy(record.name)"
              >
                <a-button type="link" danger size="small" v-if="hasManageProxyPermission">删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- Shell 终端 -->
    <ShellTerminal
      v-model:visible="showShellModal"
      :client-id="clientId"
      :title="`Shell - ${clientInfo.name || '客户端'}`"
      :os="clientInfo.os"
    />

    <!-- 添加应用弹窗 -->
    <a-modal
      v-model:open="showAddAppModal"
      title="添加应用"
      :footer="null"
      width="900px"
    >
      <a-form :model="addAppForm" layout="vertical">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-form-item label="选择应用" required>
              <a-select
                v-model:value="addAppForm.appId"
                placeholder="选择要部署的应用"
                @change="onAppSelect"
                show-search
                option-filter-prop="children"
              >
                <a-select-option
                  v-for="app in availableApps"
                  :key="app.id"
                  :value="app.id"
                >
                  {{ app.name }} ({{ app.code }})
                </a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="本地 IP" required>
              <a-input v-model:value="addAppForm.localIP" placeholder="本地服务 IP，所有端口共用" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-divider orientation="left">端口配置（可修改）</a-divider>

        <a-table
          :data-source="addAppForm.ports"
          :pagination="false"
          size="small"
          row-key="id"
        >
          <a-table-column title="端口名称" key="name" width="140">
            <template #default="{ record }">
              <a-input v-model:value="record.name" size="small" />
            </template>
          </a-table-column>
          <a-table-column title="类型" key="proxyType" width="80">
            <template #default="{ record }">
              <a-select v-model:value="record.proxyType" size="small" style="width: 100%">
                <a-select-option value="tcp">TCP</a-select-option>
                <a-select-option value="udp">UDP</a-select-option>
                <a-select-option value="http">HTTP</a-select-option>
                <a-select-option value="https">HTTPS</a-select-option>
                <a-select-option value="stcp">STCP</a-select-option>
                <a-select-option value="xtcp">XTCP</a-select-option>
              </a-select>
            </template>
          </a-table-column>
          <a-table-column title="代理名称" key="proxyName" width="240">
            <template #default="{ record }">
              <span class="proxy-name-text">{{ generateAppProxyName(record) }}</span>
            </template>
          </a-table-column>
          <a-table-column title="本地端口" key="localPort" width="100">
            <template #default="{ record }">
              <a-input-number v-model:value="record.port" :min="1" :max="65535" size="small" style="width: 100%" />
            </template>
          </a-table-column>
          <a-table-column title="远程端口" key="remotePort" width="100">
            <template #default="{ record }">
              <a-input-number v-model:value="record.remotePort" :min="1" :max="65535" size="small" style="width: 100%" />
            </template>
          </a-table-column>
          <a-table-column title="描述" key="description">
            <template #default="{ record }">
              <a-input v-model:value="record.description" size="small" />
            </template>
          </a-table-column>
        </a-table>

        <a-form-item style="margin-top: 16px">
          <a-space>
            <a-button type="primary" @click="handleAddApp" :loading="addAppLoading">
              确认添加全部
            </a-button>
            <a-button @click="showAddAppModal = false">取消</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- 维护项目弹窗 -->
    <a-modal
      v-model:open="showMaintainModal"
      title="维护项目"
      :footer="null"
      width="480px"
    >
      <a-alert
        type="info"
        show-icon
        style="margin-bottom: 16px"
        message="将为所选项目下每个设备的部署应用批量生成代理"
      />
      <a-form layout="vertical">
        <a-form-item label="选择项目" required>
          <a-select
            v-model:value="maintainProjectId"
            placeholder="选择要维护的项目"
            show-search
            option-filter-prop="label"
            :options="maintainProjectOptions"
          />
        </a-form-item>
        <a-form-item style="margin-bottom: 0">
          <a-space>
            <a-button type="primary" @click="handleMaintain" :loading="maintainLoading">
              确认生成代理
            </a-button>
            <a-button @click="showMaintainModal = false">取消</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-modal>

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

    <!-- 长期绑定弹窗 -->
    <a-modal
      v-model:open="showBindingModal"
      title="设置长期端口绑定"
      @ok="handleCreateBinding"
      @cancel="handleBindingCancel"
      :confirmLoading="bindingLoading"
      width="500px"
    >
      <div class="binding-modal-content">
        <a-alert
          message="将此代理配置设置为长期绑定，客户端重连后自动下发"
          type="info"
          show-icon
          style="margin-bottom: 16px"
        />

        <a-descriptions bordered :column="1" size="small" style="margin-bottom: 16px">
          <a-descriptions-item label="代理名称">{{ selectedProxy?.name }}</a-descriptions-item>
          <a-descriptions-item label="代理类型">
            <a-tag :color="getTypeColor(selectedProxy?.type)">
              {{ selectedProxy?.type?.toUpperCase() }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="本地地址">
            {{ selectedProxy?.localIP }}:{{ selectedProxy?.localPort }}
          </a-descriptions-item>
          <a-descriptions-item label="远程端口/域名">
            {{ selectedProxy?.remotePort || selectedProxy?.customDomains?.join(', ') || '-' }}
          </a-descriptions-item>
        </a-descriptions>

        <a-form layout="vertical">
          <a-form-item label="显示名称" required>
            <a-input
              v-model:value="bindingForm.name"
              placeholder="便于识别的名称"
            />
          </a-form-item>

          <a-form-item label="有效期" required>
            <a-radio-group v-model:value="bindingForm.expireType" style="width: 100%">
              <a-space direction="vertical" style="width: 100%">
                <a-radio value="1day">一天</a-radio>
                <a-radio value="1week">一周</a-radio>
                <a-radio value="1month">一个月</a-radio>
                <a-radio value="permanent">长期有效</a-radio>
                <a-radio value="custom">
                  自定义日期
                  <a-date-picker
                    v-if="bindingForm.expireType === 'custom'"
                    v-model:value="bindingForm.customExpireDate"
                    show-time
                    format="YYYY-MM-DD HH:mm:ss"
                    style="margin-left: 8px; width: 240px"
                    :disabled-date="disabledDate"
                  />
                </a-radio>
              </a-space>
            </a-radio-group>
          </a-form-item>

          <a-form-item label="备注">
            <a-textarea
              v-model:value="bindingForm.comment"
              placeholder="备注信息（可选）"
              :rows="3"
            />
          </a-form-item>
        </a-form>
      </div>
    </a-modal>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { message } from 'ant-design-vue';
import { ConsoleSqlOutlined, PlusOutlined, ReloadOutlined, AppstoreOutlined, DeleteOutlined, ClusterOutlined } from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import clientApi from '@/api/client';
import portRangeApi from '@/api/portRange';
import appApi from '@/api/app';
import projectApi from '@/api/project';
import portBindingApi from '@/api/portBinding';
import ShellTerminal from '@/components/shell/ShellTerminal.vue';
import dayjs from 'dayjs';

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
const showShellModal = ref(false);
const activeNetKeys = ref(['interfaces']);
const showAddAppModal = ref(false);
const showMaintainModal = ref(false);
const maintainProjectId = ref(undefined);
const maintainProjectOptions = ref([]);
const maintainLoading = ref(false);
const availableApps = ref([]);
const addAppLoading = ref(false);
const addAppForm = ref({
  appId: '',
  localIP: '127.0.0.1',
  ports: []
});
const addProxyLoading = ref(false);
const fetchingRemotePort = ref(false);
const proxyForm = ref({
  type: 'tcp',
  name: '',
  localIP: '127.0.0.1',
  localPort: null,
  remotePort: null,
  customDomains: []
});

// 长期绑定相关
const showBindingModal = ref(false);
const bindingLoading = ref(false);
const selectedProxy = ref(null);
const bindingForm = ref({
  name: '',
  expireType: 'permanent',
  customExpireDate: null,
  comment: ''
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

// 打开添加代理弹窗
const openAddProxyModal = async () => {
  proxyForm.value = {
    type: 'tcp',
    name: '',
    localIP: '127.0.0.1',
    localPort: null,
    remotePort: null,
    customDomains: []
  };
  showAddProxyModal.value = true;
  fetchingRemotePort.value = true;
  try {
    const res = await portRangeApi.getNextAvailablePort(clientId.value);
    if (res.code === 200 && res.data && res.data.port) {
      proxyForm.value.remotePort = res.data.port;
    }
  } catch (err) {
    proxyForm.value.remotePort = 6000;
  } finally {
    fetchingRemotePort.value = false;
  }
};

const hasShellPermission = computed(() => userStore.hasPermission('clients:shell'));
const hasDisconnectPermission = computed(() => userStore.hasPermission('clients:disconnect'));
const hasManageProxyPermission = computed(() => userStore.hasPermission('proxies:manage'));
const hasManageAppPermission = computed(() => userStore.hasPermission('apps:manage') && userStore.hasPermission('proxies:manage'));
const hasMaintainProjectPermission = computed(() => userStore.hasPermission('projects:maintain'));
const hasManagePortBindingPermission = computed(() => userStore.hasPermission('port-bindings:manage'));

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

// lastHeartbeatMs is an elapsed duration from the server, not a timestamp.
const formatLastHeartbeat = (ms) => {
  if (ms === undefined || ms === null) return '-';
  const elapsed = Number(ms);
  if (!Number.isFinite(elapsed) || elapsed < 0) return '-';
  if (elapsed < 1000) return '刚刚';
  const seconds = Math.floor(elapsed / 1000);
  if (seconds < 60) return seconds + ' 秒前';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes + ' 分钟前';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + ' 小时前';
  return Math.floor(hours / 24) + ' 天前';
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

const handleProxyPageChange = (pagination) => {
  proxyPage.value = pagination.current;
  proxyPageSize.value = pagination.pageSize;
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

const handleDeleteAllProxies = async () => {
  try {
    const names = proxyList.value.map(p => p.name);
    for (const name of names) {
      try {
        await clientApi.deleteClientProxy(clientId.value, name);
      } catch (err) {
        console.error(`删除代理 ${name} 失败:`, err);
      }
    }
    message.success(`已删除 ${names.length} 个代理`);
    fetchProxies();
  } catch (err) {
    message.error(err.message || '操作失败');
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

// 长期绑定相关方法
const openBindingModal = (record) => {
  selectedProxy.value = record;
  bindingForm.value.name = record.name || '';
  bindingForm.value.expireType = 'permanent';
  bindingForm.value.customExpireDate = null;
  bindingForm.value.comment = '';
  showBindingModal.value = true;
};

const handleBindingCancel = () => {
  showBindingModal.value = false;
  selectedProxy.value = null;
  bindingForm.value = {
    name: '',
    expireType: 'permanent',
    customExpireDate: null,
    comment: ''
  };
};

const calculateExpireTimestamp = () => {
  const { expireType, customExpireDate } = bindingForm.value;

  if (expireType === 'permanent') {
    return 0;
  }

  const now = dayjs();
  let expireDate;

  switch (expireType) {
    case '1day':
      expireDate = now.add(1, 'day');
      break;
    case '1week':
      expireDate = now.add(1, 'week');
      break;
    case '1month':
      expireDate = now.add(1, 'month');
      break;
    case 'custom':
      if (!customExpireDate) {
        return 0;
      }
      expireDate = dayjs(customExpireDate);
      break;
    default:
      return 0;
  }

  return expireDate.unix();
};

const handleCreateBinding = async () => {
  if (!bindingForm.value.name) {
    message.warning('请输入显示名称');
    return;
  }

  if (bindingForm.value.expireType === 'custom' && !bindingForm.value.customExpireDate) {
    message.warning('请选择过期日期');
    return;
  }

  bindingLoading.value = true;

  try {
    const proxy = selectedProxy.value;
    const expiredAt = calculateExpireTimestamp();

    const data = {
      machineCode: clientInfo.value.machineCode,
      proxyName: proxy.name,
      proxyType: proxy.type,
      localIp: proxy.localIP,
      localPort: proxy.localPort,
      remotePort: proxy.remotePort || 0,
      customDomains: proxy.customDomains?.join(',') || '',
      name: bindingForm.value.name,
      comment: bindingForm.value.comment,
      enabled: true,
      expiredAt: expiredAt
    };

    const response = await portBindingApi.create(data);

    if (response.code === 200) {
      message.success('长期绑定创建成功');
      handleBindingCancel();
    } else {
      message.error(response.msg || '创建失败');
    }
  } catch (error) {
    message.error('创建失败：' + (error.response?.data?.msg || error.message));
  } finally {
    bindingLoading.value = false;
  }
};

const disabledDate = (current) => {
  // 不能选择今天之前的日期
  return current && current < dayjs().startOf('day');
};

// 生成应用代理名称：CODE_hash后8位_补零IP_本地端口
const generateAppProxyName = (port) => {
  if (!addAppForm.value.appId || !addAppForm.value.localIP || !port.port) return '-';
  const selectedApp = availableApps.value.find(a => a.id === addAppForm.value.appId);
  if (!selectedApp) return '-';
  const machineCode = clientInfo.value.machineCode || clientInfo.value.runId || clientId.value;
  const hash = simpleHash(`${machineCode}${addAppForm.value.localIP}${port.proxyType}`);
  const paddedIP = padIP(addAppForm.value.localIP);
  return `${selectedApp.code}_${hash}_${paddedIP}_${port.port}`;
};

const loadAvailableApps = async () => {
  try {
    const res = await appApi.listAll();
    if (res.code === 200) {
      availableApps.value = res.data || [];
    }
  } catch (err) {
    console.error('加载应用列表失败:', err);
  }
};

const openAddAppModal = async () => {
  addAppForm.value = {
    appId: '',
    localIP: '127.0.0.1',
    ports: []
  };
  showAddAppModal.value = true;
  if (availableApps.value.length === 0) {
    await loadAvailableApps();
  }
};

const onAppSelect = async (appId) => {
  const app = availableApps.value.find(a => a.id === appId);
  if (!app) return;

  // 获取完整应用信息（含端口）
  try {
    const res = await appApi.get(appId);
    if (res.code === 200 && res.data) {
      const appData = res.data;
      const ports = (appData.ports || []).map((p, idx) => ({
        id: p.id || `port_${idx}`,
        name: p.name,
        description: p.description || '',
        proxyType: p.proxyType,
        port: p.port,
        remotePort: null,
        sortOrder: p.sortOrder || idx,
      }));
      addAppForm.value.ports = ports;

      // 为每个端口自动分配远程端口（依次递增）
      let lastPort = null;
      for (const port of addAppForm.value.ports) {
        if (['tcp', 'udp'].includes(port.proxyType)) {
          try {
            const startPort = lastPort ? lastPort + 1 : null;
            const res = await portRangeApi.getNextAvailablePort(clientId.value, startPort);
            if (res.code === 200 && res.data && res.data.port) {
              port.remotePort = res.data.port;
              lastPort = res.data.port;
            }
          } catch (err) {
            console.error('获取远程端口失败:', err);
          }
        }
      }
    }
  } catch (err) {
    message.error('加载应用详情失败');
  }
};

const handleAddApp = async () => {
  if (!addAppForm.value.appId) {
    message.error('请选择应用');
    return;
  }
  if (!addAppForm.value.localIP) {
    message.error('请输入本地 IP');
    return;
  }
  if (addAppForm.value.ports.length === 0) {
    message.error('没有可添加的端口');
    return;
  }

  addAppLoading.value = true;
  let successCount = 0;
  let failCount = 0;

  try {
    for (const port of addAppForm.value.ports) {
      if (!port.name || !port.port) {
        failCount++;
        continue;
      }
      try {
        const proxyData = {
          name: generateAppProxyName(port),
          type: port.proxyType,
          localIP: addAppForm.value.localIP,
          localPort: port.port,
          remotePort: port.remotePort,
          customDomains: [],
        };
        await clientApi.addClientProxy(clientId.value, proxyData);
        successCount++;
      } catch (err) {
        failCount++;
        console.error(`添加端口 ${port.name} 失败:`, err);
      }
    }

    if (successCount > 0) {
      message.success(`成功添加 ${successCount} 个代理${failCount > 0 ? `，失败 ${failCount} 个` : ''}`);
      showAddAppModal.value = false;
      fetchProxies();
    } else {
      message.error('所有代理添加失败');
    }
  } catch (err) {
    message.error(err.message || '操作失败');
  } finally {
    addAppLoading.value = false;
  }
};

const openMaintainModal = async () => {
  showMaintainModal.value = true;
  maintainProjectId.value = undefined;
  try {
    const res = await projectApi.listAll();
    if (res.code === 200) {
      maintainProjectOptions.value = (res.data || []).map((p) => ({
        label: `${p.title} (${p.code})`,
        value: p.id,
      }));
    }
  } catch (err) {
    console.error('加载项目列表失败:', err);
  }
};

const handleMaintain = async () => {
  if (!maintainProjectId.value) {
    message.error('请选择项目');
    return;
  }
  maintainLoading.value = true;
  try {
    const res = await projectApi.maintain(clientId.value, maintainProjectId.value);
    if (res.code === 200) {
      const total = res.data?.total || 0;
      message.success(`维护完成，已生成 ${total} 个代理`);
      showMaintainModal.value = false;
      fetchProxies();
    } else {
      message.error(res.msg || '维护失败');
    }
  } catch (err) {
    message.error(err.message || '维护失败');
  } finally {
    maintainLoading.value = false;
  }
};

const openShell = () => {
  showShellModal.value = true;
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

.proxy-name-text {
  font-family: monospace;
  font-size: 12px;
  color: #1677ff;
}

.network-card {
  .ant-card-head {
    min-height: 48px;
  }
}

.ip-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.6;
}

.ip-addr {
  color: var(--text-primary);
}

.ip-mask {
  color: var(--text-tertiary);
  font-size: 11px;
}
</style>
