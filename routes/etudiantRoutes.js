const express = require('express');
const router = express.Router();
const etudiantController = require('../controllers/etudiantController');

// Routes CRUD
router.post('/etudiants', etudiantController.ajouterEtudiant);       // Create
router.get('/etudiants', etudiantController.listerEtudiants);         // Read all
router.get('/etudiants/:id', etudiantController.afficherEtudiant);    // Read one
router.put('/etudiants/:id', etudiantController.modifierEtudiant);    // Update
router.delete('/etudiants/:id', etudiantController.supprimerEtudiant);// Delete

module.exports = router;
