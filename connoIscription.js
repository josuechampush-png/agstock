
function login(){

    let nom = document.getElementById('username').value;
    let mdp = document.getElementById("password").value;

    if(nom === "" || mdp === ""){
        alert("Veuillez remplire correctement les champs !")
    }

    fetch('/', {
        method: "POST",
        headers: ({'Content-Type': 'application/json'}),
        body: JSON.stringify({nom: nom, mdp: mdp})
    })
    .then(rep => rep.json())
    .then(data => {
        console.log(data)
        if(data.success){
            window.location.href = '/accueil'
        }else{
            alert(data.message);
        }
    })
    .catch(err => console.log(err))
    
}



function Sinscrire(){

    telephone = document.createElement("input");
    telephone.type = "number";
    telephone.id = "telephone";
    telephone.placeholder = "Numéro de téléphone";
    document.getElementById("tel").appendChild(telephone);

    let boutonLogin = document.getElementById("login");
    boutonLogin.style.display = "none";
    let ou = document.getElementById("ou");
    ou.style.display = "none";

    let boutonSinscrire = document.getElementById("Sinscrire");
    boutonSinscrire.style.display = "none";

    let boutonSinscrire2lien = document.createElement("div");
    boutonSinscrire2lien.innerHTML = `
     <a href=""><button onclick= "valider(event)">valider</button></a>`;
    document.getElementById("boutonSinscrire2").appendChild(boutonSinscrire2lien); 

    let boutonRetoure = document.createElement("a");
    boutonRetoure.innerHTML=`
    <a href="/">Retoure↩️</a>`;
    document.getElementById("Retoure").appendChild(boutonRetoure);

    let titre = document.getElementById("titre");
    titre.style.display = "none";
    let titre2 = document.createElement("h2");
    titre2.innerText = "S'inscrire";
    document.getElementById("titres").appendChild(titre2);

    
}


function valider(event){
    event.preventDefault();

    let nom = document.getElementById('username').value;
    let mdp = document.getElementById('password').value;
    let t = document.getElementById('telephone').value;

    if(nom === "" || mdp === "" || t === ""){
        alert("Veuillez remplire correctement les champs !");
        return;
    }

    fetch('/inscription', {
        method: "POST",
        headers: ({'Content-Type': 'application/json'}),
        body: JSON.stringify({nom: nom, mdp: mdp, tel: t})
    })
    .then(rep => rep.json())
    .then(data => {
        console.log(data)
        if(data.success){
            window.location.href = '/accueil';
        }else{
            alert(data.message);
        }
    })
    .catch(err => console.log(err))
    
}

