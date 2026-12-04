const url2="https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=en&format=json";
async function fetchApi2(){
try{

  const response2=await fetch(url2);
console.log(response2.status)

if(!response2.ok){
    throw new Error("Something is wrong")

}
const reponse=await response2.json();
console.log(reponse);
}
catch(error){

    console.error("Error " , error)
}
  

}
fetchApi2()


async function fetchVille(){
try{
    const response=await fetch("./ville.json")
    console.log(response.status)
    if(!response.ok){
        throw new Error("Something is wrong")
    }
const ville1=await response.json();
return ville1;
}
catch(error){
console.error("Error",error)
}
}
const ville=await fetchVille();
console.log(ville)
const selectInput=document.getElementById('select-input')


function addCitiesInSelect(){
selectInput.innerHTML="";
ville.forEach((city)=>{

selectInput.innerHTML+=`<option value="${city.lat},${city.lng}">${city.city}</option>`

})

}
 addCitiesInSelect()
let lat=null;
let lng=null;
let temp=[];

const temperature=document.getElementById('temperature');
const wind=document.getElementById("wind-km");
const precipitationText=document.getElementById("drop-mm")
const selectCity=document.getElementById("select-city")

const conseil=document.getElementById('conseil');
const conseilDescription=document.getElementById("conseil-description")
 

selectInput.addEventListener('change',async()=>{
async function getTemperature(){
    const [lat,lng]=selectInput.value.split(",")

   const  url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m`;

    try{
const response=await fetch(url);
console.log(response.status)

if(!response.ok){
    throw new Error("Something is wrong")

}
const temperature1=await response.json()
return temperature1;
   }catch(error){

console.error("Error:",error)
   }

}
let temp=await getTemperature();
let tempNow=temp.current;
let tempCurrent=tempNow.temperature_2m;
let tempCurrentUnit=temp.current_units;
let unitTemp=tempCurrentUnit.temperature_2m
console.log(temp)
console.log(tempNow)
console.log(tempCurrent)

let speedVent=tempNow.wind_speed_10m;
let unitVent=tempCurrentUnit.
wind_speed_10m;
console.log(speedVent)

let precipitation=tempNow.precipitation;
let unitPreciptation=tempCurrentUnit.precipitation;


selectCity.textContent=selectInput.options[selectInput.selectedIndex].textContent.trim()+ ",Maroc";
temperature.textContent=tempCurrent+unitTemp;
wind.textContent=speedVent+unitVent;
precipitationText.textContent=precipitation+ unitPreciptation;
 
function getAdvise(){
if(tempCurrent>=30){
    
        conseil.textContent="Forte chaleur";
        conseilDescription.textContent="Forte chaleur : surveiller l'hydratation et arroser tôt le matin ou après 18 h.";
    
}

else if(speedVent>=24){
   conseil.textContent= "Vent fort";
          conseilDescription.textContent= "Vent fort : l'évaporation est rapide, vérifiez l'humidité du substrat.";
}
else{
    conseil.textContent= "Arrosez en fin de journée";
    conseilDescription.textContent="Sol sec attendu. Privilégiez un arrosage au pied des plantes, après 18 h.";
}
 }
getAdvise()

 })

 













// async function fetchApi(){

// try{
//  const response=await fetch(url)
// console.log(response.status)

//  if(!response.ok){
   
//     throw new Error(`Erreur HTTP : ${response.status}`);
//  }
// const Apiresponse=await response.json();
// console.log(Apiresponse)
// }
// catch(error){
//    console.error("Erreur API météo :", error);
// }
//    }
// fetchApi()