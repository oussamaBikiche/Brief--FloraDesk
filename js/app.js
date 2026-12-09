
let plants = [];

async function getPlants() {
    try {
        const response = await fetch("./plants.json")

        if (!response.ok) {
            throw new Error("Something went wrong")


        }
        let data = await response.json();
        return data.plants;

    }
    catch (error) {
        console.error("Error ", error)
        return []
    }


}

plants = await getPlants();
console.log(plants);



function AfficherPlants(itemToDisplay) {
    const plantCart = document.getElementById('plant-cart');
    plantCart.innerHTML = "";
    itemToDisplay.forEach((plant) => {
if(plant.quantity>5){


  plantCart.innerHTML += `  
                        <div class="p-4 border-2 border-gray-200" data-id=${plant.id}>
                        <span  ><img class="h-40 w-40 rounded-xl" src=${plant.image}></span>
                        <p  class="">${plant.category}</p>
                        <p  class="font-bold"> ${plant.name}</p>
                        <p  class=""> ${plant.exposition}</p>
                        <span class="flex flex-row gap-12">
                            <p  class="font-bold"> ${plant.price}DH</p>
                            <p  class=" font-bold"> ${plant.quantity}</p>
                        </span>
                        <span class="flex flex-row gap-2">
                            <button class="modifier text-[green]" data-id=${plant.id}>modifier</button>
                            <button class="delete text-[red] " data-id=${plant.id}> supprimer</button>
                        </span>
                    </div>`

}

//valeur critique
else{

 plantCart.innerHTML += `  
                        <div class="p-4 border-2 border-[red]" data-id=${plant.id}>
                        <span  ><img class="h-40 w-40 rounded-xl" src=${plant.image}></span>
                        <p  class="">${plant.category}</p>
                        <p  class="font-bold"> ${plant.name}</p>
                        <p  class=""> ${plant.exposition}</p>
                        <span class="flex flex-row gap-12">
                            <p  class="font-bold"> ${plant.price}DH</p>
                            <p  class=" font-bold"> ${plant.quantity}</p>
                        </span>
                        <span class="flex flex-row gap-2">
                            <button class="modifier text-[green]" data-id=${plant.id}>modifier</button>
                            <button class="delete text-[red] " data-id=${plant.id}> supprimer</button>
                        </span>
                    </div>`

}
      

    })

}
AfficherPlants(plants)


// Partie CRUD===

const plantCherche = document.getElementById('plant-cherche');
const emptyMessage = document.getElementById('empty-message')

// ==> Search plants
plantCherche.addEventListener('input', () => Master())
// plantCherche.addEventListener('input', () => {
//     function Search() {
//         let filtredPlants = plants.filter((plant) => plant.name.toLowerCase().includes(plantCherche.value.toLowerCase()))

//         if (filtredPlants.length > 0) {

//             emptyMessage.style.display = 'none';
//             AfficherPlants(filtredPlants);
//         }
//         else {
//             emptyMessage.style.display = 'block';
//             AfficherPlants(filtredPlants);

//         }


//     }

//     Search()
// })


//==> filtrer par category 
let categorie;

let categories = [];

const selectInputInventaire = document.getElementById('select-input-inventaire');
// get category sans repitition 
function SuppRepitionDuCategory() {
    plants.forEach((plant) => {
        categorie = plant.category

        let filtredRepitition = categories.filter((plant) => plant === categorie)
        if (filtredRepitition.length === 0) {
            categories.push(categorie)
        }
    })
    return categories

}

const filtredCategory = SuppRepitionDuCategory();
console.log(filtredCategory)


//select of category in formulair 

const newPlantCategorie = document.getElementById('new-plant-categorie');

