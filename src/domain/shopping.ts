import { packForCanonical, packsNeeded, type StorePack } from '../data/packs'
import { recipeById } from '../data/recipes'
import { chainById } from '../data/stores'
import type { PlannedMeal, ShoppingItem, UserPrefs, WeekPlan } from './types'

function mealRecipeIds(m: PlannedMeal): string[] {
  const c = m.courses
  if (c && typeof c === 'object') {
    const ids = (['entree', 'plat', 'fromage', 'dessert'] as const)
      .map((role) => c[role])
      .filter((id): id is string => !!id)
    if (ids.length) return ids
  }
  return m.recipeId ? [m.recipeId] : []
}

const NAME_ALIASES: Record<string, string> = {
  oeuf: 'oeufs',
  oeufs: 'oeufs',
  'lait demi-ecreme': 'lait',
  'lait entier': 'lait',
  lait: 'lait',
  beurre: 'beurre',
  'beurre doux': 'beurre',
  oignon: 'oignons',
  oignons: 'oignons',
  carotte: 'carottes',
  carottes: 'carottes',
  tomate: 'tomates',
  tomates: 'tomates',
  pomme: 'pommes',
  pommes: 'pommes',
  'pomme de terre': 'pommes de terre',
  'pommes de terre': 'pommes de terre',
  riz: 'riz',
  'riz basmati': 'riz',
  'riz arborio': 'riz',
  pates: 'pates',
  yaourt: 'yaourt',
  'yaourt nature': 'yaourt',
  'yaourt grec': 'yaourt',
  emmental: 'fromage rape',
  'emmental rape': 'fromage rape',
  'fromage rape': 'fromage rape',
  mozzarella: 'mozzarella',
  parmesan: 'parmesan',
  'huile dolive': 'huile dolive',
  'huile d olive': 'huile dolive',
  banane: 'bananes',
  bananes: 'bananes',
  citron: 'citrons',
  citrons: 'citrons',
  poivron: 'poivrons',
  poivrons: 'poivrons',
  salade: 'salade',
  'salade verte': 'salade',
  avocat: 'avocats',
  avocats: 'avocats',
  courgette: 'courgettes',
  aubergine: 'aubergines',
  'boeuf hache': 'boeuf hache',
  'bœuf hache': 'boeuf hache',
  'bœuf a mijoter': 'boeuf a mijoter',
  'boeuf a mijoter': 'boeuf a mijoter',
  'paves de saumon': 'paves de saumon',
  'flocons davoine': 'flocons d avoine',
  'flocons d avoine': 'flocons d avoine',
  'pois chiches secs': 'pois chiches',
  'pois chiches secs cuits': 'pois chiches',
  'haricots rouges secs': 'haricots rouges',
  'haricots rouges secs cuits': 'haricots rouges',
  'mais en grains': 'mais',
  'mais en grains conserve nature': 'mais',
  'thon au naturel': 'thon naturel',
  'thon au naturel boite': 'thon naturel',
  'bouillon de legumes': 'bouillon legumes',
  'bouillon de legumes fait maison ou cubes': 'bouillon legumes',
  'chapelure maison': 'pain de campagne',
  'chapelure maison pain rape': 'pain de campagne',
  'curry epices melangees': 'epices curry',
  'tahin puree de sesame': 'tahin',
  'creme liquide': 'creme liquide',
  'buche de chevre': 'buche de chevre',
  'pain de campagne': 'pain de campagne',
  'vin rouge': 'vin rouge',
  'vin rouge cuisine': 'vin rouge',
  pot: 'yaourt',
  pots: 'yaourt',
}

export function stripAccents(s: string) {
  return s
    .replace(/œ/gi, 'oe')
    .replace(/æ/gi, 'ae')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
}

