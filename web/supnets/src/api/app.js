import request from '@/utils/request';

export async function listApps(params = {}) {
  const res = await request.get('/apps', { params });
  return res;
}

export async function listAllApps() {
  const res = await request.get('/apps/all');
  return res;
}

export async function getApp(id) {
  const res = await request.get(`/apps/${id}`);
  return res;
}

export async function createApp(data) {
  const res = await request.post('/apps', data);
  return res;
}

export async function updateApp(id, data) {
  const res = await request.put(`/apps/${id}`, data);
  return res;
}

export async function deleteApp(id) {
  const res = await request.delete(`/apps/${id}`);
  return res;
}

export default {
  list: listApps,
  listAll: listAllApps,
  get: getApp,
  create: createApp,
  update: updateApp,
  delete: deleteApp,
};
