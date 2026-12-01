import { defineConfig } from 'vite'

/**
 * GitHub Pages project site:
 * https://thomasrouxpsychologue-a11y.github.io/Menus-de-la-semaine/
 *
 * Le dist/ versionné utilise déjà des chemins relatifs (./) compatibles
 * avec ce base. En cas de rebuild Vite complet, garder ce base.
 */
export default defineConfig({
  base: '/Menus-de-la-semaine/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
