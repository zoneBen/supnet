<template>
  <a-config-provider
    :theme="{
      algorithm: theme.defaultAlgorithm,
      token: {
        colorPrimary: '#1890FF',
        borderRadius: 8,
        fontSize: 14
      }
    }"
  >
    <div id="app">
      <router-view />
    </div>
  </a-config-provider>
</template>

<script setup>
import { ref, computed } from 'vue';
import { theme } from 'ant-design-vue';
</script>

<style scoped>
#app {
  width: 100%;
  height: 100vh;
}
</style>
