/**
 * Source generator (partial tree). Live coherence rules for courses / prefs
 * are enforced in the shipped `dist/` bundle — see COHERENCE.md.
 * Any edit here must preserve: mealStructure, midi≠soir, no course stripping
 * in enforce*, diets/speed on every course, pack budget.
 */
import { fitsDiets } from '../data/diets'
import { isHomemadeRecipe } from '../data/homemade'
import { themeById, themeDisplayName, themeScoreBoost } from '../data/menuThemes'
import { sideMealCap, tierById } from '../data/priceTiers'
import { recipesForCountry } from '../data/recipes'
import { speedByMaxMin } from '../data/cookSpeed'
import { planPackShoppingTotal, recipeUsageCost } from './shopping'
import type {
  CountryCode,
  CourseRole,
  DayKey,
  DayMealStructure,
  MealSlot,
  PlannedMeal,
  Recipe,
  UserPrefs,
  WeekPlan,
} from './types'
import { DAYS, SLOTS } from './types'

const FULL_STRUCT: DayMealStructure = { entree: true, plat: true, fromage: true, dessert: true }

export function dayMealStructure(prefs: UserPrefs, day: DayKey): DayMealStructure {
  const d = prefs.mealStructure?.[day]
  if (!d || typeof d !== 'object') return { ...FULL_STRUCT }
  return {
    entree: d.entree !== false,
    plat: true,
    fromage: d.fromage !== false,
    dessert: d.dessert !== false,
  }
}

export function mealRecipeIds(m: PlannedMeal): string[] {
  const c = m.courses
  if (c && typeof c === 'object') {
    const ids = (['entree', 'plat', 'fromage', 'dessert'] as CourseRole[])
      .map((role) => c[role])
      .filter((id): id is string => !!id)
    if (ids.length) return ids
  }
  return m.recipeId ? [m.recipeId] : []
}

/** Max repas où l’œuf est la protéine principale. */
const MAX_EGG_PER_DAY = 1
const MAX_EGG_PER_WEEK = 3
/** Omnivore : minimum de repas midi/soir à protéine animale (viande/poisson ; œuf compte peu). */
const MIN_ANIMAL_MAINS_PER_WEEK = 6

function dietsOf(prefs: UserPrefs): string[] {
  return prefs.diets ?? []
}

/** Régime sans viande ni poisson (légumineuses / laitiers / œufs selon prefs). */
function isPlantDiet(prefs: UserPrefs): boolean {
  const d = dietsOf(prefs)
  return d.includes('vegetarien') || d.includes('vegan')
}

function isPescetarian(prefs: UserPrefs): boolean {
  return dietsOf(prefs).includes('pescetarien') && !isPlantDiet(prefs)
}

/** Omnivore (ou pescetarien) : on vise des protéines animales aux repas principaux. */
function wantsAnimalMains(prefs: UserPrefs): boolean {
  if (isPlantDiet(prefs)) return false
  const ex = (prefs.exclusions ?? []).map((x) => x.toLowerCase())
  if (ex.includes('viande') && ex.includes('poisson')) return false
  return true
}

function isAnimalMainProtein(r: Recipe, prefs: UserPrefs): boolean {
  if (r.protein === 'poisson') {
    if ((prefs.exclusions ?? []).some((x) => x.toLowerCase() === 'poisson')) return false
    return true
  }
  if (r.protein === 'viande') {
    if (isPescetarian(prefs)) return false
    if ((prefs.exclusions ?? []).some((x) => x.toLowerCase() === 'viande')) return false
    return true
  }
  return false
}

/** Sous-type pour varier volaille / bœuf / porc / poisson. */
function animalKind(r: Recipe): string {
  const t = r.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/œ/g, 'oe')
  if (r.protein === 'poisson' || /saumon|cabillaud|thon|poisson/.test(t)) return 'poisson'
  if (/poulet|volaille/.test(t)) return 'volaille'
  if (/porc|lardon|jambon|saucisse|filet mignon/.test(t)) return 'porc'
  if (/boeuf|bœuf|steak|hachis|bourguignon|bolognaise/.test(t)) return 'boeuf'
  if (r.protein === 'viande') return 'viande-autre'
  if (r.protein === 'oeuf') return 'oeuf'
  return 'autre'
}

