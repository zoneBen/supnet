import request from '@/utils/request';

// 读取区域 / IP 段访问控制配置
export async function getAccessControl() {
  const res = await request.get('/access/control');
  return res.data || {};
}

// 保存访问控制配置
export async function updateAccessControl(cfg) {
  const res = await request.put('/access/control', cfg);
  return res.data || {};
}

// 查询 IP 归属
export async function lookupIP(ip) {
  const res = await request.get('/access/lookup', { params: { ip } });
  return res.data || {};
}

// 客户端准入记录（以机器码为计数凭证）
export async function listClientAccess() {
  const res = await request.get('/access/clients');
  return res.data || [];
}

export async function createClientAccess(data) {
  const res = await request.post('/access/clients', data);
  return res.data || {};
}

export async function updateClientAccess(id, data) {
  const res = await request.put(`/access/clients/${id}`, data);
  return res.data || {};
}

export async function deleteClientAccess(id) {
  const res = await request.delete(`/access/clients/${id}`);
  return res.data || {};
}

export default {
  getAccessControl,
  updateAccessControl,
  lookupIP,
  listClientAccess,
  createClientAccess,
  updateClientAccess,
  deleteClientAccess
};
