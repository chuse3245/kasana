
<template>
    <div class="contact">
      
  
      <v-form class="form-container">
      
        <v-card ><v-container outlined>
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
        </v-row>
  
        <v-row justify="center">
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Your Email"
              required
              type="email"
            ></v-text-field>
          </v-col>
       
  
       
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Your Car's Name"
              required
            ></v-text-field>
          </v-col>
        </v-row>
  
        <v-row justify="center">
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Your Car's Plate No"
              required
            ></v-text-field>
          </v-col>
        
  
      
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Enter Password"
              required
              type="password"
            ></v-text-field>
          </v-col>
        </v-row>
  
        <v-row justify="center">
          <v-col cols="12" md="6" class="my-1">
            <v-text-field
              outlined
              label="Confirm Password"
              required
              type="password"
            ></v-text-field>
          </v-col>
        </v-row>
        <p>Have An Account? <RouterLink to="/register">Login</RouterLink></p>
  
        <v-row justify="center">
         
            <v-btn  color="#4efdec" class="my-4">Register</v-btn>
         
        
        </v-row>
      </v-container>
      </v-card>
      </v-form>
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
  