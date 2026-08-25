import request from '@/utils/request';

export async function listProjects(params = {}) {
  const res = await request.get('/projects', { params });
  return res;
}

export async function listAllProjects() {
  const res = await request.get('/projects/all');
  return res;
}

export async function getProject(id) {
  const res = await request.get(`/projects/${id}`);
  return res;
}

export async function createProject(data) {
  const res = await request.post('/projects', data);
  return res;
}

export async function updateProject(id, data) {
  const res = await request.put(`/projects/${id}`, data);
  return res;
}

export async function deleteProject(id) {
  const res = await request.delete(`/projects/${id}`);
  return res;
}

// 维护项目：为指定客户端批量生成项目设备代理
export async function maintainProject(clientId, projectId) {
  const res = await request.post(`/clients/${clientId}/maintain-project`, { projectId });
  return res;
}

export default {
  list: listProjects,
  listAll: listAllProjects,
  get: getProject,
  create: createProject,
  update: updateProject,
  delete: deleteProject,
  maintain: maintainProject,
};
