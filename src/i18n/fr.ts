/** Dictionnaire FR — couche i18n légère (clés stables pour d’autres locales). */

export const fr = {
  brand: 'Hebdo',
  tagline: 'Menus & courses de la semaine',
  onboarding: {
    title: 'Configurez votre semaine',
    country: 'Pays',
    chain: 'Enseigne',
    budget: 'Budget hebdo',
    priceTier: 'Tarif par repas (midi / soir)',
    priceTierHint: 'La semaine et la liste courses ciblent cette fourchette, dans ton budget.',
    store: 'Magasin / Drive',
    postal: 'Code postal',
    postalPrimary: 'Zone de vie (recommandé)',
    postalHint: 'Saisis ton code postal (ou celui près de chez toi) — c’est le moyen principal pour trouver les magasins.',
    cityOptional: 'Ville (optionnel, aide à te repérer)',
    radius: 'Rayon de vie',
    people: 'Portions / foyer',
    peopleHint: 'Nombre de personnes à table — les quantités et la liste courses s’adaptent.',
    peopleCustom: 'Autre nombre',
    cookTime: 'Rapidité en cuisine',
    cookTimeHint: 'Contrainte dure : Express ≤20 min · Normal ≤35 · Posé ≤60.',
    balance: 'Équilibre alimentaire',
    local: 'Circuit court / local',
    includeBreakfast: 'Petit-déjeuner',
    includeSnack: 'Goûter',
    mealsHint: 'Désactivez ce que vous ne voulez pas planifier — la semaine, les courses et le budget s’adaptent.',
    menuTheme: 'Style de menus',
    menuThemeHint: 'Un thème oriente toute la semaine (ex. traditionnel français, couleurs du monde…).',
    cuisines: 'Envies / cuisines (bonus)',
    diets: 'Régimes',
    dietsHint: 'Cumulez plusieurs filtres — la semaine s’adapte.',
    exclusions: 'Je ne mange pas',
    allergens: 'Allergènes',
    pantry: 'J’ai déjà (placard)',
    generate: 'Générer ma semaine',
    next: 'Continuer',
    back: 'Retour',
    geoloc: 'Utiliser ma position (GPS)',
    geolocUnavailable:
      'GPS indisponible ici (souvent bloqué en http://192.168…). Utilise le code postal ci-dessus — ça marche toujours.',
    geolocDenied: 'Position refusée. Pas de souci : indique ton code postal pour continuer.',
    geolocTimeout: 'Le GPS met trop de temps. Utilise plutôt ton code postal.',
    geolocUnavailableApi: 'Ce navigateur ne propose pas la géolocalisation. Utilise le code postal.',
    geolocError: 'Impossible d’obtenir ta position. Saisis ton code postal pour trouver les magasins.',
    geolocLoading: 'Recherche de ta position…',
    geolocOk: 'Position trouvée — magasins mis à jour.',
    km: 'km',
  },
  week: {
    title: 'Ma semaine',
    total: 'Total estimé',
    budget: 'Budget',
    perPerson: '/ pers.',
    swap: 'Échanger',
    shopping: 'Liste courses',
    drive: 'Drive',
    overBudget: 'Au-dessus du budget — swaps auto appliqués',
    underBudget: 'Dans le budget',
  },
  slots: {
    breakfast: 'Petit-déj',
    lunch: 'Midi',
    snack: 'Goûter',
    dinner: 'Soir',
  },
  days: {
    lundi: 'Lundi',
    mardi: 'Mardi',
    mercredi: 'Mercredi',
    jeudi: 'Jeudi',
    vendredi: 'Vendredi',
    samedi: 'Samedi',
    dimanche: 'Dimanche',
  },
  recipe: {
    cookMode: 'Mode cuisine',
    time: 'min',
    localBadge: 'Local',
    ingredients: 'Ingrédients',
    steps: 'Étapes',
    back: 'Semaine',
  },
  cook: {
    prev: 'Précédent',
    next: 'Suivant',
    done: 'Terminé',
    timer: 'Minuteur',
    exit: 'Quitter',
  },
  shopping: {
    title: 'Liste de courses',
    total: 'Total live',
    already: 'Déjà',
    export: 'Exporter CSV',
    share: 'Partager',
    drive: 'Vers le Drive',
    estimate: 'Prix enseigne ±10 %, liste calée budget',
  },
  drive: {
    title: 'Panier Drive',
    open: 'Ouvrir le site Drive',
    copy: 'Copier le panier',
    csv: 'Télécharger CSV',
    note: 'Créneau + paiement = sur le site de l’enseigne. Hebdo prépare et assiste le panier (pas d’API magasin).',
  },
  common: {
    yes: 'Oui',
    no: 'Non',
    reset: 'Recommencer',
  },
} as const

export type Dict = typeof fr

let dict: Dict = fr

export function t(): Dict {
  return dict
}

/** Hook futur multi-langue */
export function setLocale(_code: string) {
  dict = fr
}
