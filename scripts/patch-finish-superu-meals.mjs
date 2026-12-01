#!/usr/bin/env node
/** Super U en Prefs + services midi/soir entrée/plat/fromage/dessert. */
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
  if (!s.includes(a)) throw new Error('missing: ' + label + '\n>> ' + a.slice(0, 160))
  s = s.replace(a, b)
  console.log('✓', label)
}

// ——— 1) Super U (+ Grand Frais si absent) dans Le ———
if (!/id:`superu`/.test(s)) {
  // Insert before Le closes into Re=
  mustReplace(
    '],color:`#E30613`}],Re=[',
    '],color:`#E30613`},{id:`superu`,country:`FR`,name:`Super U`,aisleOrder:Ie,priceMultiplier:.97,driveUrl:`https://www.coursesu.com/`,driveHint:`Super U / Courses U : panier Hebdo + Drive selon magasin. Créneau et paiement sur coursesu.com.`,searchUrlTemplate:`https://www.coursesu.com/search?text={q}`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#E30613`},{id:`grandfrais`,country:`FR`,name:`Grand Frais`,aisleOrder:Ie,priceMultiplier:1.05,driveUrl:`https://www.grandfrais.com/`,driveHint:`Grand Frais : frais & locaux ; liste Hebdo à emporter en magasin.`,searchUrlTemplate:`https://www.grandfrais.com/`,checkoutSteps:[`Ouvrir le site / magasin`,`Préparer la liste Hebdo`,`Choisir le magasin`,`Payer en caisse`],color:`#2E7D32`}],Re=[',
    'add Super U + Grand Frais chains',
  )
} else console.log('✓ Super U already in chains')

// Ensure at least one Super U store near 30210 (may already exist as sup-30210)
if (!s.includes('chainId:`superu`')) {
  mustReplace(
    '{id:`int-30210`,chainId:`intermarche`,country:`FR`,name:`Intermarché Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.677,lng:4.43,hasDrive:!0}',
    '{id:`int-30210`,chainId:`intermarche`,country:`FR`,name:`Intermarché Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.677,lng:4.43,hasDrive:!0},{id:`sup-30210`,chainId:`superu`,country:`FR`,name:`Super U Bellegarde`,city:`Bellegarde`,postalCode:`30127`,lat:43.754,lng:4.516,hasDrive:!0},{id:`sup-30000`,chainId:`superu`,country:`FR`,name:`Super U Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.83,lng:4.34,hasDrive:!0}',
    'add Super U stores',
  )
} else {
  // rename existing superu store if only Bellegarde — add Nîmes if missing
  if (!s.includes('id:`sup-30000`')) {
    mustReplace(
      'chainId:`superu`,country:`FR`,name:`Super U Bellegarde`,city:`Bellegarde`,postalCode:`30127`,lat:43.754,lng:4.516,hasDrive:!0}',
      'chainId:`superu`,country:`FR`,name:`Super U Bellegarde`,city:`Bellegarde`,postalCode:`30127`,lat:43.754,lng:4.516,hasDrive:!0},{id:`sup-30000`,chainId:`superu`,country:`FR`,name:`Super U Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.83,lng:4.34,hasDrive:!0}',
      'add Super U Nîmes store',
    )
  } else console.log('✓ Super U stores ok')
}

// ——— 2) Recipe course field ———
if (!s.includes('course:e.course??null')) {
  mustReplace(
    'localBias:e.localBias??!1,allergens:e.al',
    'localBias:e.localBias??!1,course:e.course??null,allergens:e.al',
    'recipe.course',
  )
}

