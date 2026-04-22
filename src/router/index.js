// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RegisterView from '../views/RegisterView.vue'
import PlayView from '../views/PlayView.vue'
import ResultView from '../views/ResultView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/session/:id/register',
    name: 'register',
    component: RegisterView,
    props: true,
  },
  {
    path: '/session/:id/play',
    name: 'play',
    component: PlayView,
    props: true,
  },
  {
    path: '/session/:id/result',
    name: 'result',
    component: ResultView,
    props: true,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router