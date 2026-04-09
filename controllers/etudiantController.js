const Etudiant = require('../models/Etudiant');

// 1. CREATE - Ajouter un étudiant
exports.ajouterEtudiant = async (req, res) => {
  try {
    const etudiant = new Etudiant(req.body);
    await etudiant.save();

    res.status(201).json({
      success: true,
      message: 'Étudiant ajouté avec succès',
      data: etudiant
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 2. READ - Lister tous les étudiants
exports.listerEtudiants = async (req, res) => {
  try {
    const etudiants = await Etudiant.find().sort({ dateInscription: -1 });

    res.json({
      success: true,
      count: etudiants.length,
      data: etudiants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 3. READ - Afficher un étudiant par ID
exports.afficherEtudiant = async (req, res) => {
  try {
    const etudiant = await Etudiant.findById(req.params.id);

    if (!etudiant) {
      return res.status(404).json({
        success: false,
        message: 'Étudiant non trouvé'
      });
    }

    res.json({
      success: true,
      data: etudiant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// 4. UPDATE - Modifier un étudiant
exports.modifierEtudiant = async (req, res) => {
  try {
    const etudiant = await Etudiant.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,           // Retourne l'étudiant modifié
        runValidators: true  // Vérifie les règles de validation
      }
    );

    if (!etudiant) {
      return res.status(404).json({
        success: false,
        message: 'Étudiant non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Étudiant modifié avec succès',
      data: etudiant
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// 5. DELETE - Supprimer un étudiant
exports.supprimerEtudiant = async (req, res) => {
  try {
    const etudiant = await Etudiant.findByIdAndDelete(req.params.id);

    if (!etudiant) {
      return res.status(404).json({
        success: false,
        message: 'Étudiant non trouvé'
      });
    }

    res.json({
      success: true,
      message: 'Étudiant supprimé avec succès'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
