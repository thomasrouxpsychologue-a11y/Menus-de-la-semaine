# Prefs ↔ menus coherence (HARD)

The shipped PWA currently lives in `dist/` (Vite source tree is incomplete: no `main.tsx` / stores UI). Generator patches must keep these invariants:

1. **Every active slot** (respect `includeBreakfast` / `includeSnack`) exists for all 7 days.
2. **Midi/soir** follow per-day `mealStructure` (entrée / plat / fromage / dessert / plat unique). No orphan course; plat always present.
3. **midi ≠ soir** the same day: no shared recipe id across courses.
4. **Diets / allergens / exclusions / maxCookMin** apply to every course via `pt` / `matchesPrefs` — never bypass.
5. **Budget** uses pack shopping total; swaps must **rebuild courses**, never strip `courses`.
6. **Price tier** bands apply to the **plat** cost for mains; sides stay cheap.
7. Enforce helpers (`hebVar`, `hebAnimEnf`, price/budget) must call `hebRebuildMeal` — never `{...meal, recipeId}` alone.

Key dist helpers: `hebDayStruct`, `hebFillCourses`, `hebRebuildMeal`, `hebPlanComplete`.

8. **Hard per-meal balance** (midi/soir): protéine + légume + féculent on each meal (`hebMealBalanced`), not day-aggregated. Structure = Complet (entrée/plat/dessert) when pack budget allows, else balanced plat unique. Dist helpers: `hebUniquePlat`, `hebEnforceMealBalance`, `hebSquashPack`.
