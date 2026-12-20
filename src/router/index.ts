import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Experience from '@/components/WebExperience.vue'
import Projects from '@/components/WebProjects.vue'
import AboutView from '@/views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/resume',
      name: 'resume',
      component: AboutView,
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/experience',
      name: 'experience',
      component: Experience,
    },
    {
      path: '/projects',
      name: 'projects',
      component: Projects,
    },
  ],
  // 每次切換頁面，自動回到最上方
  scrollBehavior() {
    return {
      top: 0,
      behavior: 'smooth',
    }
  },
})

export default router
