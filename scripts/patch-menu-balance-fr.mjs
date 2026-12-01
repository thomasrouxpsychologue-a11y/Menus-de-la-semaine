#!/usr/bin/env node
/** Moins de wraps/kebabs ; plats FR équilibrés ; variété protéines ; nutri jour/semaine. */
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

function softReplace(a, b, label) {
  if (!s.includes(a)) {
    console.log('· skip', label)
    return false
  }
  s = s.replace(a, b)
  console.log('✓', label)
  return true
}

// ——— 1) Sortir wraps / tacos du midi-soir (→ goûter seulement) ———
const demote = [
  [
    'title:`Wraps thon-crudités (galettes farine maison)`,slots:[`lunch`,`dinner`]',
    'title:`Wraps thon-crudités (galettes farine maison)`,slots:[`snack`]',
  ],
  [
    'title:`Wraps crudités-thon yaourt`,slots:[`lunch`,`dinner`]',
    'title:`Wraps crudités-thon yaourt`,slots:[`snack`]',
  ],
  [
    'title:`Tacos poulet maison (tortillas farine)`,slots:[`lunch`,`dinner`]',
    'title:`Tacos poulet maison (tortillas farine)`,slots:[`snack`]',
  ],
  [
    'title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`lunch`,`dinner`]',
    'title:`Buddha bowl quinoa, pois chiches et avocat`,slots:[`lunch`,`dinner`],course:`plat`',
  ],
]
for (const [a, b] of demote) softReplace(a, b, 'demote/tag ' + a.slice(7, 40))

// Marquer pizza comme plat street (pénalisé) — garder 1 possible mais scorée bas
softReplace(
  'title:`Pizza margherita pâte maison`,slots:[`lunch`,`dinner`],timeMin:',
  'title:`Pizza margherita pâte maison`,slots:[`lunch`,`dinner`],course:`plat`,timeMin:',
  'tag pizza plat',
)

// ——— 2) Taguer de vrais plats FR existants course:`plat` ———
const frPlats = [
  'Poulet rôti aux pommes de terre et carottes',
  'Pavé de saumon, riz et brocoli vapeur',
  'Quiche lorraine traditionnelle',
  'Cabillaud pané maison et légumes rôtis',
  'Steak haché, purée maison et haricots verts',
  'Gratin dauphinois et saucisses de Toulouse',
  'Filet mignon miel-moutarde, riz et haricots',
  'Hachis Parmentier maison',
  'Bœuf bourguignon express',
  'Poulet poêlé citron-thym et riz minute',
  'Papillote saumon-courgette et riz',
  'Poêlée lentilles saucisses et carottes',
  'Poulet basquaise et riz',
  'Filet de cabillaud meunière express',
]
for (const title of frPlats) {
  const needle = `title:\`${title}\`,slots:[\`lunch\`,\`dinner\`]`
  const tagged = `title:\`${title}\`,slots:[\`lunch\`,\`dinner\`],course:\`plat\``
  if (s.includes(tagged)) continue
  softReplace(needle, tagged, 'tag plat ' + title.slice(0, 28))
}

