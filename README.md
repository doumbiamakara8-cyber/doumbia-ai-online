# DOUMBIA AI

Prototype web responsive noir et or, avec un serveur Node.js qui appelle Gemini sans exposer la clé API au navigateur.

## Inclus
- Interface responsive téléphone / ordinateur
- Modes Assistant, Chanson, Traduction et Apprentissage
- Choix de langue : français, bambara, wolof, anglais
- Connexion serveur à Gemini via le SDK officiel `@google/genai`
- Historique local dans le navigateur
- Dictée vocale et lecture vocale via les fonctions du navigateur

## Démarrer en local
1. Installe Node.js 20 ou supérieur.
2. Dans ce dossier, exécute `npm install`.
3. Copie `.env.example` vers `.env`.
4. Crée une clé Gemini dans Google AI Studio : https://aistudio.google.com/app/apikey
5. Place la clé dans `.env` à la ligne `GEMINI_API_KEY=...`.
6. Exécute `npm run dev` puis ouvre http://localhost:3000.

## Sécurité
- Ne mets jamais la clé Gemini dans `public/`, dans le code du navigateur ou dans Git.
- Le fichier `.env` est ignoré par Git.
- Configure les variables d'environnement secrètes dans l'hébergeur lors du déploiement.
- Ajoute HTTPS, limitation de débit, validation des entrées et journalisation prudente avant une mise en production.

## À terminer avant une vraie publication
Ce dépôt est un starter fonctionnel, pas encore un service de production complet :
- Comptes utilisateurs et authentification sécurisée
- Historique synchronisé en base de données (l'historique actuel reste dans le navigateur)
- Génération d'images via un fournisseur compatible
- Tests des langues bambara et wolof avec locuteurs compétents
- Protection anti-abus, quotas, sauvegardes, politique de confidentialité et conditions d'utilisation
- Déploiement sur un hébergeur avec domaine et variables secrètes configurées

Le modèle peut être changé avec `GEMINI_MODEL` dans `.env` selon les modèles accessibles au projet Google.
