#!/usr/bin/env node
/**
 * Structure repas par jour (entrée/plat/fromage/dessert/plat unique)
 * + correction services incomplets (jamais dessert/entrée seul en midi/soir).
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as acorn from 'acorn'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js') && !f.includes('BBEE'))
if (!jsName) throw new Error('no dist js')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function must(a, b, label) {
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 180))
  s = s.replace(a, b)
  acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
  console.log('✓', label)
}

const FULL = '{entree:!0,plat:!0,fromage:!0,dessert:!0}'
const UNIQUE = '{entree:!1,plat:!0,fromage:!1,dessert:!1}'

// ——— 1) Defaults + migrate ———
must(
  'includeBreakfast:!0,includeSnack:!0,menuTheme:`mixte`,cuisines:[],diets:[],exclusions:[],allergens:[],pantryIds:[]});',
  `includeBreakfast:!0,includeSnack:!0,menuTheme:\`mixte\`,cuisines:[],diets:[],exclusions:[],allergens:[],pantryIds:[],mealStructure:Object.fromEntries(ot.map(e=>[e,${FULL}]))});`,
  'default mealStructure',
)

must(
  'includeBreakfast:e.includeBreakfast!==!1,includeSnack:e.includeSnack!==!1,cuisines:Array.isArray(e.cuisines)?e.cuisines:[],exclusions:Array.isArray(e.exclusions)?e.exclusions:[],allergens:Array.isArray(e.allergens)?e.allergens:[],pantryIds:Array.isArray(e.pantryIds)?e.pantryIds:[]}',
  `includeBreakfast:e.includeBreakfast!==!1,includeSnack:e.includeSnack!==!1,cuisines:Array.isArray(e.cuisines)?e.cuisines:[],exclusions:Array.isArray(e.exclusions)?e.exclusions:[],allergens:Array.isArray(e.allergens)?e.allergens:[],pantryIds:Array.isArray(e.pantryIds)?e.pantryIds:[],mealStructure:(()=>{let d=Object.fromEntries(ot.map(e=>[e,${FULL}]));if(e.mealStructure&&typeof e.mealStructure==\`object\`){for(let day of ot){let x=e.mealStructure[day];if(x&&typeof x==\`object\`){if(x.mode===\`unique\`||x.platUnique)d[day]=${UNIQUE};else if(x.mode===\`complet\`)d[day]=${FULL};else d[day]={entree:x.entree!==!1,plat:!0,fromage:x.fromage!==!1,dessert:x.dessert!==!1}}}}return d})()}`,
  'migrate mealStructure',
)

// ——— 2) i18n ———
must(
  'mealsHint:`Désactivez ce que vous ne voulez pas planifier — la semaine, les courses et le budget s’adaptent.`,menuTheme:',
  'mealsHint:`Désactivez ce que vous ne voulez pas planifier — la semaine, les courses et le budget s’adaptent.`,mealStructure:`Structure des repas`,mealStructureHint:`Par jour : service complet, plat unique, ou compose entrée / plat / fromage / dessert.`,structComplet:`Complet`,structUnique:`Plat unique`,structCustom:`Sur mesure`,menuTheme:',
  'i18n structure',
)

// ——— 3) Helpers pick/fill + day struct ———
if (!s.includes('function hebDayStruct(')) {
  must(
    'function hebClassicPlat(e){',
    'function hebDayStruct(prefs,day){let d=prefs.mealStructure&&prefs.mealStructure[day];return d&&typeof d==`object`?{entree:d.entree!==!1,plat:!0,fromage:d.fromage!==!1,dessert:d.dessert!==!1}:{entree:!0,plat:!0,fromage:!0,dessert:!0}}function hebPickCourse(pool,role,prefs){let a=(pool||[]).filter(e=>hebCourse(e)===role&&pt(e,prefs)&&!hebStreet(e));if(role===`plat`)a=a.filter(e=>e.hasVeggies&&e.hasCarbs&&e.protein&&e.protein!==`none`);return a[0]||(pool||[]).find(e=>hebCourse(e)===role&&!hebStreet(e))||null}function hebFillCourses(plat,pool,prefs,struct){let st=struct||{entree:!0,plat:!0,fromage:!0,dessert:!0};let p=plat&&hebCourse(plat)===`plat`&&!hebStreet(plat)?plat:hebPickCourse(pool,`plat`,prefs);if(!p)return null;let courses={plat:p.id},cost=lt(p,prefs);if(st.entree){let en=hebPickCourse(pool,`entree`,prefs);if(!en)return null;courses.entree=en.id,cost+=lt(en,prefs)}if(st.fromage){let fr=hebPickCourse(pool,`fromage`,prefs);if(!fr)return null;courses.fromage=fr.id,cost+=lt(fr,prefs)}if(st.dessert){let de=hebPickCourse(pool,`dessert`,prefs);if(!de)return null;courses.dessert=de.id,cost+=lt(de,prefs)}return{courses,platRec:p,cost}}function hebClassicPlat(e){',
    'hebDayStruct + fill helpers',
  )
}

// ——— 4) Generator: respect day structure, never lone sides ———
const gtOld =
  'w=(pickR=>pickR(ut(y)?"plat":void 0))(role=>ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"hard",role)??ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"soft",role)??ht(n,y,t,x,null,void 0,"soft",role)??ht(n,y,t,x,null,void 0,"any",role));w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id)&&(!ut(y)||hebCourse(e)==="plat"))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n.find(e=>e.slots.includes(y)&&e.timeMin<=t.maxCookMin)??n[0];var pickSide=role=>ht(n,y,t,x,null,void 0,"hard",role)??ht(n,y,t,x,null,void 0,"soft",role)??ht(n,y,t,x,null,void 0,"any",role);var reg=rec=>{var f=hebFam(rec);r.add(rec.id),i.add(f),p.add(f)},courses,cost=lt(w,t);if(ut(y)){reg(w);var en=pickSide("entree")||n.find(e=>hebCourse(e)==="entree"&&pt(e,t)&&!r.has(e.id)),fr=pickSide("fromage")||n.find(e=>hebCourse(e)==="fromage"&&pt(e,t)&&!r.has(e.id)),de=pickSide("dessert")||n.find(e=>hebCourse(e)==="dessert"&&pt(e,t)&&!r.has(e.id));en&&reg(en),fr&&reg(fr),de&&reg(de),courses={entree:en&&en.id||w.id,plat:w.id,fromage:fr&&fr.id||w.id,dessert:de&&de.id||w.id},cost=lt(w,t)+(en?lt(en,t):0)+(fr?lt(fr,t):0)+(de?lt(de,t):0)}else reg(w);var T=hebFam(w);v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),ut(y)&&hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push(courses?{day:e,slot:y,recipeId:w.id,cost,courses}:{day:e,slot:y,recipeId:w.id,cost})'

const gtNew =
  'w=ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"hard",ut(y)?"plat":void 0)??ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"soft",ut(y)?"plat":void 0)??ht(n,y,t,x,null,void 0,"any",ut(y)?"plat":void 0);if(ut(y)){var struct=hebDayStruct(t,e);w=hebPickCourse(n.filter(e=>!r.has(e.id)),"plat",t)||hebPickCourse(n,"plat",t)||w;var filled=hebFillCourses(w,n,t,struct);if(!filled)continue;w=filled.platRec;var fplat=hebFam(w);r.add(w.id),i.add(fplat),p.add(fplat),v.set(y,fplat),hebEgg(w)&&(m+=1,u+=1),hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:filled.cost,courses:filled.courses})}else{w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n[0];var T=hebFam(w);r.add(w.id),i.add(T),p.add(T),v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:lt(w,t)})}'

must(gtOld, gtNew, 'gt day structure')

// ——— 5) Budget keep structure ———
must(
  'if(!c)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:c.r.id,cost:c.c},i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}for(let m of i.meals)m.cost=costMeal(m);i.totalCost=rt(i,t);return i}function _t(e,t,n){return hebBudgetHard(e,t,n)}',
  'if(!c)break;if(ut(meal.slot)){let filled=hebFillCourses(c.r,r,t,hebDayStruct(t,meal.day));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}else i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:c.r.id,cost:c.c};i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}for(let m of i.meals)m.cost=costMeal(m);i.totalCost=rt(i,t);return i}function _t(e,t,n){return hebBudgetHard(e,t,n)}',
  'budget keep structure',
)

must(
  'let courses=meal.courses?{...meal.courses,plat:cheap.r.id}:null;i.meals[idx]=courses?{...meal,recipeId:cheap.r.id,courses,cost:hebMealIds({...meal,courses,recipeId:cheap.r.id}).reduce((sum,id)=>{let rec=ke(t.country,id);return sum+(rec?lt(rec,t):0)},0)}:{day:meal.day,slot:meal.slot,recipeId:cheap.r.id,cost:cheap.c}}i.totalCost=rt(i,t);return i}',
  'let filled=hebFillCourses(cheap.r,r,t,hebDayStruct(t,meal.day));if(!filled)break;i.meals[idx]={day:meal.day,slot:meal.slot,recipeId:filled.platRec.id,cost:filled.cost,courses:filled.courses}}i.totalCost=rt(i,t);return i}',
  'enforce keep structure',
)

// ——— 6) loadPlan: reject incomplete vs structure ———
must(
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{e.meals=e.meals.filter(e=>e&&e.day&&e.slot&&e.recipeId).map(e=>{let t=e.courses;if(t&&typeof t==`object`){let n={entree:t.entree||e.recipeId,plat:t.plat||e.recipeId,fromage:t.fromage||e.recipeId,dessert:t.dessert||e.recipeId};return{...e,courses:n,cost:Number(e.cost)||0}}return{...e,cost:Number(e.cost)||0}});return e.meals.length?e:null}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'function Dt(){let e=Ct(xt.plan,null);if(!e||!Array.isArray(e.meals))return null;try{for(let m of e.meals){if(!m||!m.day||!m.slot||!m.recipeId){localStorage.removeItem(xt.plan);return null}if(ut(m.slot)){if(!m.courses||!m.courses.plat){localStorage.removeItem(xt.plan);return null}let pe=ke(`FR`,m.courses.plat);if(pe&&(hebStreet(pe)||hebCourse(pe)!==`plat`)){localStorage.removeItem(xt.plan);return null}}}return e}catch{try{localStorage.removeItem(xt.plan)}catch{}return null}}',
  'loadPlan validate plat',
)

// ——— 7) Prefs UI: per-day structure (inside same prefs panel, after meal chips) ———
// Panel close must be `]}),r===2&&` (children ] + props } + call ) + sibling comma).
must(
  'children:h.onboarding.local})]})]}),r===2&&',
  'children:h.onboarding.local})]}),(0,j.jsx)("p",{className:"muted",style:{margin:"12px 0 6px",fontWeight:700},children:h.onboarding.mealStructure}),(0,j.jsx)("p",{className:"muted",style:{margin:"0 0 8px",fontSize:".85rem"},children:h.onboarding.mealStructureHint}),ot.map(day=>(0,j.jsxs)("div",{style:{marginBottom:8},children:[(0,j.jsx)("div",{className:"muted",style:{fontWeight:600,marginBottom:4},children:h.days[day]}),(0,j.jsxs)("div",{className:"chips",children:[(0,j.jsx)("button",{type:"button",className:"chip "+((e.mealStructure?.[day]?.entree!==!1&&e.mealStructure?.[day]?.fromage!==!1&&e.mealStructure?.[day]?.dessert!==!1)?"on":""),onClick:()=>t(p=>({...p,mealStructure:{...p.mealStructure,[day]:{entree:!0,plat:!0,fromage:!0,dessert:!0}}})),children:h.onboarding.structComplet}),(0,j.jsx)("button",{type:"button",className:"chip "+((e.mealStructure?.[day]?.entree===!1&&e.mealStructure?.[day]?.fromage===!1&&e.mealStructure?.[day]?.dessert===!1)?"on":""),onClick:()=>t(p=>({...p,mealStructure:{...p.mealStructure,[day]:{entree:!1,plat:!0,fromage:!1,dessert:!1}}})),children:h.onboarding.structUnique}),(0,j.jsx)("button",{type:"button",className:"chip "+(e.mealStructure?.[day]?.entree!==!1?"on":""),onClick:()=>t(p=>{let cur={...(p.mealStructure?.[day]||{entree:!0,plat:!0,fromage:!0,dessert:!0}),plat:!0};cur.entree=!cur.entree;return{...p,mealStructure:{...p.mealStructure,[day]:cur}}}),children:h.courses.entree}),(0,j.jsx)("button",{type:"button",className:"chip on",children:h.courses.plat}),(0,j.jsx)("button",{type:"button",className:"chip "+(e.mealStructure?.[day]?.fromage!==!1?"on":""),onClick:()=>t(p=>{let cur={...(p.mealStructure?.[day]||{entree:!0,plat:!0,fromage:!0,dessert:!0}),plat:!0};cur.fromage=!cur.fromage;return{...p,mealStructure:{...p.mealStructure,[day]:cur}}}),children:h.courses.fromage}),(0,j.jsx)("button",{type:"button",className:"chip "+(e.mealStructure?.[day]?.dessert!==!1?"on":""),onClick:()=>t(p=>{let cur={...(p.mealStructure?.[day]||{entree:!0,plat:!0,fromage:!0,dessert:!0}),plat:!0};cur.dessert=!cur.dessert;return{...p,mealStructure:{...p.mealStructure,[day]:cur}}}),children:h.courses.dessert})]})]},day))]}),r===2&&',
  'prefs UI day structure',
)

// ——— 8) Week UI: show only structured courses; never lone side ———
must(
  'c?.courses?(0,j.jsx)(`div`,{className:`course-list`,children:[`entree`,`plat`,`fromage`,`dessert`].map(role=>{let id=c.courses[role],rec=ke(t.country,id);return(0,j.jsxs)(`div`,{className:`course-line`,children:[(0,j.jsx)(`span`,{className:`course-role`,children:o.courses[role]}),(0,j.jsx)(`span`,{className:`course-title`,children:rec?.title??`—`})]},role)})}):(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`})',
  '((()=>{if(!ut(s))return(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`});let st=hebDayStruct(t,a),roles=[`entree`,`plat`,`fromage`,`dessert`].filter(role=>st[role]&&c?.courses&&c.courses[role]);if(roles.length<=1&&roles[0]===`plat`){let rec=ke(t.country,c?.courses?.plat||c?.recipeId);return(0,j.jsx)(`span`,{className:`title`,children:rec?.title??`—`})}if(!c?.courses?.plat||roles.length===0)return(0,j.jsx)(`span`,{className:`title`,children:`Régénérer la semaine`});return(0,j.jsx)(`div`,{className:`course-list`,children:roles.map(role=>{let id=c.courses[role],rec=ke(t.country,id);return(0,j.jsxs)(`div`,{className:`course-line`,children:[(0,j.jsx)(`span`,{className:`course-role`,children:o.courses[role]}),(0,j.jsx)(`span`,{className:`course-title`,children:rec?.title??`—`})]},role)})})})())',
  'week UI structure',
)

// hebMealIds: only existing course keys
must(
  'function hebMealIds(e){let t=e.courses;return t&&(t.entree||t.plat||t.fromage||t.dessert)?[t.entree,t.plat,t.fromage,t.dessert].filter(Boolean):e.recipeId?[e.recipeId]:[]}',
  'function hebMealIds(e){let t=e.courses;if(t&&typeof t==`object`){let n=[`entree`,`plat`,`fromage`,`dessert`].map(e=>t[e]).filter(Boolean);if(n.length)return n}return e.recipeId?[e.recipeId]:[]}',
  'hebMealIds flexible',
)

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=struct1')
html = html.replace(/hebdo\.cachebust\.[a-z0-9]+/, 'hebdo.cachebust.struct1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

console.log('✓ asset', newName)
console.log({
  dayStruct: s.includes('hebDayStruct'),
  fill: s.includes('hebFillCourses'),
  ui: s.includes('mealStructureHint'),
  noFallback: !s.includes('en&&en.id||w.id'),
})
