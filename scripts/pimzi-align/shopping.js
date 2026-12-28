/* One shopping line per ingredient, priced as whole store packs. */
function hebPackFix() {
  const put = (id, label, aisle, packSize, family, packLabel, packPrice, local = false) =>
    Ne.set(id, { id, label, aisle, packSize, family, packLabel, packPrice, local });
  put('tofu nature', 'Tofu nature', 'Épicerie salée', 400, 'mass', 'bloc 400 g', 2.8);
  put('petits pois', 'Petits pois', 'Épicerie salée', 400, 'mass', 'boîte 400 g', 1.3);
  put('chou blanc', 'Chou blanc', 'Fruits & légumes', 1000, 'mass', '1 chou ~1 kg', 1.8, true);
  put('escalopes de dinde', 'Escalopes de dinde', 'Boucherie', 500, 'mass', 'barquette 500 g', 5);
  put('cotes de porc', 'Côtes de porc', 'Boucherie', 4, 'count', 'barquette de 4', 4.8);
  put('filets de colin', 'Filets de colin', 'Poissonnerie', 500, 'mass', 'barquette 500 g', 6);
  put('sardines a l huile', 'Sardines à l’huile', 'Épicerie salée', 1, 'count', 'boîte 115 g', 1.2);
  put('filets de maquereau', 'Filets de maquereau', 'Épicerie salée', 1, 'count', 'boîte 125 g', 1.3);
  put('radis', 'Radis', 'Fruits & légumes', 1, 'other', 'botte', 1.2, true);
  put('emmental en bloc', 'Emmental en bloc', 'Crèmerie', 250, 'mass', 'morceau 250 g', 2.6);
  put('brie', 'Brie', 'Crèmerie', 200, 'mass', 'pointe 200 g', 2.3);
  put('oranges', 'Oranges', 'Fruits & légumes', 1, 'count', 'à la pièce', 0.4);
  put('boisson d avoine', 'Boisson d’avoine', 'Épicerie salée', 1000, 'volume', 'brique 1 L', 1.4);
  put('puree de cacahuete', 'Purée de cacahuète', 'Épicerie salée', 350, 'mass', 'pot 350 g', 3.2);
  put('pommes', 'Pommes', 'Fruits & légumes', 1000, 'mass', 'filet 1 kg', 2.2, true);
  put('oignons', 'Oignons', 'Fruits & légumes', 1000, 'mass', 'filet 1 kg', 1.6, true);
  put('bouillon legumes', 'Bouillon légumes', 'Épicerie salée', 3000, 'volume', 'boîte de 6 cubes (3 L)', 1.5);
  put('biere brune', 'Bière brune', 'Boissons', 330, 'volume', 'bouteille 33 cl', 1.8);
  Ke['olives noires'] = 'olives';
  Ke.curry = 'epices curry';
  Ke.pain = 'pain de campagne';
  Ke['emmental en bloc'] = 'emmental en bloc';
}
hebPackFix();

var hebPieceG = {
  carottes: 100, oignons: 110, tomates: 120, courgettes: 200, aubergines: 300, poivrons: 180, pommes: 150,
  bananes: 120, citrons: 100, avocats: 200, brocoli: 350, concombre: 300, poireau: 150, poires: 160, oranges: 180,
  'courge butternut': 1000, salade: 300, yaourt: 125, oeufs: 60, camembert: 250, comte: 200, 'buche de chevre': 200,
  'pain de campagne': 400, baguette: 250, 'thon naturel': 140, mais: 140, 'steaks haches': 100,
  'saucisses de toulouse': 125, 'paves de saumon': 125, 'jambon blanc': 40, 'cuisses de poulet': 200,
  'cotes de porc': 150, 'sardines a l huile': 115, 'filets de maquereau': 125, 'pommes de terre': 150, mozzarella: 125,
};
var hebCondiment = /^(huile d ?olive|sel|poivre|sucre|farine|vinaigre balsamique|moutarde|sauce soja|cannelle|cumin|paprika|epices .*|curcuma|thym|origan|herbes de provence|miel|ail|persil|basilic|ciboulette|gingembre)$/;

function hebToPack(canon, unit, qty, pack) {
  const u = Ye(unit);
  const raw = qe(unit).toLowerCase().trim();
  let base = qty * u.factorToBase;
  let fam = u.family;
  if (raw === 'boites') { fam = 'count'; base = qty; }
  if (canon === 'ail' && fam === 'count') return base / 10;
  if (fam === 'count' && (u.display === 'tr.')) {
    const slice = canon === 'jambon blanc' ? 40 : 40;
    if (pack.family === 'count' && canon === 'jambon blanc') return base;
    fam = 'mass'; base = base * slice;
  }
  const piece = hebPieceG[canon] || 120;
  if (pack.family === 'other') {
    if (fam === 'other' || fam === 'count') return base;
    return base / 200;
  }
  if (fam === 'other') return pack.family === 'count' ? base : base * pack.packSize;
  if (fam === pack.family) return base;
  if (pack.family === 'count') return base / piece;
  if (fam === 'count') return base * piece;
  return base;
}

