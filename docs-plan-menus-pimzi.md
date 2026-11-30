# Plan produit — Hebdo (Menus de la semaine)

App PWA mobile-first FR, inspirée du **parcours** budget + enseigne → semaine → liste rayons → Drive (esprit Pimzi), **marque & UI originales** (Hebdo). Pas de paywall, pas de clone.

## Promesse

En ~2 minutes : choisir pays / enseigne / budget / prefs → générer 1 semaine complète (7 PDJ + 14 menus + 7 goûters) → cuisiner plein écran → liste chiffrée par rayon → export Drive / CSV.

## Couverture repas (semaine)

| Slot | Quantité |
|------|----------|
| Petit-déjeuner | 7 |
| Déjeuner | 7 |
| Goûter | 7 |
| Dîner | 7 |

## Paramètres setup

- **Pays / région** (universel) → enseignes locales, devise, unités
- Budget hebdo (contrainte dure ; swap auto si dépassement)
- **Tarif par repas** (midi/soir) : 5–7 € · 7–9 € · plus de 9 € — oriente la génération
- **Liste courses en conditionnements magasin** : agrégation semaine puis arrondi à des packs entiers (boîte 6 œufs, brique 1 L, paquet 500 g…) — prix = packs × enseigne (±10 %), pas un prorata de portion ; budget recalé sur ce total packs
- Recettes seed FR **nommées, maison, étape par étape** (pas de stubs génériques) — goûters faits maison
- **Zéro alimentaire industriel** dans le catalogue / packs (pas de plats préparés, biscuits emballés, nuggets, surgelés « repas », sauces prêtes type pad thaï…) — produits bruts ou peu transformés seulement
- Enseigne Drive + rayon de vie (CP ou géoloc + km)
- Équilibre alimentaire, circuit court / local
- **Rapidité cuisine** (contrainte dure) : Express ≤20 · Normal ≤35 · Posé ≤60 — la génération ne propose que des recettes dans le plafond
- **Portions / foyer** clairement réglable — quantités recettes + packs courses mis à l’échelle
- **Style de menus / thèmes** : mixte, traditionnel français, couleurs du monde (rotation cuisine selon n° de semaine ISO), méditerranéen, Asie, cocooning, léger & healthy, express, familial
- Régimes (végétarien, végétalien, pescetarien, sans gluten, sans lactose, sans porc, halal, sans arachide / fruits à coque, pauvre en glucides, riche en protéines) — contraintes dures
- Envies / cuisines / exclusions (« je ne mange pas ») / allergènes
- Placard « j’ai déjà »

## Écrans

1. Onboarding — pays → enseigne → budget → prefs → générer  
2. Semaine — grille jour × repas, coût/pers, total vs budget, swap  
3. Fiche + mode cuisine plein écran (étapes, timers, prev/next)  
4. Liste courses — rayons ordre magasin, prix estimés ±10 %, « déjà »  
5. Drive — panier structuré + **mode assisté** (recherche article dans l’enseigne) ; **créneau (jour/heure) et paiement uniquement sur le site / l’app de l’enseigne** (pas d’API magasin / pas d’injection panier réelle)  

## Roadmap France → monde

### Phase 1 — France d’abord (livré)

- Catalogue recettes seed FR maison (~50+, dont couverture Express ≤20 min)
- Enseignes FR : Leclerc, Carrefour, Intermarché, Auchan, Casino, Lidl, Aldi, Biocoop…
- Magasins / Drive dans un **rayon de vie national** (CP ou géoloc) — tous départements ; DOM via stubs CP si simple
- Prix mock par enseigne (multiplicateurs documentés), devise EUR
- UI 100 % français

### Phase 2 — Architecture universelle (livré en socle)

Modèle métier **par pays**, jamais France-only hardcodé :

```
Country → StoreChain[] → currency / aisleOrder / driveUrl
       → RecipePack → recipes adaptées
       → unitSystem (metric…) + locale format
```

- Sélecteur pays dès le setup
- Stubs démonstratifs : **BE** (EUR) et **CH** (CHF) avec 1–2 enseignes + mini pack recettes
- Couche i18n légère (`t()` + dictionnaire FR) prête à étendre

### Phase 3 — Expansion (hors scope immédiat)

- Packs recettes & prix réels / partenariats Drive par pays
- US / UK (USD/GBP, unités mixtes, enseignes locales)
- UI multilingue complète
- Géoloc magasin réelle (API enseignes) quand disponible

## Stack

Vite + React + TypeScript + CSS variables, PWA installable, `localStorage`, pas de backend obligatoire.

## Autonome — sans Netlify (ni Vercel / Render / Firebase Hosting…)

- **Aucun hébergeur SaaS requis** au quotidien : pas de `netlify.toml`, pas d’adapter cloud, pas de compte cloud.
- Livrable = **site statique / PWA 100 % local** : `npm run build` → dossier `dist/` ; servir via `npm run preview`, un serveur perso, ou ouvrir le build en local.
- Données en **localStorage** (IndexedDB possible plus tard) ; zéro backend obligatoire.
- Installable téléphone (Add to Home Screen) pour usage hors ligne après premier chargement (service worker).
- Le dossier `dist/` se copie n’importe où — serveur maison, NAS, clé USB servie en local — **jamais un SaaS imposé**.

## Limites assumées

- Prix estimés mock (±10 %), pas d’API magasin réelle
- Drive = deep links + consignes + CSV / share, panier « équivalent Drive »
- Pas de compte / paywall
- Pas de sync cloud (volontairement autonome)
