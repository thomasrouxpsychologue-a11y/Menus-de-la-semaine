#!/usr/bin/env node
/**
 * Strict: catalogue existant seulement (pas d’invention),
 * zéro street food midi/soir, 4 services, budget hard.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'
import * as acorn from 'acorn'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('no dist js')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 160))
  s = s.replace(a, b)
  console.log('✓', label)
}
function softReplace(a, b, label) {
  if (!s.includes(a)) {
    console.log('· skip', label)
    return false
  }
  s = s.replace(a, b)
  console.log('✓', label)
  return true
}

// ——— 1) Retirer recettes inventées (Blanquette…Clafoutis) ———
const invStart = s.indexOf('w({packId:T,title:`Blanquette de veau express`')
const invEndMarker = 'Clafoutis salé tomates-chèvre`'
const invTitle = s.indexOf(invEndMarker)
if (invStart > 0 && invTitle > invStart) {
  // find end of that w({...})
  let i = invTitle
  // find closing `})` of last invented recipe then optional comma
  const after = s.indexOf(']})', invTitle)
  // steps end with }]})  — search from title for pattern `]})` of w()
  let end = -1
  // walk from invStart: find matching end of 8 recipes joined by commas — last ends before ],D= or before next non-invented
  // Safer: from Blanquette w( to end of Clafoutis w(
  const claf = s.indexOf('title:`Clafoutis salé tomates-chèvre`')
  const clafEnd = s.indexOf(']})', claf)
  // after steps timer: `}]})` 
  const close = s.indexOf('`]})', claf)
  // actual: steps:[{text:`...`,timerMin:30}]})
  const m = s.slice(claf).match(/steps:\[\{text:`[^`]+`,timerMin:\d+\}\]\}\)/)
  if (!m) throw new Error('cannot find clafoutis end')
  end = claf + m.index + m[0].length
  // include leading comma if present
  let start = invStart
  if (s[start - 1] === ',') start -= 1
  s = s.slice(0, start) + s.slice(end)
  console.log('✓ removed invented recipes', end - start, 'chars')
} else if (s.includes('Blanquette de veau express')) {
  throw new Error('invented recipes present but bounds not found')
} else console.log('✓ no invented blanquette')

// Remove invented packs
for (const id of [
  'veau a mijoter',
  'endives',
  'jambon blanc',
  'morue dessalee',
  'saute de porc',
  'filet de lieu',
]) {
  const re = new RegExp(`,?\\{id:\`${id}\`,label:\`[^\`]*\`,[^}]+\\}`)
  if (re.test(s)) {
    s = s.replace(re, '')
    console.log('✓ remove pack', id)
  }
}

// ——— 2) Street food: hors midi/soir (catalogue existant seulement) ———
const demoteSnack = [
  ['title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`lunch`,`dinner`],course:`plat`', 'title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`snack`]'],
  ['title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`lunch`,`dinner`]', 'title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`snack`]'],
  ['title:`Pizza margherita pâte maison`,slots:[`lunch`,`dinner`],course:`plat`', 'title:`Pizza margherita pâte maison`,slots:[`snack`]'],
  ['title:`Pizza margherita pâte maison`,slots:[`lunch`,`dinner`]', 'title:`Pizza margherita pâte maison`,slots:[`snack`]'],
  ['title:`Croque-monsieur gratiné et salade`,slots:[`lunch`,`dinner`]', 'title:`Croque-monsieur gratiné et salade`,slots:[`snack`]'],
]
for (const [a, b] of demoteSnack) softReplace(a, b, 'snack-only street/light')

// Ensure wraps/tacos already snack
if (/title:`Wraps thon[^`]*`,slots:\[`lunch`/.test(s)) throw new Error('wraps still lunch')
if (/title:`Tacos poulet[^`]*`,slots:\[`lunch`/.test(s)) throw new Error('tacos still lunch')

// ——— 3) hebFam street families (double quotes in bundle) ———
softReplace(
  '/wrap/.test(t)?"wraps"',
  '/wrap|kebab/.test(t)?"wraps":/taco|burrito/.test(t)?"tacos":/buddha bowl|bowl quinoa/.test(t)?"bowl"',
  'hebFam street',
)

// ——— 4) Budget HARD : plus d’itérations + swap courses + refus si hors budget ———
// Expand _t loop 60→120 and also try cheaper plat inside courses
if (!s.includes('hebBudgetHard')) {
  mustReplace(
    'function _t(e,t,n){let r=n??Oe(t.country),i={...e,meals:e.meals.map(e=>({...e}))},a=0;for(;rt(i,t)>t.budget&&a<60;){a+=1;let e=i.meals.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),n=i.meals[e],o=hebCtx(i.meals,r,e,t),s=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,o)).map(e=>({r:e,c:lt(e,t)})).filter(e=>e.c<n.cost-.2).sort((e,t)=>e.c-t.c),c=s[0];if(!c)break;i.meals[e]={...n,recipeId:c.r.id,cost:c.c},i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}return i}',
    'function hebBudgetHard(e,t,n){let r=n??Oe(t.country),i={...e,meals:e.meals.map(e=>({...e}))},a=0;const costMeal=m=>{if(m.courses){let c=0;for(let id of hebMealIds(m)){let rec=ke(t.country,id);if(rec)c+=lt(rec,t)}return c}return m.cost};for(let m of i.meals)m.cost=costMeal(m);for(;rt(i,t)>t.budget&&a<120;){a+=1;let idx=i.meals.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),meal=i.meals[idx],ctx=hebCtx(i.meals,r,idx,t);if(meal.courses&&ut(meal.slot)){let platCands=r.filter(e=>hebCourse(e)===`plat`&&!hebStreet(e)&&e.slots.includes(meal.slot)&&pt(e,t)&&hebOk(e,meal.slot,ctx)).map(e=>({r:e,c:lt(e,t)})).sort((e,t)=>e.c-t.c),curPlat=ke(t.country,meal.courses.plat),curC=curPlat?lt(curPlat,t):meal.cost,pick=platCands.find(e=>e.c<curC-.15);if(pick){meal.courses={...meal.courses,plat:pick.r.id},meal.recipeId=pick.r.id,meal.cost=costMeal(meal),i.meals[idx]=meal,i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0);continue}}let s=r.filter(e=>e.slots.includes(meal.slot)&&pt(e,t)&&e.id!==meal.recipeId&&!hebStreet(e)&&hebOk(e,meal.slot,ctx)).map(e=>({r:e,c:lt(e,t)})).filter(e=>e.c<meal.cost-.2).sort((e,t)=>e.c-t.c),c=s[0];if(!c)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:c.r.id,cost:c.c},i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}for(let m of i.meals)m.cost=costMeal(m);i.totalCost=rt(i,t);return i}function _t(e,t,n){return hebBudgetHard(e,t,n)}',
    'hard budget swap courses',
  )
}

// After generate pipeline, force pack total under budget or strip to cheapest classic plats
if (!s.includes('hebEnforceBudget(')) {
  mustReplace(
    'p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),p={...p,totalCost:rt(p,t)},{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
    'p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),p=hebEnforceBudget(p,t,n),p={...p,totalCost:rt(p,t)},{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}function hebEnforceBudget(e,t,n){let r=n??Oe(t.country),i=hebBudgetHard(e,t,r),a=0;while(rt(i,t)>t.budget&&a<40){a+=1;let idx=i.meals.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),meal=i.meals[idx];if(!ut(meal.slot))break;let cheap=r.filter(e=>hebCourse(e)===`plat`&&!hebStreet(e)&&e.slots.includes(meal.slot)&&pt(e,t)&&e.cuisines&&e.cuisines.includes(`française`)).map(e=>({r:e,c:lt(e,t)})).sort((e,t)=>e.c-t.c)[0];if(!cheap)break;let courses=meal.courses?{...meal.courses,plat:cheap.r.id}:{entree:meal.recipeId,plat:cheap.r.id,fromage:meal.recipeId,dessert:meal.recipeId};i.meals[idx]={...meal,recipeId:cheap.r.id,courses,cost:hebMealIds({courses,recipeId:cheap.r.id}).reduce((s,id)=>{let rec=ke(t.country,id);return s+(rec?lt(rec,t):0)},0)}}i.totalCost=rt(i,t);return i}',
    'hebEnforceBudget after gen',
  )
}

// ——— 5) Plat picks: classiques FR préférés, never street ———
if (!s.includes('hebClassicPlat')) {
  softReplace(
    'function hebStreet(e){',
    'function hebClassicPlat(e){return!hebStreet(e)&&hebCourse(e)===`plat`&&!!(e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`)}function hebStreet(e){',
    'hebClassicPlat',
  )
  softReplace(
    'role===`plat`&&(c=c.filter(e=>!hebStreet(e)));!role&&ut(t)&&(c=c.filter(e=>!hebStreet(e)));',
    'role===`plat`&&(c=c.filter(e=>hebClassicPlat(e)||!hebStreet(e)&&hebCourse(e)===`plat`));role===`plat`&&(c=c.filter(e=>!hebStreet(e)));!role&&ut(t)&&(c=c.filter(e=>!hebStreet(e)));',
    'plat filter classic',
  )
}

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=budget1')
// bump cachebust key so iOS pulls fresh
html = html.replace('hebdo.cachebust.boot2', 'hebdo.cachebust.budget1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

execSync(`node --check ${join(assets, newName)}`, { stdio: 'pipe' })
acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
console.log('✓ asset', newName)
console.log({
  blanquette: s.includes('Blanquette'),
  wrapsLunch: /title:`Wraps[^`]*`,slots:\[`lunch`/.test(s),
  tacosLunch: /title:`Tacos[^`]*`,slots:\[`lunch`/.test(s),
  pizzaLunch: /title:`Pizza[^`]*`,slots:\[`lunch`/.test(s),
  bowlLunch: /title:`Buddha[^`]*`,slots:\[`lunch`/.test(s),
  hard: s.includes('hebEnforceBudget'),
  courses: s.includes('courses={entree:'),
})