// ——— 3) Nouveaux plats FR maison (course plat) ———
if (!s.includes('title:`Blanquette de veau express`')) {
  const NEW = [
    'w({packId:T,title:`Blanquette de veau express`,slots:[`lunch`,`dinner`],timeMin:45,course:`plat`,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],dietTags:[],allergens:[`lait`],ingredients:[C(`Veau à mijoter`,E.bou,500,`g`,9.5,!0),C(`Carottes`,E.fl,3,`pce`,.9,!0),C(`Oignons`,E.fl,1,`pce`,.35,!0),C(`Crème fraîche`,E.cre,100,`g`,.8),C(`Riz`,E.epi,250,`g`,.7)],steps:[{text:`Faire revenir veau et oignons.`,timerMin:8},{text:`Mijoter avec carottes 25 min.`,timerMin:25},{text:`Lier à la crème, servir avec riz.`,timerMin:5}]})',
    'w({packId:T,title:`Endives au jambon gratinées`,slots:[`lunch`,`dinner`],timeMin:35,course:`plat`,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],allergens:[`lait`,`gluten`],ingredients:[C(`Endives`,E.fl,4,`pce`,2.4,!0),C(`Jambon blanc`,E.bou,4,`tr`,3.2),C(`Emmental râpé`,E.cre,100,`g`,1.5),C(`Beurre`,E.cre,30,`g`,.4),C(`Lait`,E.cre,250,`ml`,.3)],steps:[{text:`Précuire les endives.`,timerMin:12},{text:`Rouler dans le jambon, napper béchamel, gratin.`,timerMin:15}]})',
    'w({packId:T,title:`Tomates farcies et riz`,slots:[`lunch`,`dinner`],timeMin:40,course:`plat`,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],ingredients:[C(`Tomates`,E.fl,4,`pce`,2.5,!0),C(`Viande hachée`,E.bou,400,`g`,5.5),C(`Oignons`,E.fl,1,`pce`,.35,!0),C(`Riz`,E.epi,250,`g`,.7),C(`Persil`,E.fl,1,`botte`,.8,!0)],steps:[{text:`Évider les tomates, farcir viande-oignon.`,timerMin:10},{text:`Enfourner 25 min ; cuire le riz.`,timerMin:25}]})',
    'w({packId:T,title:`Pot-au-feu express légumes & poulet`,slots:[`lunch`,`dinner`],timeMin:40,course:`plat`,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],ingredients:[C(`Cuisses de poulet`,E.bou,4,`pce`,6.5,!0),C(`Carottes`,E.fl,4,`pce`,1.2,!0),C(`Poireaux`,E.fl,2,`pce`,1.5,!0),C(`Pommes de terre`,E.fl,600,`g`,1.5,!0),C(`Bouillon de volaille`,E.epi,1,`L`,1.2)],steps:[{text:`Porter le bouillon à ébullition.`,timerMin:5},{text:`Mijoter poulet et légumes 30 min.`,timerMin:30}]})',
    'w({packId:T,title:`Brandade de morue et salade`,slots:[`lunch`,`dinner`],timeMin:30,course:`plat`,protein:`poisson`,hasVeggies:!0,hasCarbs:!0,cuisines:[`française`],allergens:[`poisson`,`lait`],ingredients:[C(`Morue dessalée`,E.bou,400,`g`,7.5),C(`Pommes de terre`,E.fl,500,`g`,1.2,!0),C(`Lait`,E.cre,100,`ml`,.15),C(`Huile d’olive`,E.epi,3,`càs`,.4),C(`Salade`,E.fl,1,`pce`,1.5,!0)],steps:[{text:`Écraser pommes de terre + morue.`,timerMin:15},{text:`Servir avec salade vinaigrette.`}]})',
    'w({packId:T,title:`Sauté de porc moutarde et pommes de terre`,slots:[`lunch`,`dinner`],timeMin:35,course:`plat`,protein:`viande`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],allergens:[`lait`],ingredients:[C(`Sauté de porc`,E.bou,500,`g`,6.8,!0),C(`Moutarde`,E.epi,2,`càs`,.3),C(`Crème fraîche`,E.cre,100,`g`,.8),C(`Pommes de terre`,E.fl,700,`g`,1.6,!0),C(`Oignons`,E.fl,1,`pce`,.35,!0)],steps:[{text:`Dorer le porc et l’oignon.`,timerMin:8},{text:`Mijoter moutarde-crème ; pommes vapeur.`,timerMin:20}]})',
    'w({packId:T,title:`Lieu noir sauce citron et haricots verts`,slots:[`lunch`,`dinner`],timeMin:25,course:`plat`,protein:`poisson`,hasVeggies:!0,hasCarbs:!0,cuisines:[`française`],allergens:[`poisson`,`lait`],ingredients:[C(`Filet de lieu`,E.bou,400,`g`,6.5),C(`Citron`,E.fl,1,`pce`,.4,!0),C(`Beurre`,E.cre,30,`g`,.4),C(`Haricots verts`,E.fl,400,`g`,2.2,!0),C(`Pommes de terre`,E.fl,500,`g`,1.2,!0)],steps:[{text:`Cuire haricots et pommes de terre.`,timerMin:15},{text:`Poêler le lieu, beurre-citron.`,timerMin:8}]})',
    'w({packId:T,title:`Clafoutis salé tomates-chèvre`,slots:[`lunch`,`dinner`],timeMin:40,course:`plat`,protein:`laitier`,hasVeggies:!0,hasCarbs:!0,localBias:!0,cuisines:[`française`],dietTags:[`vege`],allergens:[`lait`,`oeuf`,`gluten`],ingredients:[C(`Tomates`,E.fl,3,`pce`,1.8,!0),C(`Bûche de chèvre`,E.cre,1,`pce`,2.8,!0),C(`Œufs`,E.cre,3,`pce`,.9),C(`Lait`,E.cre,200,`ml`,.25),C(`Farine`,E.epi,80,`g`,.2)],steps:[{text:`Mélanger appareil œufs-lait-farine.`,timerMin:5},{text:`Garnir tomates-chèvre, cuire 30 min.`,timerMin:30}]})',
  ].join(',')

  // Insert before D=be — after last course dessert mousse if present, else after riz basquaise-ish
  if (s.includes('Chocolat + yaourt.`}]})],D=`be`')) {
    mustReplace(
      'Chocolat + yaourt.`}]})],D=`be`',
      'Chocolat + yaourt.`}]}),' + NEW + '],D=`be`',
      'append FR plats',
    )
  } else if (s.includes('{text:`Servir sur le riz.`}]}),')) {
    // already had courses inserted; append before ],D=
    mustReplace(
      '],D=`be`,O={fl:`Fruits & légumes`',
      ',' + NEW + '],D=`be`,O={fl:`Fruits & légumes`',
      'append FR plats (alt)',
    )
  } else {
    throw new Error('no insert point for FR plats')
  }
} else console.log('✓ FR plats already')

