import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '@/layouts/MainLayout.vue';
import { useUserStore } from '@/stores/user';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/login/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/pages/error/403.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/pages/Dashboard.vue'),
        meta: { requiresAuth: true, permissions: ['dashboard:view'] }
      },
      {
        path: 'clients',
        name: 'Clients',
        component: () => import('@/pages/clients/ClientList.vue'),
        meta: { requiresAuth: true, permissions: ['clients:view'] }
      },
      {
        path: 'clients/:id',
        name: 'ClientDetail',
        component: () => import('@/pages/clients/ClientDetail.vue'),
        meta: { requiresAuth: true, permissions: ['clients:detail'] }
      },
      {
        path: 'proxies',
        name: 'Proxies',
        component: () => import('@/pages/proxies/ProxyList.vue'),
        meta: { requiresAuth: true, permissions: ['proxies:view'] }
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('@/pages/users/UserList.vue'),
        meta: { requiresAuth: true, permissions: ['users:view'] }
      },
      {
        path: 'roles',
        name: 'Roles',
        component: () => import('@/pages/roles/RoleList.vue'),
        meta: { requiresAuth: true, permissions: ['roles:view'] }
      },
      {
        path: 'machine-aliases',
        name: 'MachineAliases',
        component: () => import('@/pages/machine-aliases/MachineAliasList.vue'),
        meta: { requiresAuth: true, permissions: ['machine-aliases:view'] }
      },
      {
        path: 'port-ranges',
        name: 'PortRanges',
        component: () => import('@/pages/port-ranges/PortRangeList.vue'),
        meta: { requiresAuth: true, permissions: ['port-ranges:view'] }
      },
      {
        path: 'port-bindings',
        name: 'PortBindings',
        component: () => import('@/pages/port-bindings/PortBindingList.vue'),
        meta: { requiresAuth: true, permissions: ['port-bindings:view'] }
      },
      {
        path: 'apps',
        name: 'Apps',
        component: () => import('@/pages/apps/AppList.vue'),
        meta: { requiresAuth: true, permissions: ['apps:view'] }
      },
      {
        path: 'projects',
        name: 'Projects',
        component: () => import('@/pages/projects/ProjectList.vue'),
        meta: { requiresAuth: true, permissions: ['projects:view'] }
      },
      {
        path: 'projects/:id',
        name: 'ProjectDetail',
        component: () => import('@/pages/projects/ProjectDetail.vue'),
        meta: { requiresAuth: true, permissions: ['projects:view'] }
      },
      {
        path: 'maintenance-records',
        name: 'MaintenanceRecords',
        component: () => import('@/pages/maintenance/MaintenanceRecordList.vue'),
        meta: { requiresAuth: true, permissions: ['maintenance:view'] }
      },
      {
        path: 'access-control',
        name: 'AccessControl',
        component: () => import('@/pages/access-control/AccessControl.vue'),
        meta: { requiresAuth: true, permissions: ['access-control:view'] }
      },
      {
        path: 'downloads',
        name: 'Downloads',
        component: () => import('@/pages/downloads/DownloadList.vue'),
        meta: { requiresAuth: true, permissions: ['downloads:view'] }
      },
      {
        path: 'licenses',
        name: 'Licenses',
        component: () => import('@/pages/licenses/LicenseList.vue'),
        meta: { requiresAuth: true, permissions: ['licenses:view'] }
      },
      {
        path: 'audit',
        name: 'Audit',
        component: () => import('@/pages/audit/AuditLog.vue'),
        meta: { requiresAuth: true, permissions: ['audit:view'] }
      }
    ]
  },
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/pages/error/404.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
];

const router = createRouter({
  history: createWebHistory('/static/'),
  routes
});

let userInfoFetched = false;

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore();
  const token = userStore.token || localStorage.getItem('supnet_token');

  if (!to.meta.requiresAuth) {
    next();
    return;
  }

  if (!token) {
    next({ path: '/login', query: { redirect: to.fullPath } });
    return;
  }

  userStore.restoreFromStorage();

  if (!userStore.userInfo && !userInfoFetched) {
    try {
      await userStore.fetchUserInfo();
      userInfoFetched = true;
    } catch (err) {
      userStore.logout();
      next({ path: '/login', query: { redirect: to.fullPath } });
      return;
    }
  }

  if (to.meta.permissions && to.meta.permissions.length > 0) {
    const hasAccess = to.meta.permissions.some(p => userStore.hasPermission(p));
    if (!hasAccess) {
      next('/403');
      return;
    }
  }

  next();
});

export default router;
