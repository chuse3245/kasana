
<template>
    <div class="contact">
      
  
      <v-form class="form-container">
      
       
         
          <h1 class="display-2 font-weight-bold mb-3">Register Here</h1>
      <p class="subheading font-weight-regular">
        Please Enter your Personal Details to get started
      </p>
        <v-row justify="center">
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Your Full Name"
              required
            ></v-text-field>
          </v-col>
        
  
        
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Your Phone No"
              required
              type="tel"
            ></v-text-field>
          </v-col>
    <v-col cols="6">
      <v-img 
      height="100vh"
      :src="image "
     
      ></v-img>
          </v-col>
        </v-row>
  
    </div>
  </template>
  
  <script>
  export default {
    name: 'RegisterComponentView',
  };
  </script>
  
  <style  scoped>
  .contact {
    max-width: 800px;
    margin: 0 auto;
    padding: 1rem;
    
  }
  
  .form-container {
    display: flex;
    flex-direction: column;
    padding: 60px;
    
  }
  p,h1 {
    text-align: center;
  }
  a{
    text-decoration: none;
  }
  </style>
  