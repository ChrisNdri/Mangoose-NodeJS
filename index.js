// Point d'entrée minimal pour initialiser la connexion à MongoDB
require('dotenv').config();

const connect = require('./db/connection');
connect();

console.log('Application démarrée. Importez les fonctions depuis controllers/personController.js pour les utiliser.');
