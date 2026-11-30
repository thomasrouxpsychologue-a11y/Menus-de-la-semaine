import { fitsDiets } from '../data/diets'
import { isHomemadeRecipe } from '../data/homemade'
import { themeById, themeDisplayName, themeScoreBoost } from '../data/menuThemes'
import { sideMealCap, tierById } from '../data/priceTiers'
import { recipesForCountry } from '../data/recipes'
import { speedByMaxMin } from '../data/cookSpeed'
import { planPackShoppingTotal, recipeUsageCost } from './shopping'
import type {
  CountryCode,
  DayKey,
  MealSlot,
  PlannedMeal,
  Recipe,
  UserPrefs,
  WeekPlan,
} from './types'
import { DAYS, SLOTS } from './types'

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

function score(
  r: Recipe,
  prefs: UserPrefs,
  usedIds: Set<string>,
  proteinHist: string[],
  slot?: MealSlot,
): number {
  let s = 0
  if (usedIds.has(r.id)) s -= 50
  if (prefs.preferLocal && r.localBias) s += 8
  if (prefs.cuisines.length && r.cuisines.some((c) => prefs.cuisines.includes(c))) s += 10
  if (slot) s += themeScoreBoost(r, prefs.menuTheme, slot)
  const theme = themeById(prefs.menuTheme)
  if (theme.maxTimeSoft && r.timeMin > theme.maxTimeSoft) s -= 15
  if (prefs.balance) {
    if (r.hasVeggies) s += 4
    if (r.hasCarbs) s += 2
    if (r.protein && r.protein !== 'none') s += 3
    const p = r.protein ?? 'none'
    const recent = proteinHist.slice(-3).filter((x) => x === p).length
    s -= recent * 6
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
  usedIds: Set<string>,
  proteinHist: string[],
  maxCost?: number,
): Recipe | null {
  const band = bandForSlot(slot, prefs)
  const candidates = pool.filter((r) => r.slots.includes(slot) && matchesPrefs(r, prefs))
  if (!candidates.length) return null

  const scored = [...candidates].sort(
    (a, b) => score(b, prefs, usedIds, proteinHist, slot) - score(a, prefs, usedIds, proteinHist, slot),
  )

  // 1) Prefer in-band + under maxCost
  for (const r of scored) {
    const c = recipeCost(r, prefs)
    if (maxCost != null && c > maxCost) continue
    if (inBand(c, band)) return r
  }
  // 2) Loose band
  for (const r of scored) {
    const c = recipeCost(r, prefs)
    if (maxCost != null && c > maxCost) continue
    if (inBand(c, band, true)) return r
  }
  // 3) Fallback — toujours dans les prefs (temps + maison)
  for (const r of scored) {
    const c = recipeCost(r, prefs)
    if (maxCost != null && c > maxCost) continue
    return r
  }
  return scored[0] ?? null
}

export function generateWeek(rawPrefs: UserPrefs): WeekPlan {
  const prefs = normalizeCookSpeed(rawPrefs)
  const pool = recipesForCountry(prefs.country as CountryCode).filter(isHomemadeRecipe)
  const used = new Set<string>()
  const proteinHist: string[] = []
  const meals: PlannedMeal[] = []
  const slotBudget = prefs.budget / (DAYS.length * SLOTS.length)

  for (const day of DAYS) {
    for (const slot of SLOTS) {
      const band = bandForSlot(slot, prefs)
      const softMax = Math.min(slotBudget * (isMain(slot) ? 1.8 : 0.9), band.max * 1.2)
      let r = pick(pool, slot, prefs, used, proteinHist, softMax)
      if (!r) {
        r =
          pool.find((x) => x.slots.includes(slot) && matchesPrefs(x, prefs)) ??
          pool.find((x) => x.slots.includes(slot) && x.timeMin <= prefs.maxCookMin) ??
          pool[0]
      }
      used.add(r.id)
      if (r.protein) proteinHist.push(r.protein)
      meals.push({ day, slot, recipeId: r.id, cost: recipeCost(r, prefs) })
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

  plan = enforcePriceBands(plan, prefs, pool)
  plan = enforceBudget(plan, prefs, pool)
  plan = enforcePackBudget(plan, prefs, pool)
  return {
    ...plan,
    themeId: prefs.menuTheme,
    themeLabel: themeDisplayName(prefs.menuTheme),
  }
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
    const used = new Set(next.meals.map((m) => m.recipeId))
    const cheaper = recipes
      .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs) && r.id !== current.recipeId)
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => x.c < current.cost - 0.2)
      .sort((a, b) => a.c - b.c)
    const pickAlt = cheaper.find((x) => !used.has(x.r.id)) ?? cheaper[0]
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
  const used = new Set(meals.map((m) => m.recipeId))

  for (let i = 0; i < meals.length; i++) {
    const m = meals[i]
    const band = bandForSlot(m.slot, prefs)
    if (inBand(m.cost, band, true)) continue

    const alts = recipes
      .filter((r) => r.slots.includes(m.slot) && matchesPrefs(r, prefs) && r.id !== m.recipeId)
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => inBand(x.c, band) || inBand(x.c, band, true))
      .sort(
        (a, b) =>
          Math.abs(a.c - band.target) - Math.abs(b.c - band.target) ||
          score(b.r, prefs, used, [], m.slot) - score(a.r, prefs, used, [], m.slot),
      )

    const pickAlt = alts.find((x) => !used.has(x.r.id)) ?? alts[0]
    if (!pickAlt) continue
    used.delete(m.recipeId)
    used.add(pickAlt.r.id)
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
    const used = new Set(meals.map((m) => m.recipeId))
    const band = bandForSlot(current.slot, prefs)
    const cheaper = recipes
      .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs) && r.id !== current.recipeId)
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .filter((x) => x.c < current.cost - 0.3)
      .sort((a, b) => {
        const aIn = inBand(a.c, band) ? 0 : 1
        const bIn = inBand(b.c, band) ? 0 : 1
        return aIn - bIn || a.c - b.c
      })
    const next = cheaper.find((x) => !used.has(x.r.id)) ?? cheaper[0]
    if (!next) {
      const fallback = recipes
        .filter((r) => r.slots.includes(current.slot) && matchesPrefs(r, prefs))
        .map((r) => ({ r, c: recipeCost(r, prefs) }))
        .sort((a, b) => a.c - b.c)[0]
      if (!fallback || fallback.c >= current.cost) break
      meals[idx] = { ...current, recipeId: fallback.r.id, cost: fallback.c }
    } else {
      meals[idx] = { ...current, recipeId: next.r.id, cost: next.c }
    }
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
  const used = new Set(plan.meals.map((m) => m.recipeId))
  const band = bandForSlot(slot, prefs)
  const meals = plan.meals.map((m) => {
    if (m.day !== day || m.slot !== slot) return m
    const alts = recipes
      .filter((r) => r.slots.includes(slot) && matchesPrefs(r, prefs) && !used.has(r.id))
      .map((r) => ({ r, c: recipeCost(r, prefs) }))
      .sort((a, b) => {
        const aIn = inBand(a.c, band) ? 0 : inBand(a.c, band, true) ? 1 : 2
        const bIn = inBand(b.c, band) ? 0 : inBand(b.c, band, true) ? 1 : 2
        return (
          aIn - bIn ||
          score(b.r, prefs, used, [], slot) - score(a.r, prefs, used, [], slot)
        )
      })
    const pickAlt = alts[Math.floor(Math.random() * Math.min(5, alts.length))] ?? alts[0]
    if (!pickAlt) return m
    return { ...m, recipeId: pickAlt.r.id, cost: pickAlt.c }
  })
  let next = {
    ...plan,
    meals,
    totalCost: meals.reduce((s, m) => s + m.cost, 0),
  }
  next = enforcePriceBands(next, prefs, recipes)
  next = enforceBudget(next, prefs, recipes)
  return enforcePackBudget(next, prefs, recipes)
}
