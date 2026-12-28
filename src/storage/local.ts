import type { ShoppingItem, UserPrefs, WeekPlan } from '../domain/types'
import { COUNTRIES } from '../data/countries'
import { speedByMaxMin } from '../data/cookSpeed'

const KEYS = {
  prefs: 'hebdo.prefs.v1',
  plan: 'hebdo.plan.v1',
  shopping: 'hebdo.shopping.v1',
  onboarded: 'hebdo.onboarded.v1',
} as const

export const defaultPrefs = (): UserPrefs => ({
  country: 'FR',
  chainId: 'leclerc',
  storeId: null,
  postalCode: '30210',
  radiusKm: 25,
  budget: COUNTRIES.FR.defaultBudget,
  people: 2,
  maxCookMin: 35,
  priceTier: 'confort',
  balance: true,
  preferLocal: false,
  includeBreakfast: true,
  includeSnack: true,
  menuTheme: 'mixte',
  cuisines: [],
  diets: [],
  exclusions: [],
  allergens: [],
  pantryIds: [],
  mealStructure: {
    lundi: { entree: true, plat: true, fromage: true, dessert: true },
    mardi: { entree: true, plat: true, fromage: true, dessert: true },
    mercredi: { entree: true, plat: true, fromage: true, dessert: true },
    jeudi: { entree: true, plat: true, fromage: true, dessert: true },
    vendredi: { entree: true, plat: true, fromage: true, dessert: true },
    samedi: { entree: true, plat: true, fromage: true, dessert: true },
    dimanche: { entree: true, plat: true, fromage: true, dessert: true },
  },
})

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadPrefs(): UserPrefs {
  const raw = read<Partial<UserPrefs>>(KEYS.prefs, {})
  const merged: UserPrefs = {
    ...defaultPrefs(),
    ...raw,
    diets: raw.diets ?? [],
    menuTheme: raw.menuTheme ?? 'mixte',
    priceTier: raw.priceTier ?? 'confort',
    includeBreakfast: raw.includeBreakfast !== false,
    includeSnack: raw.includeSnack !== false,
    mealStructure: raw.mealStructure ?? defaultPrefs().mealStructure,
  }
  merged.maxCookMin = speedByMaxMin(merged.maxCookMin).maxMin
  merged.people = Math.min(12, Math.max(1, merged.people || 2))
  merged.radiusKm = Math.min(80, Math.max(5, merged.radiusKm || 25))
  merged.postalCode = (merged.postalCode && String(merged.postalCode).trim()) || '30210'
  return merged
}

export function savePrefs(p: UserPrefs) {
  write(KEYS.prefs, p)
}

export function loadPlan(): WeekPlan | null {
  return read<WeekPlan | null>(KEYS.plan, null)
}

export function savePlan(p: WeekPlan | null) {
  if (!p) localStorage.removeItem(KEYS.plan)
  else write(KEYS.plan, p)
}

export function loadShoppingFlags(): Record<string, boolean> {
  return read(KEYS.shopping, {})
}

export function saveShoppingFlags(flags: Record<string, boolean>) {
  write(KEYS.shopping, flags)
}

export function isOnboarded(): boolean {
  return localStorage.getItem(KEYS.onboarded) === '1'
}

export function setOnboarded(v: boolean) {
  localStorage.setItem(KEYS.onboarded, v ? '1' : '0')
}

export function applyAlreadyFlags(items: ShoppingItem[], flags: Record<string, boolean>): ShoppingItem[] {
  return items.map((i) => {
    const already = flags[i.key] !== undefined ? flags[i.key] : i.already
    return { ...i, already }
  })
}

export function clearAll() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k))
}