var hebVecCache = new Map();
function hebRecipeVec(rec) {
  let v = hebVecCache.get(rec.id);
  if (v) return v;
  const m = new Map();
  for (const i of rec.ingredients) {
    const c = Je(i.name);
    let pack = Pe(c);
    if (!pack) {
      const u = Ye(i.unit);
      const fam = u.family;
      const size = fam === 'mass' || fam === 'volume' ? 500 : 1;
      pack = { id: c, label: i.name, aisle: i.aisle, packSize: size, family: fam, packLabel: size === 500 ? (fam === 'mass' ? 'paquet 500 g' : 'bouteille 50 cl') : 'à l’unité', packPrice: Math.max(0.8, Math.min(6, i.basePrice || 1.5)), local: i.local };
      Ne.set(c, pack);
    }
    const q = hebToPack(c, i.unit, i.qty, pack);
    const prev = m.get(c);
    if (prev) prev.q += q;
    else m.set(c, { c, q, local: i.local });
  }
  v = [...m.values()];
  hebVecCache.set(rec.id, v);
  return v;
}

function hebPackCount(canon, q, pack) {
  if (q <= 1e-9) return 0;
  const n = Math.max(1, Math.ceil(q / pack.packSize - 1e-6));
  return hebCondiment.test(canon) ? 1 : n;
}

function hebPriceFactor(prefs) {
  return $e(prefs) * ((_e[prefs.country] && _e[prefs.country].currencyFactor) || 1);
}

function et(plan, prefs) {
  const order = We(prefs.chainId)?.aisleOrder ?? [];
  const f = hebPriceFactor(prefs);
  const pantry = new Set((prefs.pantryIds || []).map((x) => Je(String(x))));
  const agg = new Map();
  for (const meal of plan.meals) {
    if ((meal.slot === 'breakfast' && prefs.includeBreakfast === false) || (meal.slot === 'snack' && prefs.includeSnack === false)) continue;
    for (const rid of hebMealIds(meal)) {
      const rec = ke(prefs.country, rid);
      if (!rec) continue;
      const k = prefs.people / rec.baseServings;
      for (const it of hebRecipeVec(rec)) {
        const a = agg.get(it.c);
        if (a) { a.q += it.q * k; a.local = a.local || it.local; }
        else agg.set(it.c, { c: it.c, q: it.q * k, local: it.local });
      }
    }
  }
  const out = [...agg.values()].map((a) => {
    const pack = Pe(a.c);
    const n = hebPackCount(a.c, a.q, pack);
    const unitPrice = Math.round(pack.packPrice * f * 100) / 100;
    const lineTotal = Math.round(n * unitPrice * 100) / 100;
    const disp = pack.family === 'mass' ? Xe(a.q, 'mass', 'g') : pack.family === 'volume' ? Xe(a.q, 'volume', 'ml') : { qty: Math.round(a.q * 100) / 100, unit: pack.family === 'count' ? 'pce' : 'part' };
    return {
      key: a.c, name: pack.label, aisle: pack.aisle, qty: disp.qty, unit: disp.unit, unitPrice, lineTotal,
      local: !!(pack.local || a.local), already: pantry.has(a.c), packLabel: pack.packLabel, packsCount: n,
      packSizeLabel: `${pack.packSize} ${pack.family === 'mass' ? 'g' : pack.family === 'volume' ? 'ml' : 'u'}`,
      neededLabel: pack.family === 'other' ? 'selon recettes' : `${disp.qty} ${disp.unit}`,
    };
  });
  out.sort((x, y) => {
    const ix = order.indexOf(x.aisle), iy = order.indexOf(y.aisle);
    const a = ix === -1 ? 999 : ix, b = iy === -1 ? 999 : iy;
    return a === b ? x.name.localeCompare(y.name, 'fr') : a - b;
  });
  return out;
}

function hebIngCost(i, prefs, baseServings) {
  const c = Je(i.name);
  const pack = Pe(c);
  const f = hebPriceFactor(prefs);
  if (!pack) return (i.basePrice || 0) * (prefs.people / baseServings) * f;
  const q = hebToPack(c, i.unit, i.qty, pack) * (prefs.people / baseServings);
  const share = q / pack.packSize;
  return (hebCondiment.test(c) ? Math.min(share, 0.1) : share) * pack.packPrice * f;
}

function nt(id, prefs) {
  const rec = ke(prefs.country, id);
  if (!rec) return 0;
  let s = 0;
  for (const i of rec.ingredients) s += hebIngCost(i, prefs, rec.baseServings);
  return s;
}
