import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import VehicleView from '@/views/vehicleView.vue'
import AboutUs from '@/components/AboutUs.vue'
import Register from '@/views/RegisterView.vue'
import Login from '@/views/LoginView.vue'



Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/aboutUs',
    name: 'aboutUs',
    component: AboutUs
  },
  {
    path: '/register',
    name: 'register',
    component: Register
  },
  {
    path: '/login',
    name: 'login',
    component:Login
  },
  {
    path: '/vehicle',
    name: 'vehicleList',
    component: VehicleView
  }
]

const router = new VueRouter({
  routes
})

export default router