//l'affichage des categories dans input select 
function AfficherCategoryInSelect() {

    filtredCategory.forEach((category) => {

        selectInputInventaire.innerHTML += ` <option value="${category}">${category}</option>`
        newPlantCategorie.innerHTML += `<option value="${category}">${category}</option>`
    })



}
AfficherCategoryInSelect()
//Ajoute des expositions dans select formulair
const newPlantExposition = document.getElementById('new-plant-exposition');
let expositions = []
function filtrerExpositions() {

    plants.forEach((plant) => {

        let exposition = plant.exposition;

        let expositionFiltred = expositions.filter((plan) => plan === exposition)

        if (expositionFiltred.length === 0) {
            expositions.push(exposition);
        }

    })
    console.log(expositions)
    expositions.forEach((exposition) => {

        newPlantExposition.innerHTML += ` <option value="${exposition}">${exposition}</option>`
    })

}

filtrerExpositions()




// filtrer les plants par category 
let SelectInputValue = selectInputInventaire.value;
selectInputInventaire.addEventListener('change', () => Master());

// selectInputInventaire.addEventListener('change', () => {

// function filtreParCategory() {

//     if (selectInputInventaire.value === "Toutes") {
//         AfficherPlants(plants);
//     }
//     else {
//         const PlantParCategory = plants.filter((plant) => plant.category === selectInputInventaire.value);

//         AfficherPlants(PlantParCategory)

//     }


// }
// filtreParCategory()


// })

//JavaScript Array sort alphabetical order localeCompare . .tri par A-Z  Z-A
const trierPlantes = document.getElementById('trier-plantes');
 trierPlantes.addEventListener('change', () => Master());
// trierPlantes.addEventListener('change', () => {

// function triParName() {
//     if (trierPlantes.value === "Default") {
//         AfficherPlants(plants);
//     }
//     else if (trierPlantes.value === "A") {
//         console.log(trierPlantes.value)
//         const triParName = [...plants].sort((a, b) => a.name.localeCompare(b.name, "fr"))
//         AfficherPlants(triParName)
//     }
//     else {
//         const triParName = [...plants].sort((a, b) => b.name.localeCompare(a.name, 'fr'))

//         AfficherPlants(triParName)
//     }

// }


//     triParName()
// })

//trier pa prix croissant && décroissant 

const trierParPrix = document.getElementById('trier-par-prix')
// trierParPrix.addEventListener('change', () => Master());
// trierParPrix.addEventListener('change',()=>{
// function trierParPrice(plants){

// if(trierParPrix==="Default"){
//     AfficherPlants(plants);
// }
// else if(trierParPrix.value==="A"){
//   const pricCroissante=[...plants].sort((a,b)=>a.price-b.price);
//   AfficherPlants(pricCroissante);
// }
// else{
//     const priceDecroissante=[...plants].sort((a,b)=>b.price-a.price);
//     AfficherPlants(priceDecroissante)
// }


// }

// })


//trier par quantity de stock
const trierParQuantity = document.getElementById('trier-par-quantity')
// trierParQuantity.addEventListener('change',  Master)
// trierParQuantity.addEventListener('change', () => {
//     function triParStock() {
//         if (trierParQuantity.value === "Default") {
//             AfficherPlants(plants)
//         }
//         else if (trierParQuantity.value === "A") {
//             let enStock = plants.filter((plant) => plant.quantity > 0)
//             AfficherPlants(enStock)
//         }
//         else {
//             let repture = plants.filter((plant) => plant.quantity === 0)
//             AfficherPlants(repture);
//         }

//     }
//     triParStock();
// })

