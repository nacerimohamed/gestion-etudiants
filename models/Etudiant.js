const mongoose = require('mongoose');

const etudiantSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: [true, 'Le nom est obligatoire'],
    trim: true
  },
  prenom: {
    type: String,
    required: [true, 'Le prénom est obligatoire'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'L\'email est obligatoire'],
    unique: true,
    lowercase: true
  },
  age: {
    type: Number,
    min: [16, 'Âge minimum 16 ans'],
    max: [100, 'Âge maximum 100 ans']
  },
  filiere: {
    type: String,
    enum: ['Informatique', 'Mathématiques', 'Physique', 'Biologie'],
    default: 'Informatique'
  },
  dateInscription: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Etudiant', etudiantSchema);
