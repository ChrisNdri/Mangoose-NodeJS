// Connexion à MongoDB via Mongoose
const mongoose = require('mongoose');

module.exports = function connect() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI non défini dans .env');
    return null;
  }

  // Utilisation des options recommandées
  mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connexion à MongoDB établie.'))
    .catch(err => console.error('Erreur de connexion MongoDB :', err));

  return mongoose;
};
