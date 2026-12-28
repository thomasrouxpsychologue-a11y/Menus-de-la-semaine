#!/usr/bin/env node
/** Hard per-meal nutri balance: protéine + légume + féculent on every midi/soir. */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('no dist js')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 200))
  if (a === b) throw new Error('noop: ' + label)
  s = s.replace(a, b)
  console.log('✓', label)
}

// 1) Unique plats must be nutritionally complete (same bar as classic)
mustReplace(
  'function hebUniquePlat(rec){return!!rec&&!hebStreet(rec)&&hebCourse(rec)==="plat"&&(rec.slots.includes("lunch")||rec.slots.includes("dinner"))&&!rec.slots.every(s=>s==="breakfast"||s==="snack")}',
  'function hebUniquePlat(rec){return!!rec&&!hebStreet(rec)&&hebCourse(rec)==="plat"&&(rec.slots.includes("lunch")||rec.slots.includes("dinner"))&&!rec.slots.every(s=>s==="breakfast"||s==="snack")&&!!(rec.hasVeggies&&rec.hasCarbs&&rec.protein&&rec.protein!=="none")}',
  'hebUniquePlat requires protein+veg+carb',
)

// 2) Per-meal nutri helpers + day/week rollups (repas, not day-only)
mustReplace(
  'function hebDayNutri(e,t,n){let r=e.meals.filter(e=>e.day===t&&(e.slot===`lunch`||e.slot===`dinner`)),i={proteines:new Set,legumes:0,feculents:0,services:0,street:0};for(let e of r){for(let t of hebMealIds(e)){let r=ke(n,t);if(!r)continue;i.services+=1,r.protein&&r.protein!==`none`&&i.proteines.add(r.protein),r.hasVeggies&&(i.legumes+=1),r.hasCarbs&&(i.feculents+=1),hebStreet(r)&&(i.street+=1)}}return i}function hebWeekNutri(e,t){let n={proteines:new Set,joursEquilibres:0,street:0,plats:0};for(let r of ot){let i=hebDayNutri(e,r,t);i.street&&(n.street+=i.street),i.proteines.forEach(e=>n.proteines.add(e));let a=i.proteines.size>0&&i.legumes>0&&i.feculents>0;a&&(n.joursEquilibres+=1),n.plats+=i.services}return n}',
  `function hebMealNutri(meal,country){let i={proteines:new Set,legumes:0,feculents:0,services:0,street:0};for(let id of hebMealIds(meal||{})){let r=ke(country,id);if(!r)continue;i.services+=1;if(r.protein&&r.protein!==\`none\`)i.proteines.add(r.protein);if(r.hasVeggies)i.legumes+=1;if(r.hasCarbs)i.feculents+=1;if(hebStreet(r))i.street+=1}return i}function hebMealBalanced(meal,country){if(!meal||!ut(meal.slot))return!0;let N=hebMealNutri(meal,country);return N.proteines.size>0&&N.legumes>0&&N.feculents>0&&N.street===0}function hebDayNutri(e,t,n){let r=e.meals.filter(e=>e.day===t&&(e.slot===\`lunch\`||e.slot===\`dinner\`)),i={proteines:new Set,legumes:0,feculents:0,services:0,street:0,repas:0,repasEquilibres:0};for(let meal of r){let M=hebMealNutri(meal,n);i.repas+=1;M.proteines.forEach(p=>i.proteines.add(p));i.legumes+=M.legumes;i.feculents+=M.feculents;i.services+=M.services;i.street+=M.street;if(M.proteines.size>0&&M.legumes>0&&M.feculents>0&&M.street===0)i.repasEquilibres+=1}return i}function hebWeekNutri(e,t){let n={proteines:new Set,joursEquilibres:0,repasEquilibres:0,repas:0,street:0,plats:0};for(let r of ot){let i=hebDayNutri(e,r,t);if(i.street)n.street+=i.street;i.proteines.forEach(e=>n.proteines.add(e));if(i.repas>0&&i.repasEquilibres===i.repas)n.joursEquilibres+=1;n.repasEquilibres+=i.repasEquilibres;n.repas+=i.repas;n.plats+=i.services}return n}function hebEnforceMealBalance(e,t,n){let r=(n??Oe(t.country)).filter(S),i={...e,meals:e.meals.map(m=>({...m,courses:m.courses?{...m.courses}:void 0}))};for(let idx=0;idx<i.meals.length;idx++){let meal=i.meals[idx];if(!ut(meal.slot)||hebMealBalanced(meal,t.country))continue;let hard=hebDayHard(i.meals,meal.day,meal),soft=hebSoftUsed(i.meals,meal),week=hebWeekPlatKeys(i.meals,meal,t.country),st=hebDayStruct(t,meal.day);let cands=r.filter(rec=>hebClassicPlat(rec)&&pt(rec,t)&&!hard.has(rec.id)&&!week.ids.has(rec.id)&&!week.titles.has(hebTitleKey(rec))).sort((a,b)=>lt(a,t)-lt(b,t));let picked=null;for(let cand of cands.slice(0,24)){let filled=hebFillCourses(cand,r,t,st,hard,soft,!0);if(!filled)filled=hebFillCourses(cand,r,t,{entree:!1,plat:!0,fromage:!1,dessert:!1},hard,soft,!0);if(!filled)continue;let next={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses};if(hebMealBalanced(next,t.country)){picked=next;break}}if(picked)i.meals[idx]=picked}i.totalCost=rt(i,t);return i}`,
  'per-meal nutri + hebEnforceMealBalance',
)

