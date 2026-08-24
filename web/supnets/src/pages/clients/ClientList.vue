<template>
  <div class="client-list-page">
    <!-- 页面标题 -->
    <div class="page-header-section">
      <div class="header-content">
        <div class="header-left">
          <h1 class="page-title">在线客户端</h1>
          <p class="page-subtitle">管理所有连接到 SupNet 的客户端</p>
        </div>
        <div class="header-right">
          <a-space size="middle">
            <a-input-search
              v-model:value="searchText"
              placeholder="搜索客户端名称或 IP"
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
              <UserOutlined style="color: #10b981; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.online }}</div>
              <div class="stat-small-title">在线客户端</div>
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
      <a-col :xs="24" :sm="8">
        <a-card class="stat-small-card">
          <div class="stat-small-content">
            <div class="stat-small-icon" style="background: rgba(99, 102, 241, 0.1)">
              <ApiOutlined style="color: #6366f1; fontSize: '24px'" />
            </div>
            <div class="stat-small-info">
              <div class="stat-small-value">{{ stats.totalProxies }}</div>
              <div class="stat-small-title">转发端口数</div>
            </div>
          </div>
        </a-card>
      </a-col>
    </a-row>

    <!-- 表格 -->
    <a-card class="table-card" :bordered="false">
      <a-table
        :columns="columns"
        :data-source="filteredClients"
        :pagination="pagination"
        :loading="loading"
        row-key="id"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'name'">
            <div class="name-cell" @click="goToDetail(record)" style="cursor: pointer">
              <div class="avatar">
                {{ (record.machineAlias || record.name)?.charAt(0)?.toUpperCase() || '?' }}
              </div>
              <div class="name-info">
                <div class="name-text client-name-link">
                  {{ record.machineAlias || record.name }}
                </div>
                <div class="name-sub">
                  {{ record.machineAlias ? record.name : record.ip }}
                </div>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'status'">
            <a-badge
              :status="record.status === 'online' ? 'success' : 'default'"
              :text="record.status === 'online' ? '在线' : '离线'"
            />
          </template>
          <template v-else-if="column.key === 'traffic'">
            <div class="traffic-info">
              <div class="traffic-item">
                <span class="traffic-label">↑ 上行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficIn || 0) }}</span>
              </div>
              <div class="traffic-item">
                <span class="traffic-label">↓ 下行</span>
                <span class="traffic-value">{{ formatBytes(record.trafficOut || 0) }}</span>
              </div>
            </div>
          </template>
          <template v-else-if="column.key === 'connections'">
            <a-tag color="blue">{{ record.connectionCount || 0 }}</a-tag>
          </template>
          <template v-else-if="column.key === 'proxyCount'">
            <a-tag color="cyan">{{ record.proxyCount || 0 }}</a-tag>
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
          <template v-else-if="column.key === 'lastHeartbeat'">
            <a-tag :color="getHeartbeatColor(record.lastHeartbeatMs)">
              {{ formatHeartbeatTime(record.lastHeartbeatMs) }}
            </a-tag>
          </template>
          <template v-else-if="column.key === 'version'">
            <a-tag color="blue">{{ record.version || '-' }}</a-tag>
          </template>
          <template v-else-if="column.key === 'action'">
            <a-space size="small">
              <a-tooltip title="详情">
                <a-button type="link" size="small" @click="goToDetail(record)">
                  <template #icon><component :is="EyeOutlined" /></template>
                </a-button>
              </a-tooltip>
              <a-tooltip title="编辑别名" v-if="record.machineCode">
                <a-button type="link" size="small" @click="editMachineAlias(record)">
                  <template #icon><component :is="EditOutlined" /></template>
                </a-button>
              </a-tooltip>
              <a-tooltip title="Shell终端" v-if="record.status === 'online'">
                <a-button type="link" size="small" @click="openShell(record)">
                  <template #icon><component :is="ConsoleSqlOutlined" /></template>
                </a-button>
              </a-tooltip>
              <a-tooltip title="断开连接" v-if="record.status === 'online'">
                <a-button type="link" size="small" danger @click="handleDisconnect(record)">
                  <template #icon><component :is="DisconnectOutlined" /></template>
                </a-button>
              </a-tooltip>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 机器码别名编辑模态框 -->
    <a-modal
      v-model:open="aliasModalVisible"
      title="编辑机器码别名"
      ok-text="保存"
      cancel-text="取消"
      @ok="saveMachineAlias"
      width="500px"
    >
      <a-form
        ref="aliasFormRef"
        :model="aliasForm"
        layout="vertical"
      >
        <a-form-item label="机器码" name="machineCode">
          <a-input :value="aliasForm.machineCode" disabled />
        </a-form-item>
        <a-form-item label="别名" name="alias">
          <a-input
            v-model:value="aliasForm.alias"
            placeholder="请输入别名"
            maxlength="50"
            show-count
          />
        </a-form-item>
        <a-form-item label="描述" name="description">
          <a-textarea
            v-model:value="aliasForm.description"
            placeholder="请输入描述"
            maxlength="200"
            show-count
            :rows="3"
          />
        </a-form-item>
      </a-form>
    </a-modal>

    <!-- Shell 终端模态框 -->
    <a-modal
      v-model:open="shellModalVisible"
      :title="`Shell - ${shellClient?.name || '客户端'}`"
      width="900px"
      :footer="null"
      @cancel="closeShell"
      class="shell-modal"
    >
      <div class="shell-container">
        <!-- 会话选择栏 -->
        <div class="shell-toolbar">
          <a-space>
            <a-select
              v-model:value="selectedShellSession"
              style="width: 400px"
              placeholder="选择会话"
              @change="loadShellSession"
              allow-clear
            >
              <a-select-option
                v-for="session in shellSessions"
                :key="session.sessionID"
                :value="session.sessionID"
              >
                <span class="session-item">
                  <span class="session-cmd">{{ session.command }}</span>
                  <a-tag :color="session.isRunning ? 'green' : 'default'" size="small">
                    {{ session.isRunning ? '运行中' : `退出: ${session.exitCode}` }}
                  </a-tag>
                </span>
              </a-select-option>
            </a-select>
            <a-button type="primary" size="small" @click="startNewShell">
              <template #icon><PlusOutlined /></template>
              新终端
            </a-button>
          </a-space>
        </div>

        <!-- 终端区域 -->
        <div class="terminal-wrapper">
          <div ref="terminalRef" class="terminal-container"></div>
        </div>
      </div>
    </a-modal>

    <!-- 详情抽屉 -->
    <a-drawer
      v-model:open="detailDrawerVisible"
      title="客户端详情"
      width="520"
      :footer-style="{ textAlign: 'right' }"
    >
      <div class="client-detail" v-if="selectedClient">
        <a-descriptions :column="1" bordered size="middle">
          <a-descriptions-item label="客户端名称">
            {{ selectedClient.name }}
          </a-descriptions-item>
          <a-descriptions-item label="IP 地址">
            {{ selectedClient.ip }}
          </a-descriptions-item>
          <a-descriptions-item label="状态">
            <a-badge
              :status="selectedClient.status === 'online' ? 'success' : 'default'"
              :text="selectedClient.status === 'online' ? '在线' : '离线'"
            />
          </a-descriptions-item>
          <a-descriptions-item label="版本">
            {{ selectedClient.version || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="上次心跳">
            <a-tag :color="getHeartbeatColor(selectedClient.lastHeartbeatMs)">
              {{ formatHeartbeatTime(selectedClient.lastHeartbeatMs) }}
            </a-tag>
          </a-descriptions-item>
          <a-descriptions-item label="连接时间">
            {{ selectedClient.connectTime || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="最后活跃">
            {{ selectedClient.lastActive || '-' }}
          </a-descriptions-item>
          <a-descriptions-item label="上行流量">
            {{ formatBytes(selectedClient.trafficIn || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="下行流量">
            {{ formatBytes(selectedClient.trafficOut || 0) }}
          </a-descriptions-item>
          <a-descriptions-item label="当前连接数">
            {{ selectedClient.connectionCount || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="转发端口数">
            {{ selectedClient.proxyCount || 0 }}
          </a-descriptions-item>
          <a-descriptions-item label="机器码">
            <a-tooltip :title="selectedClient.machineCode || '-'">
              <span style="font-family: monospace;">
                {{ selectedClient.machineCode || '-' }}
              </span>
            </a-tooltip>
          </a-descriptions-item>
          <a-descriptions-item label="别名">
            {{ selectedClient.machineAlias || '-' }}
          </a-descriptions-item>
        </a-descriptions>
      </div>
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { message, Modal } from 'ant-design-vue';
import {
  ReloadOutlined,
  UserOutlined,
  GlobalOutlined,
  CloudServerOutlined,
  ApiOutlined,
  PlusOutlined,
  EyeOutlined,
  EditOutlined,
  ConsoleSqlOutlined,
  DisconnectOutlined
} from '@ant-design/icons-vue';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import { clientApi } from '@/api/client';
import { machineAliasApi } from '@/api/machineAlias';

const router = useRouter();

// 搜索文本
const searchText = ref('');

// 加载状态
const loading = ref(false);

// 抽屉状态
const detailDrawerVisible = ref(false);
const selectedClient = ref(null);

// 机器码别名模态框状态
const aliasModalVisible = ref(false);
const aliasFormRef = ref(null);
const aliasForm = ref({
  id: '',
  machineCode: '',
  alias: '',
  description: '',
});
const machineAliases = ref([]);

// Shell 功能状态
const shellModalVisible = ref(false);
const shellClient = ref(null);
const shellSessions = ref([]);
const selectedShellSession = ref('');
const terminalRef = ref(null);

// 终端相关
let terminal = null;
let fitAddon = null;
let shellPollingInterval = null;
let currentSessionID = null;
let isTerminalReady = false;
let inputBuffer = '';

// 分页
const pagination = ref({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total) => `共 ${total} 条记录`
});

// 客户端数据
const clients = ref([]);

// 统计数据
const stats = ref({
  online: 0,
  total: 0,
  totalTraffic: 0,
  totalProxies: 0
});

// 表格列
const columns = [
  {
    title: '客户端',
    dataIndex: 'name',
    key: 'name',
    width: 220
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 100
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
    title: '转发端口数',
    key: 'proxyCount',
    width: 120
  },
  {
    title: '上次心跳',
    key: 'lastHeartbeat',
    width: 120
  },
  {
    title: '版本',
    key: 'version',
    width: 100
  },
  {
    title: '连接时间',
    dataIndex: 'connectTime',
    key: 'connectTime',
    width: 180
  },
  {
    title: '操作',
    key: 'action',
    width: 120,
    fixed: 'right'
  }
];

// 过滤后的客户端
const filteredClients = computed(() => {
  if (!searchText.value) {
    return clients.value;
  }
  const search = searchText.value.toLowerCase();
  return clients.value.filter(
    c => c.name?.toLowerCase().includes(search) || c.ip?.toLowerCase().includes(search)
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

// 获取心跳时间颜色
const getHeartbeatColor = (ms) => {
  if (ms === undefined || ms === null) return 'default';
  if (ms < 60000) return 'success';  // 1分钟内
  if (ms < 300000) return 'warning';  // 5分钟内
  return 'error';  // 超过5分钟
};

// 格式化心跳时间显示
const formatHeartbeatTime = (ms) => {
  if (ms === undefined || ms === null) return '-';
  if (ms < 1000) return ms + 'ms';
  if (ms < 60000) return (ms / 1000).toFixed(1) + 's';
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return minutes + 'm' + seconds + 's';
};

// 刷新数据
const refreshData = async () => {
  loading.value = true;
  try {
    const data = await clientApi.getList();

    // 合并别名数据
    const clientsWithAlias = data.map(client => {
      const alias = findAliasByMachineCode(client.machineCode);
      return {
        ...client,
        machineAlias: alias?.alias || client.machineAlias || '',
      };
    });

    clients.value = clientsWithAlias;
    pagination.value.total = data.length;

    // 更新统计
    stats.value.online = data.filter(c => c.status === 'online').length;
    stats.value.total = data.length;
    stats.value.totalTraffic = data.reduce((sum, c) => sum + (c.trafficIn || 0) + (c.trafficOut || 0), 0);
    stats.value.totalProxies = data.reduce((sum, c) => sum + (c.proxyCount || 0), 0);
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

// 查看详情（跳转到详情页）
const goToDetail = (record) => {
  router.push(`/clients/${record.id}`);
};

// 快速预览（抽屉）
const viewDetail = (record) => {
  selectedClient.value = record;
  detailDrawerVisible.value = true;
};

// 断开连接
const handleDisconnect = (record) => {
  Modal.confirm({
    title: '断开连接',
    content: `确定要断开客户端 "${record.name}" 的连接吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: async () => {
      try {
        await clientApi.disconnect(record.id);
        message.success('已断开连接');
        refreshData();
      } catch (error) {
        message.error('操作失败');
        console.error(error);
      }
    }
  });
};

// 加载机器码别名列表
const loadMachineAliases = async () => {
  try {
    const aliases = await machineAliasApi.getList();
    machineAliases.value = aliases;
  } catch (error) {
    console.error('加载机器码别名失败:', error);
  }
};

// 根据机器码查找别名
const findAliasByMachineCode = (machineCode) => {
  if (!machineCode) return null;
  return machineAliases.value.find(a => a.machineCode === machineCode);
};

// 编辑机器码别名
const editMachineAlias = (record) => {
  const existingAlias = findAliasByMachineCode(record.machineCode);
  aliasForm.value = {
    id: existingAlias?.id || '',
    machineCode: record.machineCode,
    alias: existingAlias?.alias || '',
    description: existingAlias?.description || '',
  };
  aliasModalVisible.value = true;
};

// 保存机器码别名
const saveMachineAlias = async () => {
  try {
    if (!aliasForm.value.alias.trim()) {
      message.warning('请输入别名');
      return;
    }

    if (aliasForm.value.id) {
      // 更新现有别名
      await machineAliasApi.update(aliasForm.value.id, {
        alias: aliasForm.value.alias,
        description: aliasForm.value.description,
      });
      message.success('别名更新成功');
    } else {
      // 创建新别名
      await machineAliasApi.create({
        machineCode: aliasForm.value.machineCode,
        alias: aliasForm.value.alias,
        description: aliasForm.value.description,
      });
      message.success('别名创建成功');
    }

    aliasModalVisible.value = false;
    // 重新加载数据
    await Promise.all([refreshData(), loadMachineAliases()]);
  } catch (error) {
    message.error(error.message || '保存失败');
    console.error(error);
  }
};

// 初始化终端
const initTerminal = async () => {
  await nextTick();

  if (!terminalRef.value) return;

  // 创建终端实例
  terminal = new Terminal({
    cursorBlink: true,
    fontSize: 14,
    fontFamily: 'Menlo, Monaco, "Courier New", monospace',
    theme: {
      background: '#1e1e1e',
      foreground: '#d4d4d4',
      cursor: '#ffffff',
      cursorAccent: '#000000',
      selectionBackground: '#264f78',
      black: '#000000',
      red: '#cd3131',
      green: '#0dbc79',
      yellow: '#e5e510',
      blue: '#2472c8',
      magenta: '#bc3fbc',
      cyan: '#11a8cd',
      white: '#e5e5e5',
      brightBlack: '#666666',
      brightRed: '#f14c4c',
      brightGreen: '#23d18b',
      brightYellow: '#f5f543',
      brightBlue: '#3b8eea',
      brightMagenta: '#d670d6',
      brightCyan: '#29b8db',
      brightWhite: '#e5e5e5',
    },
    scrollback: 10000,
    convertEol: true,
  });

  // 加载 fit 插件
  fitAddon = new FitAddon();
  terminal.loadAddon(fitAddon);

  // 打开终端
  terminal.open(terminalRef.value);

  // 调整大小
  fitAddon.fit();

  // 处理用户输入
  terminal.onData(async (data) => {
    if (!currentSessionID || !shellClient.value) return;

    inputBuffer += data;

    // 发送输入到服务器
    try {
      await clientApi.sendShellInput(shellClient.value.id, currentSessionID, data);
    } catch (error) {
      console.error('发送输入失败:', error);
    }
  });

  // 处理大小变化
  terminal.onResize(async (size) => {
    if (!currentSessionID || !shellClient.value) return;

    try {
      await clientApi.resizeShell(shellClient.value.id, currentSessionID, size.rows, size.cols);
    } catch (error) {
      console.error('调整终端大小失败:', error);
    }
  });

  isTerminalReady = true;

  // 显示欢迎信息
  terminal.write('\x1b[1;32mWelcome to SupNet Shell\x1b[0m\r\n');
  terminal.write('\x1b[33mType commands below, or click "New Terminal" to start a new session\x1b[0m\r\n');
  terminal.write('\x1b[2m---\x1b[0m\r\n\r\n');
};

// 开始新的 shell 会话
const startNewShell = async () => {
  if (!shellClient.value) return;

  // 停止之前的轮询
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  try {
    // 确定要执行的 shell 命令
    let shellCmd = 'bash';
    let shellArgs = [];

    // 检测操作系统类型
    if (shellClient.value.os) {
      const os = shellClient.value.os.toLowerCase();
      if (os.includes('win')) {
        shellCmd = 'powershell.exe';
        shellArgs = ['-NoExit', '-NoProfile', '-NonInteractive'];
      }
    }

    terminal.write('\x1b[2mStarting shell session...\x1b[0m\r\n');

    const res = await clientApi.execShellCmd(shellClient.value.id, shellCmd, shellArgs);
    currentSessionID = res.sessionID;
    selectedShellSession.value = res.sessionID;

    // 开始轮询获取输出
    startShellOutputPolling(res.sessionID);

    // 更新会话列表
    await loadShellSessions();

  } catch (error) {
    console.error('启动 shell 失败:', error);
    terminal.write(`\x1b[31mError: Failed to start shell: ${error.message}\x1b[0m\r\n`);
    message.error('启动 shell 失败');
  }
};

// 打开 shell
const openShell = async (record) => {
  shellClient.value = record;
  selectedShellSession.value = '';
  currentSessionID = null;
  shellModalVisible.value = true;

  // 等待 DOM 更新
  await nextTick();

  // 初始化终端
  if (!isTerminalReady) {
    await initTerminal();
  } else {
    // 清空终端
    terminal.clear();
    terminal.write('\x1b[1;32mWelcome to SupNet Shell\x1b[0m\r\n');
    terminal.write('\x1b[33mClick "New Terminal" to start a new session\x1b[0m\r\n');
    terminal.write('\x1b[2m---\x1b[0m\r\n\r\n');
  }

  // 加载历史会话
  await loadShellSessions();
};

// 关闭 shell
const closeShell = () => {
  shellModalVisible.value = false;
  shellClient.value = null;
  currentSessionID = null;
  selectedShellSession.value = '';

  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
    shellPollingInterval = null;
  }
};

// 加载 shell 会话列表
const loadShellSessions = async () => {
  if (!shellClient.value) return;

  try {
    const res = await clientApi.getShellSessions(shellClient.value.id);
    shellSessions.value = res.sessions || [];
  } catch (error) {
    console.error('加载历史会话失败:', error);
  }
};

// 加载 shell 会话
const loadShellSession = async (sessionID) => {
  if (!shellClient.value || !sessionID) {
    return;
  }

  // 停止之前的轮询
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  currentSessionID = sessionID;

  // 清空终端
  terminal.clear();

  try {
    const res = await clientApi.getShellOutput(shellClient.value.id, sessionID);
    if (res.output && Array.isArray(res.output)) {
      const output = res.output.join('');
      terminal.write(output);
    }

    // 如果会话还在运行，继续轮询
    if (res.isRunning) {
      startShellOutputPolling(sessionID);
    }
  } catch (error) {
    console.error('加载会话失败:', error);
    terminal.write(`\x1b[31mError: Failed to load session: ${error.message}\x1b[0m\r\n`);
  }
};

// 开始轮询获取输出
const startShellOutputPolling = async (sessionID) => {
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  let lastOutputLength = 0;

  const fetchOutput = async () => {
    if (!shellClient.value || currentSessionID !== sessionID) {
      clearInterval(shellPollingInterval);
      shellPollingInterval = null;
      return;
    }

    try {
      const res = await clientApi.getShellOutput(shellClient.value.id, sessionID);

      if (res.output && Array.isArray(res.output)) {
        const output = res.output.join('');

        // 只写入新的输出
        if (output.length > lastOutputLength) {
          const newOutput = output.substring(lastOutputLength);
          terminal.write(newOutput);
          lastOutputLength = output.length;
        }
      }

      // 如果命令执行完成，停止轮询
      if (!res.isRunning) {
        clearInterval(shellPollingInterval);
        shellPollingInterval = null;
        terminal.write(`\r\n\x1b[2m[Process completed with exit code ${res.exitCode}]\x1b[0m\r\n`);

        // 更新会话列表
        await loadShellSessions();
      }
    } catch (error) {
      console.error('获取输出失败:', error);
    }
  };

  // 立即获取一次
  await fetchOutput();

  // 每100ms轮询一次
  shellPollingInterval = setInterval(fetchOutput, 100);
};

// 页面卸载时清理
onUnmounted(() => {
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }
  if (refreshTimer) {
    clearInterval(refreshTimer);
  }
  if (terminal) {
    terminal.dispose();
    terminal = null;
  }
});

let refreshTimer = null;

onMounted(async () => {
  // 先加载机器码别名数据
  await loadMachineAliases();
  // 再加载客户端数据
  await refreshData();

  // 每30秒自动刷新
  refreshTimer = setInterval(async () => {
    await Promise.all([refreshData(), loadMachineAliases()]);
  }, 30000);
});
</script>

<style>
/* xterm.js 样式覆盖 */
.shell-modal {
  .ant-modal-body {
    padding: 0;
  }
}
</style>

<style scoped>
.shell-container {
  display: flex;
  flex-direction: column;
  height: 600px;
}

.shell-toolbar {
  padding: 12px 16px;
  background: #252526;
  border-bottom: 1px solid #3c3c3c;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.session-cmd {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.terminal-wrapper {
  flex: 1;
  overflow: hidden;
  background: #1e1e1e;
}

.terminal-container {
  width: 100%;
  height: 100%;
  padding: 8px;
}

.client-list-page {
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

.client-name-link {
  color: var(--primary-500);

  &:hover {
    color: var(--primary-600);
    text-decoration: underline;
  }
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

.client-detail {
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
