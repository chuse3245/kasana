<template>
 <v-app-bar app color="black">
    <v-row>
    
      <router-link class="text--white mx-3 text-decoration-none" to="/">
        <h1>KASANA AUTO GARAGE</h1>
      </router-link>
    </v-row>
    <v-row>
      <v-spacer></v-spacer>
      <router-link
        v-for="(detail, id) in details"
        :key="id"
        class="text--white mx-4 text-decoration-none"
        :to="{ name: detail.routeName }"
      >
        {{ detail.name }}
      </router-link>
    </v-row>
  </v-app-bar>
</template>

<script>
    export default {
        name: 'HeaderComponent',
        data(){
            return{
                details: [
                    { name: 'Home', routeName: 'home' },
                    { name: 'Service', routeName: 'service' },
                    { name: 'Vehicle List', routeName: 'vehicleList' },
                    { name: 'Customers', routeName: 'customers' },
                    { name: 'About Us', routeName: 'aboutUs' },
                    { name: 'Contact Us', routeName: 'contactUs' },
                    { name: 'Register', routeName: 'register' }
                ]
            }
        }
    }
</script>

<style lang="scss" scoped>
    .text--white {
        color: #4efdec !important;
    }

    h1.text--white {
        color: #4efdec !important;
    }

</style>