/** Snap maxCookMin vers un profil express/normal/posé. */
export function normalizeCookSpeed(prefs: UserPrefs): UserPrefs {
  const speed = speedByMaxMin(prefs.maxCookMin)
  if (speed.maxMin === prefs.maxCookMin) return prefs
  return { ...prefs, maxCookMin: speed.maxMin }
}

/** Coût repas = usage (prorata pack) ; la liste courses facture des packs entiers. */
function recipeCost(r: Recipe, prefs: UserPrefs): number {
  return recipeUsageCost(r.id, prefs)
}

function isMain(slot: MealSlot) {
  return slot === 'lunch' || slot === 'dinner'
}

/** Créneaux actifs selon Prefs (PDJ / goûter indépendants). */
export function slotsForPrefs(prefs: UserPrefs): MealSlot[] {
  return SLOTS.filter((slot) => {
    if (slot === 'breakfast') return prefs.includeBreakfast !== false
    if (slot === 'snack') return prefs.includeSnack !== false
    return true
  })
}

function bandForSlot(slot: MealSlot, prefs: UserPrefs): { min: number; max: number; target: number } {
  const tier = tierById(prefs.priceTier)
  if (isMain(slot)) return { min: tier.min, max: tier.max, target: tier.target }
  const cap = sideMealCap(tier)
  return { min: 1.5, max: cap, target: cap * 0.7 }
}

function inBand(cost: number, band: { min: number; max: number }, loose = false) {
  if (loose) return cost <= band.max * 1.15 && cost >= band.min * 0.75
  return cost >= band.min && cost <= band.max
}

function matchesPrefs(r: Recipe, prefs: UserPrefs): boolean {
  if (!isHomemadeRecipe(r)) return false
  if (r.timeMin > prefs.maxCookMin) return false
  if (!fitsDiets(r, prefs.diets ?? [])) return false
  for (const a of prefs.allergens) {
    if (r.allergens.some((x) => x.toLowerCase() === a.toLowerCase())) return false
  }
  for (const ex of prefs.exclusions) {
    const e = ex.toLowerCase()
    if (e === 'viande' && r.protein === 'viande') return false
    if (e === 'poisson' && (r.protein === 'poisson' || r.allergens.includes('poisson') || r.allergens.includes('crustaces')))
      return false
    if (e === 'porc' && /porc|lardon|jambon|saucisse/i.test(r.title + r.ingredients.map((i) => i.name).join(' ')))
      return false
  }
  return true
}

/** Famille de plat pour anti-doublons (PDJ≠midi, pas 2 jours de suite). */
export function dishFamily(r: Recipe): string {
  const t = r.title
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/œ/g, 'oe')
  if (/omelette/.test(t)) return 'omelette'
  if (/oeufs?\s*brouill|brouill/.test(t)) return 'oeufs-brouilles'
  if (/cocotte/.test(t)) return 'oeufs-cocotte'
  if (/oeufs?\s*au\s*plat|rosti.*oeuf|oeuf.*rosti/.test(t)) return 'oeufs-plat'
  if (/crepe|crêpe|galette de sarrasin/.test(t)) return 'crepes'
  if (/porridge|bol d.?avoine|flocons/.test(t) && r.slots.includes('breakfast')) return 'porridge'
  if (/smoothie/.test(t)) return 'smoothie'
  if (/yaourt|granola|fromage blanc/.test(t) && (r.slots.includes('breakfast') || r.slots.includes('snack')))
    return 'laitage-bol'
  if (/tartine/.test(t)) return 'tartines'
  if (/wrap/.test(t)) return 'wraps'
  if (/salade/.test(t)) return 'salade'
  if (/soupe|veloute|velouté/.test(t)) return 'soupe'
  if (/pate|pâtes|spaghetti|lasagne|gnocchi/.test(t)) return 'pates'
  if (/riz|risotto|dahl|curry|tikka/.test(t)) return 'riz-epice'
  if (/poulet/.test(t)) return 'poulet'
  if (/boeuf|bœuf|steak|hachis|bourguignon|bolognaise|chili/.test(t)) return 'boeuf'
  if (/saumon|cabillaud|thon|poisson/.test(t)) return 'poisson'
  if (/quiche|pizza|croque/.test(t)) return 'patisserie-salee'
  if (/compote|banane|cookie|cake|banana bread/.test(t)) return 'sucre-maison'
  if (/houmous|crudit/.test(t)) return 'crudites'
  if (/ratatouille|gratin|parmentier|puree|purée/.test(t)) return 'mijote-legume'
  return `${r.protein ?? 'none'}-${r.cuisines?.[0] ?? 'x'}`
}

