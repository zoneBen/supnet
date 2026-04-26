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
        <a href="#" class="logo-link">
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
        <a-menu-item key="/dashboard" path="/dashboard">
          <component :is="DashboardOutlined" />
          <span>概览</span>
        </a-menu-item>
        <a-menu-item key="/clients" path="/clients">
          <component :is="UserOutlined" />
          <span>在线客户端</span>
        </a-menu-item>
        <a-menu-item key="/proxies" path="/proxies">
          <component :is="SettingOutlined" />
          <span>代理管理</span>
        </a-menu-item>
        <a-menu-item key="/users" path="/users">
          <component :is="TeamOutlined" />
          <span>用户管理</span>
        </a-menu-item>
        <a-menu-item key="/roles" path="/roles">
          <component :is="SafetyCertificateOutlined" />
          <span>角色管理</span>
        </a-menu-item>
        <a-menu-item key="/machine-aliases" path="/machine-aliases">
          <component :is="TagsOutlined" />
          <span>机器码别名</span>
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
            <a-badge :count="notifications" :overflow-count="99">
              <a-button type="text" class="header-icon" :icon="h(BellOutlined)" />
            </a-badge>

            <span class="status-indicator">
              <a-badge status="success" text="服务运行中" />
            </span>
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
  </a-layout>
</template>

<script setup>
import { ref, h, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  TeamOutlined,
  SafetyCertificateOutlined,
  TagsOutlined
} from '@ant-design/icons-vue';

const router = useRouter();
const route = useRoute();

const collapsed = ref(false);
const selectedKeys = ref([route.path]);
const notifications = ref(0);
const lastUpdateTime = ref('');
const isMobile = ref(false);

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

const updateTime = () => {
  const now = new Date();
  lastUpdateTime.value = now.toLocaleString();
};

onMounted(() => {
  updateTime();
  const timeInterval = setInterval(updateTime, 60000);

  const handleResize = () => {
    isMobile.value = window.innerWidth < 768;
  };
  handleResize();
  window.addEventListener('resize', handleResize);

  selectedKeys.value = [route.path];

  onUnmounted(() => {
    clearInterval(timeInterval);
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

.status-indicator {
  display: flex;
  align-items: center;
  color: rgba(0, 0, 0, 0.65);
}
</style>
