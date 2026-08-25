<template>
  <a-modal
    :visible="visible"
    title="编辑角色"
    ok-text="保存"
    cancel-text="取消"
    @ok="handleOk"
    @cancel="handleCancel"
    :confirm-loading="loading"
    width="720px"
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
        </a-col>
        <a-col :span="12">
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
        </a-col>
      </a-row>

      <a-form-item
        label="角色描述"
        name="description"
      >
        <a-textarea
          v-model:value="form.description"
          placeholder="请输入角色描述"
          show-count
          :maxlength="200"
          :rows="2"
        />
      </a-form-item>

      <a-form-item label="权限分配">
        <div class="permission-tree-wrapper">
          <div class="tree-header">
            <span class="tree-tip">勾选角色拥有的权限，可按模块批量选择</span>
            <a-space size="small">
              <a-button size="small" @click="checkAll">全选</a-button>
              <a-button size="small" @click="uncheckAll">清空</a-button>
            </a-space>
          </div>
          <a-spin :spinning="permissionsLoading">
            <a-tree
              v-if="permissionTree.length > 0"
              checkable
              :tree-data="permissionTree"
              v-model:checkedKeys="selectedPermissionIds"
              :default-expand-all="true"
              class="permission-tree"
              @check="onTreeCheck"
            />
            <a-empty v-else description="暂无权限数据" :image="Empty.PRESENTED_IMAGE_SIMPLE" />
          </a-spin>
        </div>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue';
import { message } from 'ant-design-vue';
import { Empty } from 'ant-design-vue';
import userApi from '@/api/user';

const moduleLabels = {
  dashboard: '仪表盘',
  clients: '客户端',
  proxies: '代理管理',
  users: '用户管理',
  roles: '角色管理',
  'machine-aliases': '机器码别名',
  'port-ranges': '端口段配置',
  apps: '应用管理',
  projects: '项目管理',
  maintenance: '维护记录'
};

const typeLabels = {
  menu: '菜单权限',
  operation: '操作权限'
};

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
const permissionsLoading = ref(false);
const allPermissions = ref([]);
const selectedPermissionIds = ref([]);

const form = reactive({
  code: '',
  name: '',
  description: ''
});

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

const permissionTree = computed(() => {
  const moduleMap = {};
  for (const perm of allPermissions.value) {
    if (!moduleMap[perm.module]) {
      moduleMap[perm.module] = { menu: [], operation: [] };
    }
    if (!moduleMap[perm.module][perm.type]) {
      moduleMap[perm.module][perm.type] = [];
    }
    moduleMap[perm.module][perm.type].push({
      key: perm.id,
      title: perm.name
    });
  }
  return Object.entries(moduleMap).map(([module, types]) => ({
    key: `module-${module}`,
    title: moduleLabels[module] || module,
    children: Object.entries(types)
      .filter(([_, perms]) => perms.length > 0)
      .map(([type, perms]) => ({
        key: `module-${module}-type-${type}`,
        title: typeLabels[type] || type,
        children: perms
      }))
  }));
});

const loadAllPermissions = async () => {
  if (allPermissions.value.length > 0) return;
  permissionsLoading.value = true;
  try {
    const response = await userApi.listPermissions();
    if (response.code === 200) {
      allPermissions.value = response.data || [];
    }
  } catch (error) {
    console.error(error);
    message.error('加载权限列表失败');
  } finally {
    permissionsLoading.value = false;
  }
};

const loadRolePermissions = async () => {
  if (!props.role?.id) return;
  try {
    const response = await userApi.getRolePermissions(props.role.id);
    if (response.code === 200) {
      selectedPermissionIds.value = response.permissionIds || [];
    }
  } catch (error) {
    console.error(error);
  }
};

const loadRole = () => {
  if (!props.role) return;
  form.code = props.role.code;
  form.name = props.role.name;
  form.description = props.role.description;
};

const onTreeCheck = () => {
  // handled by v-model
};

const getAllLeafKeys = () => {
  return allPermissions.value.map(p => p.id);
};

const checkAll = () => {
  selectedPermissionIds.value = getAllLeafKeys();
};

const uncheckAll = () => {
  selectedPermissionIds.value = [];
};

const handleOk = async () => {
  if (!formRef.value) return;

  try {
    const valid = await formRef.value.validate();
    if (!valid) return;

    loading.value = true;

    const response = await userApi.updateRole(props.role.id, form);
    if (response.code === 200) {
      const permResponse = await userApi.assignRolePermissions(
        props.role.id,
        selectedPermissionIds.value
      );
      if (permResponse.code === 200) {
        message.success('更新成功');
        emit('success');
        handleCancel();
      } else {
        message.error(permResponse.msg || '权限分配失败');
      }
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

const handleCancel = () => {
  emit('update:visible', false);
};

watch(() => props.visible, (newVal) => {
  if (newVal && props.role) {
    nextTick(() => {
      loadRole();
      loadAllPermissions().then(() => {
        loadRolePermissions();
      });
    });
  }
}, { immediate: true });

watch(() => props.role, (newVal) => {
  if (newVal && props.visible) {
    loadRole();
    loadRolePermissions();
  }
});
</script>

<style scoped>
.permission-tree-wrapper {
  width: 100%;
}

.tree-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.tree-tip {
  font-size: 13px;
  color: var(--text-secondary);
}

.permission-tree {
  max-height: 400px;
  overflow-y: auto;
  padding: 12px;
  border: 1px solid var(--border-light);
  border-radius: 8px;
  background: var(--bg-secondary);
}
</style>