function isEggMain(r: Recipe): boolean {
  return r.protein === 'oeuf'
}

function isBalancedMain(r: Recipe): boolean {
  const hasP = !!(r.protein && r.protein !== 'none')
  return hasP && !!r.hasCarbs && !!r.hasVeggies
}

type PickCtx = {
  usedIds: Set<string>
  usedFamilies: Set<string>
  dayFamilies: Set<string>
  prevDayFamiliesBySlot: Map<MealSlot, string>
  dayEggCount: number
  weekEggCount: number
  weekAnimalCount: number
  animalKindHist: string[]
  proteinHist: string[]
  cuisineHist: string[]
  dayBreakfastFamily?: string
  dayHasAnimal: boolean
}

function hardOk(r: Recipe, slot: MealSlot, ctx: PickCtx): boolean {
  if (ctx.usedIds.has(r.id)) return false
  const fam = dishFamily(r)
  if (ctx.usedFamilies.has(fam) && ctx.dayFamilies.has(fam)) return false
  if (ctx.dayFamilies.has(fam)) return false
  const prevFam = ctx.prevDayFamiliesBySlot.get(slot)
  if (prevFam && prevFam === fam) return false
  if (slot === 'lunch' && ctx.dayBreakfastFamily && ctx.dayBreakfastFamily === fam) return false
  if (slot === 'breakfast' || slot === 'lunch') {
    // PDJ ↔ midi : pas la même famille œuf / omelette
    if (slot === 'lunch' && ctx.dayBreakfastFamily) {
      const bf = ctx.dayBreakfastFamily
      if (fam === bf) return false
      if ((fam.startsWith('oeuf') || fam === 'omelette') && (bf.startsWith('oeuf') || bf === 'omelette'))
        return false
    }
  }
  if (isEggMain(r)) {
    if (ctx.dayEggCount >= MAX_EGG_PER_DAY) return false
    if (ctx.weekEggCount >= MAX_EGG_PER_WEEK) return false
  }
  return true
}

function score(
  r: Recipe,
  prefs: UserPrefs,
  ctx: PickCtx,
  slot?: MealSlot,
): number {
  let s = 0
  if (ctx.usedIds.has(r.id)) s -= 200
  const fam = dishFamily(r)
  if (ctx.dayFamilies.has(fam)) s -= 120
  if (ctx.usedFamilies.has(fam)) s -= 40
  if (slot && ctx.prevDayFamiliesBySlot.get(slot) === fam) s -= 90

  if (prefs.preferLocal && r.localBias) s += 8
  if (prefs.cuisines.length && r.cuisines.some((c) => prefs.cuisines.includes(c))) s += 10
  if (slot) s += themeScoreBoost(r, prefs.menuTheme, slot)
  const theme = themeById(prefs.menuTheme)
  if (theme.maxTimeSoft && r.timeMin > theme.maxTimeSoft) s -= 15

  // Variété protéines / cuisines
  const p = r.protein ?? 'none'
  const recentP = ctx.proteinHist.slice(-4).filter((x) => x === p).length
  s -= recentP * 10
  const cuisine = r.cuisines?.[0] ?? ''
  const recentC = ctx.cuisineHist.slice(-5).filter((x) => x === cuisine).length
  s -= recentC * 6

  if (isEggMain(r)) {
    s -= 25 + ctx.weekEggCount * 12 + ctx.dayEggCount * 40
    if (slot === 'dinner' && ctx.dayEggCount > 0) s -= 50
  }

  // Omnivore : pousser viande/poisson aux midi/soir (pas un quasi-menu vége)
  if (slot && isMain(slot) && wantsAnimalMains(prefs)) {
    const animal = isAnimalMainProtein(r, prefs)
    if (animal) {
      s += 36
      if (ctx.weekAnimalCount < MIN_ANIMAL_MAINS_PER_WEEK) s += 24
      if (!ctx.dayHasAnimal) s += 18
      const kind = animalKind(r)
      const recentKind = ctx.animalKindHist.slice(-4).filter((x) => x === kind).length
      s -= recentKind * 14
    } else if (r.protein === 'legumineuse' || r.protein === 'laitier' || r.protein === 'none') {
      s -= 22
      if (ctx.weekAnimalCount < MIN_ANIMAL_MAINS_PER_WEEK) s -= 28
      if (!ctx.dayHasAnimal && slot === 'dinner') s -= 20
    }
  }

  if (prefs.balance) {
    if (slot && isMain(slot)) {
      if (isBalancedMain(r)) s += 28
      else {
        if (!r.hasVeggies) s -= 18
        if (!r.hasCarbs) s -= 14
        if (!r.protein || r.protein === 'none') s -= 20
      }
    }
    if (slot === 'breakfast') {
      if (isEggMain(r)) s -= 20
      if (r.hasCarbs) s += 8
      if (p === 'laitier' || p === 'legumineuse') s += 10
      if (/fruit|pomme|banane|smoothie|compote|avoine|yaourt|fromage blanc/i.test(r.title)) s += 6
    }
    if (slot === 'snack') {
      if (isEggMain(r)) s -= 15
      if (r.protein === 'legumineuse' || r.hasVeggies) s += 12
      if (/compote|fruit|houmous|fromage blanc|yaourt|crudit/i.test(r.title)) s += 10
      if (/cookie|cake|banana bread|sucre/i.test(r.title)) s -= 8
    }
    if (r.hasVeggies) s += 4
    if (r.hasCarbs) s += 2
    if (r.protein && r.protein !== 'none') s += 3
  }

  const cost = recipeCost(r, prefs)
  if (slot) {
    const band = bandForSlot(slot, prefs)
    const dist = Math.abs(cost - band.target)
    s -= dist * 4
    if (inBand(cost, band)) s += 16
    else if (inBand(cost, band, true)) s += 4
    else s -= 12
  } else {
    s -= cost / 20
  }

  s += Math.random() * 3
  return s
}

