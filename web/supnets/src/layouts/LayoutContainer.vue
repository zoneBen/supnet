<template>
  <a-layout class="admin-layout">
    <!-- 侧边栏 -->
    <a-layout-sider
      v-model:collapsed="collapsed"
      :width="240"
      :breakpoint="isMobile ? 'xs' : false"
      class="admin-sidebar"
      :trigger="null"
    >
      <div class="logo">
        <a href="#" class="logo-link" @click.prevent="goDashboard">
          <span class="logo-text" v-if="!collapsed">SupNet 管理后台</span>
          <span class="logo-icon" v-else>SN</span>
        </a>
      </div>

      <a-menu
        mode="inline"
        theme="dark"
        :selected-keys="selectedKeys"
        class="admin-menu"
        @select="handleSelect"
      >
        <a-menu-item v-if="userStore.hasPermission('dashboard:view')" key="/dashboard" path="/dashboard">
          <component :is="DashboardOutlined" />
          <span>概览</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('clients:view')" key="/clients" path="/clients">
          <component :is="UserOutlined" />
          <span>在线客户端</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('users:view')" key="/users" path="/users">
          <component :is="TeamOutlined" />
          <span>用户管理</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('roles:view')" key="/roles" path="/roles">
          <component :is="SafetyCertificateOutlined" />
          <span>角色管理</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('machine-aliases:view')" key="/machine-aliases" path="/machine-aliases">
          <component :is="TagsOutlined" />
          <span>机器码别名</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('port-ranges:view')" key="/port-ranges" path="/port-ranges">
          <component :is="ApartmentOutlined" />
          <span>端口段配置</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('port-bindings:view')" key="/port-bindings" path="/port-bindings">
          <component :is="LinkOutlined" />
          <span>长期端口管理</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('access-control:view')" key="/access-control" path="/access-control">
          <component :is="SafetyCertificateOutlined" />
          <span>访问控制</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('downloads:view')" key="/downloads" path="/downloads">
          <component :is="DownloadOutlined" />
          <span>文件下载</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('licenses:view')" key="/licenses" path="/licenses">
          <component :is="LockOutlined" />
          <span>许可证</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('audit:view')" key="/audit" path="/audit">
          <component :is="AuditOutlined" />
          <span>审计日志</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('apps:view')" key="/apps" path="/apps">
          <component :is="AppstoreOutlined" />
          <span>应用管理</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('projects:view')" key="/projects" path="/projects">
          <component :is="ProjectOutlined" />
          <span>项目管理</span>
        </a-menu-item>
        <a-menu-item v-if="userStore.hasPermission('maintenance:view')" key="/maintenance-records" path="/maintenance-records">
          <component :is="FileTextOutlined" />
          <span>维护记录</span>
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <!-- 主内容区 -->
    <a-layout class="main-layout">
      <!-- 顶部导航栏 -->
      <a-layout-header class="admin-header">
        <div class="header-content">
          <div class="header-left">
            <a-button
              type="text"
              @click="toggleCollapse"
              class="sidebar-trigger"
              :icon="h(MenuUnfoldOutlined)"
            />
          </div>

          <div class="header-right">
            <!-- 系统状态指标 -->
            <div class="system-metrics">
              <a-tooltip placement="bottom" :title="systemStatusTooltip">
                <div class="metric-item">
                  <span class="status-dot running"></span>
                </div>
              </a-tooltip>
              <a-tooltip placement="bottom" :title="`CPU: ${systemMetrics.cpuPercent}%`">
                <div class="metric-item">
                  <component :is="ThunderboltOutlined" class="metric-icon cpu" />
                  <span class="metric-value">{{ systemMetrics.cpuPercent }}%</span>
                </div>
              </a-tooltip>
              <a-tooltip placement="bottom" :title="`内存: ${formatBytes(systemMetrics.memoryUsed)} / ${formatBytes(systemMetrics.memoryTotal)}`">
                <div class="metric-item">
                  <component :is="FundOutlined" class="metric-icon memory" />
                  <span class="metric-value">{{ systemMetrics.memoryPercent }}%</span>
                </div>
              </a-tooltip>
              <a-tooltip placement="bottom" :title="`磁盘: ${formatBytes(systemMetrics.diskUsed)} / ${formatBytes(systemMetrics.diskTotal)}`">
                <div class="metric-item">
                  <component :is="DatabaseOutlined" class="metric-icon disk" />
                  <span class="metric-value">{{ systemMetrics.diskPercent }}%</span>
                </div>
              </a-tooltip>
            </div>

            <!-- 用户下拉菜单 -->
            <a-dropdown :trigger="['click']">
              <div class="user-info">
                <a-avatar class="user-avatar" :size="32">
                  {{ avatarText }}
                </a-avatar>
                <span class="user-name">{{ userStore.realName }}</span>
                <component :is="DownOutlined" class="dropdown-icon" />
              </div>
              <template #overlay>
                <a-menu class="user-dropdown-menu">
                  <a-menu-item key="profile">
                    <component :is="UserOutlined" />
                    <span>个人信息</span>
                  </a-menu-item>
                  <a-menu-item key="password" @click="showPasswordModal = true">
                    <component :is="LockOutlined" />
                    <span>修改密码</span>
                  </a-menu-item>
                  <a-menu-divider />
                  <a-menu-item key="logout" @click="handleLogout">
                    <component :is="LogoutOutlined" />
                    <span>退出登录</span>
                  </a-menu-item>
                </a-menu>
              </template>
            </a-dropdown>
          </div>
        </div>
      </a-layout-header>

      <!-- 页面内容 -->
      <a-layout-content class="admin-content">
        <div class="content-wrapper">
          <slot></slot>
        </div>
      </a-layout-content>

      <!-- 底部状态栏 -->
      <a-layout-footer class="admin-footer">
        <div class="footer-content">
          <span>© 2024 SupNet</span>
          <span class="footer-info">
            系统状态: <a-tag color="success">运行正常</a-tag>
          </span>
          <span>最后更新: {{ lastUpdateTime }}</span>
        </div>
      </a-layout-footer>
    </a-layout>

    <!-- 修改密码弹窗 -->
    <a-modal
      v-model:open="showPasswordModal"
      title="修改密码"
      :footer="null"
      width="420px"
    >
      <a-form
        :model="passwordForm"
        :rules="passwordRules"
        layout="vertical"
        @finish="handleChangePassword"
        ref="passwordFormRef"
      >
        <a-form-item label="旧密码" name="oldPassword">
          <a-input-password v-model:value="passwordForm.oldPassword" placeholder="请输入旧密码" />
        </a-form-item>
        <a-form-item label="新密码" name="newPassword">
          <a-input-password v-model:value="passwordForm.newPassword" placeholder="请输入新密码（至少6位）" />
        </a-form-item>
        <a-form-item label="确认密码" name="confirmPassword">
          <a-input-password v-model:value="passwordForm.confirmPassword" placeholder="请再次输入新密码" />
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" block :loading="passwordLoading">
            确认修改
          </a-button>
        </a-form-item>
      </a-form>
    </a-modal>
  </a-layout>
