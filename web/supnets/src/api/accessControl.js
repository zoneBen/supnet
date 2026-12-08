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

export default { getAccessControl, updateAccessControl, lookupIP };
