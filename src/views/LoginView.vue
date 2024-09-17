<template>
    <div>

     
        <v-row justify="center" class="col-12">
        <v-card class=" col-6 justify-center my-15 "> <v-container outlined>
            <h1 class="text-center primary--text">Log in</h1> 
                <v-row justify="center" class=" col-12 mx-auto">
                <v-col>
                    <v-text-field
                outlined
                label="email"
                class=""
                > 
            </v-text-field>
            </v-col>
            <v-col>
                <v-text-field
                outlined
                label="password"
                > </v-text-field>
            </v-col>
                </v-row>
        
<v-row justify="center" class="col-6 mx-auto">
    
    <v-text-field
                outlined
                label="PlateNumber"
                > </v-text-field>
</v-row>
<v-row justify="center">
    <v-btn class="" >submit

</v-btn>

</v-row>
            </v-container>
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

</style>