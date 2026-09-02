<template>
  <div class="port-bindings-container">
    <div class="page-header">
      <h2>长期端口管理</h2>
      <a-button type="primary" @click="showCreateModal">
        <template #icon><PlusOutlined /></template>
        新增绑定
      </a-button>
    </div>

    <!-- 筛选器 -->
    <div class="filters">
      <a-space>
        <a-input
          v-model:value="filters.machineCode"
          placeholder="机器码"
          style="width: 200px"
          @change="loadData"
        />
        <a-select
          v-model:value="filters.proxyType"
          placeholder="代理类型"
          style="width: 150px"
          allowClear
          @change="loadData"
        >
          <a-select-option value="tcp">TCP</a-select-option>
          <a-select-option value="udp">UDP</a-select-option>
          <a-select-option value="http">HTTP</a-select-option>
          <a-select-option value="https">HTTPS</a-select-option>
          <a-select-option value="stcp">STCP</a-select-option>
          <a-select-option value="sudp">SUDP</a-select-option>
          <a-select-option value="xtcp">XTCP</a-select-option>
        </a-select>
        <a-select
          v-model:value="filters.enabled"
          placeholder="状态"
          style="width: 120px"
          allowClear
          @change="loadData"
        >
          <a-select-option :value="true">已启用</a-select-option>
          <a-select-option :value="false">已禁用</a-select-option>
        </a-select>
        <a-button @click="resetFilters">重置</a-button>
      </a-space>
    </div>

    <!-- 数据表格 -->
    <a-table
      :columns="columns"
      :data-source="dataSource"
      :loading="loading"
      :pagination="pagination"
      @change="handleTableChange"
      rowKey="id"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'machineCode'">
          <div>
            <div v-if="machineAliasMap[record.machineCode]" style="font-weight: 500;">
              {{ machineAliasMap[record.machineCode] }}
            </div>
            <div :style="{ color: machineAliasMap[record.machineCode] ? '#999' : '', fontSize: machineAliasMap[record.machineCode] ? '12px' : '' }">
              {{ record.machineCode }}
            </div>
          </div>
        </template>
        <template v-else-if="column.key === 'proxyInfo'">
          <div>
            <div><strong>{{ record.name }}</strong></div>
            <div style="color: #666; font-size: 12px">{{ record.proxyName }}</div>
          </div>
        </template>
        <template v-else-if="column.key === 'type'">
          <a-tag :color="getProxyTypeColor(record.proxyType)">
            {{ record.proxyType.toUpperCase() }}
          </a-tag>
        </template>
        <template v-else-if="column.key === 'localAddress'">
          {{ record.localIp }}:{{ record.localPort }}
        </template>
        <template v-else-if="column.key === 'remotePort'">
          <a-tag color="blue">{{ record.remotePort }}</a-tag>
        </template>
        <template v-else-if="column.key === 'enabled'">
          <a-switch
            v-model:checked="record.enabled"
            @change="(checked) => toggleEnabled(record, checked)"
          />
        </template>
        <template v-else-if="column.key === 'expiredAt'">
          <span v-if="record.expiredAt === 0">永久</span>
          <span v-else>{{ formatDate(record.expiredAt) }}</span>
        </template>
        <template v-else-if="column.key === 'action'">
          <a-space>
            <a-button type="link" size="small" @click="showEditModal(record)">
              编辑
            </a-button>
            <a-popconfirm
              title="确定删除此绑定吗？"
              @confirm="deleteBinding(record.id)"
            >
              <a-button type="link" size="small" danger>删除</a-button>
            </a-popconfirm>
          </a-space>
        </template>
      </template>
    </a-table>

    <!-- 创建/编辑弹窗 -->
    <a-modal
      v-model:open="modalVisible"
      :title="isEdit ? '编辑端口绑定' : '新增端口绑定'"
      width="600px"
      @ok="handleSubmit"
      @cancel="handleCancel"
    >
      <a-form
        :model="formData"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item label="机器码" required>
          <a-input
            v-model:value="formData.machineCode"
            placeholder="请输入机器码"
            :disabled="isEdit"
          />
        </a-form-item>
        <a-form-item label="代理名称" required>
          <a-input
            v-model:value="formData.proxyName"
            placeholder="全局唯一标识"
            :disabled="isEdit"
          />
        </a-form-item>
        <a-form-item label="代理类型" required>
          <a-select v-model:value="formData.proxyType" placeholder="选择类型">
            <a-select-option value="tcp">TCP</a-select-option>
            <a-select-option value="udp">UDP</a-select-option>
            <a-select-option value="http">HTTP</a-select-option>
            <a-select-option value="https">HTTPS</a-select-option>
            <a-select-option value="stcp">STCP</a-select-option>
            <a-select-option value="sudp">SUDP</a-select-option>
            <a-select-option value="xtcp">XTCP</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="本地IP" required>
          <a-input v-model:value="formData.localIp" placeholder="127.0.0.1" />
        </a-form-item>
        <a-form-item label="本地端口" required>
          <a-input-number
            v-model:value="formData.localPort"
            :min="1"
            :max="65535"
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item label="远端端口" required>
          <a-input-number
            v-model:value="formData.remotePort"
            :min="1"
            :max="65535"
            style="width: 100%"
          />
        </a-form-item>
        <a-form-item
          v-if="formData.proxyType === 'http' || formData.proxyType === 'https'"
          label="自定义域名"
        >
          <a-input
            v-model:value="formData.customDomains"
            placeholder="多个域名用逗号分隔"
          />
        </a-form-item>
        <a-form-item label="显示名称" required>
          <a-input v-model:value="formData.name" placeholder="便于识别的名称" />
        </a-form-item>
        <a-form-item label="备注">
          <a-textarea
            v-model:value="formData.comment"
            placeholder="备注信息"
            :rows="3"
          />
        </a-form-item>
        <a-form-item label="有效期">
          <a-radio-group v-model:value="expiredType">
            <a-radio value="permanent">永久有效</a-radio>
            <a-radio value="custom">自定义</a-radio>
          </a-radio-group>
          <a-date-picker
            v-if="expiredType === 'custom'"
            v-model:value="expiredDate"
            show-time
            format="YYYY-MM-DD HH:mm:ss"
            style="width: 100%; margin-top: 8px"
          />
        </a-form-item>
        <a-form-item label="启用状态">
          <a-switch v-model:checked="formData.enabled" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { defineComponent, ref, reactive, onMounted } from 'vue'
