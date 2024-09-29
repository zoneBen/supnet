<template>
  <div>
    <el-row>
      <el-col :md="24">
        <div>
          <el-table
            :data="status"
            stripe
            style="width: 100%"
            :default-sort="{ prop: 'type', order: 'ascending' }"
          >
            <el-table-column
              prop="name"
              label="名称"
              sortable
            ></el-table-column>
            <el-table-column
              prop="type"
              label="类型"
              width="150"
              sortable
            ></el-table-column>
            <el-table-column
              prop="local_addr"
              label="本地地址"
              width="200"
              sortable
            ></el-table-column>
            <el-table-column
              prop="plugin"
              label="插件"
              width="200"
              sortable
            ></el-table-column>
            <el-table-column
              prop="remote_addr"
              label="远端地址"
              sortable
            ></el-table-column>
            <el-table-column
              prop="status"
              label="状态"
              width="150"
              sortable
            ></el-table-column>
            <el-table-column prop="err" label="信息"></el-table-column>
          </el-table>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

let status = ref<any[]>([])

const fetchData = () => {
  fetch('/api/status', { credentials: 'include' })
    .then((res) => {
      return res.json()
    })
    .then((json) => {
      status.value = new Array()
      for (let key in json) {
        for (let ps of json[key]) {
          console.log(ps)
          status.value.push(ps)
        }
      }
    })
    .catch((err) => {
      ElMessage({
        showClose: true,
        message: 'Get status info from supnetc failed!' + err,
        type: 'warning',
      })
    })
}
fetchData()
</script>

<style></style>