// ——— 3) Course recipes (if not present) ———
if (!s.includes('course:`entree`')) {
  const NEW = [
    'w({packId:T,title:`Salade verte vinaigrette maison`,slots:[`lunch`,`dinner`],timeMin:8,course:`entree`,hasVeggies:!0,dietTags:[`vege`,`vegan`],localBias:!0,ingredients:[C(`Salade`,E.fl,1,`pce`,1.5,!0),C(`Huile d’olive`,E.epi,2,`càs`,.3),C(`Moutarde`,E.epi,1,`càc`,.1),C(`Citron`,E.fl,.5,`pce`,.2)],steps:[{text:`Laver la salade.`},{text:`Vinaigrette.`}]})',
    'w({packId:T,title:`Concombre au yaourt-aneth`,slots:[`lunch`,`dinner`],timeMin:10,course:`entree`,protein:`laitier`,hasVeggies:!0,dietTags:[`vege`],allergens:[`lait`],ingredients:[C(`Concombre`,E.fl,1,`pce`,.95,!0),C(`Yaourt nature`,E.cre,2,`pce`,.9),C(`Citron`,E.fl,.5,`pce`,.2)],steps:[{text:`Concombre + yaourt.`}]})',
    'w({packId:T,title:`Velouté de potiron express`,slots:[`lunch`,`dinner`],timeMin:25,course:`entree`,hasVeggies:!0,dietTags:[`vege`,`vegan`],localBias:!0,ingredients:[C(`Courge butternut`,E.fl,1,`pce`,2.5,!0),C(`Oignons`,E.fl,1,`pce`,.35,!0),C(`Bouillon de légumes`,E.epi,.5,`L`,.8)],steps:[{text:`Mixer courge + bouillon.`,timerMin:15}]})',
    'w({packId:T,title:`Betteraves vinaigrette maison`,slots:[`lunch`,`dinner`],timeMin:10,course:`entree`,hasVeggies:!0,dietTags:[`vege`,`vegan`],ingredients:[C(`Betteraves cuites`,E.fl,400,`g`,2,!0),C(`Huile d’olive`,E.epi,2,`càs`,.3),C(`Moutarde`,E.epi,1,`càc`,.1)],steps:[{text:`Betteraves + vinaigrette.`}]})',
    'w({packId:T,title:`Plateau fromages & pain`,slots:[`lunch`,`dinner`],timeMin:5,course:`fromage`,protein:`laitier`,hasCarbs:!0,dietTags:[`vege`],allergens:[`lait`,`gluten`],localBias:!0,ingredients:[C(`Camembert`,E.cre,1,`pce`,2.2,!0),C(`Comté`,E.cre,100,`g`,2.1,!0),C(`Pain de campagne`,E.boulang,.5,`pce`,1.1,!0)],steps:[{text:`Fromages + pain.`}]})',
    'w({packId:T,title:`Chèvre frais & pain grillé`,slots:[`lunch`,`dinner`],timeMin:8,course:`fromage`,protein:`laitier`,hasCarbs:!0,dietTags:[`vege`],allergens:[`lait`,`gluten`],ingredients:[C(`Bûche de chèvre`,E.cre,1,`pce`,2.8,!0),C(`Pain de campagne`,E.boulang,.5,`pce`,1.1,!0),C(`Miel`,E.suc,1,`càs`,.3,!0)],steps:[{text:`Toast + chèvre.`}]})',
    'w({packId:T,title:`Compote de poires maison`,slots:[`lunch`,`dinner`,`snack`],timeMin:20,course:`dessert`,dietTags:[`vege`,`vegan`],ingredients:[C(`Poires`,E.fl,4,`pce`,1.8,!0),C(`Sucre`,E.suc,30,`g`,.05)],steps:[{text:`Cuire les poires.`,timerMin:15}]})',
    'w({packId:T,title:`Yaourt nature miel-noix`,slots:[`lunch`,`dinner`,`snack`],timeMin:5,course:`dessert`,protein:`laitier`,dietTags:[`vege`],allergens:[`lait`,`fruits à coque`],ingredients:[C(`Yaourt nature`,E.cre,4,`pce`,1.8),C(`Miel`,E.suc,2,`càs`,.5,!0),C(`Noix`,E.epi,30,`g`,.6,!0)],steps:[{text:`Yaourt miel noix.`}]})',
    'w({packId:T,title:`Pommes au four cannelle`,slots:[`lunch`,`dinner`,`snack`],timeMin:30,course:`dessert`,dietTags:[`vege`,`vegan`],ingredients:[C(`Pommes`,E.fl,4,`pce`,1.6,!0),C(`Cannelle`,E.epi,1,`càc`,.05),C(`Miel`,E.suc,2,`càs`,.5,!0)],steps:[{text:`Pommes au four.`,timerMin:25}]})',
    'w({packId:T,title:`Mousse chocolat yaourt maison`,slots:[`lunch`,`dinner`],timeMin:15,course:`dessert`,protein:`laitier`,dietTags:[`vege`],allergens:[`lait`],ingredients:[C(`Chocolat noir`,E.suc,150,`g`,2.4),C(`Yaourt nature`,E.cre,4,`pce`,1.8)],steps:[{text:`Chocolat + yaourt.`}]})',
  ].join(',')
  mustReplace(
    '{text:`Servir sur le riz.`}]}),],D=`be`',
    '{text:`Servir sur le riz.`}]}),' + NEW + '],D=`be`',
    'append course recipes',
  )
}