// 3) Wire enforce + restore structure into lean generate
mustReplace(
  'p=hebAssignUniqueCheap(p,t,n);p=hebEnforceWeekUnique(p,t,n);if(rt(p,t)>t.budget+.05){p=hebForcePackBudget(p,t,n);p=hebEnforceWeekUnique(p,t,n);p=hebAssignUniqueCheap(p,t,n);p=hebEnforceWeekUnique(p,t,n)}for(let m of p.meals){',
  'p=hebAssignUniqueCheap(p,t,n);p=hebEnforceWeekUnique(p,t,n);if(rt(p,t)>t.budget+.05){p=hebForcePackBudget(p,t,n);p=hebEnforceWeekUnique(p,t,n);p=hebAssignUniqueCheap(p,t,n);p=hebEnforceWeekUnique(p,t,n)}p=hebEnforceMealBalance(p,t,n);p=hebRestoreStructure(p,t,n);p=hebEnforceMealBalance(p,t,n);p=hebEnforceWeekUnique(p,t,n);if(rt(p,t)>t.budget+.05){p=hebForcePackBudget(p,t,n);p=hebEnforceMealBalance(p,t,n);p=hebEnforceWeekUnique(p,t,n)}for(let m of p.meals){',
  'gt pipeline: balance + structure',
)

// 4) Rules copy
mustReplace(
  '(0,j.jsx)(`li`,{children:`Créneaux et structure (Complet / plat unique) selon vos préférences.`})',
  '(0,j.jsx)(`li`,{children:`Chaque repas midi/soir est équilibré (protéine + légume + féculent) — plat unique ou entrée/plat/dessert.`}),(0,j.jsx)(`li`,{children:`Créneaux et structure (Complet / plat unique) selon vos préférences.`})',
  'rules: per-meal balance',
)

// 5) Week nutri banner → repas équilibrés
mustReplace(
  'nutriWeek:`Équilibre semaine`,nutriOk:`Équilibré`,nutriSoft:`À surveiller`',
  'nutriWeek:`Équilibre repas`,nutriOk:`Équilibré`,nutriSoft:`À surveiller`,nutriMeals:`repas équilibrés`',
  'i18n nutriMeals',
)

mustReplace(
  '(0,j.jsx)(`strong`,{children:W.joursEquilibres}),`/7 jours équilibrés · `,o.nutriProteins,`: `,[...W.proteines].join(`, `)||`—`,W.street?` · ⚠ street ×`+W.street:``]})]})',
  '(0,j.jsx)(`strong`,{children:W.repasEquilibres}),`/`,W.repas,` `,o.nutriMeals||`repas équilibrés`,` · `,o.nutriProteins,`: `,[...W.proteines].join(`, `)||`—`,W.street?` · ⚠ street ×`+W.street:``]})]})',
  'week banner per-meal counts',
)

// 6) Day badge uses all mains balanced; show per-meal chips in day nutri
mustReplace(
  '(()=>{let N=hebDayNutri(e,a,t.country),ok=N.proteines.size>0&&N.legumes>0&&N.feculents>0&&N.street===0;return(0,j.jsxs)(`div`,{className:`heb-day-nutri ${ok?`ok`:`soft`}`,children:[(0,j.jsx)(`span`,{children:ok?o.nutriOk:o.nutriSoft}),(0,j.jsx)(`span`,{children:`${o.nutriProteins}: ${[...N.proteines].join(`/`)||`—`}`}),(0,j.jsx)(`span`,{children:`${o.nutriVeg} ${N.legumes?`✓`:`–`} · ${o.nutriCarbs} ${N.feculents?`✓`:`–`}`})]})})()',
  '(()=>{let N=hebDayNutri(e,a,t.country),ok=N.repas>0&&N.repasEquilibres===N.repas;return(0,j.jsxs)(`div`,{className:`heb-day-nutri ${ok?`ok`:`soft`}`,children:[(0,j.jsx)(`span`,{children:ok?o.nutriOk:`${N.repasEquilibres}/${N.repas} · ${o.nutriSoft}`}),(0,j.jsx)(`span`,{children:`${o.nutriProteins}: ${[...N.proteines].join(`/`)||`—`}`}),(0,j.jsx)(`span`,{children:`${o.nutriVeg}/${o.nutriCarbs} par repas`})]})})()',
  'day badge per-meal',
)

// 7) Meal card: show balance chip for mains
mustReplace(
  '(0,j.jsx)(`span`,{className:`slot`,children:o.slots[s]}),((()=>{if(!ut(s))return(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`});',
  '(0,j.jsx)(`span`,{className:`slot`,children:o.slots[s]}),(ut(s)?(0,j.jsx)(`span`,{className:`heb-meal-nutri ${hebMealBalanced(c,t.country)?`ok`:`soft`}`,children:hebMealBalanced(c,t.country)?o.nutriOk:o.nutriSoft}):null),((()=>{if(!ut(s))return(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`});',
  'meal card balance chip',
)

writeFileSync(jsPath, s)
console.log('patched', jsName, 'bytes', s.length)

// cachebust gen2
const htmlPath = join(root, 'dist', 'index.html')
let html = readFileSync(htmlPath, 'utf8')
html = html
  .replace(/hebdo\.cachebust\.(kit1|gen1)/g, 'hebdo.cachebust.gen2')
  .replace(/\?v=(kit1|gen1)/g, '?v=gen2')
if (!html.includes('hebdo.cachebust.gen2')) {
  throw new Error('cachebust gen2 not applied')
}
writeFileSync(htmlPath, html)
const rev = createHash('md5').update(readFileSync(htmlPath)).digest('hex')
const swPath = join(root, 'dist', 'sw.js')
let sw = readFileSync(swPath, 'utf8')
sw = sw.replace(/(url:"index\.html",revision:")[0-9a-f]+"/, `$1${rev}"`)
writeFileSync(swPath, sw)
console.log('cachebust gen2 rev', rev)
