
let plants = [];

async function getPlants() {
    try {
        const response = await fetch("./plants.json")

        if (!response.ok) {
            const problem = await response.json();
            console.log(problem.message)


        }
        let data = await response.json();
        let test = data.plants;
        return test;
    }
    catch {
        throw new Error('Something went wrong');
    }


}

plants = await getPlants();
console.log(plants);



function AfficherPlants(itemToDisplay) {
    const plantCart = document.getElementById('plant-cart');
    plantCart.innerHTML = "";

    itemToDisplay.forEach((plant) => {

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

    })

}
AfficherPlants(plants)


// Partie CRUD===

const plantCherche = document.getElementById('plant-cherche');
const emptyMessage = document.getElementById('empty-message')

// ==> Search plants
plantCherche.addEventListener('input', () => {
    function Search() {
        let filtredPlants = plants.filter((plant) => plant.name.toLowerCase().includes(plantCherche.value.toLowerCase()))

        if (filtredPlants.length > 0) {

            emptyMessage.style.display = 'none';
            AfficherPlants(filtredPlants);
        }
        else {
            emptyMessage.style.display = 'block';
            AfficherPlants(filtredPlants);

        }


    }

    Search()
})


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
selectInputInventaire.addEventListener('change', () => {

    function filtreParCategory() {

        if (selectInputInventaire.value === "Toutes") {
            AfficherPlants(plants);
        }
        else {
            const PlantParCategory = plants.filter((plant) => plant.category === selectInputInventaire.value);

            AfficherPlants(PlantParCategory)

        }


    }
    filtreParCategory()


})

//JavaScript Array sort alphabetical order localeCompare . .tri par A-Z  Z-A
const trierPlantes = document.getElementById('trier-plantes');

trierPlantes.addEventListener('change', () => {

    function triParName() {
        if (trierPlantes.value === "Default") {
            AfficherPlants(plants);
        }
        else if (trierPlantes.value === "A") {
            console.log(trierPlantes.value)
            const triParName = [...plants].sort((a, b) => a.name.localeCompare(b.name, "fr"))
            AfficherPlants(triParName)
        }
        else {
            const triParName = [...plants].sort((a, b) => b.name.localeCompare(a.name, 'fr'))

            AfficherPlants(triParName)
        }

    }


    triParName()
})

//Supprimer d'un cart 
const plantCart = document.getElementById('plant-cart')

plantCart.addEventListener('click', (event) => {
    function SupprimerCart() {

        let deletBtn = event.target.closest('.delete')
        if (deletBtn) {

            let dataId = deletBtn.dataset.id;
            console.log(dataId);
            let deletCart = plants.filter((cart) => cart.id !== dataId);
            plants = deletCart
            AfficherPlants(plants)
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
    function enregistrerModification() {
if(!validateAll())return;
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
        plants.push(cartModifier)
        AfficherPlants(plants)

        newPlantName.value = "";
        newPlantCategorie.value = "";
        newPlantExposition.value = "";
        prixNewPlant.value = "";
        newPlantImg.value = "";
        quantityNewPlant.value = "";
        scientificName.value = "";
        wateringPlant.value = "";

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

    }
    annulerModification()
})


//l'Ajoute d'une plant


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
        input.classList.remove("border-red-500");
        return false;
    }
    else {
        element.classList.add("hidden");
        input.classList.add("border-red-500");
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



let objtPlant = {};

enregistrerPlantBtn.addEventListener('click', () => {


    function AjouterPlant() {
if(! validateAll()) return 

        objtPlant.category = newPlantCategorie.value;
        objtPlant.exposition = newPlantExposition.value;
        objtPlant.id = crypto.randomUUID();
        objtPlant.image = newPlantImg.value;
        objtPlant.name = newPlantName.value;

        objtPlant.price = +prixNewPlant.value;
        objtPlant.quantity = +quantityNewPlant.value;
        objtPlant.scientificName = scientificName.value;
        objtPlant.watering = wateringPlant.value;

        console.log(objtPlant)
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

})

