

/* =========================
   AJOUT PRODUIT
========================= */
function AjouterProduit() {
    let nomDuProduit = document.getElementById("nomDuProduit").value.trim();
    let PrixDeVente = Number(document.getElementById("PrixDeVente").value);
    let PrixDachat = Number(document.getElementById("PrixDachat").value);
    let Quantite = Number(document.getElementById("Quantite").value);

    if (nomDuProduit === "" || PrixDeVente <= 0 || PrixDachat < 0 || Quantite <= 0) {
        alert("Veuillez remplir correctement tous les champs !");
        return;
    }

    let benef = (PrixDeVente - PrixDachat) * Quantite;

    let tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${nomDuProduit}</td>
        <td>${PrixDachat}</td>
        <td>${PrixDeVente}</td>
        <td>${Quantite}</td>
        <td>${benef}</td>
        <td>
            <button id="BoutonModifier" onclick="modifierProduit(this)">✏️</button>
            <button id="BoutonVendre" onclick="produitVendu(this)">🛒</button>
            <button id="BoutonSupprimer" onclick="supprimerLigne(this)">🗑️</button>
        </td>
    `;

    document.getElementById("monTableau").appendChild(tr);

    fetch('/Produits', {
        method: 'POST',
        headers: ({'Content-Type': 'application/json'}),
        body: JSON.stringify({
            nom: nomDuProduit, prix_a: PrixDachat, 
            prix_v: PrixDeVente, quantite: Quantite, benefice: benef
        })
    })

    viderFormulaire();

    setTimeout(()=>{
        location.reload();
    }, 100)
}


/* =========================
   SUPPRESSION PRODUIT
========================= */
function supprimerLigne(btn, produitID) {
    let tr = btn.closest("tr");
    let tds = tr.getElementsByTagName("td");

    let quantite = Number(tds[3].innerText);
    let benef = Number(tds[4].innerText);

    let valider = confirm("Voulez-vous vraiment SUPPRIMER l'objet "+tds[0].innerText.toUpperCase());
    if(!valider){
        return;
    }

    tr.remove();

    fetch('/supprimer/'+produitID, {method: 'DELETE'});

    setTimeout(()=>{
        location.reload();
    }, 100)
}

/* =========================
   PRODUIT VENDU (SIMPLE)
========================= */
function produitVendu(btn, produitID) {
    let tr = btn.closest("tr");
    let tds = tr.getElementsByTagName("td");

    let p_a = Number(tds[1].innerText);
    let p_v = Number(tds[2].innerText);
    let quantite = Number(tds[3].innerText);
    let benef = Number(tds[4].innerText);

    if (quantite > 0) {
        tds[3].innerText = quantite - 1;
        tds[4].innerText = (p_v - p_a) * tds[3].innerText;

        fetch('/vendu/'+produitID, {
            method: 'PUT',
            headers: ({'Content-Type': 'application/json'}),
            body: JSON.stringify({
                quantite: tds[3].innerText,
                benefice: tds[4].innerText
            })
        });

    } else {
        tr.remove();

        fetch('/vendu/'+produitID, {
            method: 'PUT',
            headers: ({'Content-Type': 'application/json'}),
            body: JSON.stringify({
                quantite: tds[3].innerText,
                benefice: tds[4].innerText
            })
        });

        setTimeout(()=>{
            location.reload();
        }, 100)

    }

    setTimeout(()=>{
        location.reload();
    }, 100)

}

/* =========================
   MODIFIER PRODUIT (PROMPT)
========================= */
function modifierProduit(btn, produitID) {
    let tr = btn.closest("tr");
    let tds = tr.getElementsByTagName("td");

    let ancienNom = tds[0].innerText;
    let ancienPA = Number(tds[1].innerText);
    let ancienPV = Number(tds[2].innerText);
    let ancienneQte = Number(tds[3].innerText);
    let ancienBenef = Number(tds[4].innerText);

    let nouveauNom = prompt("Nom du produit : ", ancienNom);
    let nouveauPA = Number(prompt("Prix d'achat : ", ancienPA));
    let nouveauPV = Number(prompt("Prix de vente : ", ancienPV));
    let nouvelleQte = Number(prompt("Quantité : ", ancienneQte));

    if (
        nouveauNom === null ||
        isNaN(nouveauPA) ||
        isNaN(nouveauPV) ||
        isNaN(nouvelleQte)
    ) {
        alert("Modification annulée !");
        return;
    }

    let nouveauBenef = (nouveauPV - nouveauPA) * nouvelleQte;

    tds[0].innerText = nouveauNom;
    tds[1].innerText = nouveauPA;
    tds[2].innerText = nouveauPV;
    tds[3].innerText = nouvelleQte;
    tds[4].innerText = nouveauBenef;

    fetch('/modifier/'+produitID, {
        method: 'PUT',
        headers: ({'Content-Type': 'application/json'}),
        body: JSON.stringify({
            nom: nouveauNom, prix_a: nouveauPA, prix_v: nouveauPV, 
            quantite: nouvelleQte, benefice: nouveauBenef 
        })
    })

    setTimeout(()=>{
        location.reload();
    }, 100)
}


/* =========================
   VIDER FORMULAIRE
========================= */
function viderFormulaire() {
    document.getElementById("nomDuProduit").value = "";
    document.getElementById("PrixDeVente").value = "";
    document.getElementById("PrixDachat").value = "";
    document.getElementById("Quantite").value = "";
}

/* =========================
   RECHERCHE
========================= */
function rechercherProduit() {
    let input = document.getElementById("recherche").value.toLowerCase();
    let lignes = document.querySelectorAll("#monTableau tr");

    lignes.forEach(ligne => {
        let nomProduit = ligne.getElementsByTagName("td")[0];

        if (nomProduit) {
            let texte = nomProduit.innerText.toLowerCase();

            if (texte.includes(input)) {
                ligne.style.display = "";
            } else {
                ligne.style.display = "none";
            }
        }
    });
}

/* =========================
   OPEN / CLOSE DETAILS
========================= */
window.addEventListener("DOMContentLoaded", function () {
    let details = document.getElementById("nn0");
    let toggleBtn = document.getElementById("toggleBtn");

    details.addEventListener("toggle", function () {
        toggleBtn.innerText = details.open ? "CLOSE ❌" : "OPEN ➕";
    });
});









