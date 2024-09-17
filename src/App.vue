<template>
<<<<<<< HEAD
  <div>
<AboutUs/>
  </div>
</template>

<script>
import AboutUs from './components/AboutUs.vue';
  export default {
    name:"app",
    components:{
      AboutUs,
    }  

    
  }
=======
  <v-app>
    <!-- <v-app-bar
      app
      color="primary"
      dark
    >
      <div class="d-flex align-center">
        <v-img
          alt="Vuetify Logo"
          class="shrink mr-2"
          contain
          src="https://cdn.vuetifyjs.com/images/logos/vuetify-logo-dark.png"
          transition="scale-transition"
          width="40"
        />

        <v-img
          alt="Vuetify Name"
          class="shrink mt-1 hidden-sm-and-down"
          contain
          min-width="100"
          src="https://cdn.vuetifyjs.com/images/logos/vuetify-name-dark.png"
          width="100"
        />
      </div>

      <v-spacer></v-spacer>

      <v-btn
        href="https://github.com/vuetifyjs/vuetify/releases/latest"
        target="_blank"
        text
      >
        <span class="mr-2">Latest Release</span>
        <v-icon>mdi-open-in-new</v-icon>
      </v-btn>
    </v-app-bar> -->
      <HeaderComponent />      
    <v-main>
      <router-view/>
    </v-main>
      <FooterComponent />
  </v-app>
</template>

<script>
import HeaderComponent from './components/HeaderComponent.vue'
import FooterComponent from './components/FooterComponent.vue'

export default {
  name: 'App',
  components:
  { HeaderComponent,
    FooterComponent,
  },

  data: () => ({
    //
  }),
};
>>>>>>> 98dd190c6142155651ebbcf4dca66042a3789815
</script>

<style lang="scss" scoped>

</style>