function Master() {


    let filtredPlants = plants.filter((plant) => plant.name.toLowerCase().includes(plantCherche.value.toLowerCase()) && ((plant.category === selectInputInventaire.value) || (selectInputInventaire.value === "Toutes")))

    console.log(filtredPlants)

    if (filtredPlants.length > 0) {

        emptyMessage.style.display = 'none';
        AfficherPlants(filtredPlants);
    }
    else {
        emptyMessage.style.display = 'block';
        AfficherPlants(filtredPlants);

    }



    if (trierPlantes.value === "Default") {
        AfficherPlants(filtredPlants);
    }
    else if (trierPlantes.value === "AZ") {
        console.log(trierPlantes.value)
        const triParName = [...filtredPlants].sort((a, b) => a.name.localeCompare(b.name, "fr"))
        AfficherPlants(triParName)
    }
    else if (trierPlantes.value === "ZA") {
        const triParName = [...filtredPlants].sort((a, b) => b.name.localeCompare(a.name, 'fr'))

        AfficherPlants(triParName)
    }
    else if (trierPlantes.value === "croissant") {
        const pricCroissante = [...filtredPlants].sort((a, b) => a.price - b.price);
        AfficherPlants(pricCroissante);

    }
    else if (trierPlantes.value === "decroissant") {
        const pricCroissante = [...filtredPlants].sort((a, b) => b.price - a.price);
        AfficherPlants(pricCroissante);

    }
    else if (trierPlantes.value === "stock") {
        let enStock = filtredPlants.filter((plant) => plant.quantity > 0)
        AfficherPlants(enStock)

    }
    else if (trierPlantes.value === "rupture") {
        let repture = filtredPlants.filter((plant) => plant.quantity === 0)
        AfficherPlants(repture);

    }











}




//Supprimer d'un cart 
const plantCart = document.getElementById('plant-cart')

plantCart.addEventListener('click', (event) => {
    function SupprimerCart() {

        let deletBtn = event.target.closest('.delete')
        if (deletBtn) {

            let dataId = deletBtn.dataset.id;
            console.log(dataId);
            if (confirm("voulez vous supprimer cette plant")) {
                let deletCart = plants.filter((cart) => cart.id !== dataId);
                plants = deletCart
                AfficherPlants(plants)
            }

        }


    }
    SupprimerCart()
})


//Modifier d'un cart 
const formulaire = document.getElementById('formulaire');
const newPlantName = document.getElementById('new-plant-name');
const scientificName = document.getElementById('scientificName')
const wateringPlant = document.getElementById("watering-plant")
const quantityNewPlant = document.getElementById("quantity-new-plant");
const prixNewPlant = document.getElementById("prix-new-plant");
const newPlantImg = document.getElementById("new-plant-img");
let cartModifier = null;
const modificationBtn = document.getElementById("modification-plant");
const enregistrerPlantBtn = document.getElementById('enregistrer-plant');
let idCart = null;
plantCart.addEventListener('click', (event) => {

    function modifierPlant() {
        let mdf = event.target.closest('.modifier')

        if (!mdf) return
        modificationBtn.style.display = 'block';
        enregistrerPlantBtn.style.display = 'none';
        idCart = mdf.dataset.id;
        console.log(idCart)
        cartModifier = plants.find((cart) => cart.id === idCart);
        console.log(cartModifier)

        newPlantName.value = cartModifier.name;
        scientificName.value = cartModifier.scientificName;
        wateringPlant.value = cartModifier.watering;
        newPlantCategorie.value = cartModifier.category;
        newPlantExposition.value = cartModifier.exposition;
        prixNewPlant.value = cartModifier.price;
        newPlantImg.value = cartModifier.image;
        quantityNewPlant.value = cartModifier.quantity;



    }

    modifierPlant()
})

modificationBtn.addEventListener('click', () => {
  if(!validateAll())return;
    function enregistrerModification() {

        cartModifier = plants.find((cart) => cart.id === idCart);
        if (!cartModifier) return

        cartModifier.name = newPlantName.value;
        cartModifier.category = newPlantCategorie.value;
        cartModifier.exposition = newPlantExposition.value;
        cartModifier.price = prixNewPlant.value;
        cartModifier.image = newPlantImg.value;
        cartModifier.quantity = quantityNewPlant.value;
        cartModifier.scientificName = scientificName.value;
        cartModifier.watering = wateringPlant.value;

        AfficherPlants(plants)

        newPlantName.value = "";
        newPlantCategorie.value = "";
        newPlantExposition.value = "";
        prixNewPlant.value = "";
        newPlantImg.value = "";
        quantityNewPlant.value = "";
        scientificName.value = "";
        wateringPlant.value = "";
   modificationBtn.style.display = 'none';
        enregistrerPlantBtn.style.display = 'block';
    }
    enregistrerModification()
})
//Annuler le modification
const annuler = document.getElementById("annuler");
annuler.addEventListener('click', () => {



    function annulerModification() {
        newPlantName.value = "";
        newPlantCategorie.value = "";
        newPlantExposition.value = "";
        prixNewPlant.value = "";
        newPlantImg.value = "";
        quantityNewPlant.value = "";
        scientificName.value = "";
        wateringPlant.value = "";
   modificationBtn.style.display = 'none';
        enregistrerPlantBtn.style.display = 'block';
    }
    annulerModification()
})

