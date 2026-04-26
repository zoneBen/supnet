import { createRouter, createWebHistory } from 'vue-router';
import MainLayout from '@/layouts/MainLayout.vue';

const routes = [
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/pages/Dashboard.vue')
      },
      {
        path: 'clients',
        name: 'Clients',
        component: () => import('@/pages/clients/ClientList.vue')
      },
      {
        path: 'proxies',
        name: 'Proxies',
        component: () => import('@/pages/proxies/ProxyList.vue')
      },
      {
        path: 'users',
        name: 'Users',
        component: () => import('@/pages/users/UserList.vue')
      },
      {
        path: 'roles',
        name: 'Roles',
        component: () => import('@/pages/roles/RoleList.vue')
      },
      {
        path: 'machine-aliases',
        name: 'MachineAliases',
        component: () => import('@/pages/machine-aliases/MachineAliasList.vue')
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

export default router;
