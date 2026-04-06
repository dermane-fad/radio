# 📤 Guide - Pousser le projet vers un dépôt (branche dermane-fad)

## Étapes pour partager le projet

### 1️⃣ Ajouter un dépôt distant (remote)

Si vous avez une URL Git des dépôts (GitHub, GitLab, Gitea, etc.) :

```bash
cd /home/dermane/Téléchargements/PE/backend

# Ajouter le dépôt distant
git remote add origin https://votre-serveur.com/votre-utilisateur/backend.git

# Ou avec SSH (si configuré)
git remote add origin git@votre-serveur.com:votre-utilisateur/backend.git
```

### 2️⃣ Créer et pousser sur la branche `dermane-fad`

```bash
# Créer la branche locale
git checkout -b dermane-fad

# Pousser la branche vers le dépôt distant
git push -u origin dermane-fad
```

### 3️⃣ Vérifier que tout est bien synchronisé

```bash
# Afficher l'état des branches
git branch -a

# Afficher le(s) dépôt(s) distant(s)
git remote -v
```

---

## 📥 Pour quelqu'un qui souhaite récupérer le projet

Une fois que le projet est sur le dépôt distant, une autre personne peut le cloner avec :

```bash
# Cloner le repository
git clone https://votre-serveur.com/votre-utilisateur/backend.git

cd backend

# Vérifier les branches disponibles
git branch -a

# Se positionner sur la branche dermane-fad
git checkout dermane-fad

# Installer les dépendances
npm install

# Configurer le .env (copier depuis .env.example et adapter)
cp .env.example .env

# Initialiser la base de données
node ace migration:run

# Lancer le serveur
npm run dev
```

---

## 📋 Résumé des commandes essentielles

| Commande | Utilité |
|----------|---------|
| `git remote add origin <URL>` | Ajouter le dépôt distant |
| `git branch dermane-fad` | Créer une branche locale |
| `git checkout dermane-fad` | Se positionner sur la branche |
| `git push -u origin dermane-fad` | Pousser la branche vers le serveur |
| `git status` | Vérifier l'état du dépôt |
| `git log` | Voir l'historique des commits |

---

## ⚠️ Important

✅ Le projet est déjà initialisé avec Git sur votre machine  
✅ Les fichiers de configuration (`.env`, `.env.example`) sont prêts  
✅ Un `README.md` avec les instructions de setup est inclus  
✅ Le `.gitignore` est configuré pour ignorer les fichiers sensibles

❌ **Ne poussez PAS vers le dépôt sans avoir un compte/accès**

---

## 🔒 Sécurité

⚠️ **Important** :
- Le fichier `.env` contient des secrets (passwords) et **n'est PAS pushé** sur Git (voir `.gitignore`)
- Seul `.env.example` est poussé pour servir de template
- Chaque développeur crée son propre `.env` local en copiant `.env.example`

---

Besoin d'aide ? 💬
