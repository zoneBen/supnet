import { defineStore } from 'pinia';
import request from '@/utils/request';

export const useUserStore = defineStore('user', {
  state: () => ({
    token: localStorage.getItem('supnet_token') || '',
    userInfo: null,
    permissions: []
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    realName: (state) => state.userInfo?.realName || state.userInfo?.loginName || '',
    hasRole: (state) => (roleCode) => {
      if (!state.userInfo?.roles) return false;
      return state.userInfo.roles.includes(roleCode);
    }
  },

  actions: {
    async login(loginName, password) {
      const res = await request.post('/auth/login', { loginName, password });
      const { token, user, permissions } = res.data;
      this.token = token;
      this.userInfo = user;
      this.permissions = permissions || [];
      localStorage.setItem('supnet_token', token);
      localStorage.setItem('supnet_user', JSON.stringify(user));
      localStorage.setItem('supnet_permissions', JSON.stringify(permissions || []));
      return res.data;
    },

    logout() {
      this.token = '';
      this.userInfo = null;
      this.permissions = [];
      localStorage.removeItem('supnet_token');
      localStorage.removeItem('supnet_user');
      localStorage.removeItem('supnet_permissions');
    },

    async fetchUserInfo() {
      try {
        const res = await request.get('/auth/me');
        this.userInfo = res.data;
        this.permissions = res.data.permissions || [];
        localStorage.setItem('supnet_user', JSON.stringify(res.data));
        localStorage.setItem('supnet_permissions', JSON.stringify(res.data.permissions || []));
        return res.data;
      } catch (err) {
        this.logout();
        throw err;
      }
    },

    hasPermission(code) {
      if (!code) return true;
      if (this.permissions.length === 0) {
        const stored = localStorage.getItem('supnet_permissions');
        if (stored) {
          this.permissions = JSON.parse(stored);
        }
      }
      return this.permissions.includes(code);
    },

    hasAnyPermission(codes) {
      if (!codes || codes.length === 0) return true;
      return codes.some(code => this.hasPermission(code));
    },

    restoreFromStorage() {
      const userStr = localStorage.getItem('supnet_user');
      const permsStr = localStorage.getItem('supnet_permissions');
      if (userStr) {
        try {
          this.userInfo = JSON.parse(userStr);
        } catch (e) {
          // ignore
        }
      }
      if (permsStr) {
        try {
          this.permissions = JSON.parse(permsStr);
        } catch (e) {
          // ignore
        }
      }
    }
  }
});
