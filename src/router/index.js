import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutUs from '@/components/AboutUs.vue'
import RegisterView from '@/views/RegisterView.vue'


Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/AboutUs',
    name: 'AboutUs',
    component: AboutUs
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView
  }
]

const router = new VueRouter({
  routes
})

export default router
