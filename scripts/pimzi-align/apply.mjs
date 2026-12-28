#!/usr/bin/env node
/** Align the shipped bundle on the Pimzi flow: store + budget first, priced list, dish swap. */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..', '..')
const dist = join(root, 'dist')
const assets = join(dist, 'assets')
const BASE = 'd2c3c9e'
const fromBase = (p) => execSync(`git show ${BASE}:${p}`, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 })
const oldJs = 'index-66E86847.js'
const oldCss = 'index-0125ZUYJ.css'
let s = fromBase(`dist/assets/${oldJs}`)
let css = fromBase(`dist/assets/${oldCss}`)
let html = fromBase('dist/index.html')
let sw = fromBase('dist/sw.js')
const src = (f) => readFileSync(join(here, f), 'utf8')

function rep(a, b, all = false) {
  if (!s.includes(a)) throw new Error('missing: ' + a.slice(0, 160))
  s = all ? s.split(a).join(b) : s.replace(a, () => b)
}
function cut(from, to, b = '') {
  const i = s.indexOf(from)
  const j = s.indexOf(to, i + from.length)
  if (i < 0 || j < 0) throw new Error('missing range: ' + from)
  s = s.slice(0, i) + b + s.slice(j)
}

rep('/*heb-bal-gen2m*/', '')

// Catalog
rep('h=/poisson|saumon|thon|cabillaud|', 'h=/poisson|saumon|thon|cabillaud|colin|sardine|maquereau|truite|')
rep('g=/lait|fromage|yaourt|beurre|crème|emmental|mozarella|parmesan|ricotta|chèvre/i', 'g=/lait(?! de coco)|fromage|yaourt|beurre|crème|emmental|mozzarella|mozarella|parmesan|ricotta|chèvre|camembert|comté|brie|feta|tomme|mimolette|cantal|nectaire|reblochon|roquefort|munster|morbier|bleu d/i')
rep('g=/lait(?! de coco)|fromage|yaourt|', 'g=/lait(?! de coco| d’avoine| de soja)|fromage|yaourt(?! au soja)|')
rep('],D=`be`', '],hebCatalogDone=hebCatalogFix(Ce),D=`be`')
rep('var T=`fr`,E={', src('catalog.js') + '\n' + src('catalog-more.js') + '\nvar T=`fr`,E={')
rep('function ke(e,t){return Oe(e).find(e=>e.id===t)}',
  'var hebIdx={};function ke(e,t){let p=_e[e]?.recipePackId??`fr`;hebIdx[p]||(hebIdx[p]=new Map(Oe(e).map(r=>[r.id,r])));return hebIdx[p].get(t)}')

// Chains
rep('function Ge(e){return Le.filter(t=>t.country===e)}',
  'var hebDupChains={"super-u":`superu`,grandfrais:`grand-frais`};function Ge(e){return Le.filter(t=>t.country===e&&!hebDupChains[t.id])}')
rep('if(!We(t.chainId))t.chainId=`leclerc`', 'if(hebDupChains[t.chainId])t.chainId=hebDupChains[t.chainId];if(!We(t.chainId))t.chainId=`leclerc`')

// Shopping
cut('function et(e,t){', 'function tt(e){', src('shopping.js') + '\n')
cut('function nt(e,t){', 'function rt(e,t){')
rep('function compareChainTotals(e,t){let n=Ge(t.country||"FR"),r=[];for(let i of n){let a={...t,chainId:i.id},o=tt(et(e,a));r.push({chainId:i.id,name:i.name,total:Math.round(o*100)/100,multiplier:i.priceMultiplier})}return r.sort((e,t)=>e.total-t.total)}',
  'function compareChainTotals(e,t){let base=et(e,t).filter(x=>!x.already);return Ge(t.country||"FR").map(i=>{let f=hebPriceFactor({...t,chainId:i.id});let o=base.reduce((sum,x)=>sum+Math.round(x.packsCount*(Math.round(Pe(x.key).packPrice*f*100)/100)*100)/100,0);return{chainId:i.id,name:i.name,total:Math.round(o*100)/100,multiplier:i.priceMultiplier}}).sort((a,b)=>a.total-b.total)}')
