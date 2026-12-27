INTRUSION IA — KIT DE DÉMARRAGE RENDER + GEMINI
================================================

IMPORTANT
---------
Ce ZIP est un squelette fonctionnel de démarrage (interface de chat simple +
backend Node.js + connexion Gemini côté serveur). Ce n'est PAS encore ton
application complète avec panneau administrateur, comptes Gmail, historique
persistant, voix, recherche Web/YouTube, génération d'images ou laboratoire
d'exécution de code. Ces modules doivent être développés et intégrés ensuite.

FICHIERS
--------
server.js          Serveur Express et point d'accès Gemini sécurisé.
package.json       Dépendances et commande de démarrage.
render.yaml        Configuration de déploiement Render.
.env.example       Exemple de variables pour les tests locaux.
.gitignore         Empêche notamment l'envoi du fichier .env.
public/index.html  Interface de chat de démonstration.

DÉPLOIEMENT SUR RENDER (depuis un dépôt Git)
-------------------------------------------
1. Décompresse ce ZIP.
2. Envoie le contenu du dossier dans un nouveau dépôt GitHub.
3. Sur Render, choisis New + > Web Service.
4. Connecte le dépôt GitHub.
5. Runtime : Node.
6. Build Command : npm install
7. Start Command : npm start
8. Dans Environment, ajoute :
   GEMINI_API_KEY = ta vraie clé Gemini
   GEMINI_MODEL = gemini-2.5-flash
9. Enregistre et lance le déploiement.
10. Ouvre l'adresse Render de ton service.

VÉRIFICATION
------------
Ouvre https://TON-SERVICE.onrender.com/api/health
Tu dois obtenir un JSON indiquant ok: true et geminiConfigured: true.

SÉCURITÉ
--------
- Ne mets jamais la vraie clé dans public/index.html ou dans un fichier JavaScript
  envoyé au navigateur.
- Ne téléverse jamais .env sur GitHub.
- Ajoute la clé uniquement dans Render > ton service > Environment.
- Si la clé a été exposée, révoque-la et crée-en une nouvelle.
- Active les protections de compte et limite les accès administrateur.

TEST LOCAL (facultatif)
-----------------------
1. Installe Node.js 20 ou supérieur.
2. Copie .env.example vers .env.
3. Mets la clé dans .env.
4. Dans le dossier du projet : npm install
5. Lance : npm start
6. Ouvre http://localhost:10000

NOTE SUR LES FONCTIONNALITÉS
----------------------------
La clé Gemini n'active pas automatiquement Google Search, YouTube, la synthèse
vocale, la génération d'images ou l'exécution de code. Chaque capacité exige
un modèle ou un service compatible et une intégration dédiée.
