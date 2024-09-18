import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
<<<<<<< HEAD
// import { component } from 'vue/types/umd'
import VehicleView from '@/views/vehicleView.vue'
=======
import AboutUs from '@/components/AboutUs.vue'
>>>>>>> 3591ebac1dedf46db2ca60b790306d90369b67af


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
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
<<<<<<< HEAD
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/vehicle',
    name: 'vehicleList',
    component: VehicleView
=======
    // component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
>>>>>>> 3591ebac1dedf46db2ca60b790306d90369b67af
  }
]

const router = new VueRouter({
  routes
})

export default router
