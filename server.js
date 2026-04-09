const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const etudiantRoutes = require('./routes/etudiantRoutes');

// Charger les variables d'environnement
dotenv.config();

// Connexion à la base de données
connectDB();

const app = express();

// Middleware pour lire les données JSON
app.use(express.json());

// Route d'accueil
app.get('/', (req, res) => {
  res.json({
    message: '🎓 API Gestion des Étudiants',
    version: '1.0.0',
    instructions: {
      create:   'POST   /api/etudiants',
      read_all: 'GET    /api/etudiants',
      read_one: 'GET    /api/etudiants/:id',
      update:   'PUT    /api/etudiants/:id',
      delete:   'DELETE /api/etudiants/:id'
    }
  });
});

// Utiliser les routes
app.use('/api', etudiantRoutes);

// Middleware de gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.url} non trouvée`
  });
});

// Démarrer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
