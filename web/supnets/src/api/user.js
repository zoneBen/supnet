import request from '@/utils/request';

class User {
  constructor(data = {}) {
    this.id = data.id || data.ID || '';
    this.loginName = data.loginName || data.LoginName || '';
    this.realName = data.realName || data.RealName || '';
    this.phone = data.phone || data.Phone || '';
    this.validFrom = data.validFrom || data.ValidFrom || 0;
    this.validTo = data.validTo || data.ValidTo || 0;
    this.status = data.status || data.Status || 1;
    this.createdAt = data.createdAt || data.CreatedAt || 0;
    this.updatedAt = data.updatedAt || data.UpdatedAt || 0;
    this.roles = data.roles || [];
  }
}

// 获取用户列表
async function listUsers(params = {}) {
  const res = await request.get('/users', { params });
  if (res.code === 200 && Array.isArray(res.data)) {
    res.data = res.data.map(item => new User(item));
  }
  return res;
}

// 创建用户
async function createUser(userData) {
  const res = await request.post('/users', userData);
  return res;
}

// 获取用户信息
async function getUser(id) {
  const res = await request.get(`/users/${id}`);
  if (res.code === 200 && res.data) {
    res.data = new User(res.data);
  }
  return res;
}

// 更新用户信息
async function updateUser(id, userData) {
  const res = await request.put(`/users/${id}`, userData);
  return res;
}

// 删除用户
async function deleteUser(id) {
  const res = await request.delete(`/users/${id}`);
  return res;
}

// 设置用户状态
async function setUserStatus(id, status) {
  const res = await request.put(`/users/${id}/status`, { status });
  return res;
}

// 获取用户角色
async function getUserRoles(id) {
  const res = await request.get(`/users/${id}/roles`);
  return res;
}

// 分配角色
async function assignRoles(id, roleIds) {
  const res = await request.put(`/users/${id}/roles`, { roleIds });
  return res;
}

// 获取角色列表
async function listRoles() {
  const res = await request.get('/roles');
  return res;
}

// 创建角色
async function createRole(roleData) {
  const res = await request.post('/roles', roleData);
  return res;
}

// 获取角色详情
async function getRole(id) {
  const res = await request.get(`/roles/${id}`);
  return res;
}

// 更新角色
async function updateRole(id, roleData) {
  const res = await request.put(`/roles/${id}`, roleData);
  return res;
}

// 删除角色
async function deleteRole(id) {
  const res = await request.delete(`/roles/${id}`);
  return res;
}

// 获取所有权限
async function listPermissions() {
  const res = await request.get('/permissions');
  return res;
}

// 获取角色权限
async function getRolePermissions(roleId) {
  const res = await request.get(`/roles/${roleId}/permissions`);
  return res;
}

// 分配角色权限
async function assignRolePermissions(roleId, permissionIds) {
  const res = await request.put(`/roles/${roleId}/permissions`, { permissionIds });
  return res;
}

// 导出供页面直接使用的 API 对象
const userApi = {
  listUsers,
  createUser,
  getUser,
  updateUser,
  deleteUser,
  setUserStatus,
  getUserRoles,
  assignRoles,
  listRoles,
  createRole,
  getRole,
  updateRole,
  deleteRole,
  listPermissions,
  getRolePermissions,
  assignRolePermissions
};

export { User, userApi };
export default userApi;
