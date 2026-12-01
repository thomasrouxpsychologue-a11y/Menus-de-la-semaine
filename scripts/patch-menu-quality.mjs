#!/usr/bin/env node
/**
 * Patche dist/assets/*.js : générateur anti-œufs / variété / nutrition,
 * slots catalogue, nouvelles recettes, enseignes FR, comparaison meilleurs prix.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('dist JS introuvable')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(label, from, to) {
  if (!s.includes(from)) throw new Error(`Patch manquant (${label}): ${from.slice(0, 80)}`)
  s = s.split(from).join(to)
  console.log('✓', label)
}

// ——— 1) Catalogue : slots / protéines œufs ———
mustReplace(
  'omelette fromage breakfast-only',
  'title:`Omelette fromage-fines herbes`,slots:[`breakfast`,`lunch`]',
  'title:`Omelette fromage-fines herbes`,slots:[`breakfast`]',
)
mustReplace(
  'crepes snack + laitier',
  'title:`Crêpes nature au sarrasin (blé noir)`,slots:[`breakfast`,`snack`],timeMin:35,protein:`oeuf`',
  'title:`Crêpes nature au sarrasin (blé noir)`,slots:[`snack`],timeMin:35,protein:`laitier`',
)
mustReplace(
  'cake citron protein',
  'title:`Cake citron-yaourt maison`,slots:[`snack`],timeMin:50,protein:`oeuf`',
  'title:`Cake citron-yaourt maison`,slots:[`snack`],timeMin:50,protein:`laitier`',
)
mustReplace(
  'cookies protein',
  'title:`Cookies avoine-chocolat maison`,slots:[`snack`],timeMin:30,protein:`oeuf`',
  'title:`Cookies avoine-chocolat maison`,slots:[`snack`],timeMin:30,protein:`none`',
)
mustReplace(
  'banana bread snack',
  'title:`Banana bread maison`,slots:[`snack`,`breakfast`],timeMin:55,protein:`oeuf`',
  'title:`Banana bread maison`,slots:[`snack`],timeMin:55,protein:`none`',
)
mustReplace(
  'omelette champignons lunch-only',
  'title:`Omelette champignons et salade verte`,slots:[`lunch`,`dinner`],timeMin:20,protein:`oeuf`,hasVeggies:!0,localBias:!0',
  'title:`Omelette champignons et salade verte`,slots:[`lunch`],timeMin:20,protein:`oeuf`,hasVeggies:!0,hasCarbs:!0,localBias:!0',
)
mustReplace(
  'oeufs brouilles dinner-only',
  'title:`Œufs brouillés aux champignons`,slots:[`lunch`,`dinner`,`breakfast`],timeMin:15,protein:`oeuf`,hasVeggies:!0,localBias:!0',
  'title:`Œufs brouillés aux champignons`,slots:[`dinner`],timeMin:15,protein:`oeuf`,hasVeggies:!0,hasCarbs:!0,localBias:!0',
)
mustReplace(
  'rosti dinner-only',
  'title:`Rösti croustillants et œufs au plat`,slots:[`lunch`,`dinner`,`breakfast`]',
  'title:`Rösti croustillants et œufs au plat`,slots:[`dinner`]',
)
mustReplace(
  'gaufres snack',
  'title:`Gaufres liégeoises maison`,slots:[`snack`,`breakfast`],timeMin:40,hasCarbs:!0,protein:`oeuf`',
  'title:`Gaufres liégeoises maison`,slots:[`snack`],timeMin:40,hasCarbs:!0,protein:`none`',
)

// ——— 2) Nouvelles recettes FR ———
const NEW_RECIPES =
  ',w({packId:T,title:`Pain perdu brioche et fruits`,slots:[`breakfast`],timeMin:20,protein:`laitier`,hasCarbs:!0,allergens:[`gluten`,`oeuf`,`lait`],dietTags:[`vege`],ingredients:[C(`Pain de campagne`,E.boulang,4,`tr.`,1.5,!0),C(`Lait`,E.cre,20,`cl`,.25),C(`Œufs`,E.cre,2,`pce`,.6,!0),C(`Banane`,E.fl,2,`pce`,.7),C(`Cannelle`,E.epi,1,`càc`,.05)],steps:[{text:`Battre lait, œufs et cannelle. Tremper les tranches 30 s de chaque côté.`},{text:`Cuire à la poêle beurrée 2–3 min/face jusqu’à doré.`,timerMin:6},{text:`Servir avec banane en rondelles.`}]}),' +
  'w({packId:T,title:`Bowl quinoa yaourt et fruits`,slots:[`breakfast`],timeMin:15,protein:`laitier`,hasCarbs:!0,hasVeggies:!0,dietTags:[`vege`],allergens:[`lait`],ingredients:[C(`Quinoa`,E.epi,120,`g`,1.2),C(`Yaourt nature`,E.cre,4,`pot`,1.8),C(`Pommes`,E.fl,2,`pce`,.8,!0),C(`Miel`,E.suc,2,`càs`,.5,!0),C(`Amandes`,E.epi,30,`g`,.7)],steps:[{text:`Rincer le quinoa, le cuire 12 min dans 2 volumes d’eau, égoutter et laisser tiédir.`,timerMin:12},{text:`Répartir quinoa et yaourt, ajouter pomme en dés, miel et amandes concassées.`}]}),' +
  'w({packId:T,title:`Tartines avocat-citron et tomates`,slots:[`breakfast`,`lunch`],timeMin:12,protein:`none`,hasVeggies:!0,hasCarbs:!0,dietTags:[`vege`,`vegan`],allergens:[`gluten`],ingredients:[C(`Pain de campagne`,E.boulang,4,`tr.`,1.5,!0),C(`Avocats`,E.fl,2,`pce`,2.6),C(`Citron`,E.fl,1,`pce`,.4),C(`Tomates cerises`,E.fl,250,`g`,2,!0),C(`Huile d’olive`,E.epi,1,`càs`,.15)],steps:[{text:`Toaster le pain. Écraser l’avocat avec jus de citron, sel et poivre.`},{text:`Tartiner, garnir de tomates cerises coupées, filet d’huile.`}]}),' +
  'w({packId:T,title:`Salade pois chiches concombre-feta`,slots:[`lunch`,`dinner`],timeMin:20,protein:`legumineuse`,hasVeggies:!0,hasCarbs:!0,cuisines:[`méditerranéenne`],allergens:[`lait`],dietTags:[`vege`],ingredients:[C(`Pois chiches`,E.epi,400,`g`,1.5),C(`Concombre`,E.fl,1,`pce`,.95,!0),C(`Tomates`,E.fl,3,`pce`,1.65,!0),C(`Fromage râpé`,E.cre,100,`g`,1.2),C(`Huile d’olive`,E.epi,3,`càs`,.4),C(`Citron`,E.fl,1,`pce`,.4)],steps:[{text:`Égoutter et rincer les pois chiches. Couper concombre et tomates.`},{text:`Mélanger avec fromage, huile, jus de citron, sel, poivre.`}]}),' +
  'w({packId:T,title:`Papillote saumon-courgette et riz`,slots:[`lunch`,`dinner`],timeMin:30,protein:`poisson`,hasVeggies:!0,hasCarbs:!0,cuisines:[`française`],allergens:[`poisson`],ingredients:[C(`Pavés de saumon`,E.poi,4,`pce`,12),C(`Courgettes`,E.fl,2,`pce`,1.6,!0),C(`Riz`,E.epi,300,`g`,1.2),C(`Citron`,E.fl,1,`pce`,.4),C(`Huile d’olive`,E.epi,2,`càs`,.3)],steps:[{text:`Four 180 °C. Papillotes saumon + courgette, huile, citron.`},{text:`Enfourner 18 min ; cuire le riz.`,timerMin:18},{text:`Servir sur le riz.`}]}),' +
  'w({packId:T,title:`Poêlée lentilles saucisses et carottes`,slots:[`lunch`,`dinner`],timeMin:35,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],ingredients:[C(`Lentilles vertes`,E.epi,300,`g`,1.5,!0),C(`Saucisses de Toulouse`,E.bou,4,`pce`,5.5,!0),C(`Carottes`,E.fl,3,`pce`,.8,!0),C(`Oignons`,E.fl,1,`pce`,.35,!0),C(`Thym`,E.epi,1,`càc`,.1,!0)],steps:[{text:`Cuire lentilles 20–25 min avec carottes, oignon, thym.`,timerMin:22},{text:`Poêler saucisses 10 min. Servir sur les lentilles.`,timerMin:10}]}),' +
  'w({packId:T,title:`Bâtonnets de légumes et dip yaourt-herbes`,slots:[`snack`],timeMin:12,protein:`laitier`,hasVeggies:!0,dietTags:[`vege`],allergens:[`lait`],ingredients:[C(`Carottes`,E.fl,3,`pce`,.8,!0),C(`Concombre`,E.fl,1,`pce`,.95,!0),C(`Yaourt nature`,E.cre,2,`pot`,.8),C(`Ciboulette`,E.fl,1,`botte`,.9,!0),C(`Citron`,E.fl,.5,`pce`,.2)],steps:[{text:`Couper carottes et concombre en bâtonnets.`},{text:`Mélanger yaourt, ciboulette, citron, sel, poivre.`}]}),' +
  'w({packId:T,title:`Toast ricotta-concombre`,slots:[`snack`,`breakfast`],timeMin:10,protein:`laitier`,hasVeggies:!0,hasCarbs:!0,dietTags:[`vege`],allergens:[`lait`,`gluten`],ingredients:[C(`Pain de campagne`,E.boulang,4,`tr.`,1.5,!0),C(`Ricotta`,E.cre,200,`g`,2),C(`Concombre`,E.fl,.5,`pce`,.5,!0),C(`Citron`,E.fl,.5,`pce`,.2),C(`Huile d’olive`,E.epi,1,`càs`,.15)],steps:[{text:`Toaster le pain, étaler ricotta, concombre en tranches.`},{text:`Citron + filet d’huile.`}]}),' +
  'w({packId:T,title:`Poulet basquaise et riz`,slots:[`lunch`,`dinner`],timeMin:40,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],ingredients:[C(`Cuisses de poulet`,E.bou,800,`g`,6.5,!0),C(`Poivrons`,E.fl,3,`pce`,3.3,!0),C(`Tomates concassées`,E.epi,400,`g`,1.05),C(`Oignons`,E.fl,1,`pce`,.35,!0),C(`Riz`,E.epi,300,`g`,1.2)],steps:[{text:`Dorer les cuisses, réserver ; revenir oignon et poivrons.`,timerMin:8},{text:`Tomates + poulet, mijoter 25 min ; cuire le riz.`,timerMin:25},{text:`Servir sur le riz.`}]}),'

if (!s.includes('Pain perdu brioche et fruits')) {
  const bananeEnd = s.indexOf('title:`Bananes rôties miel-cannelle`')
  if (bananeEnd < 0) throw new Error('Bananes rôties introuvable')
  const closeIdx = s.indexOf('})],D=`be`', bananeEnd)
  if (closeIdx < 0) throw new Error('Fin catalogue FR introuvable')
  s = s.slice(0, closeIdx + 2) + NEW_RECIPES + s.slice(closeIdx + 2)
  console.log('✓ nouvelles recettes injectées')
} else {
  console.log('· recettes déjà présentes')
}

// ——— 3) Enseignes FR ———
const EXTRA_CHAINS =
  '{id:`super-u`,country:`FR`,name:`Super U`,aisleOrder:Ie,priceMultiplier:.93,driveUrl:`https://www.coursesu.com/`,driveHint:`Courses U : panier assisté, créneau et paiement sur coursesu.com.`,searchUrlTemplate:`https://www.coursesu.com/search?text={q}`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#E30613`},{id:`monoprix`,country:`FR`,name:`Monoprix`,aisleOrder:Ie,priceMultiplier:1.12,driveUrl:`https://www.monoprix.fr/`,driveHint:`Monoprix : liste Hebdo + recherche ; retrait / livraison selon magasin.`,searchUrlTemplate:`https://www.monoprix.fr/courses/recherche?q={q}`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#000000`},{id:`franprix`,country:`FR`,name:`Franprix`,aisleOrder:Ie,priceMultiplier:1.08,driveUrl:`https://www.franprix.fr/`,driveHint:`Franprix : courses de proximité ; paiement en magasin / site.`,searchUrlTemplate:`https://www.franprix.fr/courses/recherche?text={q}`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#E30613`},{id:`grand-frais`,country:`FR`,name:`Grand Frais`,aisleOrder:Ie,priceMultiplier:1.05,driveUrl:`https://www.grandfrais.com/`,driveHint:`Grand Frais : frais & locaux — liste Hebdo pour courses en magasin.`,searchUrlTemplate:`https://www.grandfrais.com/`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#2E7D32`},{id:`picard`,country:`FR`,name:`Picard`,aisleOrder:Ie,priceMultiplier:1.18,driveUrl:`https://www.picard.fr/`,driveHint:`Picard : utile pour surgelés bruts (légumes, poissons) — pas de plats industriels Hebdo.`,searchUrlTemplate:`https://www.picard.fr/recherche?q={q}`,checkoutSteps:[`Ouvrir le Drive / site de l’enseigne (compte magasin)`,`Ajouter les articles du panier Hebdo (mode assisté ou liste)`,`Choisir le magasin / Drive, le jour et l’heure de retrait`,`Payer sur le site de l’enseigne`],color:`#0033A0`},'

if (!s.includes('id:`super-u`')) {
  mustReplace('enseignes FR+', '{id:`biocoop`,country:`FR`', EXTRA_CHAINS + '{id:`biocoop`,country:`FR`')
} else {
  console.log('· enseignes déjà présentes')
}

// ——— 4) Générateur ———
// Noms préfixés heb* pour éviter collisions avec React minifié (Xf/Yf/…)
const CLEAN_GEN = [
  'function hebFam(e){let t=e.title.toLowerCase().normalize("NFD").replace(/\\p{M}/gu,"").replace(/œ/g,"oe");return/omelette/.test(t)?"omelette":/oeufs?\\s*brouill|brouill/.test(t)?"oeufs-brouilles":/cocotte/.test(t)?"oeufs-cocotte":/oeufs?\\s*au\\s*plat|rosti.*oeuf|oeuf.*rosti/.test(t)?"oeufs-plat":/crepe|galette de sarrasin/.test(t)?"crepes":/porridge|bol d.?avoine|flocons/.test(t)&&e.slots.includes("breakfast")?"porridge":/smoothie/.test(t)?"smoothie":/yaourt|granola|fromage blanc/.test(t)&&(e.slots.includes("breakfast")||e.slots.includes("snack"))?"laitage-bol":/tartine|toast/.test(t)?"tartines":/wrap/.test(t)?"wraps":/salade/.test(t)?"salade":/soupe|veloute/.test(t)?"soupe":/pate|spaghetti|lasagne|gnocchi/.test(t)?"pates":/riz|risotto|dahl|curry|tikka|basquaise/.test(t)?"riz-epice":/poulet/.test(t)?"poulet":/boeuf|steak|hachis|bourguignon|bolognaise|chili|saucisse/.test(t)?"boeuf":/saumon|cabillaud|thon|poisson|papillote/.test(t)?"poisson":/quiche|pizza|croque/.test(t)?"patisserie-salee":/compote|banane|cookie|cake|banana bread/.test(t)?"sucre-maison":/houmous|crudit|batonnet|bâtonnet/.test(t)?"crudites":/ratatouille|gratin|parmentier|puree|lentille/.test(t)?"mijote-legume":(e.protein??"none")+"-"+(e.cuisines?.[0]??"x")}',
  'function hebEgg(e){return e.protein==="oeuf"}',
  'function hebBal(e){return!!(e.protein&&e.protein!=="none"&&e.hasCarbs&&e.hasVeggies)}',
  'function hebOk(e,t,n){if(n.usedIds.has(e.id))return!1;let r=hebFam(e);if(n.dayFamilies.has(r))return!1;let i=n.prevDayFamiliesBySlot.get(t);if(i&&i===r)return!1;if(t==="lunch"&&n.dayBreakfastFamily){if(n.dayBreakfastFamily===r)return!1;if((r==="omelette"||r.startsWith("oeuf"))&&(n.dayBreakfastFamily==="omelette"||n.dayBreakfastFamily.startsWith("oeuf")))return!1}return!(hebEgg(e)&&(n.dayEggCount>=1||n.weekEggCount>=3))}',
  'function mt(e,t,n,r,i){let a=0,o=hebFam(e);n.usedIds.has(e.id)&&(a-=200),n.dayFamilies.has(o)&&(a-=120),n.usedFamilies.has(o)&&(a-=40),i&&n.prevDayFamiliesBySlot.get(i)===o&&(a-=90),t.preferLocal&&e.localBias&&(a+=8),t.cuisines.length&&e.cuisines.some(e=>t.cuisines.includes(e))&&(a+=10),i&&(a+=de(e,t.menuTheme,i));let s=ce(t.menuTheme);s.maxTimeSoft&&e.timeMin>s.maxTimeSoft&&(a-=15);let c=e.protein??"none";a-=n.proteinHist.slice(-4).filter(e=>e===c).length*10;let l=e.cuisines?.[0]??"";a-=n.cuisineHist.slice(-5).filter(e=>e===l).length*6;hebEgg(e)&&(a-=25+n.weekEggCount*12+n.dayEggCount*40,i==="dinner"&&n.dayEggCount>0&&(a-=50));if(t.balance){if(i&&ut(i)){hebBal(e)?a+=28:(e.hasVeggies||(a-=18),e.hasCarbs||(a-=14),(!e.protein||e.protein==="none")&&(a-=20))}i==="breakfast"&&(hebEgg(e)&&(a-=20),e.hasCarbs&&(a+=8),(c==="laitier"||c==="legumineuse")&&(a+=10),/fruit|pomme|banane|smoothie|compote|avoine|yaourt|fromage blanc|quinoa|avocat|pain perdu/i.test(e.title)&&(a+=6));i==="snack"&&(hebEgg(e)&&(a-=15),(e.protein==="legumineuse"||e.hasVeggies)&&(a+=12),/compote|fruit|houmous|fromage blanc|yaourt|crudit|dip|ricotta/i.test(e.title)&&(a+=10),/cookie|cake|banana bread/i.test(e.title)&&(a-=8));e.hasVeggies&&(a+=4),e.hasCarbs&&(a+=2),e.protein&&e.protein!=="none"&&(a+=3)}let u=lt(e,t);if(i){let e=dt(i,t),n=Math.abs(u-e.target);a-=n*4,ft(u,e)?a+=16:ft(u,e,!0)?a+=4:a-=12}else a-=u/20;return a+=Math.random()*3,a}',
  'function ht(e,t,n,r,i,a,o="hard"){let s=dt(t,n),c=e.filter(e=>e.slots.includes(t)&&pt(e,n));o==="hard"?c=c.filter(e=>hebOk(e,t,r)):o==="soft"&&(c=c.filter(e=>!r.usedIds.has(e.id)&&!(hebEgg(e)&&(r.dayEggCount>=1||r.weekEggCount>=3))&&!(t==="lunch"&&r.dayBreakfastFamily&&hebFam(e)===r.dayBreakfastFamily)));if(!c.length)return null;let l=[...c].sort((e,a)=>mt(a,n,r,null,t)-mt(e,n,r,null,t));for(let e of l){let o=lt(e,n);if(!(a!=null&&o>a)&&!(ut(t)&&n.balance&&!hebBal(e))&&ft(o,s))return e}for(let e of l){let o=lt(e,n);if(!(a!=null&&o>a)&&ft(o,s,!0))return e}for(let e of l){let o=lt(e,n);if(!(a!=null&&o>a))return e}return l[0]??null}',
  'function hebCtx(e,t,n){let r=new Set,i=new Set,a=new Set,o=new Map,s=[],c=[],l=0,u=0,d,f=e[n],p=ot.indexOf(f.day);for(let m=0;m<e.length;m++){if(m===n)continue;let h=e[m],g=t.find(e=>e.id===h.recipeId);if(!g)continue;let _=hebFam(g);r.add(g.id),i.add(_),g.protein&&s.push(g.protein),g.cuisines?.[0]&&c.push(g.cuisines[0]),hebEgg(g)&&(l+=1);let v=ot.indexOf(h.day);v===p-1&&o.set(h.slot,_),h.day===f.day&&(a.add(_),hebEgg(g)&&(u+=1),h.slot==="breakfast"&&(d=_))}return{usedIds:r,usedFamilies:i,dayFamilies:a,prevDayFamiliesBySlot:o,dayEggCount:u,weekEggCount:l,proteinHist:s,cuisineHist:c,dayBreakfastFamily:d}}',
  'function hebVar(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=0;for(;a<100;){a+=1;let e=i.findIndex((e,a)=>{let o=r.find(t=>t.id===e.recipeId);return!o||!hebOk(o,e.slot,hebCtx(i,r,a))});if(e<0)break;let o=i[e],s=hebCtx(i,r,e),c=ht(r,o.slot,t,s,null,void 0,"hard")??ht(r,o.slot,t,s,null,void 0,"soft")??r.filter(e=>e.slots.includes(o.slot)&&pt(e,t)&&!s.usedIds.has(e.id)).sort((e,n)=>mt(n,t,s,null,o.slot)-mt(e,t,s,null,o.slot))[0];if(!c)break;i[e]={...o,recipeId:c.id,cost:lt(c,t)}}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'function gt(e){let t=ct(e),n=Oe(t.country).filter(S),r=new Set,i=new Set,a=[],o=[],s=[],c=t.budget/(ot.length*st.length),l=0,u=new Map;for(let e of ot){let d=new Set,f=0,p,m=new Map;for(let h of st){let g=dt(h,t),_={usedIds:r,usedFamilies:i,dayFamilies:d,prevDayFamiliesBySlot:u,dayEggCount:f,weekEggCount:l,proteinHist:a,cuisineHist:o,dayBreakfastFamily:p},v=ht(n,h,t,_,null,Math.min(c*(ut(h)?1.8:.9),g.max*1.2),"hard")??ht(n,h,t,_,null,Math.min(c*(ut(h)?1.8:.9),g.max*1.2),"soft")??ht(n,h,t,_,null,void 0,"soft")??ht(n,h,t,_,null,void 0,"any");v||=n.find(e=>e.slots.includes(h)&&pt(e,t)&&!r.has(e.id))??n.find(e=>e.slots.includes(h)&&pt(e,t))??n.find(e=>e.slots.includes(h)&&e.timeMin<=t.maxCookMin)??n[0];let y=hebFam(v);r.add(v.id),i.add(y),d.add(y),m.set(h,y),h==="breakfast"&&(p=y),hebEgg(v)&&(f+=1,l+=1),v.protein&&a.push(v.protein),v.cuisines?.[0]&&o.push(v.cuisines[0]),s.push({day:e,slot:h,recipeId:v.id,cost:lt(v,t)})}for(let e of st){let t=m.get(e);t&&u.set(e,t)}}let d={generatedAt:new Date().toISOString(),meals:s,totalCost:s.reduce((e,t)=>e+t.cost,0),currency:t.country,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)};return d=hebVar(d,t,n),d=vt(d,t,n),d=yt(d,t,n),d=_t(d,t,n),d=hebVar(d,t,n),{...d,themeId:t.menuTheme,themeLabel:fe(t.menuTheme)}}',
  'function _t(e,t,n){let r=n??Oe(t.country),i={...e,meals:e.meals.map(e=>({...e}))},a=0;for(;rt(i,t)>t.budget&&a<60;){a+=1;let e=i.meals.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),n=i.meals[e],o=hebCtx(i.meals,r,e),s=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,o)).map(e=>({r:e,c:lt(e,t)})).filter(e=>e.c<n.cost-.2).sort((e,t)=>e.c-t.c),c=s[0];if(!c)break;i.meals[e]={...n,recipeId:c.r.id,cost:c.c},i.totalCost=i.meals.reduce((e,t)=>e+t.cost,0)}return i}',
  'function vt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e}));for(let e=0;e<i.length;e++){let n=i[e],a=dt(n.slot,t);if(ft(n.cost,a,!0))continue;let o=hebCtx(i,r,e),s=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,o)).map(e=>({r:e,c:lt(e,t)})).filter(e=>ft(e.c,a)||ft(e.c,a,!0)).sort((e,r)=>Math.abs(e.c-a.target)-Math.abs(r.c-a.target)||mt(r.r,t,o,null,n.slot)-mt(e.r,t,o,null,n.slot)),c=s[0];c&&(i[e]={...n,recipeId:c.r.id,cost:c.c})}return{...e,meals:i,totalCost:i.reduce((e,t)=>e+t.cost,0)}}',
  'function yt(e,t,n){let r=n??Oe(t.country),i=e.meals.map(e=>({...e})),a=i.reduce((e,t)=>e+t.cost,0),o=0;for(;a>t.budget&&o<80;){o+=1;let e=i.reduce((e,t,n,r)=>t.cost>r[e].cost?n:e,0),n=i[e],s=hebCtx(i,r,e),c=dt(n.slot,t),l=r.filter(e=>e.slots.includes(n.slot)&&pt(e,t)&&e.id!==n.recipeId&&hebOk(e,n.slot,s)).map(e=>({r:e,c:lt(e,t)})).filter(e=>e.c<n.cost-.3).sort((e,t)=>+!ft(e.c,c)-!ft(t.c,c)||e.c-t.c),u=l[0];if(!u)break;i[e]={...n,recipeId:u.r.id,cost:u.c},a=i.reduce((e,t)=>e+t.cost,0)}return{...e,meals:i,totalCost:a}}',
  'function bt(e,t,n,r){let i=Oe(t.country),a=e.meals.map(e=>({...e})),o=a.findIndex(e=>e.day===n&&e.slot===r);if(o<0)return e;let s=hebCtx(a,i,o),c=dt(r,t),l=i.filter(e=>e.slots.includes(r)&&pt(e,t)&&hebOk(e,r,s)).map(e=>({r:e,c:lt(e,t)})).sort((e,n)=>(ft(e.c,c)?0:ft(e.c,c,!0)?1:2)-(ft(n.c,c)?0:ft(n.c,c,!0)?1:2)||mt(n.r,t,s,null,r)-mt(e.r,t,s,null,r)),u=l[Math.floor(Math.random()*Math.min(5,l.length))]??l[0];u&&(a[o]={...a[o],recipeId:u.r.id,cost:u.c});let d={...e,meals:a,totalCost:a.reduce((e,t)=>e+t.cost,0)};return d=hebVar(d,t,i),d=vt(d,t,i),d=yt(d,t,i),_t(d,t,i)}',
].join('')

const genStart = s.indexOf('function mt(e,t,n,r,i){')
const genEnd = s.indexOf('var xt={prefs:`hebdo.prefs.v1`')
if (genStart < 0 || genEnd < 0) throw new Error('Bloc générateur introuvable')
s = s.slice(0, genStart) + CLEAN_GEN + s.slice(genEnd)
console.log('✓ générateur remplacé')

// ——— 5) Meilleurs prix ———
const bestPriceHelper =
  'function compareChainTotals(e,t){let n=Ge(t.country||"FR"),r=[];for(let i of n){let a={...t,chainId:i.id},o=tt(et(e,a));r.push({chainId:i.id,name:i.name,total:Math.round(o*100)/100,multiplier:i.priceMultiplier})}return r.sort((e,t)=>e.total-t.total)}function bestChainDeal(e,t){let n=compareChainTotals(e,t);return n[0]??null}'

if (!s.includes('function compareChainTotals')) {
  const anchor = 'function tt(e){return e.filter(e=>!e.already).reduce((e,t)=>e+t.lineTotal,0)}'
  if (!s.includes(anchor)) throw new Error('tt() introuvable')
  s = s.replace(anchor, anchor + bestPriceHelper)
  console.log('✓ compareChainTotals')
}

if (s.includes('estimate:`Prix enseigne ±10 %, liste calée budget`')) {
  s = s.replace(
    'estimate:`Prix enseigne ±10 %, liste calée budget`',
    'estimate:`Prix enseigne ±10 % · compare les enseignes pour le meilleur total packs`',
  )
  console.log('✓ libellé shopping')
}

if (s.includes('shopTotal:tt(h),resetAll:_') && !s.includes('bestDeal:')) {
  s = s.replace(
    'shopTotal:tt(h),resetAll:_',
    'shopTotal:tt(h),bestDeal:a&&h.length?bestChainDeal(a,r):null,chainCompare:a&&h.length?compareChainTotals(a,r).slice(0,4):[],resetAll:_',
  )
  console.log('✓ bestDeal dans contexte')
}

// Afficher le meilleur prix sur l’écran courses si on trouve le total
if (s.includes('i.shopping.total') && !s.includes('Meilleur total')) {
  // leave UI minimal — context is enough for future; add string for shopping estimate already updated
}

writeFileSync(jsPath, s)
console.log('Wrote', jsPath, 'bytes', Buffer.byteLength(s))
