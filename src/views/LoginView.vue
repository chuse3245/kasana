<template>
    <div>

     
        <v-row justify="center" class="col-12">
        <v-card class=" col-12  my-15 "> 
            <h1 class="text-center --text">Log in</h1> 
                <v-row  class=" col-12 mx-auto">
            <v-col :cols="$vuetify.breakpoint.mobile ? 12 : 6">    
                    <v-text-field
                 label="email"
                
                > 
            </v-text-field>
             <v-text-field
             label="password"
             
                > </v-text-field>
             <v-text-field
             
                 label="PlateNumber"
                > </v-text-field>
                <v-row justify="center">
    <v-btn  color="" class="btn my-5" >login

</v-btn>

</v-row>
            </v-col>
            <v-col :cols="$vuetify.breakpoint.mobile ? 12 : 6">
                <v-img ``
                src="@/assets/car-5.jpg"
                alt="working place"
                col="6"
            max-height="400px"
            class=""  
                
                ></v-img>
            </v-col>
</v-row>

            
</v-card>
</v-row>
    
   
    </div>
           
</template>

<script>
    export default{
        name:'LoginView',

    }
    
      
    
  

</script>

<style  scoped>
    

.btn:hover{
    background-color:aquamarine;
}
.faded-image {
  position: relative;
}

.faded-image::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5); 
  z-index: 1;
}
</style>