import { createRouter, createWebHistory } from 'vue-router'
import TaskList from '../views/TaskList.vue'
import About from '../views/About.vue'

const routes = [
  { path: '/', redirect: '/tasks' },
  { path: '/tasks', component: TaskList },
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
