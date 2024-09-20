
<template>
    <div class="pa-10">
      <v-card class="pa-10" >
       
        <v-row>
          <v-col cols="6">
            <div>
          <h2>Register Here</h2>
          <p >Please Provide Your Personal Details To Get started</p>
        </div> 

            <FormComponent />
          </v-col>
          <v-col cols="6">
            <v-img 
            class="rounded-lg"
            height="85vh"
            :src="image "
            
            ></v-img>
          </v-col>
        </v-row>
      </v-card>
    </div>
  </template>
  
  <script>
import FormComponent from './layouts/FormComponent.vue';
  export default {
  name: 'RegisterComponentView',
  components: { FormComponent },
    data(){
  return{
   image: require('@/assets/garage1.jpg'),
  }
  
}
  }

  </script>
  
  <style  scoped>
 
  </style>
  