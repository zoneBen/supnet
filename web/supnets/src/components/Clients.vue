<template>
  <div>



    <el-page-header
        :icon="null"
        style="width: 100%; margin-left: 30px; margin-bottom: 20px"
    >
      <template #title>
        <span>客户端2</span>

      </template>
      <template #content></template>
      <template #extra>
        <div class="flex items-center" style="margin-right: 30px">
          <el-button @click="$emit('refresh')">刷新</el-button>
        </div>
      </template>
    </el-page-header>

    <el-table
        :data="sClients"
        :default-sort="{ prop: 'name', order: 'ascending' }"
        style="width: 100%"
    >
      <el-table-column type="expand">
        <template #default="props">
          <ClientSetting :row="props.row" :User="props.row.User" @handleOpen="handleOpen"/>
        </template>
      </el-table-column>

      <el-table-column label="客户端"  sortable>
        <template #default="props">
          <div>{{props.row.RunId}}a</div>
        </template>
      </el-table-column>

      <el-table-column label="备注" prop="Mark" sortable>
      </el-table-column>

      <el-table-column label="用户" prop="User" sortable>
      </el-table-column>

      <el-table-column label="连接数" prop="conns" sortable>
      </el-table-column>

      <el-table-column label="操作">
        <template #default="scope">
          <el-button
              type="primary"
              :name="scope.row.name"
              style="margin-bottom: 10px"
          >配置
          </el-button>
        </template>
      </el-table-column>
    </el-table>

<!--  <Wave></Wave>-->

  </div>



</template>

<script setup lang="ts">
// let data = ref({dialogVisible:true})

import Wave from "./Wave.vue";

var dialogVisible = false;
let handleClose = () =>{
  dialogVisible  = false
}

let handleOpen = () =>{
  dialogVisible  = true
  console.log("handleOpen click")
}

import {ref} from 'vue'
import ClientSetting from "./ClientSetting.vue";

class SClients {
  User: string
  RunId: string
}

let sClients = ref<SClients[]>([])

const fetchData = () => {

  fetch('../api/clients', {credentials: 'include'})
      .then((res) => {
        return res.json()
      }).then((json) => {
    sClients.value = []
    for (let client of json) {
      sClients.value.push(
          {User:client.User,RunId:client.RunId,conns:client.ClientCount}
      )
    }
  })
}

fetchData()

</script>

<style>
.el-page-header__title {
  font-size: 20px;
}
</style>
