# Portfolio — Nohlan Busson · BUT GEA

Portfolio interactif sur le thème du voyage, en cinq escales, pour le BUT GEA à l'IUT d'Orléans.

## Comment l'utiliser

Ouvre simplement le fichier `index.html` dans un navigateur (Chrome, Firefox, Edge, Safari). Tout est inclus dans le dossier — pas besoin de serveur.

## Toutes les photos sont intégrées

Les 8 photos du prompt sont maintenant intégrées :

| Photo | Contenu | Où elle apparaît |
|---|---|---|
| photo1_enfance.jpg | Photo d'enfance (pull rayé) | Boarding pass de l'accueil (cercle en haut à droite) |
| photo2_grece.jpg | Paysage Grèce | Section "À propos" · onglet "À propos" · onglet "Avenir" de l'accueil |
| photo3_portrait.jpg | Portrait en costume | Section "Voyageur avant tout" |
| photo4_mbti_commandant.jpg | Capture test MBTI | Carte MBTI Commandant |
| photo5_schwartz.jpg | Roue valeurs Schwartz | Carte "Test des valeurs Schwartz" |
| photo6_iut.jpg | À l'IUT devant le panneau Régate | Section "Destination BUT GEA" · onglet "Parcours" |
| photo7_servier.jpg | En combinaison Servier | Intro page Compétences · onglet "Compétences" |
| photo8_geyaweek.jpg | Évacuation stress GEYA Week | Illustration du projet GEYA Week |

Les photos issues du rapport de stage Servier ont aussi été extraites automatiquement et placées dans `assets/stage/`.

## Structure du dossier

```
portfolio-nohlan/
├── index.html
├── style.css
├── main.js
├── README.md
└── assets/
    ├── documents/   (CV, Dossier AFCB, Projet 4L, Rapport de stage)
    ├── images/      (photo1 à photo8 en JPG)
    └── stage/       (annexes du rapport de stage)
```

## Navigation

- **Menu en haut** : clic sur n'importe quelle escale
- **Points latéraux à droite** (≥ tablette) : navigation rapide
- **Flèches du clavier** (← →) : passer d'une escale à la suivante
- **Touches 1 à 6** : aller directement à une escale
- **URL avec ancre** : `index.html#parcours`, `#competences`, etc.

## Mise en ligne

- **GitHub Pages** : crée un repo public, drop le dossier, active Pages
- **Netlify Drop** : glisse-dépose le dossier sur https://app.netlify.com/drop
- **Vercel** : `vercel deploy`

## Détails techniques

- HTML5 + CSS3 + JS vanilla
- Polices Google Fonts : Cormorant Garamond, Outfit, JetBrains Mono
- Compatible Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Responsive (menu burger sur mobile)

---

Bon vol ✈️
