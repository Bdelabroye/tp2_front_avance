const express = require('express');
const os = require('os');
const app = express();
const port = 3000;
const ipAddress = os.networkInterfaces().eth0
const bodyParser = require('body-parser'); 

// Route GET pour la racine
app.get('/', (req, res) => {
	res.send('Bonjour — serveur Express actif ! :D');
});

app.use(bodyParser.json()); // décode le body d'une requête 

app.post('/', (req, res) => { 
const donneesDuCorps = req.body; 
console.log(donneesDuCorps); 
res.send('Données reçues et traitées !'); 
}); 

// Mettre le serveur en écoute
app.listen(port, () => {
console.log(`Serveur est en écoute sur ${os.networkInterfaces()['ens33'][0].address}:${port}`);
});

// Gestionnaire d'erreurs global
process.on('uncaughtException', (err) => {
  console.error(`Une erreur non capturée s'est produite : ${err.message}`);
  process.exit(1); // 1 signifie une sortie avec une erreur
});