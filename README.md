# Backend Radio - AdonisJS

Backend API pour l'application de gestion de radio construite avec **AdonisJS 6**.

## 📋 Prérequis

- **Node.js** >= 20.x
- **PostgreSQL** 12+ (ou SQLite pour développement)
- **npm** ou **yarn**

## 🚀 Installation

### 1. Cloner le repository

```bash
git clone <repository-url>
cd backend
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer les variables d'environnement

Copier le fichier `.env.example` en `.env` et ajuster les valeurs :

```bash
cp .env.example .env
```

**Variables essentielles à configurer :**

```env
# Server
PORT=3333
HOST=localhost
NODE_ENV=development

# Base de données
DB_CONNECTION=pg          # ou sqlite
DB_HOST=localhost
DB_PORT=5432
DB_USER=votre_user
DB_PASSWORD=votre_password
DB_DATABASE=radio

# Application
APP_KEY=votre_clé_aléatoire (générée automatiquement, laisser comme est)
APP_URL=http://localhost:3333
```

### 4. Initialiser la base de données

```bash
# Exécuter les migrations
node ace migration:run

# Remplir les données de test (optionnel)
node ace db:seed run
```

## 📁 Structure du projet

```
├── app/
│   ├── controllers/       # Contrôleurs API
│   ├── models/           # Modèles de données
│   ├── middleware/       # Middlewares personnalisés
│   ├── validators/       # Validateurs de requêtes
│   ├── transformers/     # Transformation de données
│   └── exceptions/       # Gestion des erreurs
├── config/               # Configuration de l'application
├── database/
│   ├── migrations/       # Migrations de schéma
│   └── seeders/         # Données d'initialisation
├── routes.ts            # Routes API
└── server.ts            # Démarrage du serveur
```

## 🔧 Scripts disponibles

```bash
# Démarrage en développement (avec Hot Module Reload)
npm run dev

# Démarrage production
npm start

# Build du projet
npm run build

# Tests
npm run test

# Linting
npm run lint

# Formatage du code
npm run format

# Vérification des types TypeScript
npm run typecheck
```

## 📚 API Documentation

Les endpoints sont accessibles à `http://localhost:3333`

Principaux modules :
- **Users** - Gestion des utilisateurs
- **Radios** - Gestion des stations de radio
- **Auditeurs** - Gestion des auditeurs
- **Articles** - Gestion des articles
- **Plannings** - Gestion des plannings
- **Statistiques** - Statistiques d'audience

## 🔐 Authentification

L'API utilise un système d'authentification par **JWT tokens** avec `access_tokens`.

Les tokens sont relatifs à des utilisateurs avec des rôles (**admin**, **employe**, **auditeur**, etc.).

## 🗄️ PostgreSQL (Production)

Pour utiliser PostgreSQL en production, ajuster le `.env` :

```env
DB_CONNECTION=pg
DB_HOST=your-db-host
DB_PORT=5432
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_DATABASE=radio
```

Puis exécuter les migrations :

```bash
node ace migration:run --environment=production
```

## 🐛 Troubleshooting

### Erreur de connexion à la base de données

- Vérifier que PostgreSQL/SQLite est en cours d'exécution
- Vérifier les identifiants dans `.env`
- Vérifier que la base de données existe

### Erreur APP_KEY

Si vous voyez une erreur concernant `APP_KEY`, générer une nouvelle clé :

```bash
node ace generate:key
```

### Port déjà utilisé

Si le port 3333 est déjà utilisé, changer la variable `PORT` dans `.env`

## 📝 Contribution

1. Créer une branche feature : `git checkout -b feature/ma-feature`
2. Committer les changements : `git commit -am 'Ajouter une feature'`
3. Pousser la branche : `git push origin feature/ma-feature`
4. Créer une Pull Request

## 📄 Licence

MIT

## 📧 Support

Pour les questions ou problèmes, contacter l'équipe de développement.
