<template>
  <footer>
    <div class="footer-content">
      <i class="fa fa-whatsapp"></i> {{ contact.whatsapp }}
      <i class="fa fa-phone"></i> {{ contact.phone }}
      <i class="fa fa-facebook"></i> {{ social.facebook }}
      <i class="fa fa-instagram"></i> {{ social.instagram }}
      <i class="fa fa-map-marker"></i> {{ location }}
    </div>
    <p><i>&copy; {{ year }} Garage. All rights reserved.</i></p>
  </footer>
</template>

<script>
export default {
  name: 'FooterComponent',
  data() {
    return {
      contact: {
        whatsapp: '0789284792',
        phone: '0789284792',
      },
      social: {
        facebook: 'kasana autogarage',
        instagram: 'kasana_autogarage',
      },
      location: 'Kinondoni Kasana',
      year: new Date().getFullYear(),
    };
  },
};
</script>

<style scoped>
footer {
  text-align: center;
  padding: 1em 0;
  width: 100%;
  position: relative; /* Change to relative */
  color: #4efdec;
  background-color: black;
  z-index: 1000;
}

.footer-content {
  display: flex; /* Use flexbox for layout */
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  justify-content: center; /* Center items */
}

.footer-content i {
  margin: 0 10px; /* Adjust margin for better spacing */
}

footer p {
  margin: 10px 0 0 0;
}
</style>

