# Portfolio de Laurent BOST URBAN

Portfolio personnel développé avec **Angular 22**, **TypeScript** et **CSS**.
Le site présente mon parcours, mes compétences et mes projets publics GitHub.

Lien de rendu : https://lbosturban.github.io/laurent-portfolio/

Le déploiement est effectué automatiquement sur GitHub Pages après chaque push sur `main`, via le workflow
[Deploy Angular app to GitHub Pages](./.github/workflows/deploy.yml). Dans les paramètres du dépôt, sélectionnez
**Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Aperçu

Le site est organisé autour d'une navigation à trois pages :

| Page   | Route        | Contenu                                                                 |
| ------ | ------------ | ----------------------------------------------------------------------- |
| Accueil | `/`         | Hero avec système solaire animé, parcours détaillé, à propos, projets, contact |
| À propos | `/about`   | Présentation détaillée, compétences et étapes clés                       |
| Portfolio | `/portfolio` | Carrousel de projets, grille de tuiles et modale de détail par projet  |
| CV-cmplet | `/full_CV-DC_LBU_2026.pdf` | mon CV complet (10 pages ...) |

### Fonctionnalités

- **Système solaire animé** : sur la page d'accueil unniquement.
- **Parallaxe d'étoiles** : en fond d'écran de la page d'accueil.
- **Barre de progression du parcours** le « carnet de voyage » trace en surbrillance, lors scroll, les étapes.
- **Thème clair / sombre** : bouton de bascule dans l'en-tête, effectif sur tout le site.
- **Projets GitHub** : les projets publics sont affichés avec leur stack, avec liens directs vers les dépôts.
- **Carrousel et modale** (page Portfolio) : navigation entre les projets et fiche détaillée en popup.
- **Formulaire de contact** : envois en mail-to un email sur le systéme de messagerie du client.
- **Responsive** : mise en page adaptée aux écrans mobiles, tablettes et ordinateurs.

## Stack technique

- [Angular](https://angular.dev) 22 (composants standalone, signals, nouvelles syntaxes de template `@for` / `@if`)
- TypeScript
- CSS (aucun framework CSS : gradients, masques et animations faits main)


## Structure du projet

```
src/app/
├── app.component.*            # Shell : en-tête, navigation, thème, pied de page
├── app.routes.ts              # Routage des trois pages
├── data/
│   └── projects.ts            # Source partagée des projets GitHub (accueil + portfolio)
├── pages/
│   ├── home/                  # Page d'accueil : système solaire, parcours, contact
│   ├── about/                 # Page À propos
│   └── portfolio/             # Page Portfolio : carrousel, tuiles, modale
├── pipes/
│   └── split-marker.pipe.ts   # Met en forme les transitions de société ("qui deviendra")
public/
├── full_CV-DC_LBU_2026.pdf    # CV complet (lié dans l'en-tête)
└── my-linkedin-banner.jpg     # Bannière affichée dans l'en-tête
```

## Auteur

**Laurent BOST URBAN** — Ingénieur logiciel, en spécialisation Edge Computing & Robotique à l'ETNA.

- GitHub : [lbosturban](https://github.com/lbosturban)
- LinkedIn : [laurent-bost-urban](https://www.linkedin.com/in/laurent-bost-urban/)

