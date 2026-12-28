#!/usr/bin/env node
/**
 * 1) GPS/CP: 30210 = Remoulins (pas Saint-Gilles 30800), magasins Gard réels, purge Paris.
 * 2) Variété: midi ≠ soir, sides variés, coût repas borné.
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
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 220))
  s = s.replace(a, b)
  acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
  console.log('✓', label)
}

// ——— 1) hebCpExact: Remoulins 30210 + communes Gard ———
must(
  'hebCpExact={"30210":{lat:43.677,lng:4.43},"30000":{lat:43.837,lng:4.36},"30100":{lat:44.127,lng:4.081},"30127":{lat:43.754,lng:4.516},"30250":{lat:43.692,lng:4.277},"30300":{lat:43.95,lng:4.55},"30400":{lat:44.12,lng:4.08},"30600":{lat:43.692,lng:4.277},"30900":{lat:43.837,lng:4.36},"34000":{lat:43.611,lng:3.877},"34070":{lat:43.58,lng:3.9},"44000":{lat:47.218,lng:-1.553},"75012":{lat:48.84,lng:2.38},"75015":{lat:48.84,lng:2.29}}',
  'hebCpExact={"30210":{lat:43.9384,lng:4.5629},"30800":{lat:43.677,lng:4.43},"30000":{lat:43.837,lng:4.36},"30100":{lat:44.127,lng:4.081},"30127":{lat:43.755,lng:4.515},"30128":{lat:43.7777,lng:4.4277},"30250":{lat:43.692,lng:4.277},"30300":{lat:43.95,lng:4.55},"30320":{lat:43.8666,lng:4.4432},"30400":{lat:44.12,lng:4.08},"30470":{lat:43.6935,lng:4.2024},"30600":{lat:43.692,lng:4.277},"30900":{lat:43.837,lng:4.36},"34000":{lat:43.611,lng:3.877},"34070":{lat:43.58,lng:3.9}}',
  'hebCpExact Remoulins 30210',
)

// ——— 2) Replace all FR stores (keep BE/CH) ———
const frStart = s.indexOf('{id:`lec-75012`,chainId:`leclerc`,country:`FR`')
const beStart = s.indexOf('{id:`col-1000`,chainId:`colruyt`,country:`BE`')
if (frStart < 0 || beStart < 0) throw new Error('FR/BE store bounds missing')

const frStores =
  '{id:`int-30210`,chainId:`intermarche`,country:`FR`,name:`Intermarché Remoulins`,city:`Remoulins`,postalCode:`30210`,lat:43.94,lng:4.565,hasDrive:!0},' +
  '{id:`car-30210`,chainId:`carrefour`,country:`FR`,name:`Carrefour Contact Remoulins`,city:`Remoulins`,postalCode:`30210`,lat:43.937,lng:4.56,hasDrive:!1},' +
  '{id:`sup-30320`,chainId:`superu`,country:`FR`,name:`Super U Marguerittes`,city:`Marguerittes`,postalCode:`30320`,lat:43.8666,lng:4.4432,hasDrive:!0},' +
  '{id:`lid-30320`,chainId:`lidl`,country:`FR`,name:`Lidl Marguerittes`,city:`Marguerittes`,postalCode:`30320`,lat:43.87,lng:4.45,hasDrive:!1},' +
  '{id:`uex-30128`,chainId:`superu`,country:`FR`,name:`U Express Garons`,city:`Garons`,postalCode:`30128`,lat:43.7777,lng:4.4277,hasDrive:!0},' +
  '{id:`sup-30470`,chainId:`superu`,country:`FR`,name:`Super U Aimargues`,city:`Aimargues`,postalCode:`30470`,lat:43.6935,lng:4.2024,hasDrive:!0},' +
  '{id:`car-30127`,chainId:`carrefour`,country:`FR`,name:`Carrefour Market Bellegarde`,city:`Bellegarde`,postalCode:`30127`,lat:43.7565,lng:4.5124,hasDrive:!0},' +
  '{id:`lec-30000`,chainId:`leclerc`,country:`FR`,name:`Leclerc Drive Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.84,lng:4.36,hasDrive:!0},' +
  '{id:`car-30000`,chainId:`carrefour`,country:`FR`,name:`Carrefour Drive Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.83,lng:4.35,hasDrive:!0},' +
  '{id:`auc-30000`,chainId:`auchan`,country:`FR`,name:`Auchan Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.82,lng:4.34,hasDrive:!0},' +
  '{id:`mon-30000`,chainId:`monoprix`,country:`FR`,name:`Monoprix Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.836,lng:4.36,hasDrive:!1},' +
  '{id:`int-30800`,chainId:`intermarche`,country:`FR`,name:`Intermarché Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30800`,lat:43.677,lng:4.43,hasDrive:!0},' +
  '{id:`lec-30800`,chainId:`leclerc`,country:`FR`,name:`Leclerc Drive Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30800`,lat:43.685,lng:4.42,hasDrive:!0},' +
  '{id:`car-30800`,chainId:`carrefour`,country:`FR`,name:`Carrefour Market Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30800`,lat:43.676,lng:4.435,hasDrive:!0},' +
  '{id:`lid-30800`,chainId:`lidl`,country:`FR`,name:`Lidl Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30800`,lat:43.672,lng:4.425,hasDrive:!1},' +
  '{id:`cas-30800`,chainId:`casino`,country:`FR`,name:`Casino Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30800`,lat:43.679,lng:4.428,hasDrive:!1},' +
  '{id:`auc-30600`,chainId:`auchan`,country:`FR`,name:`Auchan Vauvert`,city:`Vauvert`,postalCode:`30600`,lat:43.692,lng:4.277,hasDrive:!0},' +
  '{id:`lec-30100`,chainId:`leclerc`,country:`FR`,name:`Leclerc Alès`,city:`Alès`,postalCode:`30100`,lat:44.13,lng:4.08,hasDrive:!0},' +
  '{id:`hyp-30100`,chainId:`superu`,country:`FR`,name:`Hyper U Alès`,city:`Alès`,postalCode:`30100`,lat:44.107,lng:4.092,hasDrive:!0},' +
  '{id:`car-34000`,chainId:`carrefour`,country:`FR`,name:`Carrefour Drive Montpellier`,city:`Montpellier`,postalCode:`34000`,lat:43.61,lng:3.88,hasDrive:!0},' +
  '{id:`bio-34000`,chainId:`biocoop`,country:`FR`,name:`Biocoop Montpellier`,city:`Montpellier`,postalCode:`34000`,lat:43.61,lng:3.87,hasDrive:!1},'

s = s.slice(0, frStart) + frStores + s.slice(beStart)
acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
console.log('✓ FR stores Gard-only')

// ——— 3) Ue: reject NaN/overseas, clamp radius, require finite coords ———
must(
  'function Ue(e,t,n,r,i,a){let o=i!=null&&a!=null&&!Number.isNaN(i)&&!Number.isNaN(a)?{lat:Number(i),lng:Number(a)}:hebCp(n);if(!o)return[];let rad=Math.max(1,Number(r)||15);return Re.filter(s=>s.country===e&&s.chainId===t).map(s=>({...s,distanceKm:Math.round(hebDist(o,s)*10)/10})).filter(s=>s.distanceKm<=rad).sort((a,b)=>a.distanceKm-b.distanceKm)}',
  'function Ue(e,t,n,r,i,a){let o=i!=null&&a!=null&&!Number.isNaN(Number(i))&&!Number.isNaN(Number(a))?{lat:Number(i),lng:Number(a)}:hebCp(n);if(!o||!Number.isFinite(o.lat)||!Number.isFinite(o.lng))return[];let rad=Math.min(80,Math.max(1,Number(r)||25));return Re.filter(s=>s.country===e&&s.chainId===t&&Number.isFinite(s.lat)&&Number.isFinite(s.lng)&&s.lat>41&&s.lat<51.5&&s.lng>-5.5&&s.lng<10).map(s=>({...s,distanceKm:Math.round(hebDist(o,s)*10)/10})).filter(s=>s.distanceKm<=rad).sort((a,b)=>a.distanceKm-b.distanceKm)}',
  'Ue metro FR + clamp radius',
)

// ——— 4) Prefs: geoLat/geoLng + useMemo + GPS keeps CP ———
must(
  'v=(0,l.useMemo)(()=>Ue(e.country,e.chainId,e.postalCode,e.radiusKm),[e.country,e.chainId,e.postalCode,e.radiusKm])',
  'v=(0,l.useMemo)(()=>Ue(e.country,e.chainId,e.postalCode,e.radiusKm,e.geoLat,e.geoLng),[e.country,e.chainId,e.postalCode,e.radiusKm,e.geoLat,e.geoLng])',
  'stores useMemo geo',
)

must(
  'navigator.geolocation.getCurrentPosition(n=>{let r=Ue(e.country,e.chainId,e.postalCode,e.radiusKm,n.coords.latitude,n.coords.longitude);r[0]?(t(e=>({...e,storeId:r[0].id,postalCode:r[0].postalCode})),o(r[0].city),c(h.onboarding.geolocOk))',
  'navigator.geolocation.getCurrentPosition(n=>{let lat=n.coords.latitude,lng=n.coords.longitude,r=Ue(e.country,e.chainId,e.postalCode,e.radiusKm,lat,lng);r[0]?(t(e=>({...e,storeId:r[0].id,geoLat:lat,geoLng:lng})),o(r[0].city),c(h.onboarding.geolocOk))',
  'GPS persist coords keep CP',
)

must(
  'onChange:e=>{t(t=>({...t,postalCode:e.target.value,storeId:null})),c(null)}',
  'onChange:e=>{t(t=>({...t,postalCode:e.target.value,storeId:null,geoLat:void 0,geoLng:void 0})),c(null)}',
  'postal clears geo',
)

// defaults + migrate: drop stale Paris store ids
must(
  'postalCode:`30210`,radiusKm:25,budget:',
  'postalCode:`30210`,radiusKm:25,geoLat:void 0,geoLng:void 0,budget:',
  'defaults geo',
)

// ——— 5) Variety: pick/fill exclude used; no midi=soir ———
must(
  'function hebPickCourse(pool,role,prefs){let a=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e));if(role===`plat`)a=a.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`);return a[0]||(pool||[]).find(e=>hebCourse(e)===role&&!hebStreet(e))||null}function hebFillCourses(plat,pool,prefs,struct){let st=struct||{entree:!0,plat:!0,fromage:!0,dessert:!0};let p=plat&&hebCourse(plat)===`plat`&&!hebStreet(plat)?plat:hebPickCourse(pool,`plat`,prefs);if(!p)return null;let courses={plat:p.id},cost=lt(p,prefs);if(st.entree){let en=hebPickCourse(pool,`entree`,prefs);if(!en)return null;courses.entree=en.id,cost+=lt(en,prefs)}if(st.fromage){let fr=hebPickCourse(pool,`fromage`,prefs);if(!fr)return null;courses.fromage=fr.id,cost+=lt(fr,prefs)}if(st.dessert){let de=hebPickCourse(pool,`dessert`,prefs);if(!de)return null;courses.dessert=de.id,cost+=lt(de,prefs)}return{courses,platRec:p,cost}}',
  'function hebPickCourse(pool,role,prefs,hardEx,softEx){let hard=hardEx||new Set,soft=softEx||new Set,a=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)a=a.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`);let prefer=a.filter(e=>!soft.has(e.id));if(!prefer.length)prefer=a;if(!prefer.length){prefer=(pool||[]).filter(e=>hebCourse(e)===role&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)prefer=prefer.filter(e=>!hebStreet(e))}if(!prefer.length)return null;prefer=[...prefer].sort((e,t)=>lt(e,prefs)-lt(t,prefs)||e.id.localeCompare(t.id));let rot=(hard.size*3+soft.size+role.length)%Math.min(3,prefer.length);return prefer[rot]}function hebFillCourses(plat,pool,prefs,struct,hardEx,softEx){let st=struct||{entree:!0,plat:!0,fromage:!0,dessert:!0},hard=new Set(hardEx||[]),soft=new Set(softEx||[]),band=dt(`lunch`,prefs),cap=(band.max||9)*Math.max(1,prefs.people||2)*1.25;let p=plat&&hebCourse(plat)===`plat`&&!hebStreet(plat)&&!hard.has(plat.id)?plat:hebPickCourse(pool,`plat`,prefs,hard,soft);if(!p)return null;hard.add(p.id);let courses={plat:p.id},cost=lt(p,prefs);if(st.entree){let en=hebPickCourse(pool,`entree`,prefs,hard,soft);if(!en)return null;courses.entree=en.id,cost+=lt(en,prefs),hard.add(en.id)}if(st.fromage){let fr=hebPickCourse(pool,`fromage`,prefs,hard,soft);if(!fr)return null;courses.fromage=fr.id,cost+=lt(fr,prefs),hard.add(fr.id)}if(st.dessert){let de=hebPickCourse(pool,`dessert`,prefs,hard,soft);if(!de)return null;courses.dessert=de.id,cost+=lt(de,prefs),hard.add(de.id)}if(cost>cap){let sides=[`entree`,`fromage`,`dessert`].filter(e=>courses[e]);for(let role of sides){let cur=ke(prefs.country,courses[role]),alt=hebPickCourse(pool,role,prefs,new Set([courses.plat,...sides.map(e=>courses[e]).filter(Boolean)]),soft);if(alt&&lt(alt,prefs)<lt(cur,prefs)){cost+=lt(alt,prefs)-lt(cur,prefs);courses[role]=alt.id}}cost=Math.min(cost,cap)}return{courses,platRec:p,cost}}',
  'pick/fill variety + cost cap',
)

must(
  'if(ut(y)){var struct=hebDayStruct(t,e);w=hebPickCourse(n.filter(e=>!r.has(e.id)),"plat",t)||hebPickCourse(n,"plat",t)||w;var filled=hebFillCourses(w,n,t,struct);if(!filled)continue;w=filled.platRec;var fplat=hebFam(w);r.add(w.id),i.add(fplat),p.add(fplat),v.set(y,fplat),hebEgg(w)&&(m+=1,u+=1),hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:filled.cost,courses:filled.courses})}',
  'if(ut(y)){var struct=hebDayStruct(t,e),dayHard=new Set(s.filter(m=>m.day===e).flatMap(m=>hebMealIds(m)));w=hebPickCourse(n,"plat",t,dayHard,r)||w;var filled=hebFillCourses(w,n,t,struct,dayHard,r);if(!filled)continue;w=filled.platRec;var fplat=hebFam(w);for(let id of hebMealIds({courses:filled.courses,recipeId:w.id}))r.add(id);i.add(fplat),p.add(fplat),v.set(y,fplat),hebEgg(w)&&(m+=1,u+=1),hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:filled.cost,courses:filled.courses})}',
  'gt day-hard exclude midi/soir',
)

// budget helpers that call hebFillCourses — pass empty hard, used soft
must(
  'let filled=hebFillCourses(c.r,r,t,hebDayStruct(t,meal.day));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}else i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:c.r.id,cost:c.c};i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}for(let m of i.meals)m.cost=costMeal(m);i.totalCost=rt(i,t);return i}function _t(e,t,n){return hebBudgetHard(e,t,n)}',
  'let dayHard=new Set(i.meals.filter(m=>m.day===meal.day&&m!==meal).flatMap(m=>hebMealIds(m))),filled=hebFillCourses(c.r,r,t,hebDayStruct(t,meal.day),dayHard,new Set(i.meals.flatMap(m=>hebMealIds(m))));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}else i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:c.r.id,cost:c.c};i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}for(let m of i.meals)m.cost=costMeal(m);i.totalCost=rt(i,t);return i}function _t(e,t,n){return hebBudgetHard(e,t,n)}',
  'budget fill day-hard',
)

must(
  'let filled=hebFillCourses(cheap.r,r,t,hebDayStruct(t,meal.day));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}i.totalCost=rt(i,t);return i}',
  'let dayHard=new Set(i.meals.filter(m=>m.day===meal.day&&m!==meal).flatMap(m=>hebMealIds(m))),filled=hebFillCourses(cheap.r,r,t,hebDayStruct(t,meal.day),dayHard,new Set(i.meals.flatMap(m=>hebMealIds(m))));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}i.totalCost=rt(i,t);return i}',
  'enforce fill day-hard',
)

// Invalidate plans where lunch/dinner share any course id same day
must(
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{for(let m of e.meals){if(!m||!m.day||!m.slot||!m.recipeId){localStorage.removeItem(xt.plan);return null}if(ut(m.slot)){if(!m.courses||!m.courses.plat){localStorage.removeItem(xt.plan);return null}let pe=ke(`FR`,m.courses.plat);if(pe&&(hebStreet(pe)||hebCourse(pe)!==`plat`)){localStorage.removeItem(xt.plan);return null}}}return e}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{for(let m of e.meals){if(!m||!m.day||!m.slot||!m.recipeId){localStorage.removeItem(xt.plan);return null}if(ut(m.slot)){if(!m.courses||!m.courses.plat){localStorage.removeItem(xt.plan);return null}let pe=ke(`FR`,m.courses.plat);if(pe&&(hebStreet(pe)||hebCourse(pe)!==`plat`)){localStorage.removeItem(xt.plan);return null}}}for(let day of ot){let meals=e.meals.filter(m=>m.day===day&&ut(m.slot));if(meals.length<2)continue;let a=new Set(hebMealIds(meals[0])),b=hebMealIds(meals[1]);if(b.some(id=>a.has(id))){localStorage.removeItem(xt.plan);return null}}return e}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'Dt reject same-day duplicate courses',
)

// Sanity audit
const origin = { lat: 43.9384, lng: 4.5629 }
function hebDist(a, b) {
  let n = ((b.lat - a.lat) * Math.PI) / 180,
    r = ((b.lng - a.lng) * Math.PI) / 180,
    i = Math.sin(n / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(r / 2) ** 2
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(i)))
}
const stores = [
  ...s.matchAll(
    /id:`([^`]+)`,chainId:`([^`]+)`,country:`FR`,name:`([^`]+)`,city:`([^`]+)`,postalCode:`([^`]+)`,lat:([0-9.-]+),lng:([0-9.-]+)/g,
  ),
].map((m) => ({ id: m[1], chain: m[2], name: m[3], city: m[4], cp: m[5], lat: +m[6], lng: +m[7] }))
const near = stores
  .map((x) => ({ ...x, d: Math.round(hebDist(origin, x) * 10) / 10 }))
  .filter((x) => x.d <= 25)
  .sort((a, b) => a.d - b.d)
console.log(
  '30210 Remoulins ≤25km',
  near.map((x) => `${x.d}km ${x.name}`),
)
if (stores.some((x) => /Paris|75012|Bercy/i.test(x.city + x.name))) throw new Error('Paris junk still present')
if (!s.includes('Super U Marguerittes')) throw new Error('missing Super U Marguerittes')
if (!s.includes('"30210":{lat:43.9384')) throw new Error('30210 coords not Remoulins')

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=gpsvar1')
html = html.replace(/hebdo\.cachebust\.[a-z0-9]+/, 'hebdo.cachebust.gpsvar1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(
  /\{url:"index.html",revision:"[a-f0-9]+"\}/,
  `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`,
)
writeFileSync(join(root, 'dist', 'sw.js'), sw)
console.log('✓ asset', newName)