</template>

<script setup>
import { ref, h, onMounted, onUnmounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { message } from 'ant-design-vue';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  TagsOutlined,
  ApartmentOutlined,
  LinkOutlined,
  DownloadOutlined,
  AuditOutlined,
  AppstoreOutlined,
  ProjectOutlined,
  FileTextOutlined,
  ThunderboltOutlined,
  FundOutlined,
  DatabaseOutlined,
  DownOutlined,
  LockOutlined,
  LogoutOutlined
} from '@ant-design/icons-vue';
import { useUserStore } from '@/stores/user';
import request from '@/utils/request';

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const collapsed = ref(false);
const selectedKeys = ref([route.path]);
const lastUpdateTime = ref('');
const isMobile = ref(false);
const showPasswordModal = ref(false);
const passwordLoading = ref(false);
const passwordFormRef = ref(null);

const systemMetrics = ref({
  cpuPercent: 0,
  memoryPercent: 0,
  memoryUsed: 0,
  memoryTotal: 0,
  diskPercent: 0,
  diskUsed: 0,
  diskTotal: 0,
  status: 'running'
});

const passwordForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
});

const passwordRules = {
  oldPassword: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule, value) => {
        if (value !== passwordForm.value.newPassword) {
          return Promise.reject('两次输入的密码不一致');
        }
        return Promise.resolve();
      },
      trigger: 'blur'
    }
  ]
};

const avatarText = computed(() => {
  const name = userStore.realName;
  return name ? name.charAt(0).toUpperCase() : 'U';
});

const systemStatusTooltip = computed(() => '系统运行中');

const handleSelect = (info) => {
  selectedKeys.value = [info.key];
  const menuPath = info.key;
  if (menuPath) {
    router.push(menuPath);
  }
};

const toggleCollapse = () => {
  collapsed.value = !collapsed.value;
};

