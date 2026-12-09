import request from '@/utils/request';

export async function getLicenseStatus() {
  const res = await request.get('/license/status');
  return res.data || {};
}

export async function getMachineCode() {
  const res = await request.get('/license/machine-code');
  return res.data || {};
}

export async function downloadMachineCode() {
  return await request.get('/license/machine-code/export', { responseType: 'blob' });
}

export async function getLicenseConfig() {
  const res = await request.get('/license/config');
  return res.data || {};
}

export async function updateLicenseConfig(cfg) {
  const res = await request.put('/license/config', cfg);
  return res.data || {};
}

export async function listLicenses() {
  const res = await request.get('/licenses');
  return res.data || [];
}

export async function createLicense(payload) {
  const res = await request.post('/licenses', payload);
  return res.data;
}

export async function updateLicense(id, payload) {
  const res = await request.put(`/licenses/${id}`, payload);
  return res.data;
}

export async function deleteLicense(id) {
  await request.delete(`/licenses/${id}`);
}

export async function importLicense(payload) {
  const res = await request.post('/licenses/import', payload);
  return res.data;
}

export async function activateLicense(id) {
  const res = await request.put(`/licenses/${id}/activate`);
  return res.data;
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
  getLicenseStatus,
  getMachineCode,
  downloadMachineCode,
  getLicenseConfig,
  updateLicenseConfig,
  listLicenses,
  createLicense,
  updateLicense,
  deleteLicense,
  importLicense,
  activateLicense,
  listClientAccess,
  createClientAccess,
  updateClientAccess,
  deleteClientAccess
};