import { message } from 'ant-design-vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import portBindingApi from '@/api/portBinding'
import machineAliasApi from '@/api/machineAlias'
import dayjs from 'dayjs'

export default defineComponent({
  name: 'PortBindingList',
  components: {
    PlusOutlined
  },
  setup() {
    const loading = ref(false)
    const dataSource = ref([])
    const modalVisible = ref(false)
    const isEdit = ref(false)
    const expiredType = ref('permanent')
    const expiredDate = ref(null)
    const machineAliasMap = ref({})

    const filters = reactive({
      machineCode: '',
      proxyType: undefined,
      enabled: undefined
    })

    const pagination = reactive({
      current: 1,
      pageSize: 20,
      total: 0,
      showSizeChanger: true,
      showTotal: (total) => `共 ${total} 条`
    })

    const formData = reactive({
      machineCode: '',
      proxyName: '',
      proxyType: 'tcp',
      localIp: '127.0.0.1',
      localPort: 8080,
      remotePort: 6000,
      customDomains: '',
      name: '',
      comment: '',
      enabled: true,
      expiredAt: 0
    })

    const columns = [
      {
        title: '机器码',
        key: 'machineCode',
        width: 150
      },
      {
        title: '代理信息',
        key: 'proxyInfo',
        width: 200
      },
      {
        title: '类型',
        key: 'type',
        width: 80
      },
      {
        title: '本地地址',
        key: 'localAddress',
        width: 150
      },
      {
        title: '远端端口',
        key: 'remotePort',
        width: 100
      },
      {
        title: '状态',
        key: 'enabled',
        width: 80
      },
      {
        title: '有效期',
        key: 'expiredAt',
        width: 120
      },
      {
        title: '操作',
        key: 'action',
        width: 150
      }
    ]

    const loadData = async () => {
      loading.value = true
      try {
        const params = {
          page: pagination.current,
          pageSize: pagination.pageSize,
          ...filters
        }
        const response = await portBindingApi.list(params)
        if (response.code === 200) {
          dataSource.value = response.data || []
          pagination.total = response.total
        }
      } catch (error) {
        message.error('加载数据失败：' + error.message)
      } finally {
        loading.value = false
      }
    }

    const handleTableChange = (pag) => {
      pagination.current = pag.current
      pagination.pageSize = pag.pageSize
      loadData()
    }

    const resetFilters = () => {
      filters.machineCode = ''
      filters.proxyType = undefined
      filters.enabled = undefined
      pagination.current = 1
      loadData()
    }

    const resetForm = () => {
      formData.machineCode = ''
      formData.proxyName = ''
      formData.proxyType = 'tcp'
      formData.localIp = '127.0.0.1'
      formData.localPort = 8080
      formData.remotePort = 6000
      formData.customDomains = ''
      formData.name = ''
      formData.comment = ''
      formData.enabled = true
      formData.expiredAt = 0
      expiredType.value = 'permanent'
      expiredDate.value = null
    }

    const showCreateModal = () => {
      isEdit.value = false
      resetForm()
      modalVisible.value = true
    }

    const showEditModal = (record) => {
      isEdit.value = true
      Object.assign(formData, {
        id: record.id,
        machineCode: record.machineCode,
        proxyName: record.proxyName,
        proxyType: record.proxyType,
        localIp: record.localIp,
        localPort: record.localPort,
        remotePort: record.remotePort,
        customDomains: record.customDomains || '',
        name: record.name,
        comment: record.comment || '',
        enabled: record.enabled,
        expiredAt: record.expiredAt
      })

      if (record.expiredAt > 0) {
        expiredType.value = 'custom'
        expiredDate.value = dayjs.unix(record.expiredAt)
      } else {
        expiredType.value = 'permanent'
        expiredDate.value = null
      }

      modalVisible.value = true
    }

    const handleSubmit = async () => {
      // 验证必填字段
      if (!formData.machineCode || !formData.proxyName || !formData.name ||
          !formData.localIp || !formData.localPort || !formData.remotePort) {
        message.warning('请填写所有必填字段')
        return
      }

      // 处理有效期
      if (expiredType.value === 'custom' && expiredDate.value) {
        formData.expiredAt = expiredDate.value.unix()
      } else {
        formData.expiredAt = 0
      }

      loading.value = true
      try {
        if (isEdit.value) {
          const response = await portBindingApi.update(formData.id, formData)
          if (response.code === 200) {
            message.success('更新成功')
            modalVisible.value = false
            loadData()
          } else {
            message.error(response.msg || '更新失败')
          }
        } else {
          const response = await portBindingApi.create(formData)
          if (response.code === 200) {
            message.success('创建成功')
            modalVisible.value = false
            loadData()
          } else {
            message.error(response.msg || '创建失败')
          }
        }
      } catch (error) {
        message.error('操作失败：' + error.message)
      } finally {
        loading.value = false
      }
    }

    const handleCancel = () => {
      modalVisible.value = false
      resetForm()
    }

    const toggleEnabled = async (record, checked) => {
      try {
        const response = await portBindingApi.toggle(record.id, checked)
        if (response.code === 200) {
          message.success(checked ? '已启用' : '已禁用')
          loadData()
        } else {
          message.error(response.msg || '操作失败')
          record.enabled = !checked // 回滚
        }
      } catch (error) {
        message.error('操作失败：' + error.message)
        record.enabled = !checked // 回滚
      }
    }

    const deleteBinding = async (id) => {
      try {
        const response = await portBindingApi.delete(id)
        if (response.code === 200) {
          message.success('删除成功')
          loadData()
        } else {
          message.error(response.msg || '删除失败')
        }
      } catch (error) {
        message.error('删除失败：' + error.message)
      }
    }

    const getProxyTypeColor = (type) => {
      const colors = {
        tcp: 'blue',
        udp: 'cyan',
        http: 'green',
        https: 'purple',
        stcp: 'orange',
        sudp: 'geekblue',
        xtcp: 'magenta'
      }
      return colors[type] || 'default'
    }

    const formatDate = (timestamp) => {
      return dayjs.unix(timestamp).format('YYYY-MM-DD HH:mm')
    }

    const loadMachineAliases = async () => {
      try {
        const aliases = await machineAliasApi.getList()
        const map = {}
        aliases.forEach(alias => {
          map[alias.machineCode] = alias.alias
        })
        machineAliasMap.value = map
      } catch (error) {
        console.error('加载机器码别名失败:', error)
      }
    }

    onMounted(() => {
      loadMachineAliases()
      loadData()
    })

    return {
      loading,
      dataSource,
      columns,
      pagination,
      filters,
      modalVisible,
      isEdit,
      formData,
      expiredType,
      expiredDate,
      machineAliasMap,
      loadData,
      handleTableChange,
      resetFilters,
      showCreateModal,
      showEditModal,
      handleSubmit,
      handleCancel,
      toggleEnabled,
      deleteBinding,
      getProxyTypeColor,
      formatDate
    }
  }
})
</script>

<style scoped>
.port-bindings-container {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
}

.filters {
  margin-bottom: 16px;
}
</style>
