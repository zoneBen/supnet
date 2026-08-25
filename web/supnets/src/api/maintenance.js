import request from '@/utils/request';

export async function listMaintenanceRecords(params = {}) {
  const res = await request.get('/maintenance-records', { params });
  return res;
}

export async function getMaintenanceRecord(id) {
  const res = await request.get(`/maintenance-records/${id}`);
  return res;
}

export async function createMaintenanceRecord(data) {
  const res = await request.post('/maintenance-records', data);
  return res;
}

export async function updateMaintenanceRecord(id, data) {
  const res = await request.put(`/maintenance-records/${id}`, data);
  return res;
}

export async function deleteMaintenanceRecord(id) {
  const res = await request.delete(`/maintenance-records/${id}`);
  return res;
}

export default {
  list: listMaintenanceRecords,
  get: getMaintenanceRecord,
  create: createMaintenanceRecord,
  update: updateMaintenanceRecord,
  delete: deleteMaintenanceRecord,
};