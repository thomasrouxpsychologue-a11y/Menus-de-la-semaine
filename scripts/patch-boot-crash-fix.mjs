#!/usr/bin/env node
/** Fix boot crash: Ve→hebCp, storage migrate, error boundary, safer normalize. */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('no dist js')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 180))
  s = s.replace(a, b)
  console.log('✓', label)
}

// 1) Boot crash: coordsFromPostal call still named Ve after GPS rename
mustReplace(
  'let g=Ge(e.country),_=(0,l.useMemo)(()=>Ve(e.postalCode),[e.postalCode]),v=(0,l.useMemo)(()=>Ue(e.country,e.chainId,e.postalCode,e.radiusKm),[e.country,e.chainId,e.postalCode,e.radiusKm])',
  'let g=Ge(e.country),_=(0,l.useMemo)(()=>hebCp(e.postalCode),[e.postalCode]),v=(0,l.useMemo)(()=>Ue(e.country,e.chainId,e.postalCode,e.radiusKm),[e.country,e.chainId,e.postalCode,e.radiusKm])',
  'Ve→hebCp onboarding',
)

// 2) Safer accent strip (avoid \\p{M} edge cases on older JSC)
if (s.includes('.replace(/\\p{M}/gu,``)')) {
  s = s.replaceAll('.replace(/\\p{M}/gu,``)', '.replace(/[\\u0300-\\u036f]/g,``)')
  console.log('✓ safer normalize')
}

// 3) loadPrefs: validate chainId / storeId; migrate bad prefs
mustReplace(
  'function Tt(){let e=Ct(xt.prefs,{}),t={...St(),...e,diets:e.diets??[],menuTheme:e.menuTheme??`mixte`,priceTier:e.priceTier??`confort`,includeBreakfast:e.includeBreakfast!==!1,includeSnack:e.includeSnack!==!1};return t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t.radiusKm=Math.min(80,Math.max(5,t.radiusKm||25)),t.postalCode=(t.postalCode&&String(t.postalCode).trim())||`30210`,t}',
  'function Tt(){let e=Ct(xt.prefs,{}),t={...St(),...e,diets:Array.isArray(e.diets)?e.diets:[],menuTheme:e.menuTheme??`mixte`,priceTier:e.priceTier??`confort`,includeBreakfast:e.includeBreakfast!==!1,includeSnack:e.includeSnack!==!1,cuisines:Array.isArray(e.cuisines)?e.cuisines:[],exclusions:Array.isArray(e.exclusions)?e.exclusions:[],allergens:Array.isArray(e.allergens)?e.allergens:[],pantryIds:Array.isArray(e.pantryIds)?e.pantryIds:[]};t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t.radiusKm=Math.min(80,Math.max(5,t.radiusKm||25)),t.postalCode=(t.postalCode&&String(t.postalCode).trim())||`30210`;if(!We(t.chainId))t.chainId=`leclerc`,t.storeId=null;if(t.storeId&&!Re.some(e=>e.id===t.storeId&&e.chainId===t.chainId))t.storeId=null;try{wt(xt.prefs,t)}catch{}return t}',
  'prefs migrate validate chain/store',
)

// 4) loadPlan: drop corrupt / incomplete plans so Week never white-screens
mustReplace(
  'function Dt(){return Ct(xt.plan,null)}',
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{e.meals=e.meals.filter(e=>e&&e.day&&e.slot&&e.recipeId).map(e=>{let t=e.courses;if(t&&typeof t==`object`){let n={entree:t.entree||e.recipeId,plat:t.plat||e.recipeId,fromage:t.fromage||e.recipeId,dessert:t.dessert||e.recipeId};return{...e,courses:n,cost:Number(e.cost)||0}}return{...e,cost:Number(e.cost)||0}});return e.meals.length?e:null}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'plan migrate safe',
)

// 5) Error boundary + safe mount so Prefs always reachable
mustReplace(
  'hn({immediate:!0}),(0,u.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(l.StrictMode,{children:(0,j.jsx)(rn,{})}));',
  'hn({immediate:!0});class HebBootErr extends l.Component{constructor(e){super(e),this.state={err:null}}static getDerivedStateFromError(e){return{err:e}}componentDidCatch(e){try{console.error(`Hebdo boot`,e),localStorage.removeItem(xt.plan)}catch{}}render(){return this.state.err?(0,j.jsxs)(`div`,{className:`panel`,style:{padding:`24px`,maxWidth:`28rem`,margin:`12vh auto`},children:[(0,j.jsx)(`h1`,{className:`brand`,children:`Hebdo`}),(0,j.jsx)(`p`,{children:`Petit souci au démarrage — on réouvre Prefs proprement.`}),(0,j.jsx)(`button`,{type:`button`,className:`btn btn-primary`,onClick:()=>{try{localStorage.removeItem(xt.plan),localStorage.setItem(xt.onboarded,`0`)}catch{}location.reload()},children:`Ouvrir Prefs`}),(0,j.jsx)(`button`,{type:`button`,className:`btn btn-ghost`,style:{marginTop:8},onClick:()=>{try{Object.values(xt).forEach(e=>localStorage.removeItem(e))}catch{}location.reload()},children:`Tout effacer & Prefs`})]}):this.props.children}}try{(0,u.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(l.StrictMode,{children:(0,j.jsx)(HebBootErr,{children:(0,j.jsx)(rn,{})})}))}catch(e){try{localStorage.removeItem(xt.plan),localStorage.setItem(xt.onboarded,`0`)}catch{}document.getElementById(`root`).innerHTML=`<div class="panel" style="padding:24px"><h1 class="brand">Hebdo</h1><p>Récupération…</p><button class="btn btn-primary" onclick="location.reload()">Ouvrir Prefs</button></div>`}',
  'error boundary + safe mount',
)

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

execSync(`node --check ${join(assets, newName)}`, { stdio: 'pipe' })
console.log('✓ asset', newName)
console.log('Ve postal left', /useMemo\)\(\(\)=>Ve\(e\.postalCode\)/.test(s))
console.log('hebCp postal', /useMemo\)\(\(\)=>hebCp\(e\.postalCode\)/.test(s))
console.log('boundary', s.includes('HebBootErr'))
