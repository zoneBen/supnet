import request from '@/utils/request';

const appApi = {
  list(params) {
    return request.get('/apps', { params }).then(res => res.data);
  },

  listAll() {
    return request.get('/apps/all').then(res => res.data);
  },

  get(id) {
    return request.get(`/apps/${id}`).then(res => res.data);
  },

  create(data) {
    return request.post('/apps', data).then(res => res.data);
  },

  update(id, data) {
    return request.put(`/apps/${id}`, data).then(res => res.data);
  },

  delete(id) {
    return request.delete(`/apps/${id}`).then(res => res.data);
  }
};

export default appApi;