const goDashboard = () => {
  router.push('/dashboard');
};

const updateTime = () => {
  const now = new Date();
  lastUpdateTime.value = now.toLocaleString();
};

const fetchSystemMetrics = async () => {
  try {
    const res = await request.get('/system/metrics');
    systemMetrics.value = res.data;
  } catch (err) {
    // silent fail
  }
};

const formatBytes = (bytes) => {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
};

const handleLogout = () => {
  userStore.logout();
  router.push('/login');
};

const handleChangePassword = async () => {
  try {
    passwordLoading.value = true;
    await request.put('/auth/password', {
      oldPassword: passwordForm.value.oldPassword,
      newPassword: passwordForm.value.newPassword
    });
    message.success('密码修改成功');
    showPasswordModal.value = false;
    passwordForm.value = { oldPassword: '', newPassword: '', confirmPassword: '' };
  } catch (err) {
    message.error(err.message || '修改失败');
  } finally {
    passwordLoading.value = false;
  }
};

let metricsInterval = null;
let timeInterval = null;

onMounted(() => {
  updateTime();
  fetchSystemMetrics();
  timeInterval = setInterval(updateTime, 60000);
  metricsInterval = setInterval(fetchSystemMetrics, 10000);

  const handleResize = () => {
    isMobile.value = window.innerWidth < 768;
  };
  handleResize();
  window.addEventListener('resize', handleResize);

  selectedKeys.value = [route.path];

  onUnmounted(() => {
    clearInterval(timeInterval);
    clearInterval(metricsInterval);
    window.removeEventListener('resize', handleResize);
  });
});
</script>

<style scoped>
.admin-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  overflow: hidden;
}

.admin-sidebar {
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  flex: 0 0 auto;

  .ant-layout-sider-children {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0 20px;

  .logo-link {
    color: #fff;
    font-size: 18px;
    font-weight: 600;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    .logo-text {
      background: linear-gradient(135deg, #ffffff 0%, #93c5fd 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .logo-icon {
      font-size: 24px;
      font-weight: 700;
      background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }
}

.admin-menu {
  flex: 1;
  border-right: none;
  overflow-y: auto;
  background: transparent;

  .ant-menu-item {
    margin: 4px 8px;
    border-radius: 8px;
    color: rgba(255, 255, 255, 0.6);
    border: 1px solid transparent;

    &:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
      border-color: rgba(255, 255, 255, 0.1);
    }

    &.ant-menu-item-selected {
      background: linear-gradient(135deg, rgba(85, 121, 245, 0.2) 0%, rgba(61, 91, 224, 0.1) 100%);
      border-color: #1890ff;
      color: #60a5fa;
      font-weight: 500;
    }
  }
}

.main-layout {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
  overflow: hidden;
}

.admin-header {
  background: #fff;
  height: 64px;
  padding: 0 24px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.header-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.header-icon {
  color: rgba(0, 0, 0, 0.65);
  font-size: 18px;
  border-radius: 8px;
  transition: all 0.3s;

  &:hover {
    color: #1890ff;
    background: rgba(0, 0, 0, 0.04);
  }
}

.system-metrics {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 20px;
  border-right: 1px solid rgba(0, 0, 0, 0.08);
  height: 32px;
}

.metric-item {
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: default;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #52c41a;
  box-shadow: 0 0 6px rgba(82, 196, 26, 0.6);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.metric-icon {
  font-size: 14px;

  &.cpu { color: #1890ff; }
  &.memory { color: #52c41a; }
  &.disk { color: #faad14; }
}

.metric-value {
  font-size: 13px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.75);
  min-width: 32px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.3s;

  &:hover {
    background: rgba(0, 0, 0, 0.04);
  }
}

.user-avatar {
  background: linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%);
}

.user-name {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.85);
  font-weight: 500;
}

.dropdown-icon {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
}

.user-dropdown-menu {
  min-width: 160px;
}

.admin-content {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  background: #f0f2f5;
  padding: 0;
}

.content-wrapper {
  width: 100%;
  min-height: 100%;
  padding: 24px;
}

.admin-footer {
  background: #fff;
  height: 48px;
  padding: 0 24px;
  box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  flex-shrink: 0;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.footer-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);

  .footer-info {
    display: flex;
    align-items: center;
    gap: 8px;
  }
}

.sidebar-trigger {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: rgba(0, 0, 0, 0.65);
  border-radius: 8px;
  transition: all 0.3s;

  &:hover {
    color: #1890ff;
    background: rgba(0, 0, 0, 0.04);
  }
}
</style>
