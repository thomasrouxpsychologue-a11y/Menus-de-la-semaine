# Hebdo — Menus de la semaine

Appli **PWA** (GitHub Pages) + shell Capacitor optionnel : menus semaine (28 slots), régimes, thèmes, packs courses, CP/magasins, liste agrégée, Drive assisté, recettes maison, rapidité & portions.

Données en `localStorage`. Prix mock par enseigne. Pas de backend obligatoire. Pas de Netlify / Vercel.

**URL HTTPS (iPhone, sans Mac) :**  
https://thomasrouxpsychologue-a11y.github.io/Menus-de-la-semaine/

---

## Installer sur iPhone (Safari → écran d’accueil)

1. Ouvre https://thomasrouxpsychologue-a11y.github.io/Menus-de-la-semaine/ dans **Safari**
2. Tape **Partager** → **Sur l’écran d’accueil** → **Ajouter**
3. Lance **Hebdo** depuis l’icône (plein écran, hors ligne via le service worker)

Deploy Pages : branche `gh-pages` (contenu de `dist/`) + workflow Actions  
(`vite.config.ts` → `base: '/Menus-de-la-semaine/'`).

**Activer Pages une fois** (Safari iPhone, compte GitHub) :  
https://github.com/thomasrouxpsychologue-a11y/Menus-de-la-semaine/settings/pages  
→ Source **Deploy from a branch** → branche **`gh-pages`** / dossier **`/`** → Save  
(ou Source **GitHub Actions**). Puis rouvre l’URL ci-dessus.

---

## Installer en natif iOS (optionnel — Mac + Xcode)

### Prérequis

| Besoin | Détail |
|--------|--------|
| **Mac** | Obligatoire pour Xcode (pas Windows / Linux pour le build iOS) |
| **Xcode** | Depuis le Mac App Store (version récente, avec simulateurs iOS) |
| **Compte Apple** | Apple ID gratuit suffit pour installer **sur ton** iPhone via câble. Compte **Apple Developer** payant (~99 $/an) requis pour **TestFlight** et App Store public |
| **Node.js 20+** | [nodejs.org](https://nodejs.org) — vérifier avec `node -v` |
| **iPhone + câble USB** | Pour le mode « Run » direct depuis Xcode |
| **Trust / développeur** | Réglages iPhone → Général → VPN et gestion de l’appareil → faire confiance au certificat une fois |

### Étapes (câble → app sur l’iPhone)

Ouvre le **Terminal** sur le Mac :

```bash
# 1. Récupérer le projet
git clone https://github.com/thomasrouxpsychologue-a11y/Menus-de-la-semaine.git
cd Menus-de-la-semaine

# 2. Dépendances npm (Capacitor inclus)
npm install

# 3. Vérifier le build web (dossier dist/ déjà fourni)
npm run build

# 4. Copier le web dans le projet iOS Capacitor
npx cap sync ios

# 5. Ouvrir Xcode
npx cap open ios
```

Dans **Xcode** :

1. Dans la barre du haut, choisis la cible **App** et ton **iPhone** branché (pas un simulateur si tu veux l’installer sur l’appareil).
2. Onglet projet **App** → **Signing & Capabilities** :
   - coche **Automatically manage signing**
   - **Team** : ton Apple ID (ajoute-le via Xcode → Settings → Accounts si besoin)
   - laisse le Bundle ID `app.hebdo.menus` (ou change-le en `com.tonnom.hebdo` si Xcode se plaint d’unicité)
3. Clique **Run** (▶) — Xcode compile, installe et lance **Hebdo** sur l’iPhone.
4. Si l’iPhone refuse de lancer : **Réglages → Général → VPN et gestion de l’appareil** → fais confiance au développeur, puis relance.

Raccourci après le premier clone :

```bash
cd Menus-de-la-semaine
npm run ios
```

(`ios` = `build` + `cap sync` + ouverture Xcode.)

### Option TestFlight (partage à d’autres iPhone)

1. Compte **Apple Developer Program** payant.
2. Dans Xcode : menu **Product → Archive**.
3. Organizer → **Distribute App** → **TestFlight / App Store Connect**.
4. Sur [appstoreconnect.apple.com](https://appstoreconnect.apple.com) : ajoute des testeurs internes/externes.
5. Sur l’iPhone : app **TestFlight** → installer Hebdo.

### Limites App Store / signatures

- **Sans compte Developer payant** : tu peux installer Hebdo **sur ton** iPhone via Xcode (profil de développement, durée limitée ~7 jours puis il faut re-signer / re-Run).
- **TestFlight** et **App Store public** : compte Developer payant obligatoire.
- Ce dépôt **ne publie pas** automatiquement sur l’App Store : c’est un shell Capacitor à builder chez toi.
- Pas d’API panier / paiement enseigne : le Drive ouvre le site de l’enseigne (créneau + paiement là-bas).

---

## Fonctionnalités (PWA complète dans `dist/`)

1. **Setup** : pays → enseigne → budget → régimes / thèmes / rapidité / portions → générer  
2. **Semaine** : 7 PDJ + 7 midi + 7 goûters + 7 soir (28 slots), coût vs budget, swap  
3. **Fiche + mode cuisine** plein écran (timers)  
4. **Liste courses** : agrégation, conditionnements magasin, rayons, « déjà », total ±10 %  
5. **Drive assisté** : recherche article / deep links + CSV / partage (pas d’API magasin)  
6. **Régimes** multi-sélection (contrainte dure), **thèmes** de menus, **packs**, **CP / magasins** (ex. 30210, pas de fallback Paris silencieux)  
7. **Recettes maison** uniquement (pas d’industriel), prefs **rapidité** (Express / Normal / Posé) et **portions**

## PWA / aperçu web (sans Xcode)

```bash
npm install
npm run build
npm run preview
```

Ouvre l’URL affichée (souvent `http://127.0.0.1:4173`). Sur un téléphone (même Wi‑Fi), tu peux aussi « Ajouter à l’écran d’accueil » — mais la cible produit est l’**app native iOS** ci-dessus.

## Structure

```
hebdo-menus/
├── dist/                 # Build PWA complet (webDir Capacitor) — à ne pas supprimer
├── ios/                  # Projet Xcode généré par Capacitor
├── src/                  # Sources TS partielles (référence métier)
├── capacitor.config.json # appId app.hebdo.menus, webDir dist
├── package.json
└── README.md
```

## Sur le Mac (première ouverture Xcode)

Si Xcode se plaint de pods / dépendances natives :

```bash
cd ios/App
pod install   # nécessite CocoaPods : sudo gem install cocoapods
cd ../..
npx cap open ios
```

Ouvre bien le workspace / le projet **App** généré (pas un dossier vide).

## Commandes utiles

| Commande | Effet |
|----------|--------|
| `npm install` | Installe Capacitor |
| `npm run build` | Vérifie que `dist/` est prêt |
| `npx cap sync ios` | Recopie `dist/` → projet iOS |
| `npx cap open ios` | Ouvre Xcode |
| `npm run ios` | sync + open |

## Si `gh repo create` / clone échoue

Crée un dépôt **vide** sur GitHub (sans README) nommé `hebdo-menus` sous ton compte, puis :

```bash
git remote add origin https://github.com/TON_COMPTE/hebdo-menus.git
git push -u origin main
```

## Marque

**Hebdo** — parcours budget + enseigne, UI et textes originaux.
