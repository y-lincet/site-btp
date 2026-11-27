# 🏗️ ConstrukBuild - Site Vitrine BTP & Construction

Site vitrine moderne et responsive dédié au secteur de la construction et du BTP, développé avec **React** et **Vite**.

## ✨ Fonctionnalités

- **Navigation & en-tête** : barre de navigation fixe avec défilement fluide vers chaque section.
- **Carrousel héroïque** : diaporama plein écran à défilement automatique mettant en avant les chantiers, avec navigation manuelle et appels à l'action.
- **Partenaires** : bandeau défilant (*marquee*) présentant les partenaires et collaborateurs.
- **Présentation & chiffres clés** : section « À propos » illustrée et mise en valeur des indicateurs clés de l'entreprise.
- **Réalisations** : galerie dédiée aux projets menés à bien.
- **Blog & actualités** : grille d'articles catégorisés (Innovation, Durabilité, Conseils, Gestion) avec fenêtre modale de lecture complète.
- **FAQ interactive** : accordéon animé pour répondre aux questions fréquentes.
- **Formulaire de contact** : validation des champs et écran de confirmation personnalisé après envoi.
- **Composants réutilisables** : boutons animés (`CustomButton`) et en-têtes de sections harmonisés (`SectionHeader`, `HeadContainer`).

## 🗂️ Structure du projet

```
construkbuild/
├── public/
│   └── logo.png
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Installation et exécution en local

1. **Cloner le dépôt** :
   ```bash
   git clone [https://github.com/y-lincet/site-btp](https://github.com/y-lincet/site-btp.git)
   cd construkbuild-website
   ```
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
4. **Générer la version de production** :
   ```bash
   npm run build
   ```

## 🛠️ Technologies utilisées

- **React**
- **Vite**
- **JavaScript (JSX) / CSS3 / HTML5**
- **ESLint**