import axios from 'axios';

const request = axios.create({
  baseURL: '/api',
  timeout: 30000
});

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('supnet_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.method === 'get') {
      if (!config.params) {
        config.params = {};
      }
      config.params._t = Date.now();
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

request.interceptors.response.use(
  (response) => {
    const res = response.data;
    if (res.code !== undefined && res.code !== 200) {
      if (res.code === 401) {
        localStorage.removeItem('supnet_token');
        localStorage.removeItem('supnet_user');
        if (window.location.pathname !== '/static/login') {
          window.location.href = '/static/login';
        }
      }
      return Promise.reject(new Error(res.msg || '请求失败'));
    }
    return res;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('supnet_token');
      localStorage.removeItem('supnet_user');
      if (window.location.pathname !== '/static/login') {
        window.location.href = '/static/login';
      }
    }
    return Promise.reject(error);
  }
);

export default request;
