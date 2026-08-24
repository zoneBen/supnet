<template>
  <a-modal
    :open="visible"
    :title="title"
    :width="900"
    :footer="null"
    @cancel="handleCancel"
    class="shell-modal"
  >
    <div class="shell-container">
      <!-- 会话选择栏 -->
      <div class="shell-toolbar">
        <a-space>
          <a-select
            v-model:value="selectedSession"
            style="width: 400px"
            placeholder="选择会话"
            @change="loadSession"
            allow-clear
          >
            <a-select-option
              v-for="session in sessions"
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
</template>

<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue';
import { message } from 'ant-design-vue';
import { PlusOutlined } from '@ant-design/icons-vue';
import { Terminal } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import '@xterm/xterm/css/xterm.css';
import { clientApi } from '@/api/client';

const props = defineProps({
  visible: { type: Boolean, default: false },
  clientId: { type: String, default: '' },
  title: { type: String, default: 'Shell 终端' },
  os: { type: String, default: '' }
});

const emit = defineEmits(['update:visible', 'close']);

const terminalRef = ref(null);
const sessions = ref([]);
const selectedSession = ref('');

let terminal = null;
let fitAddon = null;
let shellPollingInterval = null;
let currentSessionID = null;
let isTerminalReady = false;

const handleCancel = () => {
  emit('update:visible', false);
  emit('close');
  cleanup();
};

const cleanup = () => {
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
    shellPollingInterval = null;
  }
  currentSessionID = null;
  selectedSession.value = '';
  sessions.value = [];
};

const initTerminal = async () => {
  await nextTick();

  if (!terminalRef.value) return;
  if (isTerminalReady) return;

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

  fitAddon = new FitAddon();
  terminal.loadAddon(fitAddon);
  terminal.open(terminalRef.value);
  fitAddon.fit();

  terminal.onData(async (data) => {
    if (!currentSessionID || !props.clientId) return;
    try {
      await clientApi.sendShellInput(props.clientId, currentSessionID, data);
    } catch (error) {
      console.error('发送输入失败:', error);
    }
  });

  terminal.onResize(async (size) => {
    if (!currentSessionID || !props.clientId) return;
    try {
      await clientApi.resizeShell(props.clientId, currentSessionID, size.rows, size.cols);
    } catch (error) {
      console.error('调整终端大小失败:', error);
    }
  });

  isTerminalReady = true;

  terminal.write('\x1b[1;32mWelcome to SupNet Shell\x1b[0m\r\n');
  terminal.write('\x1b[33mType commands below, or click "New Terminal" to start a new session\x1b[0m\r\n');
  terminal.write('\x1b[2m---\x1b[0m\r\n\r\n');
};

const startNewShell = async () => {
  if (!props.clientId) return;

  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  try {
    let shellCmd = 'bash';
    let shellArgs = [];

    if (props.os) {
      const os = props.os.toLowerCase();
      if (os.includes('win')) {
        shellCmd = 'powershell.exe';
        shellArgs = ['-NoExit', '-NoProfile', '-NonInteractive'];
      }
    }

    terminal.write('\x1b[2mStarting shell session...\x1b[0m\r\n');

    const res = await clientApi.execShellCmd(props.clientId, shellCmd, shellArgs);
    currentSessionID = res.sessionID;
    selectedSession.value = res.sessionID;

    startShellOutputPolling(res.sessionID);
    await loadSessions();
  } catch (error) {
    console.error('启动 shell 失败:', error);
    terminal.write(`\x1b[31mError: Failed to start shell: ${error.message}\x1b[0m\r\n`);
    message.error('启动 shell 失败');
  }
};

const loadSessions = async () => {
  if (!props.clientId) return;
  try {
    const res = await clientApi.getShellSessions(props.clientId);
    sessions.value = res.sessions || [];
  } catch (error) {
    console.error('加载历史会话失败:', error);
  }
};

const loadSession = async (sessionID) => {
  if (!props.clientId || !sessionID) return;

  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  currentSessionID = sessionID;
  terminal.clear();

  try {
    const res = await clientApi.getShellOutput(props.clientId, sessionID);
    if (res.output && Array.isArray(res.output)) {
      terminal.write(res.output.join(''));
    }
    if (res.isRunning) {
      startShellOutputPolling(sessionID);
    }
  } catch (error) {
    console.error('加载会话失败:', error);
    terminal.write(`\x1b[31mError: Failed to load session: ${error.message}\x1b[0m\r\n`);
  }
};

const startShellOutputPolling = async (sessionID) => {
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }

  let lastOutputLength = 0;

  const fetchOutput = async () => {
    if (!props.clientId || currentSessionID !== sessionID) {
      clearInterval(shellPollingInterval);
      shellPollingInterval = null;
      return;
    }

    try {
      const res = await clientApi.getShellOutput(props.clientId, sessionID);
      if (res.output && Array.isArray(res.output)) {
        const output = res.output.join('');
        if (output.length > lastOutputLength) {
          terminal.write(output.substring(lastOutputLength));
          lastOutputLength = output.length;
        }
      }
      if (!res.isRunning) {
        clearInterval(shellPollingInterval);
        shellPollingInterval = null;
        terminal.write(`\r\n\x1b[2m[Process completed with exit code ${res.exitCode}]\x1b[0m\r\n`);
        await loadSessions();
      }
    } catch (error) {
      console.error('获取输出失败:', error);
    }
  };

  await fetchOutput();
  shellPollingInterval = setInterval(fetchOutput, 100);
};

watch(() => props.visible, async (val) => {
  if (val) {
    await nextTick();
    await initTerminal();
    await loadSessions();
  }
});

onUnmounted(() => {
  if (shellPollingInterval) {
    clearInterval(shellPollingInterval);
  }
  if (terminal) {
    terminal.dispose();
    terminal = null;
  }
});
</script>

<style>
.shell-modal .ant-modal-body {
  padding: 0;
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
</style>
