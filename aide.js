function voirPlus1(){
    let container = document.getElementById("ouvre1");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `
        Vous pouvez y voir :
          📦 Le nombre total de produits
          💰 Le bénéfice total
          📊 La quantité totale en stock
          
          💡 Astuce :
          Consultez régulièrement cette section pour suivre l’évolution de votre stock et de 
          vos gains.
        `;
        container.appendChild(p);

        let texteBouton1 = document.getElementById("voirPlus1");
        texteBouton1.innerText = "Fermer le guide";

    } else {
        container.innerHTML="Le tableau de bord vous donne une vue rapide de votre activité.";
        let texteBouton1 = document.getElementById("voirPlus1");
        texteBouton1.innerText = "Ouvrir le guide";
    }
}


function voirPlus2(){
    let container = document.getElementById("ouvre2");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `
        Vous pouvez :

        ✏️ Modifier un produit
        🗑️ Supprimer un produit
        👀 Visualiser les prix et quantités

  💡 Astuce :
  Vérifiez souvent les quantités pour éviter les ruptures de stock.
  `;
        container.appendChild(p);

        let texteBouton1 = document.getElementById("voirPlus2");
        texteBouton1.innerText = "Fermer le guide";

    } else {
        container.innerHTML = "Le tableau des produits vous permet de gérer tous vos articles.";
        let texteBouton1 = document.getElementById("voirPlus2");
        texteBouton1.innerText = "Ouvrir le guide";
    }
}


function voirPlus3(){
    let container = document.getElementById("ouvre3");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `📝 Suivez ces étapes :

Entrez le nom du produit (ex : Ordinateur, téléphone…)
Indiquez le prix d’achat (le coût réel du produit)
Indiquez le prix de vente (le prix auquel vous vendez)
Ajoutez la quantité disponible en stock
Cliquez sur le bouton "Ajouter le produit"

⚠️ Conseils importants :

Ne laissez aucun champ vide
Vérifiez que les prix sont corrects
La quantité doit être un nombre positif

💡 Bon à savoir :

Le bénéfice est calculé automatiquement
Le produit apparaîtra directement dans le tableau
Vous pourrez le modifier ou le supprimer à tout moment

🚀 Astuce :
Ajoutez vos produits dès leur arrivée pour garder un stock toujours à jour.
`;
        container.appendChild(p);

        let texteBouton1 = document.getElementById("voirPlus3");
        texteBouton1.innerText = "Fermer le guide";

    } else {
        container.innerHTML = "L’ajout d’un produit est une étape essentielle pour gérer correctement votre stock";
        let texteBouton1 = document.getElementById("voirPlus3");
        texteBouton1.innerText = "Ouvrir le guide";
    }
}


function voirPlus4(){
    let container = document.getElementById("ouvre4");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `Vous serez informé lorsque :

⚠️ Le stock devient faible
❌ Le stock atteint 0

💡 Exemple :
“Attention : le produit est en rupture de stock.”

💡 Astuce :
Réagissez rapidement pour ne pas perdre de ventes.`;
        container.appendChild(p);

        let texteBouton1 = document.getElementById("voirPlus4");
        texteBouton1.innerText = "Fermer le guide";

    } else {
        container.innerHTML = "Les alertes vous aident à éviter les ruptures de stock.";
        let texteBouton1 = document.getElementById("voirPlus4");
        texteBouton1.innerText = "Ouvrir le guide";
    }
}

function CMTmodifier(){
  let container = document.getElementById("Aidegeneral2C2");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `Pour modifier la quantité d’un produit :

1. Localisez le produit dans le tableau
2. Cliquez sur l’icône ✏️ (modifier)
3. Changez la quantité
4. Validez la modification

⚠️ Conseils importants :
faite de même pour modifier autre chose.

💡 Astuce :
Mettez à jour les quantités après chaque vente ou réapprovisionnement pour garder un stock fiable.

`;
        container.appendChild(p);

    } else {
        container.innerHTML = "Comment modifier les quantités en stock ?";
    }   
}

function CMTajouter(){
  let container = document.getElementById("Aidegeneral2C3");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `Pour ajouter un produit :

Remplissez le formulaire (nom, prix, quantité)
Cliquez sur "Ajouter le produit"

💡 Le produit apparaîtra automatiquement dans le tableau.

⚠️ Vérifiez bien les informations avant de valider.
`;
        container.appendChild(p);

    } else {
        container.innerHTML = "Comment ajouter un nouveau produit ?";
    }   
}

function CMTcalcBenef(){
  let container = document.getElementById("Aidegeneral2C4");

    if(container.children.length === 0){
        let p = document.createElement("p");
        p.innerText = `Le bénéfice d’un produit est calculé automatiquement :

👉 Bénéfice = Prix de vente - Prix d’achat x Quantité

💡 Exemple :

Prix d’achat : 10 000 FCFA
Prix de vente : 15 000 FCFA
Quantité : 1
→ Bénéfice : 5 000 FCFA

✔️ Le résultat est affiché directement dans le tableau.`;
        container.appendChild(p);

    } else {
        container.innerHTML = "Comment calculer le bénéfice d'un produit ?";
    }   
}