function pick(
  pool: Recipe[],
  slot: MealSlot,
  prefs: UserPrefs,
  ctx: PickCtx,
  maxCost?: number,
  relax: 'hard' | 'soft' | 'any' = 'hard',
): Recipe | null {
  const band = bandForSlot(slot, prefs)
  let candidates = pool.filter((r) => r.slots.includes(slot) && matchesPrefs(r, prefs))
  if (relax === 'hard') {
    candidates = candidates.filter((r) => hardOk(r, slot, ctx))
  } else if (relax === 'soft') {
    candidates = candidates.filter((r) => {
      if (ctx.usedIds.has(r.id)) return false
      if (isEggMain(r) && (ctx.dayEggCount >= MAX_EGG_PER_DAY || ctx.weekEggCount >= MAX_EGG_PER_WEEK))
        return false
      if (slot === 'lunch' && ctx.dayBreakfastFamily && dishFamily(r) === ctx.dayBreakfastFamily)
        return false
      return true
    })
  }

  if (!candidates.length) return null

  const scored = [...candidates].sort(
    (a, b) => score(b, prefs, ctx, slot) - score(a, prefs, ctx, slot),
  )

  const needAnimal =
    !!slot &&
    isMain(slot) &&
    wantsAnimalMains(prefs) &&
    (ctx.weekAnimalCount < MIN_ANIMAL_MAINS_PER_WEEK || !ctx.dayHasAnimal)

  const tryPick = (loose: boolean, animalOnly: boolean) => {
    for (const r of scored) {
      if (animalOnly && !isAnimalMainProtein(r, prefs)) continue
      const c = recipeCost(r, prefs)
      if (maxCost != null && c > maxCost) continue
      if (slot && isMain(slot) && prefs.balance && !isBalancedMain(r) && !loose) continue
      if (inBand(c, band) || (loose && inBand(c, band, true))) return r
    }
    return null
  }

  if (needAnimal) {
    const animalPick =
      tryPick(false, true) ?? tryPick(true, true) ?? scored.find((r) => isAnimalMainProtein(r, prefs))
    if (animalPick) return animalPick
  }

  return (
    tryPick(false, false) ??
    tryPick(true, false) ??
    scored.find((r) => maxCost == null || recipeCost(r, prefs) <= maxCost) ??
    scored[0] ??
    null
  )
}

