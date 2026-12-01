#!/usr/bin/env node
/**
 * Fix GPS / CP / distances magasins :
 * - noms dédiés (plus de collision React ze/Be/Ve/He)
 * - lookup CP : exact → DOM 3 chiffres → département 2 chiffres
 * - défauts 30210 + rayon 25 km
 * - plus de magasins autour de Saint-Gilles / Nîmes
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const assets = join(root, 'dist', 'assets')
const jsName = readdirSync(assets).find((f) => f.startsWith('index-') && f.endsWith('.js'))
if (!jsName) throw new Error('dist JS manquant')
const jsPath = join(assets, jsName)
let s = readFileSync(jsPath, 'utf8')

function mustReplace(oldStr, newStr, label) {
  if (!s.includes(oldStr)) throw new Error('introuvable: ' + label + '\n>> ' + oldStr.slice(0, 140))
  s = s.replace(oldStr, newStr)
  console.log('✓', label)
}

// 1) Rename dept map ze → hebCpDept (évite d’écraser React ze)
mustReplace('}],ze={"01":{lat:', '}],hebCpDept={"01":{lat:', 'rename hebCpDept')

// 2) Replace exact CP map + Ve/He/Ue with safe names + better lookup
const oldGeoStart = 'Be={30210:{lat:43.68,lng:4.43},3e4:{lat:43.84,lng:4.36},30100:{lat:44.13,lng:4.08},34e3:{lat:43.61,lng:3.87},75012:{lat:48.84,lng:2.38}};function Ve(e){let t=e.replace(/\\s/g,``);if(t.length<2)return null;if(Be[t])return Be[t];if(t.length>=3){let e=t.slice(0,3);if(ze[e])return ze[e]}if(t.startsWith(`971`))return ze[971];if(t.startsWith(`972`))return ze[972];if(t.startsWith(`973`))return ze[973];if(t.startsWith(`974`))return ze[974];if(t.startsWith(`976`))return ze[976];let n=t.slice(0,2);return ze[n]?ze[n]:null}function He(e,t){let n=(t.lat-e.lat)*Math.PI/180,r=(t.lng-e.lng)*Math.PI/180,i=Math.sin(n/2)**2+Math.cos(e.lat*Math.PI/180)*Math.cos(t.lat*Math.PI/180)*Math.sin(r/2)**2;return 12742*Math.asin(Math.sqrt(i))}function Ue(e,t,n,r,i,a){let o=i!=null&&a!=null?{lat:i,lng:a}:Ve(n);return o?Re.filter(n=>n.country===e&&n.chainId===t).map(e=>({...e,distanceKm:He(o,e)})).filter(e=>e.distanceKm<=r).sort((e,t)=>e.distanceKm-t.distanceKm):[]}'

const newGeo = [
  'hebCpExact={',
  '"30210":{lat:43.677,lng:4.43},',
  '"30000":{lat:43.837,lng:4.36},',
  '"30100":{lat:44.127,lng:4.081},',
  '"30127":{lat:43.754,lng:4.516},',
  '"30250":{lat:43.692,lng:4.277},',
  '"30300":{lat:43.95,lng:4.55},',
  '"30400":{lat:44.12,lng:4.08},',
  '"30600":{lat:43.692,lng:4.277},',
  '"30900":{lat:43.837,lng:4.36},',
  '"34000":{lat:43.611,lng:3.877},',
  '"34070":{lat:43.58,lng:3.9},',
  '"44000":{lat:47.218,lng:-1.553},',
  '"75012":{lat:48.84,lng:2.38},',
  '"75015":{lat:48.84,lng:2.29}',
  '};',
  'function hebCp(e){',
  'let t=String(e||``).replace(/\\s/g,``);',
  'if(t.length<2)return null;',
  'if(hebCpExact[t])return hebCpExact[t];',
  // DOM-TOM : préfixe 3 chiffres uniquement
  'if(/^97[1-8]/.test(t)||t.startsWith(`98`)){',
  'let p=t.slice(0,3);',
  'if(hebCpDept[p])return hebCpDept[p];',
  '}',
  // Métropole / Corse : département 2 caractères
  'let d=t.slice(0,2);',
  'if(hebCpDept[d])return hebCpDept[d];',
  'if(hebCpDept[Number(d)])return hebCpDept[Number(d)];',
  'return null',
  '}',
  'function hebDist(e,t){',
  'let n=(t.lat-e.lat)*Math.PI/180,r=(t.lng-e.lng)*Math.PI/180,',
  'i=Math.sin(n/2)**2+Math.cos(e.lat*Math.PI/180)*Math.cos(t.lat*Math.PI/180)*Math.sin(r/2)**2;',
  'return 6371*2*Math.asin(Math.min(1,Math.sqrt(i)))',
  '}',
  'function Ue(e,t,n,r,i,a){',
  'let o=i!=null&&a!=null&&!Number.isNaN(i)&&!Number.isNaN(a)?{lat:Number(i),lng:Number(a)}:hebCp(n);',
  'if(!o)return[];',
  'let rad=Math.max(1,Number(r)||15);',
  'return Re.filter(s=>s.country===e&&s.chainId===t)',
  '.map(s=>({...s,distanceKm:Math.round(hebDist(o,s)*10)/10}))',
  '.filter(s=>s.distanceKm<=rad)',
  '.sort((a,b)=>a.distanceKm-b.distanceKm)',
  '}',
].join('')

mustReplace(oldGeoStart, newGeo, 'geo lookup + haversine safe names')

// Critical: Onboarding still called Ve(postal) — must point to hebCp or iOS white-screens
if (s.includes('()=>Ve(e.postalCode)')) {
  mustReplace(
    '()=>Ve(e.postalCode)',
    '()=>hebCp(e.postalCode)',
    'Ve→hebCp onboarding call site',
  )
}

// 3) Defaults: CP 30210, radius 25
mustReplace(
  'postalCode:`75012`,radiusKm:15,budget:',
  'postalCode:`30210`,radiusKm:25,budget:',
  'defaults CP 30210 / radius 25',
)

// loadPrefs merge: if someone has empty postal keep default via St spread already;
// also coerce radius
mustReplace(
  'return t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t}',
  'return t.maxCookMin=Me(t.maxCookMin).maxMin,t.people=Math.min(12,Math.max(1,t.people||2)),t.radiusKm=Math.min(80,Math.max(5,t.radiusKm||25)),t.postalCode=(t.postalCode&&String(t.postalCode).trim())||`30210`,t}',
  'loadPrefs radius/postal coerce',
)

// 4) Add local stores near 30210 (before closing of Re array — before BE stores)
// Find insertion point: after int-30210 or auc-30000
mustReplace(
  '{id:`int-30210`,chainId:`intermarche`,country:`FR`,name:`Intermarché Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.68,lng:4.43,hasDrive:!0}',
  [
    '{id:`int-30210`,chainId:`intermarche`,country:`FR`,name:`Intermarché Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.677,lng:4.43,hasDrive:!0}',
    '{id:`lec-30210`,chainId:`leclerc`,country:`FR`,name:`Leclerc Drive Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.685,lng:4.42,hasDrive:!0}',
    '{id:`car-30210`,chainId:`carrefour`,country:`FR`,name:`Carrefour Market Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.676,lng:4.435,hasDrive:!0}',
    '{id:`lid-30210`,chainId:`lidl`,country:`FR`,name:`Lidl Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.672,lng:4.425,hasDrive:!1}',
    '{id:`auc-30250`,chainId:`auchan`,country:`FR`,name:`Auchan Vauvert`,city:`Vauvert`,postalCode:`30600`,lat:43.692,lng:4.277,hasDrive:!0}',
    '{id:`cas-30210`,chainId:`casino`,country:`FR`,name:`Casino Saint-Gilles`,city:`Saint-Gilles`,postalCode:`30210`,lat:43.679,lng:4.428,hasDrive:!1}',
    '{id:`sup-30210`,chainId:`superu`,country:`FR`,name:`Super U Bellegarde`,city:`Bellegarde`,postalCode:`30127`,lat:43.754,lng:4.516,hasDrive:!0}',
    '{id:`mon-30000`,chainId:`monoprix`,country:`FR`,name:`Monoprix Nîmes`,city:`Nîmes`,postalCode:`30000`,lat:43.836,lng:4.36,hasDrive:!1}',
  ].join(','),
  'stores around 30210',
)

// 5) Geoloc messages: clearer + keep HTTPS note; fix success path already uses Ue with lat/lng
mustReplace(
  'geolocUnavailable:`GPS indisponible ici (souvent bloqué en http://192.168…). Utilise le code postal ci-dessus — ça marche toujours.`',
  'geolocUnavailable:`GPS indisponible hors HTTPS (ex. IP locale). Sur GitHub Pages (HTTPS) le GPS marche — sinon utilise le code postal.`',
  'i18n geoloc HTTPS',
)

mustReplace(
  'c(`Position OK, mais aucun magasin de cette enseigne dans le rayon — élargis les km ou change d’enseigne, ou garde ton code postal.`)',
  'c(`Position OK, mais aucun magasin de cette enseigne dans le rayon. Élargis les km, change d’enseigne, ou saisis un CP proche.`)',
  'geoloc empty radius msg',
)

// 6) When listing stores, show distance always with 1 decimal; ensure empty state mentions GPS
// Already has distance display. Strengthen storeId reset when postal/radius/chain changes — already on v.

const hash = createHash('sha256').update(s).digest('hex').slice(0, 8).toUpperCase()
const newName = `index-${hash}.js`
writeFileSync(join(assets, newName), s)
if (newName !== jsName) unlinkSync(jsPath)

let html = readFileSync(join(root, 'dist', 'index.html'), 'utf8').replaceAll(jsName, newName)
writeFileSync(join(root, 'dist', 'index.html'), html)
let sw = readFileSync(join(root, 'dist', 'sw.js'), 'utf8').replaceAll(jsName, newName)
sw = sw.replace(/\{url:"index.html",revision:"[a-f0-9]+"\}/, `{url:"index.html",revision:"${createHash('md5').update(html).digest('hex')}"}`)
writeFileSync(join(root, 'dist', 'sw.js'), sw)

execSync(`node --check ${join(assets, newName)}`, { stdio: 'inherit' })

// Sanity: distances from 30210
const smoke = `
const s = require('fs').readFileSync('${join(assets, newName)}', 'utf8');
const exact = s.match(/hebCpExact=(\{[^;]+\});/);
const dept = s.match(/hebCpDept=(\{[^;]+\});/);
eval('var hebCpDept=' + dept[1]);
eval('var hebCpExact=' + exact[1]);
function hebCp(e){let t=String(e||'').replace(/\\s/g,'');if(t.length<2)return null;if(hebCpExact[t])return hebCpExact[t];if(/^97[1-8]/.test(t)||t.startsWith('98')){let p=t.slice(0,3);if(hebCpDept[p])return hebCpDept[p]}let d=t.slice(0,2);if(hebCpDept[d])return hebCpDept[d];return null}
function hebDist(a,b){let n=(b.lat-a.lat)*Math.PI/180,r=(b.lng-a.lng)*Math.PI/180,i=Math.sin(n/2)**2+Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(r/2)**2;return 6371*2*Math.asin(Math.min(1,Math.sqrt(i)))}
const o = hebCp('30210');
const stores = [...s.matchAll(/id:\`([^\`]+)\`,chainId:\`([^\`]+)\`,country:\`FR\`,name:\`([^\`]+)\`,city:\`([^\`]+)\`,postalCode:\`([^\`]+)\`,lat:([0-9.]+),lng:([0-9.]+)/g)].map(m=>({id:m[1],chain:m[2],name:m[3],city:m[4],cp:m[5],lat:+m[6],lng:+m[7]}));
const near = stores.map(x=>({...x,d:Math.round(hebDist(o,x)*10)/10})).filter(x=>x.d<=25).sort((a,b)=>a.d-b.d);
console.log('origin 30210', o);
console.log('within 25km', near.map(x=>x.chain+' '+x.name+' '+x.d+'km'));
console.log('paris leclerc dist', stores.filter(x=>x.id==='lec-75012').map(x=>hebDist(o,x).toFixed(0)+'km'));
`;
execSync(`node -e ${JSON.stringify(smoke)}`, { stdio: 'inherit' })
console.log('✓ asset', newName)
