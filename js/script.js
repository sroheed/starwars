const personnages = [ 
{ nom: "Luke Skywalker", espece: "Humain", affiliation: "Jedi" }, 
{ nom: "Darth Vader", espece: "Humain", affiliation: "Sith" }, 
{ nom: "Yoda", espece: "Yoda's species", affiliation: "Jedi" }, 
{ nom: "Obi-Wan Kenobi", espece: "Humain", affiliation: "Jedi" } 
]; 



//Implémenter une fonc on perme ant de filtrer les personnages par affilia on (Jedi, Sith, etc.). 
function filterAffiliation(text) {
    let hasValue = personnages.some((item)=> item > text);

    if(hasValue)
    {
        const filterAff = personnages.filter((item) => item.affiliation == text);
        
        if (filterAff.length > 0) {
            return filterAff
        }
    }
    else {
        throw new Error("nothing found");
    }
}

console.log(filterAffiliation("Sith"));


//Implémenter une fonc on perme ant de trouver un personnage par son nom. 

function recherchNom(nom) {
    let hasValue = personnages.some((item)=> item > nom);
    if (hasValue) {
        return personnages.filter((item) => item.nom == nom)
    } else {
        throw new Error("cette Nome n exist pas ");
    }

}

console.log("the nom rechercher " + recherchNom("Yoda"));


//Implémenter une fonc on perme ant de calculer le nombre total de personnages. 

function calcNombrPerso(arr) {
    if(arr.length > 0) {
        return arr.length
    } else {
        throw new Error("le Tabblo est vide ");
    }
}

console.log("the nombre total the des personnages est " + calcNombrPerso(personnages));

// Implémenter une fonc on perme ant de vérifier si un personnage est présent dans le tableau. 
function hasValue(text){
    return personnages.some((item) => item > text);
}

function init(){
    
   const recherch = parseInt(prompt("1- filtre de personnages par affilaition  (Jedi, Sith, etc.) \n  2- filtre des personnages par son nom \n 3- calculer nomber total des personnage \n 4- vérifier si un personnage est présent dans le tableau \n 0  pour quiter"));
    if (recherch == null || recherch == 0) return;
   switch (recherch) {
    case 1:
        const text = prompt("Ecriver Affiliation pour rechercher");
        let res = [] ; 
        try {
            res = filterAffiliation(text);
            if(res.length > 0 ) {
                let result = "";
                for(let i = 0; i < res.length; i++){
                    result += `Nom : ${res[i].nom} , espece : ${res[i].espece}, affiliation ${res[i].affiliation}\n `;
                }

                alert(result);
            }

        } catch(err) {
            alert(err.message);
        }

    case 2:
        const nom = prompt("Ecriver Nom pour rechercher");
        try {
            let list = recherchNom(nom);
            console.log(list);
            if(list.length > 0 ) {
                let result = "";
                for(let i = 0; i < list.length; i++){
                    result += `Nom : ${list[i].nom} , espece : ${list[i].espece}, affiliation ${list[i].affiliation}\n `;
                }
                alert(result);
            }

        } catch(err) {
            alert(err.message);
        }
    case 3:
        try{
            let total = calcNombrPerso(personnages);
            if(total > 0){
                 alert(`Total personnage star wars est ${total}`)
            }
        }catch{
            alert(err.message);
        }
    case 4:
        try {
            let totalPerso = calcNombrPerso(personnages);
            if(totalPerso>0){
                alert(`Total personnage start wars est : ${totalPerso}`)
            }
        }catch{
            alert(err.message);
        }
        default:
            alert("not valid number enter 0 to exit");
    
   }
init(); 


    
}

console.log("verify le personne exist " + hasValue("Yoda"));
init();