function recipeByIdFromPool(pool: Recipe[], id: string): Recipe | undefined {
  return pool.find((r) => r.id === id)
}

export function generateWeek(rawPrefs: UserPrefs): WeekPlan {
  const prefs = normalizeCookSpeed(rawPrefs)
  const pool = recipesForCountry(prefs.country as CountryCode).filter(isHomemadeRecipe)
  const usedIds = new Set<string>()
  const usedFamilies = new Set<string>()
  const proteinHist: string[] = []
  const cuisineHist: string[] = []
  const meals: PlannedMeal[] = []
  const activeSlots = slotsForPrefs(prefs)
  const slotBudget = prefs.budget / (DAYS.length * Math.max(1, activeSlots.length))
  let weekEggCount = 0
  let weekAnimalCount = 0
  const animalKindHist: string[] = []
  const prevDayFamiliesBySlot = new Map<MealSlot, string>()

  for (const day of DAYS) {
    const dayFamilies = new Set<string>()
    let dayEggCount = 0
    let dayHasAnimal = false
    let dayBreakfastFamily: string | undefined
    const daySlotFamilies = new Map<MealSlot, string>()

    for (const slot of activeSlots) {
      const band = bandForSlot(slot, prefs)
      const softMax = Math.min(slotBudget * (isMain(slot) ? 1.8 : 0.9), band.max * 1.2)
      const ctx: PickCtx = {
        usedIds,
        usedFamilies,
        dayFamilies,
        prevDayFamiliesBySlot,
        dayEggCount,
        weekEggCount,
        weekAnimalCount,
        animalKindHist,
        proteinHist,
        cuisineHist,
        dayBreakfastFamily,
        dayHasAnimal,
      }

      let r =
        pick(pool, slot, prefs, ctx, softMax, 'hard') ??
        pick(pool, slot, prefs, ctx, softMax, 'soft') ??
        pick(pool, slot, prefs, ctx, undefined, 'soft') ??
        pick(pool, slot, prefs, ctx, undefined, 'any')

      if (!r) {
        r =
          pool.find((x) => x.slots.includes(slot) && matchesPrefs(x, prefs) && !usedIds.has(x.id)) ??
          pool.find((x) => x.slots.includes(slot) && matchesPrefs(x, prefs)) ??
          pool.find((x) => x.slots.includes(slot) && x.timeMin <= prefs.maxCookMin) ??
          pool[0]
      }

      const fam = dishFamily(r)
      usedIds.add(r.id)
      usedFamilies.add(fam)
      dayFamilies.add(fam)
      daySlotFamilies.set(slot, fam)
      if (slot === 'breakfast') dayBreakfastFamily = fam
      if (isEggMain(r)) {
        dayEggCount += 1
        weekEggCount += 1
      }
      if (isMain(slot) && isAnimalMainProtein(r, prefs)) {
        weekAnimalCount += 1
        dayHasAnimal = true
        animalKindHist.push(animalKind(r))
      }
      if (r.protein) proteinHist.push(r.protein)
      if (r.cuisines?.[0]) cuisineHist.push(r.cuisines[0])
      meals.push({ day, slot, recipeId: r.id, cost: recipeCost(r, prefs) })
    }

    for (const slot of activeSlots) {
      const fam = daySlotFamilies.get(slot)
      if (fam) prevDayFamiliesBySlot.set(slot, fam)
    }
  }

  let plan: WeekPlan = {
    generatedAt: new Date().toISOString(),
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
    currency: prefs.country,
    themeId: prefs.menuTheme,
    themeLabel: themeDisplayName(prefs.menuTheme),
  }

  plan = enforceVariety(plan, prefs, pool)
  plan = enforceAnimalMains(plan, prefs, pool)
  plan = enforcePriceBands(plan, prefs, pool)
  plan = enforceBudget(plan, prefs, pool)
  plan = enforcePackBudget(plan, prefs, pool)
  plan = enforceAnimalMains(plan, prefs, pool)
  plan = enforceVariety(plan, prefs, pool)
  return {
    ...plan,
    themeId: prefs.menuTheme,
    themeLabel: themeDisplayName(prefs.menuTheme),
  }
}

