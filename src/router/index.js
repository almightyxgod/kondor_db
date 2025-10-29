import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/list',
    name: 'list',
    component: () => import('@/views/ListView.vue')
  },
  {
    path: '/edit',
    name: 'edit',
    component: () => import('@/views/EditView.vue')
  },
  {
    path: '/edit/:id',
    name: 'edit-item',
    component: () => import('@/views/EditView.vue')
  },
  {
    path: '/table',
    name: 'table', 
    component: () => import('@/views/TableView.vue')
  },
  {
     path: '/print',
    name: 'print',
    component: () => import('@/views/PrintView.vue'),
    props: (route) => ({ 
      id: route.query.id,
      autoPrint: route.query.autoPrint === 'true'
    })
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/AdminView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router