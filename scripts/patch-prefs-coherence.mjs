#!/usr/bin/env node
/**
 * HARD: générateur / enforce respectent TOUTES les prefs.
 * Root cause: hebVar / hebAnimEnf / vt / yt écrasaient `courses` → menus incohérents.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as acorn from 'acorn'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('no dist js')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function must(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 240))
  s = s.replace(a, b)
  acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
  console.log('✓', label)
}

// ——— helpers: apply meal with structure, band cost, completeness ———
must(
  'function hebMealIds(e){',
  'function hebDayHard(meals,day,except){return new Set((meals||[]).filter(m=>m&&m.day===day&&m!==except).flatMap(m=>hebMealIds(m)))}function hebSoftUsed(meals,except){return new Set((meals||[]).filter(m=>m&&m!==except).flatMap(m=>hebMealIds(m)))}function hebBandCost(m,prefs){if(m&&m.courses&&m.courses.plat){let r=ke(prefs.country,m.courses.plat);return r?lt(r,prefs):Number(m.cost)||0}return Number(m&&m.cost)||0}function hebRebuildMeal(day,slot,plat,pool,prefs,meals,except){if(!ut(slot)){if(!plat||!pt(plat,prefs))return null;return{day,slot,recipeId:plat.id,cost:lt(plat,prefs)}}let hard=hebDayHard(meals,day,except),soft=hebSoftUsed(meals,except),filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,soft);if(!filled){hard=new Set;filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,soft)}if(!filled)return null;return{day,slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}function hebPlanComplete(plan,prefs){if(!plan||!Array.isArray(plan.meals))return!1;let slots=hebSlots(prefs);for(let day of ot){for(let slot of slots){let m=plan.meals.find(x=>x.day===day&&x.slot===slot);if(!m||!m.recipeId)return!1;if(ut(slot)){if(!m.courses||!m.courses.plat)return!1;let st=hebDayStruct(prefs,day);for(let role of[`entree`,`plat`,`fromage`,`dessert`]){if(st[role]&&!m.courses[role])return!1;if(!st[role]&&role!==`plat`&&m.courses[role])return!1}let ids=hebMealIds(m);if(new Set(ids).size!==ids.length)return!1}}}for(let day of ot){let mains=plan.meals.filter(m=>m.day===day&&ut(m.slot));if(mains.length>=2){let a=new Set(hebMealIds(mains[0]));if(hebMealIds(mains[1]).some(id=>a.has(id)))return!1}}return!0}function hebMealIds(e){',
  'coherence helpers',
)

// ——— pick: never bypass diets/pt ———
must(
  'if(!prefer.length){prefer=(pool||[]).filter(e=>hebCourse(e)===role&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)prefer=prefer.filter(e=>!hebStreet(e))}if(!prefer.length)return null;',
  'if(!prefer.length){prefer=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)prefer=prefer.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`)}if(!prefer.length)return null;',
  'pick never bypass pt',
)

// ——— gt: never skip meal; rebuild; final completeness ———
must(
  'if(ut(y)){var struct=hebDayStruct(t,e),dayHard=new Set(s.filter(m=>m.day===e).flatMap(m=>hebMealIds(m)));w=hebPickCourse(n,"plat",t,dayHard,r)||w;var filled=hebFillCourses(w,n,t,struct,dayHard,r);if(!filled)continue;w=filled.platRec;var fplat=hebFam(w);for(let id of hebMealIds({courses:filled.courses,recipeId:w.id}))r.add(id);i.add(fplat),p.add(fplat),v.set(y,fplat),hebEgg(w)&&(m+=1,u+=1),hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:filled.cost,courses:filled.courses})}else{w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n[0];var T=hebFam(w);r.add(w.id),i.add(T),p.add(T),v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:lt(w,t)})}',
  'if(ut(y)){var dayHard=new Set(s.filter(m=>m.day===e).flatMap(m=>hebMealIds(m)));w=hebPickCourse(n,"plat",t,dayHard,r)||hebPickCourse(n,"plat",t,new Set,r)||w;var rebuilt=hebRebuildMeal(e,y,w,n,t,s,null);if(!rebuilt){w=hebPickCourse(n,"plat",t,new Set,new Set)||n.find(rec=>hebCourse(rec)===`plat`&&pt(rec,t)&&!hebStreet(rec));rebuilt=hebRebuildMeal(e,y,w,n,t,s,null)}if(!rebuilt)continue;w=ke(t.country,rebuilt.recipeId)||w;var fplat=hebFam(w);for(let id of hebMealIds(rebuilt))r.add(id);i.add(fplat),p.add(fplat),v.set(y,fplat),hebEgg(w)&&(m+=1,u+=1),hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push(rebuilt)}else{w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n[0];if(!w||!pt(w,t))continue;var T=hebFam(w);r.add(w.id),i.add(T),p.add(T),v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:lt(w,t)})}',
  'gt rebuild never orphan',
)

must(
  'return p=hebVar(p,t,n),p=hebAnimEnf(p,t,n),p=vt(p,t,n),p=yt(p,t,n),p=_t(p,t,n),p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),p=hebEnforceBudget(p,t,n),p={...p,totalCost:rt(p,t)},{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
  'p=hebVar(p,t,n),p=hebAnimEnf(p,t,n),p=vt(p,t,n),p=yt(p,t,n),p=_t(p,t,n),p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),p=hebEnforceBudget(p,t,n),p={...p,totalCost:rt(p,t)};if(!hebPlanComplete(p,t)){for(let day of ot){for(let slot of hebSlots(t)){let idx=p.meals.findIndex(m=>m.day===day&&m.slot===slot),plat=null;if(idx>=0&&p.meals[idx].courses&&p.meals[idx].courses.plat)plat=ke(t.country,p.meals[idx].courses.plat);if(ut(slot))plat=plat||hebPickCourse(n,`plat`,t,hebDayHard(p.meals,day),hebSoftUsed(p.meals))||n.find(rec=>hebCourse(rec)===`plat`&&pt(rec,t)&&!hebStreet(rec));else plat=plat||n.find(rec=>rec.slots.includes(slot)&&pt(rec,t));let rebuilt=hebRebuildMeal(day,slot,plat,n,t,p.meals,idx>=0?p.meals[idx]:null);if(!rebuilt)continue;if(idx>=0)p.meals[idx]=rebuilt;else p.meals.push(rebuilt)}}p={...p,totalCost:rt(p,t)}}return{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
  'gt final completeness repair',
)

// ——— hebVar keeps courses ———
must(
  'function hebVar(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=0;for(;a<100;){a+=1;let e=i.findIndex((e,a)=>{let o=r.find(t=>t.id===e.recipeId);return!o||!hebOk(o,e.slot,hebCtx(i,r,a,t))});if(e<0)break;let o=i[e],s=hebCtx(i,r,e,t),c=ht(r,o.slot,t,s,null,void 0,"hard")??ht(r,o.slot,t,s,null,void 0,"soft")??r.filter(e=>e.slots.includes(o.slot)&&pt(e,t)&&!s.usedIds.has(e.id)).sort((e,n)=>mt(n,t,s,null,o.slot)-mt(e,t,s,null,o.slot))[0];if(!c)break;i[e]={...o,recipeId:c.id,cost:lt(c,t)}}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'function hebVar(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=0;for(;a<100;){a+=1;let e=i.findIndex((meal,idx)=>{if(ut(meal.slot)){if(!meal.courses||!meal.courses.plat)return!0;let st=hebDayStruct(t,meal.day);for(let role of[`entree`,`plat`,`fromage`,`dessert`]){if(st[role]&&!meal.courses[role])return!0;if(st[role]){let rec=ke(t.country,meal.courses[role]);if(!rec||!pt(rec,t)||hebStreet(rec))return!0}}let ids=hebMealIds(meal);if(new Set(ids).size!==ids.length)return!0;let plat=ke(t.country,meal.courses.plat);return!plat||!hebOk(plat,meal.slot,hebCtx(i,r,idx,t))}let o=r.find(x=>x.id===meal.recipeId);return!o||!hebOk(o,meal.slot,hebCtx(i,r,idx,t))});if(e<0)break;let o=i[e],s=hebCtx(i,r,e,t),c=ht(r,o.slot,t,s,null,void 0,"hard",ut(o.slot)?`plat`:void 0)??ht(r,o.slot,t,s,null,void 0,"soft",ut(o.slot)?`plat`:void 0)??hebPickCourse(r,ut(o.slot)?`plat`:`plat`,t,hebDayHard(i,o.day,o),hebSoftUsed(i,o));if(!c)break;let rebuilt=hebRebuildMeal(o.day,o.slot,c,r,t,i,o);if(!rebuilt)break;i[e]=rebuilt}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'hebVar preserve structure',
)

// ——— hebAnimEnf keeps courses ———
must(
  'if(!u)break;i[s.i]={...s.m,recipeId:u.id,cost:lt(u,t)}}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}function hebVar(',
  'if(!u)break;let rebuilt=hebRebuildMeal(s.m.day,s.m.slot,u,r,t,i,s.m);if(!rebuilt)break;i[s.i]=rebuilt}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}function hebVar(',
  'hebAnimEnf preserve structure',
)

// ——— vt price bands: use plat band cost; rebuild courses ———
must(
  'function vt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e}));for(let e=0;e<i.length;e++){let n=i[e],a=dt(n.slot,t);if(ft(n.cost,a,!0))continue;let o=hebCtx(i,r,e,t),s=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,o)).map(e=>({r:e,c:lt(e,t)})).filter(e=>ft(e.c,a)||ft(e.c,a,!0)).sort((e,r)=>Math.abs(e.c-a.target)-Math.abs(r.c-a.target)||mt(r.r,t,o,null,n.slot)-mt(e.r,t,o,null,n.slot)),c=s[0];c&&(i[e]={...n,recipeId:c.r.id,cost:c.c})}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'function vt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e}));for(let e=0;e<i.length;e++){let n=i[e],a=dt(n.slot,t);if(ft(hebBandCost(n,t),a,!0))continue;let o=hebCtx(i,r,e,t),role=ut(n.slot)?`plat`:void 0,s=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,o)&&(!role||hebCourse(e)===role)&&!hebStreet(e)).map(e=>({r:e,c:lt(e,t)})).filter(e=>ft(e.c,a)||ft(e.c,a,!0)).sort((e,r)=>Math.abs(e.c-a.target)-Math.abs(r.c-a.target)||mt(r.r,t,o,null,n.slot)-mt(e.r,t,o,null,n.slot)),c=s[0];if(!c)continue;let rebuilt=hebRebuildMeal(n.day,n.slot,c.r,r,t,i,n);if(rebuilt)i[e]=rebuilt}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'vt bands + structure',
)

// ——— yt budget swaps rebuild courses ———
must(
  'function yt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=i.reduce((e,t)=>e+t.cost,0),o=0;for(;a>t.budget&&o<80;){o+=1;let e=i.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),n=i[e],s=hebCtx(i,r,e,t),c=dt(n.slot,t),l=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,s)).map(e=>({r:e,c:lt(e,t)})).filter(e=>e.c<n.cost-.3).sort((e,t)=>+!ft(e.c,c)-!ft(t.c,c)||e.c-t.c),u=l[0];if(!u)break;i[e]={...n,recipeId:u.r.id,cost:u.c},a=i.reduce((e,t)=>e+t.cost,0)}return{...e,meals:i,totalCost:a}}',
  'function yt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=rt({...e,meals:i},t),o=0;for(;a>t.budget&&o<80;){o+=1;let idx=i.reduce((best,meal,ix,arr)=>meal.cost>arr[best].cost?ix:best,0),meal=i[idx],ctx=hebCtx(i,r,idx,t),band=dt(meal.slot,t),cands=r.filter(rec=>rec.slots.includes(meal.slot)&&pt(rec,t)&&rec.id!==meal.recipeId&&hebOk(rec,meal.slot,ctx)&&(!ut(meal.slot)||hebCourse(rec)===`plat`)&&!hebStreet(rec)).map(rec=>({r:rec,c:lt(rec,t)})).filter(x=>x.c<hebBandCost(meal,t)-.3).sort((A,B)=>+!ft(A.c,band)-!ft(B.c,band)||A.c-B.c),pick=cands[0];if(!pick)break;let rebuilt=hebRebuildMeal(meal.day,meal.slot,pick.r,r,t,i,meal);if(!rebuilt)break;i[idx]=rebuilt,a=rt({...e,meals:i},t)}return{...e,meals:i,totalCost:i.reduce((x,y)=>x+y.cost,0)}}',
  'yt budget + structure',
)

// ——— Dt: full prefs coherence ———
must(
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{for(let m of e.meals){if(!m||!m.day||!m.slot||!m.recipeId){localStorage.removeItem(xt.plan);return null}if(ut(m.slot)){if(!m.courses||!m.courses.plat){localStorage.removeItem(xt.plan);return null}let pe=ke(`FR`,m.courses.plat);if(pe&&(hebStreet(pe)||hebCourse(pe)!==`plat`)){localStorage.removeItem(xt.plan);return null}}}for(let day of ot){let meals=e.meals.filter(m=>m.day===day&&ut(m.slot));if(meals.length<2)continue;let a=new Set(hebMealIds(meals[0])),b=hebMealIds(meals[1]);if(b.some(id=>a.has(id))){localStorage.removeItem(xt.plan);return null}}return e}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{let prefs=Tt();if(!hebPlanComplete(e,prefs)){localStorage.removeItem(xt.plan);return null}for(let m of e.meals){for(let id of hebMealIds(m)){let rec=ke(prefs.country,id);if(rec&&!pt(rec,prefs)){localStorage.removeItem(xt.plan);return null}}}return e}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'Dt prefs-complete gate',
)

// Sanity strings
for (const k of ['hebRebuildMeal', 'hebPlanComplete', 'hebBandCost', 'hebVar preserve']) {
  /* markers checked below */
}
if (!s.includes('hebRebuildMeal') || !s.includes('hebPlanComplete')) throw new Error('helpers missing')
if (s.includes('i[e]={...o,recipeId:c.id,cost:lt(c,t)}')) throw new Error('hebVar still strips courses')

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=coherent1')
html = html.replace(/hebdo\.cachebust\.[a-z0-9]+/, 'hebdo.cachebust.coherent1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(
  /\{url:"index.html",revision:"[a-f0-9]+"\}/,
  `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`,
)
writeFileSync(join(root, 'dist', 'sw.js'), sw)
console.log('✓ asset', newName)
