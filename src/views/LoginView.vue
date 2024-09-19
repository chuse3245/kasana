<template>
    <div class="py-16">
        <v-container>
             <v-card class="pa-5">
            <h1 >Log in</h1> 
        <v-row>
            <v-col :cols="$vuetify.breakpoint.mobile ? 12 : 6">    
             <v-text-field
           
            label="Email"> 
            </v-text-field>
             <v-text-field
             label="Password"
             > </v-text-field>
             <v-text-field
                 label="Plate Number"
                > </v-text-field>
                <v-btn  large  class="primary text-capitalize" >login</v-btn>
            </v-col>

            <v-col :cols="$vuetify.breakpoint.mobile ? 12 : 6">
                <v-img
                height="400"
                class="rounded-lg"
                :src="image"
                alt="working place"></v-img>
            </v-col>
     </v-row>

            
        
        </v-card>
        </v-container>
       
    
    

    </div>
</template>

<script>
    export default {
        name: 'LoginView',
        data(){
            return{
                image: require('@/assets/garage.jpg')

            }
        }
    }
</script>

<style lang="scss" scoped>

</style>