// packs for new meats if missing
if (!s.includes('id:`veau a mijoter`') && !s.includes('id:`veau à mijoter`')) {
  const onion = s.match(/\{id:`oignons`,label:`Oignons`,[^}]+\}/)
  if (onion) {
    s = s.replace(
      onion[0],
      onion[0] +
        ',{id:`veau a mijoter`,label:`Veau à mijoter`,aisle:`Boucherie`,packSize:500,family:`mass`,packLabel:`barquette 500 g`,packPrice:9.5,local:!0},{id:`endives`,label:`Endives`,aisle:`Fruits & légumes`,packSize:1,family:`count`,packLabel:`à la pièce`,packPrice:.6,local:!0},{id:`jambon blanc`,label:`Jambon blanc`,aisle:`Boucherie`,packSize:4,family:`count`,packLabel:`4 tranches`,packPrice:3.2},{id:`morue dessalee`,label:`Morue dessalée`,aisle:`Boucherie`,packSize:400,family:`mass`,packLabel:`400 g`,packPrice:7.5},{id:`saute de porc`,label:`Sauté de porc`,aisle:`Boucherie`,packSize:500,family:`mass`,packLabel:`500 g`,packPrice:6.8,local:!0},{id:`filet de lieu`,label:`Filet de lieu`,aisle:`Boucherie`,packSize:400,family:`mass`,packLabel:`400 g`,packPrice:6.5}',
    )
    console.log('✓ packs FR')
  }
}

// ——— 4) Familles street-food + helpers ———
if (!s.includes('function hebStreet(')) {
  mustReplace(
    'function hebCourse(e){',
    'function hebStreet(e){let t=(e.title||``).toLowerCase().normalize(`NFD`).replace(/[\\u0300-\\u036f]/g,``);return/wrap|kebab|taco|buddha bowl|bowl quinoa|pizza|burger|hot.?dog|burrito/.test(t)}function hebCourse(e){',
    'hebStreet helper',
  )
}

// Safer normalize left in hebFam if any
s = s.replaceAll('.replace(/\\p{M}/gu,``)', '.replace(/[\\u0300-\\u036f]/g,``)')
s = s.replaceAll('.replace(/\\p{M}/gu,"")', '.replace(/[\\u0300-\\u036f]/g,"")')

// Extend hebFam for kebab/tacos/bowl
softReplace(
  'if(/wrap/.test(t))return"wraps"',
  'if(/wrap|kebab/.test(t))return"wraps";if(/taco|burrito/.test(t))return"tacos";if(/buddha bowl|bowl quinoa/.test(t))return"bowl"',
  'hebFam street families',
)