function buildCtxFromMeals(
  meals: PlannedMeal[],
  pool: Recipe[],
  exceptIndex: number,
  prefs?: UserPrefs,
): PickCtx {
  const usedIds = new Set<string>()
  const usedFamilies = new Set<string>()
  const dayFamilies = new Set<string>()
  const prevDayFamiliesBySlot = new Map<MealSlot, string>()
  const proteinHist: string[] = []
  const cuisineHist: string[] = []
  const animalKindHist: string[] = []
  let weekEggCount = 0
  let dayEggCount = 0
  let weekAnimalCount = 0
  let dayHasAnimal = false
  let dayBreakfastFamily: string | undefined
  const p = prefs ?? ({ diets: [], exclusions: [] } as UserPrefs)

  const target = meals[exceptIndex]
  const dayIndex = DAYS.indexOf(target.day)

  for (let i = 0; i < meals.length; i++) {
    if (i === exceptIndex) continue
    const m = meals[i]
    const r = recipeByIdFromPool(pool, m.recipeId)
    if (!r) continue
    const fam = dishFamily(r)
    usedIds.add(r.id)
    usedFamilies.add(fam)
    if (r.protein) proteinHist.push(r.protein)
    if (r.cuisines?.[0]) cuisineHist.push(r.cuisines[0])
    if (isEggMain(r)) weekEggCount += 1
    if (isMain(m.slot) && isAnimalMainProtein(r, p)) {
      weekAnimalCount += 1
      animalKindHist.push(animalKind(r))
    }

    const mi = DAYS.indexOf(m.day)
    if (mi === dayIndex - 1) prevDayFamiliesBySlot.set(m.slot, fam)
    if (m.day === target.day) {
      dayFamilies.add(fam)
      if (isEggMain(r)) dayEggCount += 1
      if (m.slot === 'breakfast') dayBreakfastFamily = fam
      if (isMain(m.slot) && isAnimalMainProtein(r, p)) dayHasAnimal = true
    }
  }

  return {
    usedIds,
    usedFamilies,
    dayFamilies,
    prevDayFamiliesBySlot,
    dayEggCount,
    weekEggCount,
    weekAnimalCount,
    animalKindHist,
    proteinHist,
    cuisineHist,
    dayBreakfastFamily,
    dayHasAnimal,
  }
}

/** Omnivore : au moins MIN_ANIMAL_MAINS_PER_WEEK repas midi/soir viande ou poisson. */
export function enforceAnimalMains(plan: WeekPlan, prefs: UserPrefs, pool?: Recipe[]): WeekPlan {
  if (!wantsAnimalMains(prefs)) return plan
  const recipes = pool ?? recipesForCountry(prefs.country)
  const meals = plan.meals.map((m) => ({ ...m }))
  let guard = 0

  const countAnimal = () =>
    meals.reduce((n, m) => {
      if (!isMain(m.slot)) return n
      const r = recipeByIdFromPool(recipes, m.recipeId)
      return r && isAnimalMainProtein(r, prefs) ? n + 1 : n
    }, 0)

  while (countAnimal() < MIN_ANIMAL_MAINS_PER_WEEK && guard < 40) {
    guard += 1
    // Prefer replacing a vegetarian main on a day without animal yet
    const daysWithout = new Set<DayKey>()
    for (const day of DAYS) {
      const dayMains = meals.filter((m) => m.day === day && isMain(m.slot))
      const has = dayMains.some((m) => {
        const r = recipeByIdFromPool(recipes, m.recipeId)
        return r && isAnimalMainProtein(r, prefs)
      })
      if (!has) daysWithout.add(day)
    }
    const candidates = meals
      .map((m, i) => ({ m, i }))
      .filter(({ m }) => isMain(m.slot))
      .filter(({ m }) => {
        const r = recipeByIdFromPool(recipes, m.recipeId)
        return r && !isAnimalMainProtein(r, prefs)
      })
      .sort((a, b) => {
        const aNeed = daysWithout.has(a.m.day) ? 0 : 1
        const bNeed = daysWithout.has(b.m.day) ? 0 : 1
        return aNeed - bNeed
      })
    if (!candidates.length) break
    const { m, i } = candidates[0]
    const ctx = buildCtxFromMeals(meals, recipes, i, prefs)
    const alt =
      pick(recipes, m.slot, prefs, ctx, undefined, 'hard') ??
      pick(recipes, m.slot, prefs, ctx, undefined, 'soft')
    const animalAlt =
      (alt && isAnimalMainProtein(alt, prefs) ? alt : null) ??
      recipes
        .filter(
          (r) =>
            r.slots.includes(m.slot) &&
            matchesPrefs(r, prefs) &&
            isAnimalMainProtein(r, prefs) &&
            hardOk(r, m.slot, ctx),
        )
        .sort((a, b) => score(b, prefs, ctx, m.slot) - score(a, prefs, ctx, m.slot))[0]
    if (!animalAlt) break
    meals[i] = { ...m, recipeId: animalAlt.id, cost: recipeCost(animalAlt, prefs) }
  }

  return {
    ...plan,
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
  }
}

