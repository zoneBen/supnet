<template>
  <div class="error-page">
    <div class="error-content">
      <div class="error-icon">
        <ExclamationCircleOutlined />
      </div>
      <div class="error-info">
        <h1 class="error-code">404</h1>
        <h2 class="error-title">页面不存在</h2>
        <p class="error-description">抱歉，您访问的页面不存在或已被移动。</p>
        <div class="error-actions">
          <a-button type="primary" size="large" @click="goHome">
            <template #icon><HomeOutlined /></template>
            返回首页
          </a-button>
          <a-button size="large" @click="goBack">
            <template #icon><ArrowLeftOutlined /></template>
            返回上页
          </a-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ExclamationCircleOutlined, HomeOutlined, ArrowLeftOutlined } from '@ant-design/icons-vue';

const router = useRouter();

const goHome = () => {
  router.push('/');
};

const goBack = () => {
  if (window.history.length > 1) {
    router.go(-1);
  } else {
    router.push('/');
  }
};
</script>

<style scoped>
.error-page {
  width: 100%;
  min-height: calc(100vh - 48px - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
}

.error-content {
  display: flex;
  align-items: center;
  gap: 64px;
  max-width: 800px;
}

.error-icon {
  font-size: 200px;
  color: var(--primary-500);
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-info {
  flex: 1;
}

.error-code {
  font-size: 72px;
  font-weight: 800;
  margin: 0 0 8px;
  line-height: 1;
  background: linear-gradient(135deg, #5579f5 0%, #10b981 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.error-title {
  font-size: 24px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 12px;
}

.error-description {
  font-size: 15px;
  color: var(--text-secondary);
  margin: 0 0 32px;
  line-height: 1.6;
}

.error-actions {
  display: flex;
  gap: 16px;
}

@media (max-width: 768px) {
  .error-content {
    flex-direction: column;
    gap: 32px;
    text-align: center;
  }

  .error-icon {
    font-size: 120px;
  }

  .error-code {
    font-size: 56px;
  }

  .error-title {
    font-size: 20px;
  }

  .error-actions {
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>
