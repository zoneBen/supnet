import request from '@/utils/request'

export default {
  // 获取列表（支持分页、过滤）
  list(params) {
    return request.get('/port-bindings', { params })
  },

  // 创建
  create(data) {
    return request.post('/port-bindings', data)
  },

  // 获取详情
  get(id) {
    return request.get(`/port-bindings/${id}`)
  },

  // 更新
  update(id, data) {
    return request.put(`/port-bindings/${id}`, data)
  },

  // 删除
  delete(id) {
    return request.delete(`/port-bindings/${id}`)
  },

  // 切换启用状态
  toggle(id, enabled) {
    return request.put(`/port-bindings/${id}/toggle`, { enabled })
  }
}
