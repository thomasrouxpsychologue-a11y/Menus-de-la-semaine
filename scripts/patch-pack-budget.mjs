#!/usr/bin/env node
/**
 * Hard-constrain pack shopping total (rt) ≤ prefs.budget.
 * Fix mass→count pack conversion; tighten swaps by measured pack delta; mutualize sides.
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
let s = readFileSync(join(assets, jsName), 'utf8')

function must(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 220))
  s = s.replace(a, b)
  acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
  console.log('✓', label)
}

// ——— 1) Fix mass→count pack conversion (bread etc.) ———
must(
  't.family===`mass`&&e.family===`count`&&(o=e.baseQty*(a[e.canonical]??100)),t.family===`count`&&e.family!==`count`&&e.family!==`other`&&(o=Math.max(1,Math.ceil((e.baseQty,1))));',
  't.family===`mass`&&e.family===`count`&&(o=e.baseQty*(a[e.canonical]??100)),t.family===`count`&&e.family===`mass`&&(o=e.baseQty/({pain:350,"pain de campagne":400,baguette:250,oeufs:60,citron:100,citrons:100,avocat:200,avocats:200,camembert:250,comte:200,"buche de chevre":200}[e.canonical]||120)),t.family===`count`&&e.family!==`count`&&e.family!==`other`&&e.family!==`mass`&&(o=Math.max(1,Math.ceil(e.baseQty||1)));',
  'pack mass↔count conversion',
)

// Realistic pain packs: 1 miche ≈ several portions (packSize stays 1 loaf; grams conversion above)
must(
  '{id:`pain de campagne`,label:`Pain de campagne`,aisle:`Boulangerie`,packSize:1,family:`count`,packLabel:`1 miche / ½`,packPrice:2.2,local:!0},{id:`pain`,label:`Pain`,aisle:`Boulangerie`,packSize:1,family:`count`,packLabel:`1 pièce`,packPrice:1.5}',
  '{id:`pain de campagne`,label:`Pain de campagne`,aisle:`Boulangerie`,packSize:1,family:`count`,packLabel:`1 miche (~400 g)`,packPrice:2.2,local:!0},{id:`pain`,label:`Pain`,aisle:`Boulangerie`,packSize:1,family:`count`,packLabel:`1 miche (~350 g)`,packPrice:1.5}',
  'pain pack labels',
)

// ——— 2) Budget pick prefers mutualized sides (already in soft set) ———
must(
  'function hebPickCourse(pool,role,prefs,hardEx,softEx){let hard=hardEx||new Set,soft=softEx||new Set,a=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)a=a.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`);let prefer=a.filter(e=>!soft.has(e.id));if(!prefer.length)prefer=a;if(!prefer.length){prefer=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)prefer=prefer.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`)}if(!prefer.length)return null;prefer=[...prefer].sort((e,t)=>lt(e,prefs)-lt(t,prefs)||e.id.localeCompare(t.id));let rot=(hard.size*3+soft.size+role.length)%Math.min(3,prefer.length);return prefer[rot]}',
  'function hebPickCourse(pool,role,prefs,hardEx,softEx,budgetMode){let hard=hardEx||new Set,soft=softEx||new Set,a=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e)&&!hard.has(e.id));if(role===`plat`)a=a.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`);if(!a.length)return null;let prefer;if(budgetMode&&role!==`plat`){prefer=a.filter(e=>soft.has(e.id));if(!prefer.length)prefer=a}else{prefer=a.filter(e=>!soft.has(e.id));if(!prefer.length)prefer=a}prefer=[...prefer].sort((e,t)=>lt(e,prefs)-lt(t,prefs)||e.id.localeCompare(t.id));if(budgetMode)return prefer[0];let rot=(hard.size*3+soft.size+role.length)%Math.min(3,prefer.length);return prefer[rot]}',
  'hebPickCourse mutualize budgetMode',
)

// ——— 3) Fill in budget mode mutualizes sides ———
must(
  'function hebFillCourses(plat,pool,prefs,struct,hardEx,softEx){let st=struct||{entree:!0,plat:!0,fromage:!0,dessert:!0},hard=new Set(hardEx||[]),soft=new Set(softEx||[]),band=dt(`lunch`,prefs),cap=(band.max||9)*Math.max(1,prefs.people||2)*1.25;let p=plat&&hebCourse(plat)===`plat`&&!hebStreet(plat)&&!hard.has(plat.id)?plat:hebPickCourse(pool,`plat`,prefs,hard,soft);if(!p)return null;hard.add(p.id);let courses={plat:p.id},cost=lt(p,prefs);if(st.entree){let en=hebPickCourse(pool,`entree`,prefs,hard,soft);if(!en)return null;courses.entree=en.id,cost+=lt(en,prefs),hard.add(en.id)}if(st.fromage){let fr=hebPickCourse(pool,`fromage`,prefs,hard,soft);if(!fr)return null;courses.fromage=fr.id,cost+=lt(fr,prefs),hard.add(fr.id)}if(st.dessert){let de=hebPickCourse(pool,`dessert`,prefs,hard,soft);if(!de)return null;courses.dessert=de.id,cost+=lt(de,prefs),hard.add(de.id)}if(cost>cap){let sides=[`entree`,`fromage`,`dessert`].filter(e=>courses[e]);for(let role of sides){let cur=ke(prefs.country,courses[role]),ban=new Set([...hard,courses.plat,...sides.map(e=>courses[e]).filter(Boolean)]),alt=hebPickCourse(pool,role,prefs,ban,soft);if(alt&&lt(alt,prefs)<lt(cur,prefs)){cost+=lt(alt,prefs)-lt(cur,prefs);courses[role]=alt.id;hard.add(alt.id)}}cost=Math.min(cost,cap)}return{courses,platRec:p,cost}}',
  'function hebFillCourses(plat,pool,prefs,struct,hardEx,softEx,budgetMode){let st=struct||{entree:!0,plat:!0,fromage:!0,dessert:!0},hard=new Set(hardEx||[]),soft=new Set(softEx||[]),band=dt(`lunch`,prefs),cap=(band.max||9)*Math.max(1,prefs.people||2)*1.25;let p=plat&&hebCourse(plat)===`plat`&&!hebStreet(plat)&&!hard.has(plat.id)?plat:hebPickCourse(pool,`plat`,prefs,hard,soft,budgetMode);if(!p)return null;hard.add(p.id);let courses={plat:p.id},cost=lt(p,prefs);if(st.entree){let en=hebPickCourse(pool,`entree`,prefs,hard,soft,budgetMode);if(!en)return null;courses.entree=en.id,cost+=lt(en,prefs),hard.add(en.id)}if(st.fromage){let fr=hebPickCourse(pool,`fromage`,prefs,hard,soft,budgetMode);if(!fr)return null;courses.fromage=fr.id,cost+=lt(fr,prefs),hard.add(fr.id)}if(st.dessert){let de=hebPickCourse(pool,`dessert`,prefs,hard,soft,budgetMode);if(!de)return null;courses.dessert=de.id,cost+=lt(de,prefs),hard.add(de.id)}if(cost>cap){let sides=[`entree`,`fromage`,`dessert`].filter(e=>courses[e]);for(let role of sides){let cur=ke(prefs.country,courses[role]),ban=new Set([...hard]),alt=hebPickCourse(pool,role,prefs,ban,soft,!0);if(alt&&lt(alt,prefs)<lt(cur,prefs)){cost+=lt(alt,prefs)-lt(cur,prefs);courses[role]=alt.id;hard.add(alt.id)}}cost=Math.min(cost,cap)}return{courses,platRec:p,cost}}',
  'hebFillCourses budgetMode',
)

// ——— 4) Rebuild helper accepts budgetMode ———
must(
  'function hebRebuildMeal(day,slot,plat,pool,prefs,meals,except){if(!ut(slot)){if(!plat||!pt(plat,prefs))return null;return{day,slot,recipeId:plat.id,cost:lt(plat,prefs)}}let hard=hebDayHard(meals,day,except),soft=hebSoftUsed(meals,except),filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,soft);if(!filled)filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,new Set);if(!filled)return null;return{day,slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}',
  'function hebRebuildMeal(day,slot,plat,pool,prefs,meals,except,budgetMode){if(!ut(slot)){if(!plat||!pt(plat,prefs))return null;return{day,slot,recipeId:plat.id,cost:lt(plat,prefs)}}let hard=hebDayHard(meals,day,except),soft=hebSoftUsed(meals,except),filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,soft,budgetMode);if(!filled)filled=hebFillCourses(plat,pool,prefs,hebDayStruct(prefs,day),hard,new Set,budgetMode);if(!filled)return null;return{day,slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}',
  'hebRebuildMeal budgetMode',
)

// ——— 5) Replace hebEnforceBudget with pack-delta tightener ———
must(
  'function hebEnforceBudget(e,t,n){let r=n??Oe(t.country),i=hebBudgetHard(e,t,r),a=0;while(rt(i,t)>t.budget&&a<40){a+=1;let idx=i.meals.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),meal=i.meals[idx];if(!ut(meal.slot))break;let cheap=r.filter(e=>!hebStreet(e)&&hebCourse(e)===`plat`&&e.slots.includes(meal.slot)&&pt(e,t)&&(e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`)).map(e=>({r:e,c:lt(e,t)})).sort((e,t)=>e.c-t.c)[0];if(!cheap)break;let dayHard=new Set(i.meals.filter(m=>m.day===meal.day&&m!==meal).flatMap(m=>hebMealIds(m))),filled=hebFillCourses(cheap.r,r,t,hebDayStruct(t,meal.day),dayHard,new Set(i.meals.flatMap(m=>hebMealIds(m))));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}i.totalCost=rt(i,t);return i}',
  'function hebEnforceBudget(e,t,n){let r=n??Oe(t.country).filter(S),i={...e,meals:e.meals.map(m=>({...m}))};i=hebBudgetHard(i,t,r);let guard=0;const packTotal=()=>rt(i,t);while(packTotal()>t.budget&&guard<220){guard+=1;let before=packTotal(),best=null;for(let idx=0;idx<i.meals.length;idx++){let meal=i.meals[idx],dayHard=hebDayHard(i.meals,meal.day,meal),soft=hebSoftUsed(i.meals,meal);if(ut(meal.slot)){let roles=[`dessert`,`fromage`,`entree`,`plat`];for(let role of roles){let st=hebDayStruct(t,meal.day);if(role!==`plat`&&!st[role])continue;let curId=meal.courses&&meal.courses[role],cands=r.filter(rec=>hebCourse(rec)===role&&pt(rec,t)&&!hebStreet(rec)&&!dayHard.has(rec.id)&&(role!==`plat`||rec.hasVeggies&&rec.hasCarbs&&rec.protein&&rec.protein!==`none`)).sort((a,b)=>lt(a,t)-lt(b,t));for(let cand of cands.slice(0,8)){if(cand.id===curId)continue;let trialMeals=i.meals.map(m=>({...m,courses:m.courses?{...m.courses}:m.courses}));let trial={...meal,courses:{...(meal.courses||{})}};if(role===`plat`){let rebuilt=hebRebuildMeal(meal.day,meal.slot,cand,r,t,trialMeals,meal,!0);if(!rebuilt)continue;trialMeals[idx]=rebuilt}else{trial.courses[role]=cand.id;trial.recipeId=(trial.courses.plat||meal.recipeId);trial.cost=[`entree`,`plat`,`fromage`,`dessert`].reduce((sum,k)=>{let id=trial.courses[k];if(!id)return sum;let rec=ke(t.country,id);return sum+(rec?lt(rec,t):0)},0);trialMeals[idx]=trial}let after=rt({...i,meals:trialMeals},t),delta=after-before;if(delta<-.05&&(!best||delta<best.delta))best={delta,idx,meal:trialMeals[idx]}}} }else{let cands=r.filter(rec=>rec.slots.includes(meal.slot)&&pt(rec,t)&&rec.id!==meal.recipeId).sort((a,b)=>lt(a,t)-lt(b,t)).slice(0,8);for(let cand of cands){let trialMeals=i.meals.map((m,ix)=>ix===idx?{day:meal.day,slot:meal.slot,recipeId:cand.id,cost:lt(cand,t)}:m),after=rt({...i,meals:trialMeals},t),delta=after-before;if(delta<-.05&&(!best||delta<best.delta))best={delta,idx,meal:trialMeals[idx]}}} }}if(!best)break;i.meals[best.idx]=best.meal}if(packTotal()>t.budget){for(let idx=0;idx<i.meals.length&&packTotal()>t.budget;idx++){let meal=i.meals[idx];if(!ut(meal.slot))continue;let cheap=r.filter(rec=>hebCourse(rec)===`plat`&&!hebStreet(rec)&&pt(rec,t)&&rec.hasVeggies&&rec.hasCarbs&&rec.protein&&rec.protein!==`none`).sort((a,b)=>lt(a,t)-lt(b,t))[0];if(!cheap)break;let rebuilt=hebRebuildMeal(meal.day,meal.slot,cheap,r,t,i.meals,meal,!0);if(rebuilt&&rt({...i,meals:i.meals.map((m,ix)=>ix===idx?rebuilt:m)},t)<packTotal()-.05)i.meals[idx]=rebuilt}}i.totalCost=packTotal();return i}',
  'hebEnforceBudget pack-delta tightener',
)

// Sanity: still have coherence helpers
for (const k of ['hebPlanComplete', 'hebRebuildMeal', 'hebDayHard', 'dayHard']) {
  if (!s.includes(k === 'dayHard' ? 'hebDayHard' : k)) throw new Error('lost ' + k)
}

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(join(assets, jsName))
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=pack1')
html = html.replace(/hebdo\.cachebust\.[a-z0-9]+/, 'hebdo.cachebust.pack1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(
  /\{url:"index.html",revision:"[a-f0-9]+"\}/,
  `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`,
)
writeFileSync(join(root, 'dist', 'sw.js'), sw)
console.log('✓ asset', newName)
