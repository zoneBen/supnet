<template>
  <a-modal
    :visible="visible"
    title="编辑角色"
    ok-text="保存"
    cancel-text="取消"
    @ok="handleOk"
    @cancel="handleCancel"
    :confirm-loading="loading"
    width="500px"
  >
    <a-form
      :model="form"
      layout="vertical"
      :rules="rules"
      ref="formRef"
    >
      <a-form-item
        label="角色代码"
        name="code"
      >
        <a-input
          v-model:value="form.code"
          placeholder="请输入角色代码"
          show-count
          :maxlength="50"
          disabled
        />
      </a-form-item>

      <a-form-item
        label="角色名称"
        name="name"
      >
        <a-input
          v-model:value="form.name"
          placeholder="请输入角色名称"
          show-count
          :maxlength="50"
        />
      </a-form-item>

      <a-form-item
        label="角色描述"
        name="description"
      >
        <a-textarea
          v-model:value="form.description"
          placeholder="请输入角色描述"
          show-count
          :maxlength="200"
          :rows="3"
        />
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue';
import { message } from 'ant-design-vue';
import userApi from '@/api/user';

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

const emit = defineEmits(['update:visible', 'success']);

const formRef = ref();
const loading = ref(false);

const form = reactive({
  code: '',
  name: '',
  description: ''
});

// 验证规则
const rules = {
  code: [
    { required: true, message: '请输入角色代码', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  description: [
    { max: 200, message: '长度不能超过 200 个字符', trigger: 'blur' }
  ]
};

// 加载角色数据
const loadRole = () => {
  if (!props.role) return;

  form.code = props.role.code;
  form.name = props.role.name;
  form.description = props.role.description;
};

// 处理确定按钮
const handleOk = async () => {
  if (!formRef.value) return;

  try {
    const valid = await formRef.value.validate();
    if (!valid) return;

    loading.value = true;

    const response = await userApi.updateRole(props.role.id, form);
    if (response.code === 200) {
      message.success('更新成功');
      emit('success');
      handleCancel();
    } else {
      message.error(response.msg || '更新失败');
    }
  } catch (error) {
    message.error('更新失败');
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// 处理取消按钮
const handleCancel = () => {
  emit('update:visible', false);
};

// 监听可见性变化
watch(() => props.visible, (newVal) => {
  if (newVal && props.role) {
    loadRole();
  }
});

// 监听角色对象变化
watch(() => props.role, (newVal) => {
  if (newVal && props.visible) {
    loadRole();
  }
});
</script>
