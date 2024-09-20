<template>
  <v-card>
    <v-app-bar color="deep-purple" dark>
      <v-app-bar-nav-icon @click="drawer = true"></v-app-bar-nav-icon>
      <v-toolbar-title>KASANA AUTO GARAGE</v-toolbar-title>
    </v-app-bar>

    <v-navigation-drawer height="100vh" class="mt-16" v-model="drawer" absolute temporary>
      <v-list nav dense>
        <v-list-item-group v-model="group" active-class="deep-purple--text text--accent-4">
          <v-list-item
            v-for="(item, index) in details"
            :key="index"
            @click="navigateTo(item.routeName)"
          >
            <v-list-item-icon>
              <v-icon>{{ item.icon }}</v-icon>
            </v-list-item-icon>
            <v-list-item-title>{{ item.name }}</v-list-item-title>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-navigation-drawer>
  </v-card>
</template>

<script>
export default {
  name: 'HeaderComponent',
  data() {
    return {
      drawer: false,
      group: null,
      details: [
        { name: 'Home', routeName: 'home', icon: 'mdi-home' },
        { name: 'Service', routeName: 'service', icon: 'mdi-tools' },
        { name: 'Vehicle List', routeName: 'vehicleList', icon: 'mdi-car' },
        { name: 'Customers', routeName: 'customers', icon: 'mdi-account' },
        { name: 'About Us', routeName: 'aboutUs', icon: 'mdi-information' },
        { name: 'Contact Us', routeName: 'contactUs', icon: 'mdi-phone' },
        { name: 'Register', routeName: 'register', icon: 'mdi-account-plus' },
        { name: 'Login' , routeName: 'login', icon: 'mdi-login'}
      ]
    };
  },
  methods: {
    navigateTo(routeName) {
      if (this.$route.name !== routeName) {
        this.drawer = false;
        this.$router.push({ name: routeName });
      } else {
        this.drawer = false; // Close the drawer if already on the route
      }
    }
  }
};
</script>