//Rejex Rules
const regexRules = {
    name:/^[a-zA-ZÀ-ÿ\s'-]{2,60}$/,
    price: /^(?!0+(?:\.0+)?$)\d+(?:\.\d{1,2})?$/,
    quantity: /^\d+$/,
    image: /^(https?:\/\/[^\s$.?#].[^\s]*)?$/i
};

const errname = document.getElementById('err-name');

const errQuantity = document.getElementById("err-quantity");
const errPrice = document.getElementById("err-price");
const errImg = document.getElementById("err-img");

function ValidateField(input, Regex, element) {
    let value = input.value.trim();
    let isValid = Regex.test(value)

    if (!isValid) {
        element.classList.remove("hidden");
        input.classList.add("border-red-500");
        return false;
    }
    else {
        element.classList.add("hidden");
        input.classList.remove("border-red-500");
        return true;
    }
}

function validateAll(){
    const v1=ValidateField(newPlantName, regexRules.name,errname )
    const v2=ValidateField(prixNewPlant,regexRules.price ,errPrice )
    const v3=ValidateField(quantityNewPlant,regexRules.quantity ,errQuantity )
    const v4=ValidateField(newPlantImg,regexRules.image,errImg)
    
    return v1&&v2&&v3&&v4
}



//l'Ajoute d'une plant

enregistrerPlantBtn.addEventListener('click', () => {
    if(!validateAll())return;

    function AjouterPlant() {
 let objtPlant = {};
        objtPlant.category = newPlantCategorie.value;
        objtPlant.exposition = newPlantExposition.value;
        objtPlant.id = crypto.randomUUID();
        objtPlant.image = newPlantImg.value;
        objtPlant.name = newPlantName.value;

        objtPlant.price = +prixNewPlant.value;
        objtPlant.quantity = +quantityNewPlant.value;
        objtPlant.scientificName = scientificName.value;
        objtPlant.watering = wateringPlant.value;


        plants.push(objtPlant);
        AfficherPlants(plants);

        newPlantName.value = "";
        newPlantCategorie.value = "";
        newPlantExposition.value = "";
        prixNewPlant.value = "";
        newPlantImg.value = "";
        quantityNewPlant.value = "";
        scientificName.value = "";
        wateringPlant.value = "";

    }

    AjouterPlant()
    NombreReferenceEnStock()
    quantityGlobalDePlants()
    valeurTotal()
})

// ===KPI

//Nombre of reference in stock
const referenceQuantity=document.getElementById("reference-quantity")

function NombreReferenceEnStock(){

    let NombreReference=plants.filter((plant)=>plant.quantity>0);

referenceQuantity.textContent=NombreReference.length;


}
 NombreReferenceEnStock()


//number de quantity global of plants
 const plantsQuantity=document.getElementById("plants-quantity");

 function quantityGlobalDePlants(){
let quantity1=0;
let quantity=0;
    plants.forEach(plant=>{
quantity1=plant.quantity
quantity+=quantity1;
})
     plantsQuantity.textContent=quantity;

 }
 quantityGlobalDePlants()


 //valeur total of plants
 const plantsValeur=document.getElementById("plants-valeur");
 function valeurTotal(){
let somme;
let totalValeur=0;
    plants.forEach((plant)=>{
somme=plant.price*plant.quantity;

 totalValeur+=somme
    })
    console.log(totalValeur)
     plantsValeur.textContent=totalValeur;
 }
 valeurTotal()