cut('function Ut(e,t,n,r,i){', 'function M(e,t){', 'function Ut(e,t,n,r,i){return hebIngCost(e,{country:t,chainId:n,people:r},i)}')

// Generator
cut('function hebPickCourse(', 'function hebClassicPlat(')
cut('function hebClassicPlat(', 'function hebStreet(')
rep('return/wrap|kebab|taco|buddha bowl|bowl quinoa|pizza|burger|hot.?dog|burrito/.test(t)', 'return/wrap|kebab|taco|buddha bowl|bowl quinoa|pizza|burger|hot.?dog|burrito|croque|panini|sandwich|nugget|frites/.test(t)')
cut('function hebDayHard(', 'function hebMealIds(')
cut('function hebMealSig(', 'function hebDaySlots(')
cut('function hebMealNutri(', 'function ct(e){',
  'function hebMealNutri(meal,country){let i={proteines:new Set,legumes:0,feculents:0,services:0,street:0};for(let id of hebMealIds(meal||{})){let r=ke(country,id);if(!r)continue;i.services+=1;if(hebStreet(r))i.street+=1}let p=ke(country,meal&&meal.courses&&meal.courses.plat||meal&&meal.recipeId);if(p&&hebIsMain(p)){i.proteines.add(p.protein);i.legumes=1;i.feculents=1}return i}function hebMealBalanced(meal,country){if(!meal||!ut(meal.slot))return!0;let N=hebMealNutri(meal,country);return N.proteines.size>0&&N.legumes>0&&N.feculents>0&&N.street===0}function hebDayNutri(e,t,n){let r=e.meals.filter(e=>e.day===t&&ut(e.slot)),i={proteines:new Set,legumes:0,feculents:0,services:0,street:0,repas:0,repasEquilibres:0};for(let meal of r){let M=hebMealNutri(meal,n);i.repas+=1;M.proteines.forEach(p=>i.proteines.add(p));i.legumes+=M.legumes;i.feculents+=M.feculents;i.services+=M.services;i.street+=M.street;if(hebMealBalanced(meal,n))i.repasEquilibres+=1}return i}function hebWeekNutri(e,t){let n={proteines:new Set,joursEquilibres:0,repasEquilibres:0,repas:0,street:0,plats:0};for(let r of ot){let i=hebDayNutri(e,r,t);n.street+=i.street;i.proteines.forEach(e=>n.proteines.add(e));if(i.repas>0&&i.repasEquilibres===i.repas)n.joursEquilibres+=1;n.repasEquilibres+=i.repasEquilibres;n.repas+=i.repas;n.plats+=i.services}return n}function hebProtLabel(p){return{viande:`viande`,poisson:`poisson`,oeuf:`œuf`,laitier:`laitier`,legumineuse:`légumineuses`}[p]||p}')
cut('function hebOk(', 'var xt={', src('generator.js') + '\n')
cut('function lt(e,t){return nt', 'function ut(e){return e===`lunch`')
cut('function dt(e,t){let n=me', 'function pt(e,t){if(!S(e)||')
cut('function hebBal(', 'function hebPlant(')
cut('function bestChainDeal(', 'function rt(e,t){return tt')
cut('function Ze(e,t,n){', 'function $e(e){return We')
cut('function Fe(e,t){return t<=0', 'var Ie=[`Fruits')
cut('function he(e){return Math.max(2.5', 'function ge(e,t){let n=me')

