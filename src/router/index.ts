import { createRouter, createWebHistory } from 'vue-router'
import Intro from '../views/intro.vue'
import { BASE_PATH } from '../config'

const router = createRouter({
  history: createWebHistory(BASE_PATH),
  routes: [
    {
      path: '/',
      redirect: '/intro'
    },
    {
      path: '/intro',
      name: 'Intro',
      component: Intro
    }
  ]
})

export default router 