import request from '@/utils/request';

// MachineAlias 机器码别名信息
export class MachineAlias {
  constructor(data = {}) {
    this.id = data.id || data.ID || '';
    this.machineCode = data.machineCode || data.MachineCode || '';
    this.alias = data.alias || data.Alias || '';
    this.description = data.description || data.Description || '';
    this.createdAt = data.createdAt || data.CreatedAt || 0;
    this.updatedAt = data.updatedAt || data.UpdatedAt || 0;
  }
}

// 获取机器码别名列表
export async function getMachineAliasList() {
  const res = await request.get('/machine-aliases');
  if (res.code === 200 && Array.isArray(res.data)) {
    return res.data.map(item => new MachineAlias(item));
  }
  return [];
}

// 创建机器码别名
export async function createMachineAlias(machineAliasData) {
  const res = await request.post('/machine-aliases', machineAliasData);
  if (res.code === 200) {
    return new MachineAlias(res.data);
  }
  throw new Error(res.msg || '创建别名失败');
}

// 更新机器码别名
export async function updateMachineAlias(id, machineAliasData) {
  const res = await request.put(`/machine-aliases/${id}`, machineAliasData);
  if (res.code === 200) {
    return new MachineAlias(res.data);
  }
  throw new Error(res.msg || '更新别名失败');
}

// 删除机器码别名
export async function deleteMachineAlias(id) {
  const res = await request.delete(`/machine-aliases/${id}`);
  if (res.code === 200) {
    return true;
  }
  throw new Error(res.msg || '删除别名失败');
}

// 导出供页面直接使用的 API 对象
export const machineAliasApi = {
  getList: getMachineAliasList,
  create: createMachineAlias,
  update: updateMachineAlias,
  delete: deleteMachineAlias,
};

export default machineAliasApi;