// Pantry: condiments only, and the user can uncheck them.
const staples = JSON.stringify(['Huile d’olive', 'Sel', 'Poivre', 'Sucre', 'Farine', 'Cumin', 'Curcuma', 'Curry (épices mélangées)', 'Cannelle', 'Thym', 'Miel', 'Vinaigre balsamique', 'Moutarde', 'Sauce soja', 'Ail', 'Persil', 'Basilic', 'Herbes de Provence', 'Origan', 'Paprika'])
cut('pantryIds:["Huile', ',mealStructure:Object.fromEntries', `pantryIds:${staples},pantryV:2`)
cut('pantryIds:(()=>{const staples=', ',mealSkip:(()=>{',
  `pantryIds:(()=>{const staples=${staples};if(!Array.isArray(e.pantryIds))return staples;let p=e.pantryIds.slice();if(e.pantryV!==2){const fresh=["Riz","Pâtes","Lentilles vertes","Pois chiches","Bouillon de légumes","Oignons","Carottes","Pommes de terre","Lait","Beurre","Œufs"].map(Je);p=p.filter(x=>!fresh.includes(Je(String(x))));for(let s of staples)if(!p.some(x=>Je(String(x))===Je(s)))p.push(s)}return p})(),pantryV:2`)
cut('function Ae(e){', 'var je=[',
  'function Ae(e){let t=new Map;for(let n of Oe(e))for(let e of n.ingredients){let c=Je(e.name);t.has(c)||t.set(c,Pe(c)?.label||e.name)}return[...t.values()].sort((e,t)=>e.localeCompare(t,`fr`))}')
rep('y.slice(0,24).map(t=>(0,j.jsx)(`button`,{type:`button`,className:`chip ${e.pantryIds.includes(t)?`on`:``}`,onClick:()=>te(`pantryIds`,t),children:t},t))',
  '[...new Set([...e.pantryIds.map(x=>Pe(Je(x))?.label||x),...y])].filter((x,i,arr)=>arr.findIndex(z=>Je(z)===Je(x))===i).slice(0,36).map(x=>{let on=e.pantryIds.some(z=>Je(z)===Je(x));return(0,j.jsx)(`button`,{type:`button`,className:`chip ${on?`on`:``}`,onClick:()=>t(p=>({...p,pantryIds:on?p.pantryIds.filter(z=>Je(z)!==Je(x)):[...p.pantryIds,x]})),children:x},x)})')

// Stored plan
rep('for(let m of e.meals){for(let id of hebMealIds(m)){let rec=ke(prefs.country,id);if(rec&&!pt(rec,prefs)){localStorage.removeItem(xt.plan);return null}}}return e}', 'return e}')

// App state
rep('alert(`Impossible de générer la semaine. Réessayez.`)', 'alert(err&&err.hebUser?err.message:`Impossible de générer la semaine. Réessayez.`)')
rep('m=(0,l.useCallback)((e,t)=>{if(!a)return;let n=bt(a,r,e,t);o(n),Ot(n)},[a,r])',
  'm=(0,l.useCallback)((e,t)=>{if(!a)return;let n=bt(a,r,e,t);if(n.swapNote){alert(n.swapNote);return}o(n),Ot(n)},[a,r])')
rep('bestDeal:a&&h.length?bestChainDeal(a,r):null,chainCompare:a&&h.length?compareChainTotals(a,r).slice(0,4):[]',
  'bestDeal:hebCmp[0]??null,chainCompare:hebCmp.slice(0,4)')
rep('v={screen:t,setScreen:n,', 'hebCmp=(0,l.useMemo)(()=>a?compareChainTotals(a,r):[],[a,r]),v={screen:t,setScreen:n,')
rep('_=(0,l.useCallback)(()=>{let e=St();i(e),Et(e),o(null),Ot(null),d({}),At({}),Mt(!1),n(`onboarding`)},[])',
  '_=(0,l.useCallback)(()=>{o(null),Ot(null),d({}),At({}),Mt(!1),n(`onboarding`),window.scrollTo(0,0)},[])')
rep('o(e),Ot(e),Mt(!0),d({}),At({}),n(`week`)', 'o(e),Ot(e),Mt(!0),d({}),At({}),n(`week`),window.scrollTo(0,0)')