export function normalizeName(name: string): string {
  let n = stripAccents(name).toLowerCase().trim()
  n = n.replace(/\([^)]*\)/g, ' ')
  n = n.replace(/['’]/g, ' ').replace(/\s+/g, ' ').trim()
  if (NAME_ALIASES[n]) return NAME_ALIASES[n]
  if (n.endsWith('s') && NAME_ALIASES[n.slice(0, -1)]) return NAME_ALIASES[n.slice(0, -1)]
  if (n.endsWith('x') && NAME_ALIASES[n.slice(0, -1)]) return NAME_ALIASES[n.slice(0, -1)]
  return n
}

type UnitFamily = 'mass' | 'volume' | 'count' | 'other'

function normalizeUnit(unit: string): { family: UnitFamily; factorToBase: number; display: string } {
  const u = stripAccents(unit).toLowerCase().replace(/\s+/g, '').replace(/\.$/, '')
  if (u === 'kg') return { family: 'mass', factorToBase: 1000, display: 'g' }
  if (u === 'g' || u === 'gr' || u === 'gramme' || u === 'grammes')
    return { family: 'mass', factorToBase: 1, display: 'g' }
  if (u === 'l' || u === 'litre' || u === 'litres') return { family: 'volume', factorToBase: 1000, display: 'ml' }
  if (u === 'cl') return { family: 'volume', factorToBase: 10, display: 'ml' }
  if (u === 'ml') return { family: 'volume', factorToBase: 1, display: 'ml' }
  if (u === 'pce' || u === 'pc' || u === 'pcs' || u === 'piece' || u === 'pieces' || u === 'u')
    return { family: 'count', factorToBase: 1, display: 'pce' }
  if (u === 'tr' || u === 'tranche' || u === 'tranches') return { family: 'count', factorToBase: 1, display: 'tr.' }
  if (u === 'cas' || u === 'càs' || u === 'c.a.s') return { family: 'volume', factorToBase: 15, display: 'ml' } // ~1 càs huile
  if (u === 'cac' || u === 'càc') return { family: 'volume', factorToBase: 5, display: 'ml' }
  if (u === 'gousse' || u === 'gousses') return { family: 'count', factorToBase: 1, display: 'gousse' }
  if (u === 'botte') return { family: 'other', factorToBase: 1, display: 'botte' }
  if (u === 'sachet') return { family: 'other', factorToBase: 1, display: 'sachet' }
  if (u === 'boite' || u === 'boîte') return { family: 'count', factorToBase: 1, display: 'boîte' }
  if (u === 'pot' || u === 'pots') return { family: 'count', factorToBase: 1, display: 'pot' }
  if (u === 'paquet') return { family: 'count', factorToBase: 1, display: 'paquet' }
  if (u === 'morceau') return { family: 'other', factorToBase: 1, display: 'morceau' }
  return { family: 'other', factorToBase: 1, display: unit.trim() || 'u' }
}

function prettyNeeded(baseQty: number, family: UnitFamily, fallback: string): { qty: number; unit: string } {
  if (family === 'mass') {
    if (baseQty >= 1000) return { qty: Math.round((baseQty / 1000) * 100) / 100, unit: 'kg' }
    return { qty: Math.round(baseQty * 10) / 10, unit: 'g' }
  }
  if (family === 'volume') {
    if (baseQty >= 1000) return { qty: Math.round((baseQty / 1000) * 100) / 100, unit: 'L' }
    if (baseQty >= 10 && Math.abs(baseQty / 10 - Math.round(baseQty / 10)) < 0.05)
      return { qty: Math.round(baseQty / 10), unit: 'cl' }
    return { qty: Math.round(baseQty), unit: 'ml' }
  }
  return { qty: Math.round(baseQty * 100) / 100, unit: fallback }
}

function displayName(canonical: string, original: string, pack?: StorePack) {
  if (pack) return pack.label
  const map: Record<string, string> = {
    oeufs: 'Œufs',
    oignons: 'Oignons',
    carottes: 'Carottes',
    tomates: 'Tomates',
    pommes: 'Pommes',
    'pommes de terre': 'Pommes de terre',
    bananes: 'Bananes',
    citrons: 'Citrons',
    poivrons: 'Poivrons',
    lait: 'Lait',
    beurre: 'Beurre',
    riz: 'Riz',
    pates: 'Pâtes',
    yaourt: 'Yaourt',
    'fromage rape': 'Fromage râpé',
    'huile dolive': "Huile d'olive",
    'sauce tomate': 'Sauce tomate',
    salade: 'Salade',
  }
  return map[canonical] ?? original
}

interface Agg {
  key: string
  canonical: string
  name: string
  aisle: string
  family: UnitFamily
  baseQty: number
  displayUnit: string
  local?: boolean
  already: boolean
}

function mergeKey(canonical: string, family: UnitFamily, rawUnit: string) {
  if (family === 'other') return `${canonical}|other|${stripAccents(rawUnit).toLowerCase()}`
  return `${canonical}|${family}`
}

function chainMult(prefs: UserPrefs): number {
  const chain = chainById(prefs.chainId)
  return chain?.priceMultiplier ?? 1
}

/**
 * Agrège les besoins de la semaine, puis convertit en **packs entiers** magasin.
 * Prix = N packs × prix pack × multiplicateur enseigne (jamais un prorata de pack).
 */
function mealIncluded(slot: string, prefs: UserPrefs): boolean {
  if (slot === 'breakfast') return prefs.includeBreakfast !== false
  if (slot === 'snack') return prefs.includeSnack !== false
  return true
}

export function buildShoppingList(plan: WeekPlan, prefs: UserPrefs): ShoppingItem[] {
  const map = new Map<string, Agg>()
  const chain = chainById(prefs.chainId)
  const aisleOrder = chain?.aisleOrder ?? []
  const mult = chainMult(prefs)

  for (const meal of plan.meals) {
    if (!mealIncluded(meal.slot, prefs)) continue
    for (const rid of mealRecipeIds(meal)) {
      const r = recipeById(prefs.country, rid)
      if (!r) continue
      const scale = prefs.people / ((r as { baseServings?: number }).baseServings || 2)
      for (const ing of r.ingredients) {
        const canonical = normalizeName(ing.name)
        const nu = normalizeUnit(ing.unit)
        const key = mergeKey(canonical, nu.family, ing.unit)
        const baseQty = ing.qty * scale * nu.factorToBase
        const already = prefs.pantryIds.some((p) => normalizeName(p) === canonical)
        const prev = map.get(key)
        if (prev) {
          prev.baseQty += baseQty
          prev.already = prev.already || already
          prev.local = prev.local || ing.local
          const ia = aisleOrder.indexOf(prev.aisle)
          const ib = aisleOrder.indexOf(ing.aisle)
          if ((ib === -1 ? 999 : ib) < (ia === -1 ? 999 : ia)) prev.aisle = ing.aisle
        } else {
          map.set(key, {
            key,
            canonical,
            name: displayName(canonical, ing.name),
            aisle: ing.aisle,
            family: nu.family,
            baseQty,
            displayUnit: nu.display,
            local: ing.local,
            already,
          })
        }
      }
    }
  }

  const items: ShoppingItem[] = [...map.values()].map((a) => {
    const pack = packForCanonical(a.canonical)
    const needed = prettyNeeded(a.baseQty, a.family, a.displayUnit)
    const neededLabel = `${needed.qty} ${needed.unit}`

    if (pack) {
      const pieceToG: Record<string, number> = {
        carottes: 100,
        oignons: 110,
        tomates: 120,
        courgettes: 200,
        aubergines: 300,
        poivrons: 180,
        pommes: 150,
        bananes: 120,
        citrons: 100,
        avocats: 200,
        brocoli: 350,
        concombre: 300,
        poireau: 150,
      }
      let qtyForPacks = a.baseQty
      const gPerCount: Record<string, number> = {
        pain: 350,
        'pain de campagne': 400,
        baguette: 250,
        oeufs: 60,
        citron: 100,
        citrons: 100,
        avocat: 200,
        avocats: 200,
        camembert: 250,
        comte: 200,
        'buche de chevre': 200,
      }
      // Recette en pièces + pack au poids → conversion approx.
      if (pack.family === 'mass' && a.family === 'count') {
        qtyForPacks = a.baseQty * (pieceToG[a.canonical] ?? 100)
      }
      // Recette en g/ml + pack à la pièce (pain, fromage…) → nb de packs
      if (pack.family === 'count' && a.family === 'mass') {
        qtyForPacks = a.baseQty / (gPerCount[a.canonical] ?? 120)
      } else if (pack.family === 'count' && a.family !== 'count' && a.family !== 'other') {
        qtyForPacks = Math.max(1, Math.ceil(a.baseQty || 1))
      }
      const size = pack.packSize
      const nPacks = packsNeeded(qtyForPacks, size)
      const lineTotal = Math.round(nPacks * pack.packPrice * mult * 100) / 100
      return {
        key: a.key,
        name: pack.label,
        aisle: pack.aisle || a.aisle,
        qty: needed.qty,
        unit: needed.unit,
        unitPrice: nPacks > 0 ? lineTotal / nPacks : pack.packPrice * mult,
        lineTotal,
        local: pack.local || a.local,
        already: a.already,
        packLabel: pack.packLabel,
        packsCount: nPacks,
        packSizeLabel: `${size} ${pack.family === 'mass' ? 'g' : pack.family === 'volume' ? 'ml' : 'u'}`,
        neededLabel,
      }
    }

    // Fallback sans pack catalogue : 1 « unité » au prix legacy approximatif
    const fallbackPrice = Math.round(Math.max(0.5, a.baseQty * 0.01) * mult * 100) / 100
    return {
      key: a.key,
      name: a.name,
      aisle: a.aisle,
      qty: needed.qty,
      unit: needed.unit,
      unitPrice: fallbackPrice,
      lineTotal: fallbackPrice,
      local: a.local,
      already: a.already,
      packLabel: 'unité / vrac',
      packsCount: 1,
      neededLabel,
    }
  })

  items.sort((a, b) => {
    const ia = aisleOrder.indexOf(a.aisle)
    const ib = aisleOrder.indexOf(b.aisle)
    const oa = ia === -1 ? 999 : ia
    const ob = ib === -1 ? 999 : ib
    if (oa !== ob) return oa - ob
    return a.name.localeCompare(b.name, 'fr')
  })
  return items
}

export function shoppingTotal(items: ShoppingItem[]): number {
  return items.filter((i) => !i.already).reduce((s, i) => s + i.lineTotal, 0)
}

/** Coût d’une recette en prix d’usage (prorata pack) — pour scoring / tarif repas. */
export function recipeUsageCost(
  recipeId: string,
  prefs: UserPrefs,
): number {
  const r = recipeById(prefs.country, recipeId)
  if (!r) return 0
  const scale = prefs.people / r.baseServings
  const mult = chainMult(prefs)
  let total = 0
  for (const ing of r.ingredients) {
    const canonical = normalizeName(ing.name)
    const nu = normalizeUnit(ing.unit)
    const baseQty = ing.qty * scale * nu.factorToBase
    const pack = packForCanonical(canonical)
    if (pack && pack.packSize > 0) {
      total += (baseQty / pack.packSize) * pack.packPrice * mult
    } else {
      total += Math.max(0.2, baseQty * 0.008) * mult
    }
  }
  return total
}

/** Total liste en packs entiers pour un plan (contrainte budget réelle). */
export function planPackShoppingTotal(plan: WeekPlan, prefs: UserPrefs): number {
  return shoppingTotal(buildShoppingList(plan, prefs))
}

export function toCsv(items: ShoppingItem[]): string {
  const header = 'Rayon,Article,Besoin,Packs,Conditionnement,Prix estimé,Déjà,Local'
  const rows = items.map((i) =>
    [
      i.aisle,
      `"${i.name.replace(/"/g, '""')}"`,
      i.neededLabel ?? `${i.qty} ${i.unit}`,
      i.packsCount ?? 1,
      `"${i.packLabel ?? ''}"`,
      i.already ? 0 : i.lineTotal.toFixed(2),
      i.already ? 'oui' : 'non',
      i.local ? 'oui' : 'non',
    ].join(','),
  )
  return [header, ...rows].join('\n')
}

export function toDriveCartText(items: ShoppingItem[], storeName: string): string {
  const active = items.filter((i) => !i.already)
  const lines = active.map((i) => {
    const pack =
      i.packsCount && i.packLabel
        ? ` → ${i.packsCount}× ${i.packLabel}`
        : ''
    return `- [${i.aisle}] ${i.name} (besoin ${i.neededLabel ?? `${i.qty} ${i.unit}`})${pack}`
  })
  return `Panier équivalent Drive — ${storeName}\n\n${lines.join('\n')}\n\n(${active.length} articles / conditionnements)`
}

/**
 * Meilleur prix / comparaison enseignes : implémenté dans le bundle live
 * (`compareChainTotals`, `bestChainDeal`) — recalcule le total packs entiers
 * pour chaque chaîne du pays et trie croissant.
 */
export type ChainDeal = { chainId: string; name: string; total: number; multiplier: number }
