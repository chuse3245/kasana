<template>
  <v-footer color="primary lighten-1" padless>
    <v-row justify="center" no-gutters>
      <v-btn
        v-for="link in links"
        :key="link.name"
        :to="{ name: link.routeName }"
        color="white"
        text
        rounded
        class="my-2"
      >
        {{ link.name }}
      </v-btn>
      <v-col class="primary lighten-2 py-4 text-center white--text" cols="12">
        <div class="social-links">
          <v-btn icon :href="'https://wa.me/' + whatsapp">
            <v-icon>mdi-whatsapp</v-icon>
          </v-btn>
          <v-btn icon :href="'tel:' + phone">
            <v-icon>mdi-phone</v-icon>
          </v-btn>
          <v-btn icon :href="'https://facebook.com/' + facebook">
            <v-icon>mdi-facebook</v-icon>
          </v-btn>
          <v-btn icon :href="'https://instagram.com/' + instagram">
            <v-icon>mdi-instagram</v-icon>
          </v-btn>
        </div>
        <div>{{ new Date().getFullYear() }}&copy; Garage. All rights reserved.</div>
      </v-col>
    </v-row>
  </v-footer>
</template>

<script>
export default {
  data: () => ({
    links: [
      { name: 'Home', routeName: 'home' },
      { name: 'Service', routeName: 'service' },
      { name: 'Vehicle List', routeName: 'vehicleList' },
      { name: 'Customers', routeName: 'customers' },
      { name: 'About Us', routeName: 'aboutUs' },
      { name: 'Register', routeName: 'register' }
    ],
    whatsapp: '0789284792',
    phone: '0789284792',
    facebook: 'kasanaautogarage',
    instagram: 'kasana_autogarage',
    location: 'Kinondoni Kasana',
  }),
}
</script>