// Onboarding: store + budget first
const budgetOld = '(0,j.jsxs)(`div`,{className:`field`,children:[(0,j.jsxs)(`label`,{children:[h.onboarding.budget,` (`,_e[e.country].currencySymbol,`)`]}),(0,j.jsx)(`input`,{type:`number`,min:20,max:400,value:e.budget,onChange:e=>t(t=>({...t,budget:Number(e.target.value)||0}))}),(0,j.jsxs)(`p`,{className:`muted`,style:{margin:`6px 0 0`},children:[`Suggéré pour ce tarif :`,` `,M(ge(e.priceTier,e.people),e.country),` — la semaine et la liste restent dans ce budget (swaps auto).`]})]}),'
rep(budgetOld, '')
rep('children:n.name},n.id))})]}),(0,j.jsxs)(`div`,{className:`field`,style:{marginBottom:14}',
  'children:n.name},n.id))})]}),(0,j.jsxs)(`div`,{className:`field heb-budget-field`,children:[(0,j.jsxs)(`label`,{htmlFor:`hebdo-budget`,children:[h.onboarding.budget,` (`,_e[e.country].currencySymbol,`)`]}),(0,j.jsx)(`input`,{id:`hebdo-budget`,type:`number`,inputMode:`numeric`,min:20,max:1000,value:e.budget||``,onChange:e=>t(t=>({...t,budget:Number(e.target.value)||0}))}),(0,j.jsxs)(`p`,{className:`muted`,style:{margin:`6px 0 0`},children:[`Plafond de la liste courses en packs `,b?.name,`. Repère : `,M(ge(e.priceTier,e.people),e.country),` pour `,e.people,` pers.`]})]}),(0,j.jsxs)(`div`,{className:`field`,style:{marginBottom:14}')
rep('postalCode:n===`FR`?`75012`', 'postalCode:n===`FR`?`30210`')
rep('priceTier:n.id,budget:ge(n.id,e.people)', 'priceTier:n.id')
rep('people:n,budget:ge(e.priceTier,n)', 'people:n', true)
rep('priceTierHint:`La semaine et la liste courses ciblent cette fourchette, dans ton budget.`', 'priceTierHint:`Oriente le choix des plats, toujours dans le budget fixé à l’étape précédente.`')
rep('onClick:()=>i(e=>e+1),children:h.onboarding.next', 'disabled:r===0&&!(e.budget>0),onClick:()=>{i(e=>e+1),window.scrollTo(0,0)},children:h.onboarding.next')
rep('onClick:()=>i(e=>e-1),children:h.onboarding.back', 'onClick:()=>{i(e=>e-1),window.scrollTo(0,0)},children:h.onboarding.back')

rep('function hebKitLabel(rec){', 'function hebKitLabel(rec){if(rec&&(!rec.protein||rec.protein===`none`))return rec.slots.includes(`breakfast`)||rec.slots.includes(`snack`)?`Fait maison`:`Légumes de saison`;')
// Shopping screen
rep('u=t<=r.budget+.5,d=a?.totalCost??0,', 'u=t<=r.budget+.01,')
rep('(u?"Liste dans le budget ("+M(t,r.country)+"). Semaine menus ≈ "+M(d,r.country)+".":"Au-dessus du budget — décochez des « déjà » ou régénérez avec un tarif plus bas.")',
  '(u?"Liste dans le budget : "+M(t,r.country)+" · reste "+M(Math.max(0,r.budget-t),r.country)+".":"Au-dessus du budget de "+M(t-r.budget,r.country)+" — cochez ce que vous avez déjà ou ajustez le budget.")')
