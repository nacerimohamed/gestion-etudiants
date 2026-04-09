# 🎓 Gestion des Étudiants — API REST (Express + MongoDB)

Application CRUD complète avec architecture MVC.

## 📁 Structure du projet

```
gestion-etudiants/
├── config/
│   └── db.js                    # Connexion MongoDB
├── controllers/
│   └── etudiantController.js    # Logique métier (CRUD)
├── models/
│   └── Etudiant.js              # Schéma Mongoose
├── routes/
│   └── etudiantRoutes.js        # Définition des routes
├── .env                         # Variables d'environnement
├── .gitignore
├── package.json
└── server.js                    # Point d'entrée
```

## 🚀 Installation & Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer MongoDB (dans un autre terminal)
mongod

# 3. Lancer le serveur en mode développement
npm run dev

# Ou en production
npm start
```

Le serveur démarre sur : http://localhost:3000

## 📡 API Endpoints

### Créer un étudiant
```http
POST /api/etudiants
Content-Type: application/json

{
  "nom": "Alaoui",
  "prenom": "Youssef",
  "email": "youssef.alaoui@example.com",
  "age": 20,
  "filiere": "Informatique"
}
```

### Lister tous les étudiants
```http
GET /api/etudiants
```

### Afficher un étudiant
```http
GET /api/etudiants/:id
```

### Modifier un étudiant
```http
PUT /api/etudiants/:id
Content-Type: application/json

{
  "age": 21,
  "filiere": "Mathématiques"
}
```

### Supprimer un étudiant
```http
DELETE /api/etudiants/:id
```

## 📋 Modèle Étudiant

| Champ           | Type    | Requis | Règles                                              |
|-----------------|---------|--------|-----------------------------------------------------|
| nom             | String  | ✅     | Obligatoire                                         |
| prenom          | String  | ✅     | Obligatoire                                         |
| email           | String  | ✅     | Unique, converti en minuscules                      |
| age             | Number  | ❌     | Entre 16 et 100                                     |
| filiere         | String  | ❌     | Informatique / Mathématiques / Physique / Biologie  |
| dateInscription | Date    | ❌     | Automatique (Date.now)                              |

## 🔧 Variables d'environnement (.env)

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017
DB_NAME=ecole
```
