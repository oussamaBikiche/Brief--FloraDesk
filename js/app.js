let plants = [];

let data=null;
async function fetchPlants() {
   try{
const plantse = await fetch("./plants.json");

    console.log(plantse.status);
if(!plantse.ok){
throw new Error('Something went wrong');
}
     data =await plantse.json();
   }
    catch(error){
          
        console.log(error.message);
    }
    console.log(data)
 // if data a objet plants=false .. else data=true  
plants=Array.isArray(data);
console.log(plants)
if(plants==false){
    plants=data.plants;
}
console.log(plants);

AfficherPlants(plants) 
}
fetchPlants()





function AfficherPlants(itemToDisplay) {
    const plantCart = document.getElementById('plant-cart');
    plantCart.innerHTML = "";

    itemToDisplay.forEach((plant) => {

        plantCart.innerHTML += `  
                        <div class="p-4 border-2 border-gray-200">
                        <span  ><img class="h-40 w-40 rounded-xl" src=${plant.image}></span>
                        <p  class="">${plant.category}</p>
                        <p  class="font-bold"> ${plant.name}</p>
                        <p  class=""> ${plant.exposition}</p>
                        <span class="flex flex-row gap-12">
                            <p  class="font-bold"> ${plant.price} DH</p>
                            <p  class=" font-bold"> Quantity: ${plant.quantity}</p>
                        </span>
                        <span class="flex flex-row gap-2">
                            <button class=" ">modifier</button>
                            <button class=" "> supprimer</button>
                        </span>
                    </div>`

    })
}