// packs for courses if missing
if (!s.includes('id:`camembert`')) {
  const onion = s.match(/\{id:`oignons`,label:`Oignons`,[^}]+\}/)
  if (!onion) throw new Error('oignons pack missing')
  s = s.replace(onion[0], onion[0] + ',{id:`camembert`,label:`Camembert`,aisle:`Crèmerie`,packSize:1,family:`count`,packLabel:`1 boîte 250 g`,packPrice:2.2,local:!0},{id:`comte`,label:`Comté`,aisle:`Crèmerie`,packSize:200,family:`mass`,packLabel:`morceau 200 g`,packPrice:4.2,local:!0},{id:`poires`,label:`Poires`,aisle:`Fruits & légumes`,packSize:1,family:`count`,packLabel:`à la pièce`,packPrice:.45,local:!0},{id:`betteraves cuites`,label:`Betteraves cuites`,aisle:`Fruits & légumes`,packSize:500,family:`mass`,packLabel:`barquette 500 g`,packPrice:2,local:!0}')
  console.log('✓ course packs')
}

// ——— 4) Generator helpers + full service ———
if (!s.includes('function hebCourse(')) {
  mustReplace(
    'function hebSlots(e){return st.filter(t=>t===`breakfast`?e.includeBreakfast!==!1:t===`snack`?e.includeSnack!==!1:!0)}function ct(e){',
    'function hebSlots(e){return st.filter(t=>t===`breakfast`?e.includeBreakfast!==!1:t===`snack`?e.includeSnack!==!1:!0)}function hebCourse(e){if(e.course===`entree`||e.course===`plat`||e.course===`fromage`||e.course===`dessert`)return e.course;let t=(e.title||``).toLowerCase().normalize(`NFD`).replace(/\\p{M}/gu,``);return/plateau fromage|chevre frais|camembert|comte/.test(t)?`fromage`:/compote|mousse chocolat|pommes au four|yaourt nature miel|bananes roties|fromage blanc fruits/.test(t)?`dessert`:/salade verte|concombre au yaourt|veloute|betteraves vinaigrette|carottes rapees|crudit/.test(t)||/^soupe /.test(t)&&!/lentilles/.test(t)?`entree`:`plat`}function hebMealIds(e){let t=e.courses;return t&&(t.entree||t.plat||t.fromage||t.dessert)?[t.entree,t.plat,t.fromage,t.dessert].filter(Boolean):e.recipeId?[e.recipeId]:[]}function ct(e){',
    'hebCourse helpers',
  )
}

if (!s.includes('o="hard",role)')) {
  mustReplace(
    'function ht(e,t,n,r,i,a,o="hard"){let s=dt(t,n),c=e.filter(e=>e.slots.includes(t)&&pt(e,n));o==="hard"?c=c.filter(e=>hebOk(e,t,r)):o==="soft"&&(c=c.filter(e=>!r.usedIds.has(e.id)&&!(hebEgg(e)&&(r.dayEggCount>=1||r.weekEggCount>=3))&&!(t==="lunch"&&r.dayBreakfastFamily&&hebFam(e)===r.dayBreakfastFamily)));if(!c.length)return null;',
    'function ht(e,t,n,r,i,a,o="hard",role){let s=dt(t,n),c=e.filter(e=>e.slots.includes(t)&&pt(e,n));role?c=c.filter(e=>hebCourse(e)===role):ut(t)&&(c=c.filter(e=>hebCourse(e)===`plat`));o==="hard"?c=c.filter(e=>hebOk(e,t,r)):o==="soft"&&(c=c.filter(e=>!r.usedIds.has(e.id)&&!(hebEgg(e)&&(r.dayEggCount>=1||r.weekEggCount>=3))&&!(t==="lunch"&&r.dayBreakfastFamily&&hebFam(e)===r.dayBreakfastFamily)));if(!c.length)return null;',
    'ht role',
  )
}

