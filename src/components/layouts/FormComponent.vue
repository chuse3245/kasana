<template>
    <form>
      <v-row>
        <v-col>
          <v-text-field
        v-model="name"
          
        :error-messages="nameErrors"
        outlined

        label="Full Name"
        required

      ></v-text-field>
        </v-col>
        <v-col>
          <v-text-field
        v-model="phone"
        outlined
        
        :error-messages="emailErrors"
        label="Phone No"
        required

      ></v-text-field>
        </v-col>
      </v-row> 

      <v-text-field
        v-model="email"
        outlined
        :error-messages="emailErrors"
        label="Email"
        required

      ></v-text-field>
      <v-text-field
        v-model="name"
        outlined
        :error-messages="emailErrors"
        label="Car's Name"
        required

      ></v-text-field>
      <v-text-field
        v-model="numbe"
        outlined
        :error-messages="emailErrors"
        label="Car's Plate No"
        required

      ></v-text-field>
      
    <v-row>
   
        <v-col cols="6">
          <v-text-field
        v-model="password"
        outlined
        :error-messages="emailErrors"
        label="Password"
        required

      ></v-text-field>
        </v-col>
        <v-col cols="6" >
          <v-text-field
        v-model="pasword"
        outlined
        :error-messages="emailErrors"
        label="Confirm Password"
        required

      ></v-text-field>
        </v-col>
      </v-row>
    
     


     
  
      <v-btn
        class="mr-4"
        @click="submit"
        color="primary"
      >
        submit
      </v-btn>
      
    </form>
  </template>

<script>
    export default {
        name: 'FormComponent',
        data(){
            return{

            }
        }
    }
</script>

<style  scoped>

</style>