rep('(0,j.jsx)(`h4`,{children:e})', '(0,j.jsxs)(`h4`,{className:`heb-aisle-head`,children:[(0,j.jsx)(`span`,{children:e}),(0,j.jsx)(`span`,{children:M(tt(t),r.country)})]})')
rep('e.packsCount&&e.packLabel?` · soit ${e.packsCount}× ${e.packLabel}`:``',
  'e.packsCount&&e.packLabel?` · soit ${e.packsCount}× ${e.packLabel}${e.packsCount>1?` à ${M(e.unitPrice,r.country)}`:``}`:``')

// Week screen
rep('function tn(){let{plan:e,prefs:t,setScreen:n,setFocus:r,swap:i,resetAll:a}=Lt()', 'function tn(){let{plan:e,prefs:t,setScreen:n,setFocus:r,swap:i,resetAll:a,shopTotal:hebTot}=Lt()')
rep('u=Math.min(1,e.totalCost/Math.max(1,t.budget)),d=e.totalCost>t.budget+.5,f=e.totalCost/Math.max(1,t.people)',
  'u=Math.min(1,hebTot/Math.max(1,t.budget)),d=hebTot>t.budget+.01,f=hebTot/Math.max(1,t.people)')
rep('children:M(e.totalCost,t.country)', 'children:M(hebTot,t.country)')
rep('children:d?o.week.overBudget:o.week.underBudget', 'role:d?`alert`:void 0,children:d?`Budget trop bas pour une semaine sans répétition avec la structure choisie : il faut au moins ${M(Math.ceil(hebTot),t.country)}. Aucun plat n’a été répété. Augmentez le budget ou allégez la structure des repas.`:o.week.underBudget')
rep('(0,j.jsx)(`li`,{children:`Jamais le même repas (plat unique ou entrée/plat/fromage/dessert) sur la semaine.`})', '(0,j.jsx)(`li`,{children:`Chaque entrée, plat, fromage, dessert, petit-déjeuner et goûter n’apparaît qu’une fois dans la semaine.`}),(0,j.jsx)(`li`,{children:`Midi et soir d’un même jour ont des familles de protéines différentes (viande, poisson, légumineuses, œuf) ; féculents et légumes varient aussi.`})')
{
  const a = s.indexOf('(0,j.jsxs)(`div`,{className:`panel coherence-limits`')
  const b = s.indexOf('(()=>{let W=hebWeekNutri(e,t.country);return[', a)
  const rules = s.slice(a, b)
  s = s.slice(0, a) + s.slice(b)
  const c = s.indexOf('},s)})})]},a))]})(),')
  if (c < 0) throw new Error('week end missing')
  const at = c + '},s)})})]},a))]})(),'.length
  s = s.slice(0, at) + rules + s.slice(at)
}
rep('(0,j.jsx)(`li`,{children:`Chaque repas midi/soir est équilibré (protéine + légume + féculent) — plat unique ou entrée/plat/dessert.`})',
  '(0,j.jsx)(`li`,{children:`Chaque midi et soir a un vrai plat équilibré (protéine + légume + féculent), en plat unique ou en repas complet.`}),(0,j.jsx)(`li`,{children:`Échanger remplace un seul plat en respectant ces règles et le budget.`})')
rep('[...W.proteines].join(`, `)||`—`', '[...W.proteines].map(hebProtLabel).join(`, `)||`—`,e.missingCourses?` · `+e.missingCourses.map(x=>o.courses[x]).join(`, `)+` indisponible avec vos régimes`:``')
rep('[...N.proteines].join(`/`)||`—`', '[...N.proteines].map(hebProtLabel).join(`/`)||`—`')
rep('let N=hebDayNutri(e,a,t.country),ok=N.repas>0&&N.repasEquilibres===N.repas;', 'let N=hebDayNutri(e,a,t.country),ok=N.repas>0&&N.repasEquilibres===N.repas;if(!N.repas)return null;')
rep('children:hebSlots(t).map(s=>{', 'children:hebDaySlots(t,a).map(s=>{')
rep('(0,j.jsx)(`span`,{children:M((c?.cost||0)/t.people,t.country)})', '(0,j.jsxs)(`span`,{children:[M((c?.cost||0)/t.people,t.country),`/pers.`]})')
rep('(0,j.jsx)(`span`,{role:`link`,tabIndex:0,style:{textDecoration:`underline`,cursor:`pointer`},onClick:e=>{e.stopPropagation(),i(a,s)},onKeyDown:e=>{e.key===`Enter`&&(e.stopPropagation(),i(a,s))},children:o.week.swap})',
  '(0,j.jsxs)(`span`,{role:`button`,tabIndex:0,className:`heb-swap`,"aria-label":`${o.week.swap} ${o.days[a]} ${o.slots[s]}`,onClick:e=>{e.stopPropagation(),i(a,s)},onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.stopPropagation(),i(a,s))},children:[`↻ `,o.week.swap]})')

