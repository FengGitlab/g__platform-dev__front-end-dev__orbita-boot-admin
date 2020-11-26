/**
 * 菜单
 */

export default [
  {
    path: 'dashboard',
    name: 'Dashboard',
    component: () => import('@/vue/business/Dashboard'),
    meta: {
      title: '仪表盘',
    },
  },
  {
    path: 'security',
    redirect: 'security/user',
    name: 'Security',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '权限控制',
    },
    children: [
      {
        path: 'user',
        name: 'User',
        component: () => import('@/vue/business/security/User'),
        meta: {
          title: '用户',
          auth: true,
        },
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/vue/business/security/Role'),
        meta: {
          title: '角色',
          auth: true,
        },
      },
      {
        path: 'permission',
        name: 'Permission',
        component: () => import('@/vue/business/security/Permission'),
        meta: {
          title: '权限',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'audit',
    redirect: 'audit/excption-record',
    name: 'Audit',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '统计',
    },
    children: [
      {
        path: 'excption-record',
        name: 'ExceptionRecord',
        component: () => import('@/vue/business/audit/ExceptionRecord'),
        meta: {
          title: '异常记录',
          auth: true,
        },
      },
    ],
  },
  {
    path: 'test',
    redirect: 'test/test',
    name: 'TestParent',
    component: {
      render: (comp) => comp('router-view'), // 忽略中间层
    },
    meta: {
      title: '测试',
    },
    children: [
      {
        path: 'test',
        name: 'Test',
        component: () => import('@/vue/business/test/Test'),
        meta: {
          title: 'TEST',
          auth: true,
        },
      }
    ],
  },
]
