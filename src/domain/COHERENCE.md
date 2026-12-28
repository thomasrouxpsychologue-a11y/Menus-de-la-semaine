# Prefs ↔ menus coherence (HARD)

The shipped PWA lives in `dist/` (Vite source tree is incomplete: no `main.tsx` / stores UI). The generator and swap live in `scripts/pimzi-align/generator.js` and are injected into the bundle by `scripts/pimzi-align/apply.mjs`.

1. **Every active slot** (respect `includeBreakfast` / `includeSnack` / `mealSkip`) exists.
2. **Midi/soir** follow per-day `mealStructure` exactly (entrée / plat / fromage / dessert / plat unique). A course is only left out when the chosen diets leave no compatible recipe.
3. **Every midi/soir has a real main dish** (`hebIsMain`): protein + vegetable + starch in its ingredients. Starters, cheese and desserts never stand alone; no street food.
4. **Every dish is unique across the week**: starter, main, cheese, dessert, breakfast and snack. No two mains share the same protein + starch pairing, and lunch and dinner of a day use different proteins and starches.
5. **Diets / allergens / exclusions / maxCookMin** apply to every course.
6. **Budget** is the pack shopping total, one line per ingredient. The generator aims slightly under it so a swap still fits.
7. **Swap** (`bt`) replaces one dish and keeps all of the above.
8. **Main vegetables** (`hebVegs`) are not repeated within a meal or between lunch and dinner of the same day.
9. **Croque and street food** are never served (`hebStreet`).
10. **Too-low budget**: the week stays unique and structured, and the app states the minimum budget needed.
