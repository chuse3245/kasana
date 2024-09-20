<template>
    <div class="">
     <v-row>
        <v-col cols="12">
            <h1 class="text-center">
                ABOUT US
            </h1>
        </v-col>
     </v-row> 
     <v-row>
        <v-col cols="12" class="bg" md="5.5">
            <h2 class= " text-center">Our Vision</h2>
            <P>     
                Kasana Auto Gerage Limited's core values comprise of integrity,
            costomer satisfaction,quality and safety.These values outline 
            the essential elements that govern smooth operation of the 
            company and in turn contribute to its succes towards its goals
            and objectives.
            </P>
        </v-col>
    </v-row>
    <v-row>
        <v-col cols=12 class="bgg" md="5.5">
            <h2 class="text-center">Our Mission</h2>
            <P>
                "At Kasana Auto Gerage.Our mission is to deliver exceptional automotive services that prioritize safety,relibility, and customer satisfaction.
                we are committed to using high quality parts and the latest technology to ensure your vehicle perform as its best.Our team of skilled 
                technicians is dedicated of providing honest,transparent, and efficient service that you can trust every time". 
            </P>
        </v-col>
     </v-row>
     <v-row>
     <v-col cols="12" class="bggg">
        <h2 class="text-center">Our Goals</h2>
         <p>
            1.Customer satisfaction:we aim to exceed customer expectations by providing top-notch service and bulding long term relationship based on trust and integrity <br>
            2.safety first:Our goal is to ensure vehicle we service is safe and road ready.giving our customers peace of mind. <br>
            3.Quality service:we strive to maintain the highest standard of workmanship.
         </p> 
     </v-col>
    </v-row>
    <v-row>
     <v-col cols="12" class="bgggg">
        <h2 class="text-center">About Our Company</h2>
        <P>
            Founded in August 2023, Our company has grown from a small staturp to a respected
            name in the industry, known for the commitment to qualty and excellence. We believe 
            in harnessing technology to create value and improve lives. 
        </P>
     </v-col>
    </v-row> 
    </div>
</template>  

<script>
    export default {
        name: "AboutUs", 
    }
</script>  

<style scoped>
p{
    color:black;
    text-align: center;    
}
.bg{
    padding: 20px;
    margin: 10px;
    text-align: center;        
    background-color: #4efdec;
    border-radius: 50px;

}
.bgg{
    padding: 20px;
    margin: 10px;
    text-align: center;        
    background-color: #4efdec;
    border-radius: 50px;
}
.bggg{
    padding: 20px;
    margin: 10px;     
    text-align: center;   
    background-color: #4efdec;
    border-radius: 50px;
}
.bgggg{
    padding: 20px;
    margin: 10px;
    text-align: center;        
    background-color: #4efdec;
    border-radius: 70px;
}
.text-center{
    text-align: center;
}
</style>