/** Corrige doublons jour, œufs excessifs, PDJ=midi, même plat J/J-1. */
export function enforceVariety(plan: WeekPlan, prefs: UserPrefs, pool?: Recipe[]): WeekPlan {
  const recipes = pool ?? recipesForCountry(prefs.country)
  const meals = plan.meals.map((m) => ({ ...m }))
  let guard = 0

  const violates = (idx: number): boolean => {
    const m = meals[idx]
    const r = recipeByIdFromPool(recipes, m.recipeId)
    if (!r) return true
    const ctx = buildCtxFromMeals(meals, recipes, idx, prefs)
    return !hardOk(r, m.slot, ctx)
  }

  while (guard < 100) {
    guard += 1
    const bad = meals.findIndex((_, i) => violates(i))
    if (bad < 0) break
    const current = meals[bad]
    const ctx = buildCtxFromMeals(meals, recipes, bad, prefs)
    const band = bandForSlot(current.slot, prefs)
    const alt =
      pick(recipes, current.slot, prefs, ctx, undefined, 'hard') ??
      pick(recipes, current.slot, prefs, ctx, undefined, 'soft')
    if (!alt || alt.id === current.recipeId) {
      // dernier recours : n’importe quelle recette non utilisée du slot
      const fallback = recipes
        .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs) && !ctx.usedIds.has(r.id))
        .sort((a, b) => score(b, prefs, ctx, current.slot) - score(a, prefs, ctx, current.slot))[0]
      if (!fallback) break
      meals[bad] = { ...current, recipeId: fallback.id, cost: recipeCost(fallback, prefs) }
      continue
    }
    if (!inBand(recipeCost(alt, prefs), band, true) && alt.id === current.recipeId) break
    meals[bad] = { ...current, recipeId: alt.id, cost: recipeCost(alt, prefs) }
  }

  return {
    ...plan,
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
  }
}

function altRespectsVariety(
  planMeals: PlannedMeal[],
  idx: number,
  alt: Recipe,
  pool: Recipe[],
  prefs: UserPrefs,
): boolean {
  const probe = planMeals.map((m, i) =>
    i === idx ? { ...m, recipeId: alt.id, cost: m.cost } : m,
  )
  const ctx = buildCtxFromMeals(probe, pool, idx, prefs)
  return hardOk(alt, planMeals[idx].slot, ctx)
}

/** Recale la semaine pour que le total **packs entiers** tienne dans le budget. */
export function enforcePackBudget(plan: WeekPlan, prefs: UserPrefs, pool?: Recipe[]): WeekPlan {
  const recipes = pool ?? recipesForCountry(prefs.country)
  let next = { ...plan, meals: plan.meals.map((m) => ({ ...m })) }
  let guard = 0
  while (planPackShoppingTotal(next, prefs) > prefs.budget && guard < 60) {
    guard += 1
    const idx = next.meals.reduce((maxi, m, i, arr) => (m.cost > arr[maxi].cost ? i : maxi), 0)
    const current = next.meals[idx]
    const cheaper = recipes
      .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs) && r.id !== current.recipeId)
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => x.c < current.cost - 0.2)
      .filter((x) => altRespectsVariety(next.meals, idx, x.r, recipes, prefs))
      .sort((a, b) => a.c - b.c)
    const pickAlt = cheaper[0]
    if (!pickAlt) break
    next.meals[idx] = { ...current, recipeId: pickAlt.r.id, cost: pickAlt.c }
    next.totalCost = next.meals.reduce((s, m) => s + m.cost, 0)
  }
  return next
}

