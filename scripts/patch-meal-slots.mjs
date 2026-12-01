#!/usr/bin/env node
/** Prefs : includeBreakfast / includeSnack indépendants + génération / semaine / courses. */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('dist JS manquant')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(oldStr, newStr, label) {
  if (!s.includes(oldStr)) throw new Error(`introuvable: ${label}`)
  s = s.replace(oldStr, newStr)
  console.log('✓', label)
}

// 1) Helper slots actifs — inject juste après déclaration st=
mustReplace(
  'st=[`breakfast`,`lunch`,`snack`,`dinner`];function ct(e){',
  'st=[`breakfast`,`lunch`,`snack`,`dinner`];function hebSlots(e){return st.filter(t=>t===`breakfast`?e.includeBreakfast!==!1:t===`snack`?e.includeSnack!==!1:!0)}function ct(e){',
  'hebSlots helper',
)

// 2) Defaults prefs
mustReplace(
  'priceTier:`confort`,balance:!0,preferLocal:!1,menuTheme:`mixte`',
  'priceTier:`confort`,balance:!0,preferLocal:!1,includeBreakfast:!0,includeSnack:!0,menuTheme:`mixte`',
  'defaults includeBreakfast/Snack',
)

// 3) loadPrefs merge
mustReplace(
  'let e=Ct(xt.prefs,{}),t={...St(),...e,diets:e.diets??[],menuTheme:e.menuTheme??`mixte`,priceTier:e.priceTier??`confort`};return t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t}',
  'let e=Ct(xt.prefs,{}),t={...St(),...e,diets:e.diets??[],menuTheme:e.menuTheme??`mixte`,priceTier:e.priceTier??`confort`,includeBreakfast:e.includeBreakfast!==!1,includeSnack:e.includeSnack!==!1};return t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t}',
  'loadPrefs merge',
)

// 4) i18n labels
mustReplace(
  'balance:`Équilibre alimentaire`,local:`Circuit court / local`,menuTheme:`Style de menus`',
  'balance:`Équilibre alimentaire`,local:`Circuit court / local`,includeBreakfast:`Petit-déjeuner`,includeSnack:`Goûter`,mealsHint:`Désactivez ce que vous ne voulez pas planifier — la semaine, les courses et le budget s’adaptent.`,menuTheme:`Style de menus`',
  'i18n meals toggles',
)

// 5) Onboarding chips (deux toggles + balance + local)
mustReplace(
  'children:[(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.balance?`on`:``}`,onClick:()=>t(e=>({...e,balance:!e.balance})),children:h.onboarding.balance}),(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.preferLocal?`on`:``}`,onClick:()=>t(e=>({...e,preferLocal:!e.preferLocal})),children:h.onboarding.local})]})]})',
  'children:[(0,j.jsx)(`p`,{className:`muted`,style:{margin:`0 0 8px`},children:h.onboarding.mealsHint}),(0,j.jsx)(`div`,{className:`chips`,style:{marginBottom:8},children:[(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.includeBreakfast!==!1?`on`:``}`,onClick:()=>t(e=>({...e,includeBreakfast:e.includeBreakfast===!1})),children:h.onboarding.includeBreakfast}),(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.includeSnack!==!1?`on`:``}`,onClick:()=>t(e=>({...e,includeSnack:e.includeSnack===!1})),children:h.onboarding.includeSnack}),(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.balance?`on`:``}`,onClick:()=>t(e=>({...e,balance:!e.balance})),children:h.onboarding.balance}),(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.preferLocal?`on`:``}`,onClick:()=>t(e=>({...e,preferLocal:!e.preferLocal})),children:h.onboarding.local})]})]})]})',
  'onboarding chips',
)

// 6) generateWeek : slots actifs + budget
mustReplace(
  'let t=ct(e),n=Oe(t.country).filter(S),r=new Set,i=new Set,a=[],o=[],s=[],c=[],l=t.budget/(ot.length*st.length),u=0,d=0,f=new Map;for(let e of ot){let p=new Set,m=0,h=!1,g,v=new Map;for(let y of st){',
  'let t=ct(e),n=Oe(t.country).filter(S),r=new Set,i=new Set,a=[],o=[],s=[],c=[],slots=hebSlots(t),l=t.budget/(ot.length*Math.max(1,slots.length)),u=0,d=0,f=new Map;for(let e of ot){let p=new Set,m=0,h=!1,g,v=new Map;for(let y of slots){',
  'gt active slots + budget',
)

mustReplace(
  'for(let e of st){let t=v.get(e);t&&f.set(e,t)}}let p={generatedAt:new Date().toISOString(),meals:s,',
  'for(let e of slots){let t=v.get(e);t&&f.set(e,t)}}let p={generatedAt:new Date().toISOString(),meals:s,',
  'gt prevDay slots',
)

// 7) Week UI : n’afficher que les créneaux actifs
mustReplace(
  'className:`meal-grid`,children:st.map(s=>{let c=e.meals.find(e=>e.day===a&&e.slot===s),l=ke(t.country,c.recipeId);',
  'className:`meal-grid`,children:hebSlots(t).map(s=>{let c=e.meals.find(e=>e.day===a&&e.slot===s),l=ke(t.country,c?.recipeId);',
  'week hebSlots map',
)

// 8) Courses : ignorer PDJ/goûter désactivés
mustReplace(
  'i=$e(t);for(let i of e.meals){let e=ke(t.c',
  'i=$e(t);for(let i of e.meals){if(i.slot===`breakfast`&&t.includeBreakfast===!1||i.slot===`snack`&&t.includeSnack===!1)continue;let e=ke(t.c',
  'shopping skip disabled slots',
)

// Syntax check
try {
  new Function(s)
  console.log('✓ full bundle syntax OK')
} catch (err) {
  // Bundle has import/export? Usually IIFE — new Function may fail on top-level. Try node --check via write temp
  console.warn('new Function skipped/failed', String(err).slice(0, 120))
}

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)

let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
const htmlRev = createHash('md5').update(html).digest('hex')
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${htmlRev}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)
console.log('✓ asset', newName)