// gt full service — FIXED: use semicolon not comma before let pickR
const gtOld =
  'w=ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"hard")??ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"soft")??ht(n,y,t,x,null,void 0,"soft")??ht(n,y,t,x,null,void 0,"any");w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n.find(e=>e.slots.includes(y)&&e.timeMin<=t.maxCookMin)??n[0];let T=hebFam(w);r.add(w.id),i.add(T),p.add(T),v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),ut(y)&&hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push({day:e,slot:y,recipeId:w.id,cost:lt(w,t)})'

if (s.includes(gtOld)) {
  const gtNew =
    'w=(pickR=>pickR(ut(y)?"plat":void 0))(role=>ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"hard",role)??ht(n,y,t,x,null,Math.min(l*(ut(y)?1.8:.9),b.max*1.2),"soft",role)??ht(n,y,t,x,null,void 0,"soft",role)??ht(n,y,t,x,null,void 0,"any",role));w||=n.find(e=>e.slots.includes(y)&&pt(e,t)&&!r.has(e.id)&&(!ut(y)||hebCourse(e)==="plat"))??n.find(e=>e.slots.includes(y)&&pt(e,t))??n.find(e=>e.slots.includes(y)&&e.timeMin<=t.maxCookMin)??n[0];var pickSide=role=>ht(n,y,t,x,null,void 0,"hard",role)??ht(n,y,t,x,null,void 0,"soft",role)??ht(n,y,t,x,null,void 0,"any",role);var reg=rec=>{var f=hebFam(rec);r.add(rec.id),i.add(f),p.add(f)},courses,cost=lt(w,t);if(ut(y)){reg(w);var en=pickSide("entree")||n.find(e=>hebCourse(e)==="entree"&&pt(e,t)&&!r.has(e.id)),fr=pickSide("fromage")||n.find(e=>hebCourse(e)==="fromage"&&pt(e,t)&&!r.has(e.id)),de=pickSide("dessert")||n.find(e=>hebCourse(e)==="dessert"&&pt(e,t)&&!r.has(e.id));en&&reg(en),fr&&reg(fr),de&&reg(de),courses={entree:en&&en.id||w.id,plat:w.id,fromage:fr&&fr.id||w.id,dessert:de&&de.id||w.id},cost=lt(w,t)+(en?lt(en,t):0)+(fr?lt(fr,t):0)+(de?lt(de,t):0)}else reg(w);var T=hebFam(w);v.set(y,T),y==="breakfast"&&(g=T),hebEgg(w)&&(m+=1,u+=1),ut(y)&&hebAnim(w,t)&&(d+=1,h=!0,c.push(hebKind(w))),w.protein&&a.push(w.protein),w.cuisines&&w.cuisines[0]&&o.push(w.cuisines[0]),s.push(courses?{day:e,slot:y,recipeId:w.id,cost,courses}:{day:e,slot:y,recipeId:w.id,cost})'
  mustReplace(gtOld, gtNew, 'gt full service')
} else if (s.includes('courses={entree:')) {
  console.log('✓ gt courses already')
} else {
  throw new Error('gt block not found and courses missing')
}

if (!s.includes('totalCost:rt(p,t)')) {
  mustReplace(
    'p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
    'p=hebAnimEnf(p,t,n),p=hebVar(p,t,n),p={...p,totalCost:rt(p,t)},{...p,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
    'pack totalCost',
  )
}

// shopping courses
if (!s.includes('hebMealIds(meal)')) {
  mustReplace(
    'i=$e(t);for(let i of e.meals){if(i.slot===`breakfast`&&t.includeBreakfast===!1||i.slot===`snack`&&t.includeSnack===!1)continue;let e=ke(t.country,i.recipeId);if(!e)continue;let a=t.people/e.baseServings;for(let i of e.ingredients){',
    'i=$e(t);for(let meal of e.meals){if(meal.slot===`breakfast`&&t.includeBreakfast===!1||meal.slot===`snack`&&t.includeSnack===!1)continue;for(let rid of hebMealIds(meal)){let e=ke(t.country,rid);if(!e)continue;let a=t.people/e.baseServings;for(let i of e.ingredients){',
    'shopping open',
  )
  mustReplace(
    'else n.set(s,{key:s,canonical:e,name:Ze(e,i.name),aisle:i.aisle,family:o.family,baseQty:c,displayUnit:o.display,local:i.local,already:l})}}let a=[...n.values()].map(e=>{let t=Pe(e.canonical),n=Xe(e.baseQty,e.family,e.displayUnit),r=`${n.qty} ${n.unit}`;if(t){let a={carottes:100,',
    'else n.set(s,{key:s,canonical:e,name:Ze(e,i.name),aisle:i.aisle,family:o.family,baseQty:c,displayUnit:o.display,local:i.local,already:l})}}}let a=[...n.values()].map(e=>{let t=Pe(e.canonical),n=Xe(e.baseQty,e.family,e.displayUnit),r=`${n.qty} ${n.unit}`;if(t){let a={carottes:100,',
    'shopping close',
  )
}

