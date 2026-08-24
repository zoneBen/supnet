<template>
  <a-modal
    :visible="visible"
    title="角色详情"
    ok-text="关闭"
    @ok="handleCancel"
    width="500px"
  >
    <a-descriptions :column="1" bordered size="small">
      <a-descriptions-item label="角色代码">{{ role.code }}</a-descriptions-item>
      <a-descriptions-item label="角色名称">{{ role.name }}</a-descriptions-item>
      <a-descriptions-item label="角色描述">{{ role.description || '-' }}</a-descriptions-item>
      <a-descriptions-item label="创建时间">{{ formatTimestamp(role.createdAt) }}</a-descriptions-item>
      <a-descriptions-item label="更新时间">{{ formatTimestamp(role.updatedAt) }}</a-descriptions-item>
    </a-descriptions>
  </a-modal>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  role: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['update:visible']);

// 格式化时间戳
const formatTimestamp = (timestamp) => {
  if (!timestamp) return '-';
  const date = new Date(timestamp * 1000);
  return date.toLocaleString('zh-CN');
};

// 处理取消按钮
const handleCancel = () => {
  emit('update:visible', false);
};
</script>
