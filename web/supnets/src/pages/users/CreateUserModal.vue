<template>
  <a-modal
    :visible="visible"
    title="创建用户"
    ok-text="创建"
    cancel-text="取消"
    @ok="handleOk"
    @cancel="handleCancel"
    :confirm-loading="loading"
    width="700px"
  >
    <a-form
      :model="form"
      layout="vertical"
      :rules="rules"
      ref="formRef"
    >
      <a-row :gutter="[20, 0]">
        <a-col :span="12">
          <a-form-item
            label="登录名"
            name="loginName"
          >
            <a-input
              v-model:value="form.loginName"
              placeholder="请输入登录名"
              show-count
              :maxlength="50"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            label="密码"
            name="password"
          >
            <a-input-password
              v-model:value="form.password"
              placeholder="请输入密码"
              show-count
              :maxlength="50"
              visibility-toggle
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="[20, 0]">
        <a-col :span="12">
          <a-form-item
            label="真实姓名"
            name="realName"
          >
            <a-input
              v-model:value="form.realName"
              placeholder="请输入真实姓名"
              show-count
              :maxlength="50"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            label="手机号码"
            name="phone"
          >
            <a-input
              v-model:value="form.phone"
              placeholder="请输入手机号码"
              show-count
              :maxlength="20"
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-row :gutter="[20, 0]">
        <a-col :span="12">
          <a-form-item
            label="有效期开始"
            name="validFrom"
          >
            <a-date-picker
              v-model:value="validFromDate"
              placeholder="请选择开始时间"
              style="width: 100%"
              show-time
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            label="有效期结束"
            name="validTo"
          >
            <a-date-picker
              v-model:value="validToDate"
              placeholder="请选择结束时间"
              style="width: 100%"
              show-time
            />
          </a-form-item>
        </a-col>
      </a-row>

      <a-form-item label="角色">
        <a-checkbox-group v-model:value="selectedRoleIds">
          <a-space wrap>
            <a-checkbox
              v-for="role in roles"
              :key="role.id"
              :value="role.id"
            >
              {{ role.name }}
            </a-checkbox>
          </a-space>
        </a-checkbox-group>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, watch, onMounted } from 'vue';
import { message } from 'ant-design-vue';
import dayjs from 'dayjs';
import userApi from '@/api/user';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:visible', 'success']);

const formRef = ref();
const loading = ref(false);
const roles = ref([]);
const selectedRoleIds = ref([]);

const form = reactive({
  loginName: '',
  password: '',
  realName: '',
  phone: '',
  validFrom: 0,
  validTo: 0
});

const validFromDate = ref(dayjs());
const validToDate = ref(dayjs().add(1, 'year'));

// 验证规则
const rules = {
  loginName: [
    { required: true, message: '请输入登录名', trigger: 'blur' },
    { min: 3, max: 50, message: '长度在 3 到 50 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 50, message: '长度在 6 到 50 个字符', trigger: 'blur' }
  ],
  realName: [
    { required: true, message: '请输入真实姓名', trigger: 'blur' },
    { min: 2, max: 50, message: '长度在 2 到 50 个字符', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' }
  ]
};

// 加载角色列表
const loadRoles = async () => {
  try {
    const response = await userApi.listRoles();
    if (response.code === 200) {
      roles.value = response.data;
    } else {
      message.error(response.msg || '加载角色失败');
    }
  } catch (error) {
    message.error('加载角色失败');
    console.error(error);
  }
};

// 处理确定按钮
const handleOk = async () => {
  if (!formRef.value) return;

  try {
    const valid = await formRef.value.validate();
    if (!valid) return;

    // 转换日期为时间戳
    if (validFromDate.value && dayjs.isDayjs(validFromDate.value)) {
      form.validFrom = Math.floor(validFromDate.value.valueOf() / 1000);
    }
    if (validToDate.value && dayjs.isDayjs(validToDate.value)) {
      form.validTo = Math.floor(validToDate.value.valueOf() / 1000);
    }

    // 检查有效期
    if (form.validFrom > form.validTo) {
      message.error('有效期开始时间不能晚于结束时间');
      return;
    }

    loading.value = true;

    // 构建请求数据
    const requestData = {
      ...form,
      roleIds: selectedRoleIds.value
    };

    const response = await userApi.createUser(requestData);
    if (response.code === 200) {
      message.success('创建成功');
      emit('success');
      handleCancel();
    } else {
      message.error(response.msg || '创建失败');
    }
  } catch (error) {
    message.error('创建失败');
    console.error(error);
  } finally {
    loading.value = false;
  }
};

// 处理取消按钮
const handleCancel = () => {
  // 重置表单
  formRef.value?.resetFields();
  form.loginName = '';
  form.password = '';
  form.realName = '';
  form.phone = '';
  form.validFrom = 0;
  form.validTo = 0;
  validFromDate.value = dayjs();
  validToDate.value = dayjs().add(1, 'year');
  selectedRoleIds.value = [];

  emit('update:visible', false);
};

// 监听可见性变化
watch(() => props.visible, (newVal) => {
  if (newVal) {
    loadRoles();
  }
});

onMounted(() => {
  if (props.visible) {
    loadRoles();
  }
});
</script>