// i18n courses
if (!s.includes('courses:{entree:')) {
  mustReplace(
    'underBudget:`Dans le budget`},slots:',
    'underBudget:`Dans le budget`,packHint:`Prix = packs magasin mutualisés (pas de fractions).`},courses:{entree:`Entrée`,plat:`Plat`,fromage:`Fromage`,dessert:`Dessert`},slots:',
    'i18n courses',
  )
}
if (!s.includes('total:`Total courses (packs)`')) {
  mustReplace('total:`Total estimé`', 'total:`Total courses (packs)`', 'i18n total packs')
}

// Week UI
if (!s.includes('meal-card-service')) {
  mustReplace(
    'className:`meal-card`,onClick:()=>{r({day:a,slot:s}),n(`recipe`)},children:[(0,j.jsx)(`span`,{className:`slot`,children:o.slots[s]}),(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`}),(0,j.jsxs)(`span`,{className:`meta`,children:[(0,j.jsx)(`span`,{children:M(c.cost/t.people,t.country)}),l?.localBias?(0,j.jsx)(`span`,{className:`badge badge-local`,children:`Local`}):null,(0,j.jsx)(`span`,{role:`link`,tabIndex:0,style:{textDecoration:`underline`,cursor:`pointer`},onClick:e=>{e.stopPropagation(),i(a,s)},onKeyDown:e=>{e.key===`Enter`&&(e.stopPropagation(),i(a,s))},children:o.week.swap})]})]},s)',
    'className:`meal-card${c?.courses?` meal-card-service`:``}`,onClick:()=>{r({day:a,slot:s}),n(`recipe`)},children:[(0,j.jsx)(`span`,{className:`slot`,children:o.slots[s]}),c?.courses?(0,j.jsx)(`div`,{className:`course-list`,children:[`entree`,`plat`,`fromage`,`dessert`].map(role=>{let id=c.courses[role],rec=ke(t.country,id);return(0,j.jsxs)(`div`,{className:`course-line`,children:[(0,j.jsx)(`span`,{className:`course-role`,children:o.courses[role]}),(0,j.jsx)(`span`,{className:`course-title`,children:rec?.title??`—`})]},role)})}):(0,j.jsx)(`span`,{className:`title`,children:l?.title??`—`}),(0,j.jsxs)(`span`,{className:`meta`,children:[(0,j.jsx)(`span`,{children:M((c?.cost||0)/t.people,t.country)}),l?.localBias?(0,j.jsx)(`span`,{className:`badge badge-local`,children:`Local`}):null,(0,j.jsx)(`span`,{role:`link`,tabIndex:0,style:{textDecoration:`underline`,cursor:`pointer`},onClick:e=>{e.stopPropagation(),i(a,s)},onKeyDown:e=>{e.key===`Enter`&&(e.stopPropagation(),i(a,s))},children:o.week.swap})]})]},s)',
    'week UI courses',
  )
}

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

const cssName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.css'))
let css = readFileSync(join(assets, cssName), 'utf8')
if (!css.includes('.course-list')) {
  css += `.meal-card-service{min-height:140px}.course-list{flex-direction:column;gap:2px;display:flex;flex:1;width:100%}.course-line{display:grid;grid-template-columns:64px 1fr;gap:6px;align-items:baseline;font-size:.78rem;line-height:1.25}.course-role{color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.03em;font-size:.65rem}.course-title{font-weight:600;color:var(--ink)}`
  writeFileSync(join(assets, cssName), css)
  console.log('✓ css')
}

execSync(`node --check ${join(assets, newName)}`, { stdio: 'inherit' })
console.log('✓ asset', newName)
console.log('superu chain', /id:`superu`/.test(s))
console.log('courses gen', s.includes('courses={entree:'))
console.log('UI', s.includes('course-list'))
