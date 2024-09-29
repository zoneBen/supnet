<template>
  <div>
    <el-table
        :data="tableData"
        stripe
        style="width: 100%">
      <el-table-column
          prop="type"
          label="类型"
      >
      </el-table-column>
      <el-table-column
          prop="local"
          label="本地地址"
      >
      </el-table-column>
      <el-table-column
          prop="remote"
          label="远端端口"
      >
      </el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button
              size="mini"
              @click="handleEdit(scope.$index, scope.row)">编辑
          </el-button>
          <el-button
              size="mini"
              type="danger"
              @click="handleDelete(scope.$index, scope.row)">删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">

const tableData = [{
  type: 'TCP',
  local: '192.168.112.172:22',
  remote: '62113',
  op: "删除",
},
  {
    type: 'TCP',
    local: '192.168.112.172:22',
    remote: '62113',
    op: "删除",
  },
  {
    type: 'TCP',
    local: '192.168.112.172:22',
    remote: '62113',
    op: "删除",
  },
  {
    type: 'TCP',
    local: '192.168.112.172:22',
    remote: '62113',
    op: "删除",
  }
]


const handleEdit = (index, row) => {
  console.log(index, row);
}

const handleDelete = (index, row) => {
  console.log(index, row);
}

</script>

<style>
#head {
  margin-bottom: 30px;
}
</style>
