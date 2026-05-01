// AGS_server.js

const express = require('express');
const app = express();
const session = require('express-session');

app.set('view engine', 'ejs');
app.set('views', './');
app.use(express.json());
app.use(express.static('./'));
app.use(express.urlencoded({extended: true}));
app.use(session({
    secret: 'secret0123',
    resove: false,
    saveUninitialized: true
}))

const pool = require('./db');


app.get('/', (req, res)=>{
    res.status(200).render('inscription');
});

app.post('/', async (req, res)=>{
    try{

        let {nom, mdp} = req.body;

        if(nom === "" || mdp === ""){
            return res.json({
                success: false,
                message: "Veuillez remplir tous les champs"
            });
        }

        request = 'SELECT * FROM users WHERE nom = ? AND motdepasse = ?';
        tab = [nom, mdp];
        const [r] = await pool.query(request, tab);

        console.log('r.length = '+r.length);

        if(r.length > 0){
            req.session.userID = r[0].userID;
            console.log("Connecté !");
            console.log("userID connecter dans la session = "+req.session.userID)
            res.json({success: true});
        }else{
            res.json({success: false, message: 'Utilisateur introuvable !'});
            console.log('Utilisateur introuvable');
        }

    }catch(err){
        console.log(err);
        res.send(err);
    }
});


app.get('/inscription', (req, res)=>{
    res.status(200).render('inscription');
});

app.post('/inscription', async (req, res)=>{
    try{

        let {nom, mdp, tel} = req.body;

        if(nom === "" || mdp === "" || tel === ""){
            return res.json({
                success: false,
                message: "Veuillez remplir tous les champs"
            });
        }


        request = 'SELECT * FROM users WHERE nom = ? AND motdepasse = ?';
        tab = [nom, mdp];
        const [r] = await pool.query(request, tab);

        if(r.length > 0){
            res.json({success: false, message: 'Cet utilisateur existe déjà !'});
            console.log('utilisateur existant !');
        }else{
            request2 = 'INSERT INTO users(nom, telephone, motdepasse) VALUES (?, ?, ?)';
            tab2 = [nom, tel, mdp];

            const [r2] = await pool.query(request2, tab2);
            req.session.userID = r2.insertId;

            console.log("userID inscrit dans la session = "+req.session.userID);
            console.log("Inscrit !");

            res.json({success: true});
        }

    }catch(err){
        console.log(err);
        res.send(err);
    }
})


app.get('/accueil', async (req, res)=>{
    try{

        const userID = req.session.userID;

        const [r] = await pool.query('SELECT * FROM produits WHERE userID = ?', [userID]);
        res.status(200).render('AGS_accueil', {r});

    }catch(err){
        console.log(err);
        res.status(500).send(err.message);
    }
});


app.post('/Produits', async (req, res)=>{
    try{
        let nom = req.body.nom;
        let prix_a = req.body.prix_a;
        let prix_v = req.body.prix_v;
        let quantite = req.body.quantite;
        let benefice = req.body.benefice;
        const userID = req.session.userID;

        const request = 'INSERT INTO produits(nom, prix_a, prix_v, quantite, benefice, userID) VALUES(?, ?, ?, ?, ?, ?)';
        const tab = [nom, prix_a, prix_v, quantite, benefice, userID];

        if(userID !== undefined || userID !== null || userID !== "" || userID !== NAN){
            let r = await pool.query(request, tab);
            res.status(300).redirect('/accueil');
            console.log('Ajout reussie...');
        }

    }catch(err){
        console.log(err);
        res.status(500).send(err);
    }
});


app.put('/modifier/:produitID', async (req, res)=>{
    try{
        let produitID = req.params.produitID;
        let nom = req.body.nom;
        let prix_a = req.body.prix_a;
        let prix_v = req.body.prix_v;
        let quantite = req.body.quantite;
        let benefice = req.body.benefice;
        const userID = req.session.userID;

        const request = 'UPDATE produits SET nom=?, prix_a=?, prix_v=?, quantite=?, benefice=? WHERE produitID = ? AND userID = ?';
        const tab = [nom, prix_a, prix_v, quantite, benefice, produitID, userID];

        let r = await pool.query(request, tab)
        console.log("Modifications reussie...");
        res.status(300).redirect('/accueil');

    }catch(err){
        console.log(err);
        res.status(500).send(err);
    }
});

app.put('/vendu/:produitID', async (req, res)=>{
    try{
        let produitID = req.params.produitID;

        let quantite = req.body.quantite;
        let benefice = req.body.benefice;
        const userID = req.session.userID;

        if(Number(quantite) < 1){
            const r =pool.query('DELETE FROM produits WHERE produitID = ? AND userID = ?', [produitID, userID])
            console.log("Produit finit suppression reussie...");
            return res.status(300).redirect('/');
        }

        const request = 'UPDATE produits SET quantite=?, benefice=? WHERE produitID = ? AND userID = ?';
        const tab = [quantite, benefice, produitID, userID];

        const r = pool.query(request, tab);
        console.log("Vente reussie...");
        res.status(300).redirect('/accueil');

    }catch(err){
        console.log(err);
        res.status(500).send(err);
    }
})

app.delete('/supprimer/:produitID', async (req, res)=>{
    try{
        produitID = req.params.produitID;
        const userID = req.session.userID;
        let r = await pool.query('DELETE FROM produits WHERE produitID = ? AND userID = ?', [produitID, userID]);

        console.log('Suppression reussie...');
        res.status(300).redirect('/accueil');

    }catch(err){

        console.log(err);
        res.status(404).send(err);
    }
})

app.use((req, res)=>{
    res.status(404).send('<h1>Erreur URL invalide !</h1>')
})

app.listen(3333, '0.0.0.0', ()=>{
    console.log('Serveur disponible sur localhost:3333');
});
