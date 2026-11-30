/** Filtre anti-industriel : plats préparés, goûters emballés, surgelés « repas ». */

import type { Recipe } from '../domain/types'

const INDUSTRIAL_RE =
  /\b(nugget|nuggets|biscuit|biscuits|granola emball|barre?s? de c[eé]r[eé]ales?|soda|sodas|limonade|chips emball|plat cuisin|plats cuisin|ravioli en bo[iî]te|lasagnes surgel|pizza surgel|quiche surgel|gaufres li[eé]geoises|frites surgel|m[eé]lange wok|sauce pad tha[iï]|p[aâ]te de curry pr[eê]te|b[eé]chamel pr[eê]te|compote gourde|pur[eé]e flakes|gnocchis sous vide|tortillas industri|p[aâ]te bris[eé]e pr[eê]te|p[aâ]te [aà] pizza pr[eê]te|houmous rayon|cake citron \(rayon\))\b/i

const INDUSTRIAL_ING_RE =
  /surgel[eé]e?s?\s*(type\s*)?(plat|frite|wok|nugget)|frites surgel|gaufres li[eé]geoises|biscuits digestifs|granola \(paquet\)|compote.*gourde|sauce pad|p[aâ]te de curry|b[eé]chamel \(brique|pur[eé]e flakes|pain naan|m[eé]lange wok/i

export function isHomemadeRecipe(r: Recipe): boolean {
  if (INDUSTRIAL_RE.test(r.title)) return false
  for (const ing of r.ingredients) {
    if (INDUSTRIAL_ING_RE.test(ing.name)) return false
    if (/surgel/i.test(ing.name) && /frite|wok|nugget|plat|pizza|quiche|lasagne/i.test(ing.name))
      return false
  }
  return true
}
