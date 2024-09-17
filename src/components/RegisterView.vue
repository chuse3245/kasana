<template>
  <div class="contact">
      <h1>Customers Registration</h1>
      <p>Please Enter Your Persoanal Details To get Started</p>
      <!-- <form style="display: flex ; flex-direction: column ">
      <input type="text" placeholder="Name">
      <input type="text" placeholder="Phone">
      <input type="text" placeholder="Email">
      <input type="text" placeholder="Car name">
      <input type="text" placeholder="Password">
      </form> -->
      <v-card  class="col-6 my-1 justify-center" >
          <v-col>
          <v-text-field
          outlined
          label="Enter Your Full Name"
          class=""></v-text-field>
          </v-col>
      
      </v-card>
      <v-row justify="center" class="col-6 my-1">
          <v-col>
          <v-text-field
          outlined
          label="Enter Your Phone"
          class=""></v-text-field>

      </v-col>
      </v-row>
      <v-row justify="center" class="col-6 my-1" >
          <v-col>
          <v-text-field
          outlined
          label="Enter Your Email"
          class=""></v-text-field>

      </v-col>
      </v-row>
      <v-row justify="center" class="col-6 my-1">
          <v-col>
          <v-text-field
          outlined
          label="Enter Your Car Name"
          class=""></v-text-field>

      </v-col>
      </v-row>
      <v-row justify="center" class="col-6 my-1" >
          <v-col>
          <v-text-field
          outlined
          label="Enter Your Car's Plate No"
          class=""></v-text-field>

      </v-col>
      </v-row>
      <v-row justify="center" class="col-6 my-1 " >
          <v-col>
          <v-text-field
          outlined
          label="Enter Password"
          class=""></v-text-field>

      </v-col>
      </v-row>
      <v-card justify="center" class="col-6 my-1" >
          <v-col>
          <v-text-field
          outlined
          label="Confirm Password"
          required
          class=""></v-text-field>

      </v-col>
      </v-card>
  </div>
</template>

<script>
  export default {
      name:'ContactUsView'
  }
</script>

<style lang="scss" scoped>

</style>