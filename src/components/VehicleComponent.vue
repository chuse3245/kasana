<template>
    <div>
      
      <main>
        <h1>Garage Vehicle List</h1>
        <!-- <h2>Vehicle List</h2> -->
        <v-simple-table  >
          <thead>
            <tr>
              <th>License Plate</th>
              <th>Model</th>
              <th>Make</th>
              <th>Year</th>
              <th>Status</th>
            </tr>
          </thead>
  
          <!-- Error Message -->
          <div v-if="errorMessage" class="error">
            {{ errorMessage }}
          </div>
  
          <tbody>
            <tr v-for="vehicle in vehicles" :key=" vehicle.vehicleID">
              <td>{{ vehicle.licensePlate }}</td>
              <td>{{ vehicle.Model }}</td>
              <td>{{ vehicle.Make }}</td>
              <td>{{ vehicle.Year }}</td>
              <td>
  <span onclick="alert('Successfully served')" style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin-left: 10px;">
    Serviced
  </span>
              </td>
            </tr>
          </tbody>
        </v-simple-table>
      </main>
    </div>
 
</template>
  
  <script>
   import axios from 'axios';
  export default {
    
    name: 'VehicleComponent',
    data() {
      return {
        errorMessage: '',
        vehicles: [],
      };
    },
    created() {
    this.fetchVehicles(); // Fetch vehicle data when the component is created
  },
    methods: {
      async fetchVehicles() {
      try {
        const response = await axios.get('http://localhost:5000/Vehicle'); // Adjust to your backend endpoint
        this.vehicles = response.data; // Store data in vehicles array
      } catch (error) {
        this.errorMessage = 'Failed to load vehicle data'; // Handle error
        console.error(error);
      }
    },

    },
   
  };
  </script>
  
  <style scoped>
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    color: #333;
  }
  h1 {
    text-align: center;
  }
  main {
    padding: 100px;
    text-align: center;
    justify-content: center;
  }
  table {
    width: 90%;
    border-collapse: collapse;
    margin: 20px auto;
  }
  table, th, td {
    border: 2px solid #4efdec;
  }
  th {
    background-color: #f4f4f4;
  }
  th, td {
    padding: 15px;
    text-align: left;
  }
  .error {
    color: red;
    margin-top: 10px;
  }
  </style>
  