// Recipe screen: show the other courses of the meal
rep('(0,j.jsxs)(`div`,{className:`panel recipe-section`,children:[(0,j.jsx)(`h3`,{children:a.recipe.steps})',
  '(o.courses&&hebSideRoles.some(k=>o.courses[k])?(0,j.jsxs)(`div`,{className:`panel recipe-section`,children:[(0,j.jsx)(`h3`,{children:`Le reste du repas`}),hebSideRoles.filter(k=>o.courses[k]).map(k=>{let c=ke(t.country,o.courses[k]);return c?(0,j.jsxs)(`div`,{className:`heb-course-detail`,children:[(0,j.jsxs)(`div`,{className:`course-line`,children:[(0,j.jsx)(`span`,{className:`course-role`,children:a.courses[k]}),(0,j.jsx)(`span`,{className:`course-title`,children:c.title})]}),(0,j.jsx)(`p`,{className:`muted`,style:{margin:`2px 0 8px`,fontSize:`.85rem`},children:c.ingredients.map(x=>`${x.name} ${Math.round(x.qty*t.people/c.baseServings*100)/100} ${x.unit}`).join(` · `)})]},k):null})]}):null),(0,j.jsxs)(`div`,{className:`panel recipe-section`,children:[(0,j.jsx)(`h3`,{children:a.recipe.steps})')

css += `
.row-2>*{min-width:0}.field input,.field select{width:100%;min-width:0;box-sizing:border-box}
.heb-budget-field input{font-size:1.15rem;font-weight:700}
.heb-swap{display:inline-flex;align-items:center;gap:3px;margin-left:auto;padding:6px 10px;border-radius:999px;border:1px solid var(--brand-2,var(--brand));color:var(--brand);background:#fff;font-weight:700;font-size:.78rem;cursor:pointer;white-space:nowrap}
.meal-card .meta{flex-wrap:wrap}
.heb-aisle-head{display:flex;justify-content:space-between;gap:8px}
.heb-course-detail .course-line{font-size:.9rem}
.coherence-limits{margin-top:16px}
.meal-card-service .course-line{display:block}.meal-card-service .course-role{display:block;margin:0}.meal-card-service .course-list{gap:5px}
.heb-meal-nutri{align-self:flex-start}
.btn:disabled{opacity:.5;cursor:not-allowed}
`

const hash = (x) => createHash('sha256').update(x).digest('hex').slice(0, 8).toUpperCase()
const newJs = `index-${hash(s)}.js`
const newCss = `index-${hash(css)}.css`
for (const f of readdirSync(assets)) if (f.startsWith('index-')) unlinkSync(join(assets, f))
writeFileSync(join(assets, newJs), s)
writeFileSync(join(assets, newCss), css)
html = html.replaceAll(oldJs, newJs).replaceAll(oldCss, newCss).replaceAll('gen2m', 'pimzi4')
writeFileSync(join(dist, 'index.html'), html)
sw = sw.replaceAll(oldJs, newJs).replaceAll(oldCss, newCss)
  .replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(dist, 'sw.js'), sw)
console.log('✓', newJs, newCss)
