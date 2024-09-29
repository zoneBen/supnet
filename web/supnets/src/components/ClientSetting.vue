<template>


  <el-form
      label-position="left"
      label-width="auto"
      inline
      class="proxy-table-expand"
  >
    <el-table
        :data="proxies"
        style="width: 100%">
      <el-table-column
          label="本地连接"
          width="180">
        <template #default="scope">
          {{scope.row.LocalIP}}:{{scope.row.LocalPort}}
        </template>
      </el-table-column>
      <el-table-column
          prop="RemotePort"
          label="端口"
          width="180">
      </el-table-column>
      <el-table-column
          prop="trafficIn"
          label="流入">
      </el-table-column>
      <el-table-column
          prop="trafficOut"
          label="流出">
      </el-table-column>
      <el-table-column
          label="状态">
        <template #default="scope">
          <el-tag type="success">{{scope.row.status}}</el-tag>
        </template>
      </el-table-column>

      <el-table-column
          label="操作">
        <template #default="scope">
          <el-button>移除</el-button>
        </template>
      </el-table-column>

    </el-table>
    <div style="display: flex;justify-content: right;margin:10px 60px 0 0 ;">
      <el-button @click="$emit('handleOpen')">新增</el-button>
    </div>

  </el-form>



</template>

<script setup lang="ts">
import {TableColumnCtx} from "element-plus";




const props = defineProps<{
  row: any
  User: string
}>()


import { ref } from 'vue'
import {BaseProxy} from '../utils/proxy.js'
import * as Humanize from "humanize-plus";


let proxies = ref<BaseProxy[]>([])

const formatTraffic = (size) => {
  return Humanize.fileSize(size)
}


const fetchData = (runId:string) => {
  fetch('../api/getProxsByRunId?runId='+runId, { credentials: 'include' })
      .then((res) => {
        return res.json()
      })
      .then((json) => {
        proxies.value = []
        for (let proxyStats of json) {
          console.log(proxyStats);
          proxies.value.push(
              {LocalIP:proxyStats.localIP,LocalPort:proxyStats.localPort,RemotePort:proxyStats.remotePort,
                trafficIn:formatTraffic(proxyStats.todayTrafficIn),trafficOut:formatTraffic(proxyStats.todayTrafficOut),
                status:proxyStats.status,
              }
          )
        }
      })
}

fetchData(props.row.RunId)

</script>

<style>
.el-page-header__title {
  font-size: 20px;
}
</style>
