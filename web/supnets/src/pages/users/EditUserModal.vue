<template>
  <a-modal
    :visible="visible"
    title="编辑用户"
    ok-text="保存"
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
              disabled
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
              placeholder="留空表示不修改密码"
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

      <a-row :gutter="[20, 0]">
        <a-col :span="12">
          <a-form-item
            label="状态"
            name="status"
          >
            <a-select v-model:value="form.status" style="width: 100%">
              <a-select-option :value="1">正常</a-select-option>
              <a-select-option :value="2">冻结</a-select-option>
              <a-select-option :value="3">过期</a-select-option>
            </a-select>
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
  },
  user: {
    type: Object,
    default: null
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
  validTo: 0,
  status: 1
});

const validFromDate = ref(null);
const validToDate = ref(null);

// 验证规则
const rules = {
  loginName: [
    { required: true, message: '请输入登录名', trigger: 'blur' },
    { min: 3, max: 50, message: '长度在 3 到 50 个字符', trigger: 'blur' }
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

// 加载用户数据
const loadUser = () => {
  if (!props.user) return;

  form.loginName = props.user.loginName;
  form.realName = props.user.realName;
  form.phone = props.user.phone;
  form.validFrom = props.user.validFrom;
  form.validTo = props.user.validTo;
  form.status = props.user.status;

  // 转换时间戳为dayjs对象
  if (props.user.validFrom) {
    validFromDate.value = dayjs(props.user.validFrom * 1000);
  }
  if (props.user.validTo) {
    validToDate.value = dayjs(props.user.validTo * 1000);
  }

  // 加载用户角色
  if (props.user.roles) {
    selectedRoleIds.value = props.user.roles.map(role => role.id);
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
      realName: form.realName,
      phone: form.phone,
      validFrom: form.validFrom,
      validTo: form.validTo,
      status: parseInt(form.status),
      roleIds: selectedRoleIds.value
    };

    // 如果填写了密码，则包含密码
    if (form.password) {
      requestData.password = form.password;
    }

    const response = await userApi.updateUser(props.user.id, requestData);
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
  if (newVal && props.user) {
    loadRoles();
    loadUser();
  }
});

// 监听用户对象变化
watch(() => props.user, (newVal) => {
  if (newVal && props.visible) {
    loadUser();
  }
});

onMounted(() => {
  if (props.visible && props.user) {
    loadRoles();
    loadUser();
  }
});
</script>