/** Ramène les repas principaux dans la fourchette tarifaire choisie. */
export function enforcePriceBands(plan: WeekPlan, prefs: UserPrefs, pool?: Recipe[]): WeekPlan {
  const recipes = pool ?? recipesForCountry(prefs.country)
  const meals = plan.meals.map((m) => ({ ...m }))

  for (let i = 0; i < meals.length; i++) {
    const m = meals[i]
    const band = bandForSlot(m.slot, prefs)
    if (inBand(m.cost, band, true)) continue
    const ctx = buildCtxFromMeals(meals, recipes, i, prefs)

    const alts = recipes
      .filter((r) => r.slots.includes(m.slot) && matchesPrefs(r, prefs) && r.id !== m.recipeId)
      .filter((r) => hardOk(r, m.slot, ctx))
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => inBand(x.c, band) || inBand(x.c, band, true))
      .sort(
        (a, b) =>
          Math.abs(a.c - band.target) - Math.abs(b.c - band.target) ||
          score(b.r, prefs, ctx, m.slot) - score(a.r, prefs, ctx, m.slot),
      )

    const pickAlt = alts[0]
    if (!pickAlt) continue
    meals[i] = { ...m, recipeId: pickAlt.r.id, cost: pickAlt.c }
  }

  return {
    ...plan,
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
  }
}

/** Swap auto si dépassement budget (contrainte dure). */
export function enforceBudget(plan: WeekPlan, prefs: UserPrefs, pool?: Recipe[]): WeekPlan {
  const recipes = pool ?? recipesForCountry(prefs.country)
  const meals = plan.meals.map((m) => ({ ...m }))
  let total = meals.reduce((s, m) => s + m.cost, 0)
  let guard = 0
  while (total > prefs.budget && guard < 80) {
    guard += 1
    const idx = meals.reduce((maxi, m, i, arr) => (m.cost > arr[maxi].cost ? i : maxi), 0)
    const current = meals[idx]
    const band = bandForSlot(current.slot, prefs)
    const cheaper = recipes
      .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs) && r.id !== current.recipeId)
      .filter((r) => altRespectsVariety(meals, idx, r, recipes, prefs))
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => x.c < current.cost - 0.3)
      .sort((a, b) => {
        const aIn = inBand(a.c, band) ? 0 : 1
        const bIn = inBand(b.c, band) ? 0 : 1
        return aIn - bIn || a.c - b.c
      })
    const next = cheaper[0]
    if (!next) break
    meals[idx] = { ...current, recipeId: next.r.id, cost: next.c }
    total = meals.reduce((s, m) => s + m.cost, 0)
  }
  return { ...plan, meals, totalCost: total }
}

export function swapMeal(
  plan: WeekPlan,
  prefs: UserPrefs,
  day: DayKey,
  slot: MealSlot,
): WeekPlan {
  const recipes = recipesForCountry(prefs.country)
  const idx = plan.meals.findIndex((m) => m.day === day && m.slot === slot)
  if (idx < 0) return plan
  const meals = plan.meals.map((m) => ({ ...m }))
  const ctx = buildCtxFromMeals(meals, recipes, idx, prefs)
  const band = bandForSlot(slot, prefs)
  const alts = recipes
    .filter((r) => r.slots.includes(slot) && matchesPrefs(r, prefs) && hardOk(r, slot, ctx))
    .map((r) => ({ r, c: recipeCost(r, prefs) }))
    .sort((a, b) => {
      const aIn = inBand(a.c, band) ? 0 : inBand(a.c, band, true) ? 1 : 2
      const bIn = inBand(b.c, band) ? 0 : inBand(b.c, band, true) ? 1 : 2
      return aIn - bIn || score(b.r, prefs, ctx, slot) - score(a.r, prefs, ctx, slot)
    })
  const pickAlt = alts[Math.floor(Math.random() * Math.min(5, alts.length))] ?? alts[0]
  if (pickAlt) {
    meals[idx] = { ...meals[idx], recipeId: pickAlt.r.id, cost: pickAlt.c }
  }
  let next = {
    ...plan,
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
  }
  next = enforceVariety(next, prefs, recipes)
  next = enforceAnimalMains(next, prefs, recipes)
  next = enforcePriceBands(next, prefs, recipes)
  next = enforceBudget(next, prefs, recipes)
  next = enforcePackBudget(next, prefs, recipes)
  return enforceAnimalMains(next, prefs, recipes)
}