// ——— 5) Scoring: pénaliser street, booster FR + balanced ———
if (!s.includes('hebStreet(e)&&(a-=')) {
  mustReplace(
    't.preferLocal&&e.localBias&&(a+=8),t.cuisines.length&&e.cuisines.some(e=>t.cuisines.includes(e))&&(a+=10),i&&(a+=de(e,t.menuTheme,i));',
    't.preferLocal&&e.localBias&&(a+=8),t.cuisines.length&&e.cuisines.some(e=>t.cuisines.includes(e))&&(a+=10),i&&(a+=de(e,t.menuTheme,i));hebStreet(e)&&(a-=55);e.course===`plat`&&e.cuisines&&e.cuisines.includes(`française`)&&(a+=22);e.course===`plat`&&(a+=8);',
    'score anti-street + FR plat',
  )
}

// hardOk: max 1 street-food family occurrence per week for lunch/dinner
if (!s.includes('hebStreet(e)&&[...r.usedFamilies]')) {
  mustReplace(
    'function hebOk(e,t,n){if(n.usedIds.has(e.id))return!1;let r=hebFam(e);if(n.dayFamilies.has(r))return!1;',
    'function hebOk(e,t,n){if(n.usedIds.has(e.id))return!1;if(ut(t)&&hebStreet(e)){let street=0;for(let f of n.usedFamilies)if(f===`wraps`||f===`tacos`||f===`bowl`||f===`patisserie-salee`)street++;if(street>=1)return!1}let r=hebFam(e);if(n.dayFamilies.has(r))return!1;',
    'hardOk max 1 street/week',
  )
}

// Prefer plat role picks that are not street
if (!s.includes('role===`plat`&&hebStreet')) {
  softReplace(
    'role?c=c.filter(e=>hebCourse(e)===role):ut(t)&&(c=c.filter(e=>hebCourse(e)===`plat`));',
    'role?c=c.filter(e=>hebCourse(e)===role):ut(t)&&(c=c.filter(e=>hebCourse(e)===`plat`));role===`plat`&&(c=c.filter(e=>!hebStreet(e)));!role&&ut(t)&&(c=c.filter(e=>!hebStreet(e)));',
    'filter street out of plat picks',
  )
}

// ——— 6) Nutrition jour / semaine (UI week) ———
if (!s.includes('hebDayNutri')) {
  mustReplace(
    'function hebMealIds(e){let t=e.courses;return t&&(t.entree||t.plat||t.fromage||t.dessert)?[t.entree,t.plat,t.fromage,t.dessert].filter(Boolean):e.recipeId?[e.recipeId]:[]}function ct(e){',
    'function hebMealIds(e){let t=e.courses;return t&&(t.entree||t.plat||t.fromage||t.dessert)?[t.entree,t.plat,t.fromage,t.dessert].filter(Boolean):e.recipeId?[e.recipeId]:[]}function hebDayNutri(e,t,n){let r=e.meals.filter(e=>e.day===t&&(e.slot===`lunch`||e.slot===`dinner`)),i={proteines:new Set,legumes:0,feculents:0,services:0,street:0};for(let e of r){for(let t of hebMealIds(e)){let r=ke(n,t);if(!r)continue;i.services+=1,r.protein&&r.protein!==`none`&&i.proteines.add(r.protein),r.hasVeggies&&(i.legumes+=1),r.hasCarbs&&(i.feculents+=1),hebStreet(r)&&(i.street+=1)}}return i}function hebWeekNutri(e,t){let n={proteines:new Set,joursEquilibres:0,street:0,plats:0};for(let r of ot){let i=hebDayNutri(e,r,t);i.street&&(n.street+=i.street),i.proteines.forEach(e=>n.proteines.add(e));let a=i.proteines.size>0&&i.legumes>0&&i.feculents>0;a&&(n.joursEquilibres+=1),n.plats+=i.services}return n}function ct(e){',
    'hebDayNutri / hebWeekNutri',
  )
}

if (!s.includes('nutriDay:`Équilibre du jour`')) {
  softReplace(
    'courses:{entree:`Entrée`,plat:`Plat`,fromage:`Fromage`,dessert:`Dessert`},slots:',
    'courses:{entree:`Entrée`,plat:`Plat`,fromage:`Fromage`,dessert:`Dessert`},nutriDay:`Équilibre du jour`,nutriWeek:`Équilibre semaine`,nutriOk:`Équilibré`,nutriSoft:`À surveiller`,nutriProteins:`Protéines`,nutriVeg:`Légumes`,nutriCarbs:`Féculents`,nutriStreet:`Street food limitée`,slots:',
    'i18n nutri',
  )
}

