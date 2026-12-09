import request from '@/utils/request';

export async function listLoginAudits(params = {}) {
  const res = await request.get('/audit/logins', { params });
  return res.data || { list: [], total: 0, page: 1, pageSize: 20 };
}

export async function listConnectionAudits(params = {}) {
  const res = await request.get('/audit/connections', { params });
  return res.data || { list: [], total: 0, page: 1, pageSize: 20 };
}

export async function listClientAccessAudits(params = {}) {
  const res = await request.get('/audit/client-access', { params });
  return res.data || { list: [], total: 0, page: 1, pageSize: 20 };
}

export default {
  listLoginAudits,
  listConnectionAudits,
  listClientAccessAudits
};
