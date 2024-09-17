<template>
  <div>
    <h1>Garage Vehicle List</h1>
    <main>
    <h2>Vehicle List</h2>
    <table>
        
        <thead>
            
                <tr>
                    <th>licensePlate</th>
                    <th>Model</th>
                    <th>MAke</th>
                    <th>Year</th>
                    <th>Status</th>
                    
                </tr>
            </thead>
             <!-- Error Message -->
    <div v-if="errorMessage" class="error">
      {{ errorMessage }}
    </div>

    <tbody>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span onclick="alert('Unsuccessful served')" style="background-color: black; color: white; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Pending</span></td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span onclick="alert('Unsuccessful served')" style="background-color: black; color: white; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Pending</span></td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span onclick="alert('Unsuccessful served')" style="background-color: black; color: white; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Pending</span></td>
        </tr>
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        
        <tr>
          <td>T200 SAS</td>
          <td>HARRIER</td>
          <td>TOYOTA</td>
          <td>2009</td>
          <td> <span style="background-color: #4efdec; color: black; padding: 5px 10px; border-radius: 4px; cursor: pointer;" onclick="alert('successful served')">Serviced</span>
          </td>
        </tr>
        
        

      </tbody> 
    </table>
</main>

  </div>
</template>

<script>
export default {
name: 'VehicleList',
data(){
    return{
        // vehicles: [],
        errormessage: '',
    }
}
}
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
	border:2px solid  #4efdec;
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