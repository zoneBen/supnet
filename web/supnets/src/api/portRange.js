import request from '@/utils/request';

// 获取端口段列表
export async function listPortRanges(params = {}) {
  const res = await request.get('/port-ranges', { params });
  return res;
}

// 获取端口段详情
export async function getPortRange(id) {
  const res = await request.get(`/port-ranges/${id}`);
  return res;
}

// 创建端口段
export async function createPortRange(data) {
  const res = await request.post('/port-ranges', data);
  return res;
}

// 更新端口段
export async function updatePortRange(id, data) {
  const res = await request.put(`/port-ranges/${id}`, data);
  return res;
}

// 删除端口段
export async function deletePortRange(id) {
  const res = await request.delete(`/port-ranges/${id}`);
  return res;
}

// 获取下一个可用端口
export async function getNextAvailablePort(clientId, startPort) {
  const params = {};
  if (startPort) params.start = startPort;
  const res = await request.get(`/clients/${clientId}/proxies/next-port`, { params });
  return res;
}

export const portRangeApi = {
  list: listPortRanges,
  get: getPortRange,
  create: createPortRange,
  update: updatePortRange,
  delete: deletePortRange,
  getNextAvailablePort,
};

export default portRangeApi;
