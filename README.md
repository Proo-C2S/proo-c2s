# PRO C2S — Site Web Officiel & Portail Recrutement

Site vitrine et portail carrières bilingue (**FR / EN**) de **PRO C2S** (Recrutement, Travail Temporaire / Intérim, Profils IT & Propreté Professionnelle au Maroc depuis 2017).

**Site en ligne :** https://proo-c2s.github.io/proo-c2s/

---

## Structure du Projet

```text
├── index.html                        # Page d'accueil (présentation, simulateur RH, références, contact)
├── interim.html                      # Pôle Travail Temporaire & Intérim
├── informatique.html                 # Pôle Profils & Solutions IT
├── nettoyage.html                    # Pôle Nettoyage Professionnel & Hygiène Industrielle
├── offres.html                       # Portail des offres d'emploi (recherche & filtres, partout au Maroc)
├── admin.html                        # Tableau de bord RH (candidatures, devis, messages)
├── mentions-legales.html             # Mentions légales
├── politique-confidentialite.html    # Politique de confidentialité (Loi 09-08 / CNDP)
├── 404.html                          # Page d'erreur personnalisée
│
├── offres/                           # Fiches détaillées des 9 postes ouverts (Schema.org JobPosting)
├── articles/                         # Articles et guides pratiques RH / Code du Travail
│
├── assets/
│   ├── css/style.css                 # Feuille de styles principale
│   └── js/
│       ├── script.js                 # Interactions, simulateur RH, modales et formulaires
│       └── cand-db.js                # Moteur de synchronisation candidatures (Firebase + stockage local)
│
├── image/
│   ├── clients/                      # Logos des entreprises et institutions partenaires
│   ├── offers/                       # Visuels des offres d'emploi
│   └── ...                           # Logo, favicon, bannières et visuels principaux
│
├── server/
│   ├── server.js                     # Serveur HTTP local optionnel (Node.js, port 5500)
│   ├── database.json                 # Base JSON utilisée par le serveur local
│   └── Lancer le serveur local.bat   # Lancement rapide du serveur local sous Windows
│
├── firebase.json                     # Configuration Firebase (Firestore & Storage)
├── firestore.rules                   # Règles de sécurité Firestore
├── storage.rules                     # Règles de sécurité Firebase Storage
├── robots.txt & sitemap.xml          # Référencement SEO
└── Ouvrir le site.bat                # Ouverture directe du site dans le navigateur
```

---

## Lancement en Local

- **Ouverture rapide :** double-cliquez sur `Ouvrir le site.bat` (ou ouvrez `index.html`).
- **Avec serveur local (Node.js requis) :** lancez `server/Lancer le serveur local.bat`, puis ouvrez `http://localhost:5500`.

---

## Technologies Utilisées

- **Frontend :** HTML5, CSS3, JavaScript Vanilla, Font Awesome, traduction dynamique FR/EN.
- **Stockage & Candidatures :** Firebase Firestore & Firebase Cloud Storage (`assets/js/cand-db.js`), avec repli local (IndexedDB / LocalStorage).
- **Hébergement :** GitHub Pages (`main`).