// Week UI: add day nutri strip + week nutri panel
if (!s.includes('heb-day-nutri')) {
  softReplace(
    'ot.map(a=>(0,j.jsxs)(`div`,{className:`week-day`,children:[(0,j.jsx)(`h3`,{children:o.days[a]}),(0,j.jsx)(`div`,{className:`meal-grid`,children:',
    '(()=>{let W=hebWeekNutri(e,t.country);return[(0,j.jsxs)(`div`,{className:`panel heb-week-nutri`,children:[(0,j.jsx)(`div`,{className:`muted`,style:{fontSize:`0.75rem`,fontWeight:700,letterSpacing:`0.04em`},children:o.nutriWeek}),(0,j.jsxs)(`p`,{style:{margin:`6px 0 0`},children:[(0,j.jsx)(`strong`,{children:W.joursEquilibres}),`/7 jours équilibrés · `,o.nutriProteins,`: `,[...W.proteines].join(`, `)||`—`,W.street?` · ⚠ street ×`+W.street:``]})]}),ot.map(a=>(0,j.jsxs)(`div`,{className:`week-day`,children:[(0,j.jsx)(`h3`,{children:o.days[a]}),(()=>{let N=hebDayNutri(e,a,t.country),ok=N.proteines.size>0&&N.legumes>0&&N.feculents>0&&N.street===0;return(0,j.jsxs)(`div`,{className:`heb-day-nutri ${ok?`ok`:`soft`}`,children:[(0,j.jsx)(`span`,{children:ok?o.nutriOk:o.nutriSoft}),(0,j.jsx)(`span`,{children:`${o.nutriProteins}: ${[...N.proteines].join(`/`)||`—`}`}),(0,j.jsx)(`span`,{children:`${o.nutriVeg} ${N.legumes?`✓`:`–`} · ${o.nutriCarbs} ${N.feculents?`✓`:`–`}`})]})})(),(0,j.jsx)(`div`,{className:`meal-grid`,children:',
    'week nutri open',
  )
  // close the IIFE — after week days map and before btn-row
  softReplace(
    ']},a)),(0,j.jsxs)(`div`,{className:`btn-row`,children:[(0,j.jsx)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:()=>n(`shopping`),children:o.week.shopping})',
    ']},a))]})(),(0,j.jsxs)(`div`,{className:`btn-row`,children:[(0,j.jsx)(`button`,{type:`button`,className:`btn btn-secondary`,onClick:()=>n(`shopping`),children:o.week.shopping})',
    'week nutri close',
  )
}

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)
let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
// bump css cache
html = html.replace(/index-0125ZUYJ\.css(\?v=[^"]*)?/, 'index-0125ZUYJ.css?v=balance1')
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

const cssName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.css'))
let css = readFileSync(join(assets, cssName), 'utf8')
if (!css.includes('.heb-day-nutri')) {
  css += `.heb-week-nutri{margin-bottom:12px}.heb-day-nutri{display:flex;flex-wrap:wrap;gap:8px 12px;margin:0 0 8px;padding:8px 10px;border-radius:12px;font-size:.78rem;background:#eef7f1;color:var(--ink-soft)}.heb-day-nutri.ok{background:#e3f3ea;color:var(--ok)}.heb-day-nutri.soft{background:#fdece9;color:var(--warn)}`
  writeFileSync(join(assets, cssName), css)
  console.log('✓ css nutri')
}

execSync(`node --check ${join(assets, newName)}`, { stdio: 'pipe' })
const acorn = await import('acorn')
acorn.parse(s, { ecmaVersion: 2022, sourceType: 'module', allowAwaitOutsideFunction: true })
console.log('✓ asset', newName)
console.log({
  streetFilter: s.includes('hebStreet'),
  blanquette: s.includes('Blanquette de veau express'),
  nutri: s.includes('hebDayNutri'),
  wrapsLunch: /title:`Wraps thon[^`]*`,slots:\[`lunch`/.test(s),
})
