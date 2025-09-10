import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/product/:id',
      name: 'productDetail',
      component: () => import('../views/productDetail.vue')
    },
    {
      path: '/about',
      name:'about',
      component: () => import('../views/aboutView.vue')
    }
  ],
})

export default router
