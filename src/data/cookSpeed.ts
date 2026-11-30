/** Profils de rapidité — contrainte dure sur timeMin des recettes. */

export interface CookSpeedOption {
  id: string
  label: string
  hint: string
  maxMin: number
}

export const COOK_SPEEDS: CookSpeedOption[] = [
  {
    id: 'express',
    label: 'Express ≤ 20 min',
    hint: 'Semaine chargée — cuissons courtes, peu d’étapes',
    maxMin: 20,
  },
  {
    id: 'normal',
    label: 'Normal ≤ 35 min',
    hint: 'Équilibre quotidien',
    maxMin: 35,
  },
  {
    id: 'long',
    label: 'Posé ≤ 60 min',
    hint: 'Mijotés, fours, week-end',
    maxMin: 60,
  },
]

export function speedByMaxMin(maxCookMin: number): CookSpeedOption {
  const exact = COOK_SPEEDS.find((s) => s.maxMin === maxCookMin)
  if (exact) return exact
  return COOK_SPEEDS.reduce((best, s) =>
    Math.abs(s.maxMin - maxCookMin) < Math.abs(best.maxMin - maxCookMin) ? s : best,
  )
}
