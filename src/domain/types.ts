export type CountryCode = 'FR' | 'BE' | 'CH'
export type DayKey =
  | 'lundi'
  | 'mardi'
  | 'mercredi'
  | 'jeudi'
  | 'vendredi'
  | 'samedi'
  | 'dimanche'
export type MealSlot = 'breakfast' | 'lunch' | 'snack' | 'dinner'
export type CourseRole = 'entree' | 'plat' | 'fromage' | 'dessert'

export const DAYS: DayKey[] = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
]
export const SLOTS: MealSlot[] = ['breakfast', 'lunch', 'snack', 'dinner']

export type DayMealStructure = {
  entree: boolean
  plat: true
  fromage: boolean
  dessert: boolean
}

export type UserPrefs = {
  country: CountryCode
  chainId: string
  storeId: string | null
  postalCode: string
  radiusKm: number
  geoLat?: number
  geoLng?: number
  budget: number
  people: number
  maxCookMin: number
  priceTier: string
  balance: boolean
  preferLocal: boolean
  includeBreakfast: boolean
  includeSnack: boolean
  menuTheme: string
  cuisines: string[]
  diets: string[]
  exclusions: string[]
  allergens: string[]
  pantryIds: string[]
  /** Structure entrée/plat/fromage/dessert par jour (plat toujours inclus). */
  mealStructure?: Partial<Record<DayKey, DayMealStructure>>
}

export type Recipe = {
  id: string
  title: string
  slots: MealSlot[]
  timeMin: number
  protein?: string
  hasVeggies?: boolean
  hasCarbs?: boolean
  localBias?: boolean
  cuisines?: string[]
  allergens: string[]
  ingredients: { name: string; qty: number; unit: string }[]
  course?: CourseRole
  steps?: unknown[]
}

export type PlannedMeal = {
  day: DayKey
  slot: MealSlot
  recipeId: string
  cost: number
  courses?: Partial<Record<CourseRole, string>>
}

export type WeekPlan = {
  generatedAt: string
  meals: PlannedMeal[]
  totalCost: number
  currency: CountryCode
  themeId?: string
  themeLabel?: string
}

export type ShoppingItem = {
  name: string
  aisle: string
  qty: number
  unit: string
  lineTotal: number
  already?: boolean
  local?: boolean
  packLabel?: string
  packsCount?: number
  neededLabel?: string
}
