<template>
  <main>
    <div class="cards">
      <v-row>
        <v-col
          v-for="(card, id) in cards"
          :key="id"
          cols="12" md="6" lg="4"
        >
          <div class="card">
            <span v-if="card.icon" class="icon" v-html="card.icon"></span>
            <h3 v-if="card.header">{{ card.header }}</h3>
            <p>{{ card.text }}</p>
          </div>
        </v-col>
      </v-row>
    </div>
  </main>
</template>


<script>
export default {
  name: 'HomeComponent',
  data() {
    return {
      cards: [
        {
          icon: '<i class="fa fa-calendar"></i>',
          header: 'Efficient Appointment Scheduling',
          text: 'Allow customers to easily book appointments online, minimizing waiting times and improving scheduling accuracy.'
        },
        {
          icon: '<i class="fa fa-history"></i>',
          header: 'Service History Tracking',
          text: 'Maintain detailed records of service history for each vehicle to facilitate future maintenance.'
        },
        {
          icon: '<i class="fa fa-truck"></i>',
          header: 'Vehicle Diagnostic Tools',
          text: 'Utilize advanced diagnostic tools to quickly identify and resolve vehicle issues, enhancing service quality.'
        },
        {
          icon: '<i class="fa fa-wrench"></i>',
          header: 'Quality Parts Inventory',
          text: 'Access a comprehensive inventory of high-quality auto parts to ensure reliable and durable repairs.'
        },
        {
          icon: '<i class="fa fa-cogs"></i>',
          header: 'Customizable Service Packages',
          text: 'Offer customizable service packages tailored to meet the specific needs of customers and their vehicles.'
        },
        {
          icon: '<i class="fa fa-lock"></i>',
          header: 'Secure Customer Data Handling',
          text: 'Ensure the highest level of security for customer data with robust encryption and privacy protection measures.'
        },
        {
          icon: '<i class="fa fa-bell"></i>',
          header: 'Timely Service Updates',
          text: 'Keep customers informed about the progress of their vehicle repairs through automated service updates.'
        },
        {
          icon: '<i class="fa fa-envelope"></i>',
          header: 'Email Notification System',
          text: 'Implement an email notification system for reminders, promotions, and important updates to engage customers effectively.'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
main {
  padding-top: 80px;
  padding-bottom: 90px;
  background-image: url('@/assets/bodypic.jpg');
  background-size: cover; /* Cover the entire area */
  background-position: center; /* Center the image */
  background-repeat: no-repeat; /* Prevent tiling of the image */
  height: 100vh; /* Use full viewport height */
  display: flex; /* Use flexbox to align items */
  align-items: center; /* Center content vertically */
  justify-content: center; /* Center content horizontally */
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
  max-width: 1200px; /* Optional: limit max width for larger screens */
  margin: 0 auto; /* Center the cards container */
}

.card {
  border: 2px #4efdec solid;
  border-radius: 5px;
  padding: 20px;
  text-align: center;
  background-color: rgba(255, 255, 255, 0.8);
}

.card i {
  font-size: px;
  margin-bottom: 10px;
}

.card h3 {
  margin: 10px 0;
}

.card p {
  font-size: 14px;
  color: #555;
}

/* Responsive adjustments */
@media (max-width: 600px) {
  main {
    padding-top: 50px; /* Reduce padding on smaller screens */
    padding-bottom: 50px; /* Reduce padding on smaller screens */
    height: auto; /* Allow height to adjust based on content */
  }

  .card {
    padding: 15px; /* Decrease padding for smaller cards */
  }
}
</style>

