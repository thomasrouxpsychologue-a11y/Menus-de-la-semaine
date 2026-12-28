/* Week generator and dish swap. Every lunch/dinner is a unique, balanced homemade main. */
var hebRoles = ['entree', 'plat', 'fromage', 'dessert'];
var hebSideRoles = ['entree', 'fromage', 'dessert'];

function hebIsMain(rec) {
  if (!rec || hebStreet(rec) || hebCourse(rec) !== 'plat') return false;
  if (!rec.slots.includes('lunch') && !rec.slots.includes('dinner')) return false;
  if (!rec.protein || rec.protein === 'none' || !rec.hasVeggies || !rec.hasCarbs) return false;
  const names = rec.ingredients.map((i) => Je(i.name)).join('|');
  const protein = /poulet|dinde|boeuf|steak|porc|jambon|lardon|saucisse|veau|agneau|canard|saumon|cabillaud|colin|thon|sardine|maquereau|truite|crevettes|oeufs|lentilles|pois chiches|haricots rouges|haricots blancs|pois casses|tofu/.test(names);
  const veg = /carottes|courgettes|tomates|haricots verts|haricots plats|petits pois|epinards|champignons|chou|brocoli|salade|poivrons|aubergines|concombre|poireau|courge|mais|betteraves|endives|fenouil|navets/.test(names);
  const carb = /riz|pates|pommes de terre|semoule|pain|quinoa|nouilles|farine|baguette|boulgour|polenta/.test(names);
  return protein && veg && carb;
}

// Tofu and soy products are reserved for vegetarian, vegan and lactose-free profiles.
var hebSoyCache = new Map();
function hebSoy(rec) {
  let v = hebSoyCache.get(rec.id);
  if (v === undefined) {
    v = rec.ingredients.some((i) => /tofu|soja/.test(Je(i.name)) && !/sauce soja/.test(Je(i.name)));
    hebSoyCache.set(rec.id, v);
  }
  return v;
}
function hebSoyOk(prefs) {
  const d = prefs.diets || [];
  return d.includes('vegetarien') || d.includes('vegan') || d.includes('sans_lactose');
}
function hebAltOk(prefs) {
  const d = (prefs.diets || []).filter((x) => !['sans_porc', 'halal', 'sans_arachide', 'sans_fruits_coque', 'riche_proteines', 'pescetarien'].includes(x));
  return d.length > 0 || (prefs.allergens || []).some((a) => /gluten|lait|oeuf|œuf/i.test(a));
}
function hebProfileOk(rec, prefs) {
  if (hebSoy(rec) && !hebSoyOk(prefs)) return false;
  if (rec.hebAlt && !hebAltOk(prefs)) return false;
  return true;
}

function hebMainOk(rec, prefs) {
  return hebIsMain(rec) && hebProfileOk(rec, prefs) && pt(rec, prefs);
}

function hebSideOk(rec, prefs) {
  if (!rec || hebStreet(rec) || !hebProfileOk(rec, prefs)) return false;
  // High-protein applies to the main dish; starters, cheese and dessert stay available.
  const diets = (prefs.diets || []).filter((d) => d !== 'riche_proteines');
  return pt(rec, diets.length === (prefs.diets || []).length ? prefs : { ...prefs, diets });
}

function hebRecOk(rec, prefs, slot, role) {
  if (ut(slot)) return role && role !== 'plat' ? hebSideOk(rec, prefs) : hebMainOk(rec, prefs);
  return hebSideOk(rec, prefs);
}

function hebPools(prefs) {
  const all = Oe(prefs.country).filter(S);
  const mains = all.filter((r) => hebMainOk(r, prefs));
  const sides = {};
  for (const role of hebSideRoles) sides[role] = all.filter((r) => hebCourse(r) === role && hebSideOk(r, prefs));
  const breakfast = all.filter((r) => r.slots.includes('breakfast') && hebSideOk(r, prefs) && !hebIsMain(r) && hebCourse(r) === 'plat');
  const snack = all.filter((r) => r.slots.includes('snack') && hebSideOk(r, prefs) && !hebIsMain(r) && hebCourse(r) === 'plat');
  return { all, mains, sides, breakfast, snack };
}

function hebRolesFor(prefs, day, pools) {
  const st = hebDayStruct(prefs, day);
  return hebSideRoles.filter((role) => st[role] && pools.sides[role].length > 0);
}

function hebBasket(prefs) {
  const f = hebPriceFactor(prefs);
  const pantry = new Set((prefs.pantryIds || []).map((x) => Je(String(x))));
  const index = new Map();
  const packs = [];
  const vecs = new Map();
  for (const rec of Oe(prefs.country)) {
    const k = prefs.people / rec.baseServings;
    const v = [];
    for (const it of hebRecipeVec(rec)) {
      if (pantry.has(it.c)) continue;
      let ix = index.get(it.c);
      if (ix === undefined) {
        const p = Pe(it.c);
        ix = packs.length;
        index.set(it.c, ix);
        packs.push({ size: p.packSize, price: Math.round(p.packPrice * f * 100) / 100, cap: hebCondiment.test(it.c) });
      }
      v.push(ix, it.q * k);
    }
    vecs.set(rec.id, v);
  }
  const q = new Float64Array(packs.length);
  const costOf = (ix, val) => {
    if (val <= 1e-6) return 0;
    const p = packs[ix];
    const n = p.cap ? 1 : Math.max(1, Math.ceil(val / p.size - 1e-6));
    return n * p.price;
  };
  let total = 0;
  const b = {
    add(id, sign = 1) {
      const v = vecs.get(id);
      if (!v) return;
      for (let i = 0; i < v.length; i += 2) {
        const ix = v[i];
        const before = costOf(ix, q[ix]);
        q[ix] += v[i + 1] * sign;
        if (q[ix] < 1e-7) q[ix] = 0;
        total += costOf(ix, q[ix]) - before;
      }
    },
    delta(id, sign = 1) {
      const v = vecs.get(id);
      if (!v) return 0;
      let d = 0;
      for (let i = 0; i < v.length; i += 2) {
        const ix = v[i];
        d += costOf(ix, q[ix] + v[i + 1] * sign) - costOf(ix, q[ix]);
      }
      return d;
    },
    // Smoothed marginal cost so partial packs are visible to the search.
    smooth(id) {
      const v = vecs.get(id);
      if (!v) return 0;
      let d = 0;
      for (let i = 0; i < v.length; i += 2) {
        const ix = v[i];
        const p = packs[ix];
        if (p.cap) { if (q[ix] <= 1e-6) d += p.price; continue; }
        d += (v[i + 1] / p.size) * p.price;
        if (q[ix] <= 1e-6) d += p.price * 0.35;
      }
      return d;
    },
    total: () => total,
  };
  return b;
}

function hebShuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

var hebProtKinds = [
  ['poulet', /poulet/], ['dinde', /dinde/], ['boeuf', /boeuf|steak/], ['jambon', /jambon/], ['lardons', /lardon/],
  ['porc', /porc/], ['saucisse', /saucisse/], ['veau', /veau/], ['agneau', /agneau/], ['canard', /canard/],
  ['saumon', /saumon/], ['cabillaud', /cabillaud/], ['colin', /colin/], ['thon', /thon/], ['sardine', /sardine/],
  ['maquereau', /maquereau/], ['truite', /truite/], ['crevette', /crevette/], ['tofu', /tofu/],
  ['lentilles', /lentilles/], ['pois chiches', /pois chiches/], ['haricots rouges', /haricots rouges/],
  ['haricots blancs', /haricots blancs/], ['pois casses', /pois casses/], ['oeuf', /oeufs/],
];
var hebCarbKinds = [
  ['pates', /^pates$/], ['riz', /^riz$/], ['pomme de terre', /^pommes de terre$/], ['semoule', /^semoule$/],
  ['boulgour', /^boulgour$/], ['polenta', /^polenta$/], ['quinoa', /^quinoa$/], ['nouilles', /^nouilles/],
  ['pain', /^pain|^baguette$/], ['sarrasin', /^farine de sarrasin$/], ['farine', /^farine$/],
];
var hebFamilyOf = {};
for (const k of ['poulet', 'dinde', 'boeuf', 'jambon', 'lardons', 'porc', 'saucisse', 'veau', 'agneau', 'canard']) hebFamilyOf[k] = 'viande';
for (const k of ['saumon', 'cabillaud', 'colin', 'thon', 'sardine', 'maquereau', 'truite', 'crevette']) hebFamilyOf[k] = 'poisson';
for (const k of ['tofu', 'lentilles', 'pois chiches', 'haricots rouges', 'haricots blancs', 'pois casses']) hebFamilyOf[k] = 'legumineuse';
hebFamilyOf.oeuf = 'oeuf';

// Dish styles: two mains of the same style would read as near-duplicates.
var hebStyles = [
  ['parmentier', /parmentier/], ['quiche', /quiche/], ['lasagne', /lasagne/], ['couscous', /couscous/], ['curry', /curry/],
  ['risotto', /risotto/], ['chili', /chili/], ['tajine', /tajine/], ['carbonara', /carbonara/], ['bolognaise', /bolognaise/],
  ['taboule', /taboule/], ['omelette', /omelette|frittata|tortilla/], ['papillote', /papillote/], ['meuniere', /meuniere/],
  ['pane', /\bpane/], ['boulettes', /boulettes|kefta/], ['stroganoff', /stroganoff/], ['laque', /teriyaki|laque|yakitori/],
  ['cantonais', /cantonais|riz saute/], ['wok', /wok|pad thai|nouilles sautees/], ['falafel', /falafel/], ['pilaf', /pilaf/],
  ['soupe', /soupe|minestrone/], ['salade', /^salade/], ['steak', /steak hache/], ['gratin pates', /gratin de (pates|macaronis|coquillettes)/],
  ['roti', /\broti\b/], ['dahl', /dahl|khichdi/], ['cassoulet', /cassoulet/], ['paella', /paella/], ['blanquette', /blanquette/],
  ['tartiflette', /tartiflette/], ['ratatouille', /ratatouille/], ['brandade', /brandade/], ['galette', /galette/],
  ['clafoutis', /clafoutis/], ['oeufs tomate', /chakchouka|piperade|oeufs a la provencale/], ['escalope', /escalope/],
  ['cotes', /cotes de porc/], ['saucisses', /^saucisses/], ['coquillettes', /coquillettes/], ['endives', /endives/],
  ['farcies', /farcies/], ['chou', /choucroute|potee/], ['mijote', /pot au feu|navarin|bourguignon|boeuf carottes|osso buco|marengo/],
  ['basquaise', /basquaise/], ['indien', /tikka|tandoori/], ['oeufs', /^oeufs/], ['provencale', /provencale/],
  ['moutarde', /moutarde/], ['citron', /citron/], ['paprika', /paprika/], ['creme', /a la creme/], ['tomate', /a la tomate/],
  ['four', /au four/], ['saute', /saute|emince/], ['poelee', /poelee/], ['ragout', /ragout/], ['gratin', /gratin/],
  ['pates', /^pates|tagliatelles|penne|pasta/],
];
function hebTitle(rec) { return hebTitleKey({ title: String(rec.title).replace(/œ/gi, 'oe') }); }
function hebStyle(rec) {
  const t = hebTitle(rec);
  const f = hebStyles.find((x) => x[1].test(t));
  return f ? f[0] : t;
}

// Everyday breakfast, snack and dessert kinds, kept apart across the week.
var hebKinds2 = [
  ['crepe', /crepe/], ['gaufre', /gaufre/], ['pancake', /pancake/], ['pain perdu', /pain perdu/], ['porridge', /porridge/],
  ['muesli', /muesli/], ['smoothie', /smoothie/], ['omelette', /omelette/], ['oeufs', /oeufs/], ['confiture', /confiture/],
  ['riz au lait', /riz au lait/], ['semoule au lait', /semoule/], ['chocolat', /chocolat/], ['compote', /compote/],
  ['salade de fruits', /salade de fruits|salade d|salade de (kiwis|bananes|poires|ananas)/], ['crumble', /crumble/],
  ['yaourt', /yaourt/], ['fromage blanc', /fromage blanc/], ['tartine', /tartine/], ['cake', /cake|gateau|quatre quarts|muffins|brownie/],
  ['biscuit', /cookies|sables|madeleines|financiers|tuiles|scones/], ['creme', /creme|flan|ile flottante|mousse/],
  ['chia', /chia/], ['clafoutis', /clafoutis|far breton/], ['tarte', /tarte/],
];
var hebKind2Cache = new Map();
function hebKind2(rec) {
  let k = hebKind2Cache.get(rec.id);
  if (!k) {
    const t = hebTitle(rec);
    const f = hebKinds2.find((x) => x[1].test(t));
    k = f ? f[0] : t;
    hebKind2Cache.set(rec.id, k);
  }
  return k;
}
var hebKindCache = new Map();
function hebKinds(rec) {
  let k = hebKindCache.get(rec.id);
  if (k) return k;
  const names = rec.ingredients.map((i) => Je(i.name));
  const prot = (hebProtKinds.find(([, re]) => names.some((n) => re.test(n))) || [rec.protein])[0];
  const carb = (hebCarbKinds.find(([, re]) => names.some((n) => re.test(n))) || ['autre'])[0];
  const fam = hebFamilyOf[prot] || rec.protein;
  k = { prot, carb, fam, style: hebStyle(rec) };
  hebKindCache.set(rec.id, k);
  return k;
}
function hebCanned(k) { return k.prot === 'sardine' || k.prot === 'maquereau'; }
function hebKindOf(rec) { return hebKinds(rec).prot; }

var hebVegKinds = [
  ['carotte', /^carottes$/, /carotte/], ['courgette', /^courgettes$/, /courgette/],
  ['haricot vert', /^haricots (verts|plats)$/, /haricots? (verts?|plats?)|et haricots$/],
  ['petits pois', /^petits pois$/, /petits pois/], ['epinard', /^epinards/, /epinard/],
  ['champignon', /^champignons$/, /champignon/], ['chou', /^chou (blanc|rouge)$/, /\bchou\b(?! fleur)/], ['brocoli', /^brocoli$/, /brocoli/],
  ['salade', /^salade$/, /salade verte|et salade$|salade$/], ['poivron', /^poivrons$/, /poivron|basquaise/],
  ['aubergine', /^aubergines$/, /aubergine/], ['concombre', /^concombre$/, /concombre/], ['poireau', /^poireau/, /poireau/],
  ['courge', /^courge butternut$/, /courge |potiron|courge$/], ['tomate', /^tomates/, /tomate/], ['mais', /^mais$/, /\bmais\b/],
  ['betterave', /^betteraves/, /betterave/], ['radis', /^radis$/, /radis/],
  ['chou-fleur', /^chou-fleur$/, /chou fleur/], ['celeri', /^celeri/, /celeri/], ['endive', /^endives$/, /endive/],
  ['fenouil', /^fenouil$/, /fenouil/], ['navet', /^navets$/, /navet/], ['avocat', /^avocats$/, /avocat/],
];
var hebVegCache = new Map();
function hebVegs(rec) {
  if (!rec) return [];
  let v = hebVegCache.get(rec.id);
  if (v) return v;
  const title = hebTitleKey(rec);
  const found = [];
  for (const i of rec.ingredients) {
    const c = Je(i.name);
    const k = hebVegKinds.find((x) => x[1].test(c));
    if (!k) continue;
    const u = Ye(i.unit);
    const g = u.family === 'mass' ? i.qty * u.factorToBase : i.qty * (hebPieceG[c] || 150);
    found.push({ k: k[0], g, named: k[2].test(title) });
  }
  const named = found.filter((x) => x.named).map((x) => x.k);
  if (named.length) v = [...new Set(named)];
  else {
    const all = found.slice().sort((x, y) => y.g - x.g);
    const other = all.find((x) => x.k !== 'tomate');
    const top = other && other.g * 2 >= all[0].g ? other : all[0];
    v = top ? [top.k] : [];
  }
  hebVegCache.set(rec.id, v);
  return v;
}
function hebVegOf(rec) { return hebVegs(rec)[0] || 'autre'; }

// Main vegetables already present in the day's lunches and dinners, except one course.
function hebDayVegs(meals, prefs, meal, role) {
  const set = new Set();
  for (const x of meals) {
    if (x.day !== meal.day || !ut(x.slot) || !x.courses) continue;
    for (const r of hebRoles) {
      const id = x.courses[r];
      if (!id || (x === meal && r === role)) continue;
      for (const v of hebVegs(ke(prefs.country, id))) set.add(v);
    }
  }
  return set;
}
function hebVegFree(rec, taken) { return !hebVegs(rec).some((v) => taken.has(v)); }

function hebUsedIds(meals, except) {
  const set = new Set();
  for (const m of meals) for (const id of hebMealIds(m)) if (id !== except) set.add(id);
  return set;
}

function hebSideFits(meals, prefs, meal, role, rec) {
  for (const x of meals) {
    if (x === meal) { if (hebRoles.some((r) => r !== role && x.courses[r] === rec.id)) return false; continue; }
    if (hebMealIds(x).includes(rec.id)) return false;
  }
  return hebVegFree(rec, hebDayVegs(meals, prefs, meal, role));
}

// A main may join the week only if its protein and starch pairing is new and neither is overused.
function hebMainFits(meals, prefs, meal, rec, caps) {
  const k = hebKinds(rec);
  let np = 0, nc = 0, nf = 0;
  for (const x of meals) {
    if (x === meal || !ut(x.slot) || !x.courses || !x.courses.plat) continue;
    const o = hebKinds(ke(prefs.country, x.courses.plat));
    if (o.prot === k.prot && o.carb === k.carb) return false;
    if (o.style === k.style && !caps.looseStyle) return false;
    if (caps.fresh && hebCanned(k) && hebCanned(o)) return false;
    if (o.prot === k.prot) np++;
    if (o.carb === k.carb) nc++;
    if (o.fam === k.fam) nf++;
    if (x.day === meal.day && (o.prot === k.prot || o.carb === k.carb || (caps.fams && o.fam === k.fam))) return false;
  }
  const pc = caps.plan && caps.plan[k.fam] && k.prot === 'oeuf' ? Math.max(caps.prot, caps.plan.oeuf) : caps.prot;
  if (np >= pc || nc >= caps.carb) return false;
  if (caps.max && caps.max[k.fam] !== undefined && nf >= caps.max[k.fam]) return false;
  return hebVegFree(rec, hebDayVegs(meals, prefs, meal, 'plat'));
}

function hebBaseOf(rec) {
  const i = rec.ingredients[0];
  return i ? Je(i.name) : rec.id;
}

function hebCaps(pools, n, prefs) {
  const prots = new Set(pools.mains.map((r) => hebKinds(r).prot)).size;
  const carbs = new Set(pools.mains.map((r) => hebKinds(r).carb)).size;
  const caps = { v: 2, prot: Math.max(2, Math.ceil(n / Math.max(1, prots))), carb: Math.max(3, Math.ceil(n / Math.max(1, carbs))) };
  const count = { viande: 0, poisson: 0, legumineuse: 0, oeuf: 0 };
  for (const r of pools.mains) count[hebKinds(r).fam]++;
  const fams = Object.keys(count).filter((f) => count[f] > 0);
  const days = ot.filter((d) => hebDaySlots(prefs, d).some(ut)).length;
  caps.fams = fams.length >= 2;
  if (count.viande && count.poisson && count.legumineuse && count.oeuf) {
    const share = (x) => Math.round((x / 14) * n);
    const meat = Math.min(days, share(6));
    const fish = Math.min(days, share(4));
    const leg = Math.max(0, Math.min(share(3), Math.floor((n - meat - fish) / 2) + ((n - meat - fish) % 2)));
    const egg = Math.max(0, n - meat - fish - leg);
    caps.plan = { viande: meat, poisson: fish, legumineuse: leg, oeuf: egg };
    caps.min = { viande: meat };
    if (prefs.budget / Math.max(1, prefs.people) / Math.max(1, n) >= 3.8) caps.fresh = true;
    caps.max = { legumineuse: Math.max(leg, share(3)), oeuf: Math.max(egg, share(2)) };
  } else if (count.viande && count.poisson && (count.legumineuse || count.oeuf)) {
    const other = count.legumineuse ? 'legumineuse' : 'oeuf';
    const meat = Math.min(days, Math.round((6 / 14) * n));
    const fish = Math.min(days, Math.round((5 / 14) * n));
    const rest = n - meat - fish;
    if (rest >= 0 && rest <= days) caps.plan = { viande: meat, poisson: fish, [other]: rest };
  } else if (count.poisson && !count.viande && fams.length >= 2) {
    const fish = Math.min(days, Math.ceil(n / 2));
    const rest = n - fish;
    const leg = count.legumineuse ? (count.oeuf ? Math.ceil(rest / 2) : rest) : 0;
    caps.plan = { poisson: fish, legumineuse: leg, oeuf: rest - leg };
  } else if (fams.length === 2 && count.legumineuse && count.oeuf) {
    // Vegetarian weeks only have two families; keep eggs occasional and vary the legumes instead.
    caps.fams = false;
    caps.max = { oeuf: Math.max(1, Math.round((3 / 14) * n)) };
  }
  return caps;
}

// Assign a protein family to each main so that lunch and dinner of a day differ.
function hebSchedule(mains, caps) {
  if (!caps.plan) return null;
  const left = { ...caps.plan };
  const out = new Map();
  const byDay = new Map();
  for (const m of mains) { if (!byDay.has(m.day)) byDay.set(m.day, []); byDay.get(m.day).push(m); }
  const days = hebShuffle([...byDay.values()]).sort((a, b) => b.length - a.length);
  for (const ms of days) {
    const taken = new Set();
    for (const m of hebShuffle(ms)) {
      const opts = Object.keys(left).filter((f) => left[f] > 0 && !taken.has(f)).sort((a, b) => left[b] - left[a] || Math.random() - 0.5);
      if (!opts.length) return null;
      const f = opts[0];
      left[f]--;
      taken.add(f);
      out.set(m, f);
    }
  }
  return out;
}

function hebQuotaOk(meals, prefs, caps) {
  if (!caps.min) return true;
  const c = {};
  for (const m of meals) if (ut(m.slot) && m.courses && m.courses.plat) { const f = hebKinds(ke(prefs.country, m.courses.plat)).fam; c[f] = (c[f] || 0) + 1; }
  return Object.keys(caps.min).every((f) => (c[f] || 0) >= caps.min[f]);
}

function hebPrefBonus(rec, prefs, slot, usage) {
  let s = de(rec, prefs.menuTheme, slot) / 12;
  if (prefs.preferLocal && rec.localBias) s += 0.8;
  if (prefs.cuisines && prefs.cuisines.length && rec.cuisines.some((c) => prefs.cuisines.includes(c))) s += 1.2;
  if (ut(slot)) {
    const tier = me(prefs.priceTier);
    const per = usage / Math.max(1, prefs.people);
    // Usage cost per person sits well below the displayed tier; compare relatively.
    const rel = per * 2.2;
    s -= Math.min(1.5, Math.abs(rel - tier.target) / 4);
  }
  return s;
}

function hebMealCost(m, prefs) {
  return hebMealIds(m).reduce((s, id) => s + nt(id, prefs), 0);
}

function hebFail(msg) {
  const e = new Error(msg);
  e.hebUser = true;
  return e;
}

function hebTarget(prefs) {
  return prefs.budget - Math.min(3.5, prefs.budget * 0.04);
}

function hebCheckSupply(prefs, pools) {
  const need = { entree: 0, fromage: 0, dessert: 0, plat: 0, breakfast: 0, snack: 0 };
  for (const day of ot) for (const slot of hebDaySlots(prefs, day)) {
    if (ut(slot)) { need.plat++; for (const r of hebRolesFor(prefs, day, pools)) need[r]++; }
    else need[slot]++;
  }
  const have = { entree: pools.sides.entree.length, fromage: pools.sides.fromage.length, dessert: pools.sides.dessert.length, plat: pools.mains.length, breakfast: pools.breakfast.length, snack: pools.snack.length };
  const label = { entree: 'entrées', fromage: 'fromages', dessert: 'desserts', plat: 'plats équilibrés', breakfast: 'petits-déjeuners', snack: 'goûters' };
  for (const k of Object.keys(need)) {
    if (need[k] > have[k]) throw hebFail(`Impossible de composer une semaine sans répétition : ${have[k]} ${label[k]} compatibles pour ${need[k]} repas. Augmentez le temps de cuisson, retirez un filtre ou désactivez ce service.`);
  }
  const both = new Set([...pools.breakfast, ...pools.snack].map((r) => r.id)).size;
  if (need.breakfast + need.snack > both) throw hebFail('Pas assez de petits-déjeuners et goûters différents avec ces préférences. Retirez un filtre ou désactivez un service.');
  return need;
}

function hebBuild(prefs, pools, usage, pressure, caps) {
  const basket = hebBasket(prefs);
  const meals = [];
  for (const day of ot) for (const slot of hebDaySlots(prefs, day)) meals.push({ day, slot, recipeId: null, cost: 0 });
  const mains = meals.filter((m) => ut(m.slot));
  const perMain = prefs.budget / Math.max(1, prefs.people) / Math.max(1, mains.length);
  const comfort = Math.max(0, Math.min(1, (perMain - 3) / 1.2));
  const costW = (0.8 - 0.5 * comfort) + pressure * 1.5;
  const used = new Set();
  const noise = new Map(pools.all.map((r) => [r.id, Math.random()]));

  for (const m of mains) m.courses = { plat: null };
  const schedule = hebSchedule(mains, caps);
  if (caps.plan && !schedule) return null;
  const animal = hebWantAnim(prefs);
  const targetAnimal = animal ? Math.ceil(mains.length * 0.6) : 0;
  const prots = new Map(), carbs = new Map(), vegs = new Map();
  let animalN = 0, eggN = 0;
  const bonus = new Map(pools.mains.map((r) => {
    const k = hebKinds(r);
    const canned = k.prot === 'sardine' || k.prot === 'maquereau' ? 3 * comfort : k.prot === 'thon' ? 1 * comfort : 0;
    return [r.id, hebPrefBonus(r, prefs, 'lunch', usage.get(r.id)) + (r.hebClassic ? (0.4 + Math.random()) * (2 + 3 * comfort) : 0) - canned - (r.hebAlt ? 1 : 0)];
  }));
  // Fill the scarcest families first.
  const order = schedule ? hebShuffle(mains) : mains;
  for (let mi = 0; mi < order.length; mi++) {
    const m = order[mi];
    const want = schedule && schedule.get(m);
    const wantAnimal = !schedule && animal && animalN < Math.ceil(((mi + 1) / mains.length) * targetAnimal);
    let best = null, bs = 1e18;
    for (const r of pools.mains) {
      if (used.has(r.id)) continue;
      const k = hebKinds(r);
      if (want && k.fam !== want) continue;
      if (!hebMainFits(meals, prefs, m, r, caps)) continue;
      let s = basket.smooth(r.id) * costW + noise.get(r.id) * (1.6 + 2.4 * comfort);
      if (pressure >= 6) s = basket.smooth(r.id) + basket.delta(r.id) * 0.5 + noise.get(r.id) * 0.4;
      s -= bonus.get(r.id) * (pressure > 1.5 ? 0.3 : 0.8);
      s += (prots.get(k.prot) || 0) * 1.2 + (carbs.get(k.carb) || 0) * (0.7 - 0.4 * comfort) + (vegs.get(hebVegOf(r)) || 0) * 0.4;
      if (!schedule && hebEgg(r)) s += 0.8 + eggN * 1.4 + (eggN >= 2 ? 15 : 0);
      if (wantAnimal && hebAnim(r, prefs)) s -= pressure > 2 ? 2.5 : 5;
      if (s < bs) { bs = s; best = r; }
    }
    if (!best) return null;
    const k = hebKinds(best);
    m.recipeId = best.id;
    m.courses.plat = best.id;
    used.add(best.id);
    prots.set(k.prot, (prots.get(k.prot) || 0) + 1);
    carbs.set(k.carb, (carbs.get(k.carb) || 0) + 1);
    vegs.set(hebVegOf(best), (vegs.get(hebVegOf(best)) || 0) + 1);
    if (hebAnim(best, prefs)) animalN++;
    if (hebEgg(best)) eggN++;
    basket.add(best.id);
  }

  const kinds = new Map();
  const noteKind = (r) => kinds.set(hebKind2(r), (kinds.get(hebKind2(r)) || 0) + 1);
  for (const role of hebSideRoles) {
    const bases = new Map();
    for (const m of mains) {
      if (!hebRolesFor(prefs, m.day, pools).includes(role)) continue;
      const dayVeg = hebDayVegs(meals, prefs, m, role);
      const other = mains.find((x) => x.day === m.day && x !== m && x.courses[role]);
      const otherBase = other && hebBaseOf(ke(prefs.country, other.courses[role]));
      const ownBases = new Set(hebMealIds(m).map((id) => hebBaseOf(ke(prefs.country, id))));
      let best = null, bs = 1e18;
      for (const r of pools.sides[role]) {
        if (used.has(r.id) || !hebVegFree(r, dayVeg)) continue;
        const base = hebBaseOf(r);
        let s = basket.smooth(r.id) * costW + (pressure >= 6 ? basket.delta(r.id) * costW * 0.5 : 0) + noise.get(r.id) * 0.8;
        s += (bases.get(base) || 0) * (pressure > 1.5 ? 0.3 : 1.2) + (base === otherBase ? 3 : 0) + (ownBases.has(base) ? 3 : 0);
        if (role === 'dessert') s += (kinds.get(hebKind2(r)) || 0) * 0.8;
        if (r.hebAlt) s += 1;
        if (s < bs) { bs = s; best = r; }
      }
      if (!best) return null;
      if (role === 'dessert') noteKind(best);
      bases.set(hebBaseOf(best), (bases.get(hebBaseOf(best)) || 0) + 1);
      m.courses[role] = best.id;
      used.add(best.id);
      basket.add(best.id);
    }
  }

  for (const slot of ['breakfast', 'snack']) {
    const slotKinds = new Map();
    for (const m of meals) {
      if (m.slot !== slot) continue;
      const dayRecs = meals.filter((x) => x.day === m.day && x.recipeId).map((x) => ke(prefs.country, x.recipeId));
      let best = null, bs = 1e18;
      for (const r of pools[slot]) {
        if (used.has(r.id)) continue;
        let s = basket.smooth(r.id) * costW + (pressure >= 6 ? basket.delta(r.id) * costW * 0.5 : 0) + noise.get(r.id) * 0.8;
        if (hebEgg(r) && dayRecs.some(hebEgg)) s += 4;
        if (dayRecs.some((d) => hebFam(d) === hebFam(r))) s += 1.5;
        const kk = hebKind2(r);
        s += (slotKinds.get(kk) || 0) * 3 + (kinds.get(kk) || 0) * 1.2;
        if (r.hebAlt) s += 1.5;
        if (s < bs) { bs = s; best = r; }
      }
      if (!best) return null;
      slotKinds.set(hebKind2(best), (slotKinds.get(hebKind2(best)) || 0) + 1);
      noteKind(best);
      m.recipeId = best.id;
      used.add(best.id);
      basket.add(best.id);
    }
  }

  hebTighten(meals, prefs, pools, basket, caps);
  return { meals, total: basket.total() };
}

function hebTighten(meals, prefs, pools, basket, caps) {
  const budget = hebTarget(prefs);
  const mains = meals.filter((m) => ut(m.slot));
  const animal = hebWantAnim(prefs);
  const minAnimal = animal ? Math.ceil(mains.length * 0.45) : 0;
  const used = hebUsedIds(meals);
  for (let pass = 0; pass < 8 && basket.total() > budget; pass++) {
    let improved = false;
    for (const m of mains) {
      for (const role of hebSideRoles) {
        if (basket.total() <= budget) break;
        const id = m.courses[role];
        if (!id) continue;
        const dayVeg = hebDayVegs(meals, prefs, m, role);
        basket.add(id, -1);
        let best = id, bd = basket.delta(id) - 0.05;
        const other = mains.find((x) => x.day === m.day && x !== m && x.courses[role]);
        const otherBase = other && hebBaseOf(ke(prefs.country, other.courses[role]));
        for (const r of pools.sides[role]) {
          if (used.has(r.id) || !hebVegFree(r, dayVeg) || hebBaseOf(r) === otherBase) continue;
          const d = basket.delta(r.id);
          if (d < bd) { bd = d; best = r.id; }
        }
        if (best !== id) { m.courses[role] = best; used.delete(id); used.add(best); improved = true; }
        basket.add(best);
      }
    }
    for (const m of meals) {
      if (ut(m.slot) || basket.total() <= budget) continue;
      const id = m.recipeId;
      basket.add(id, -1);
      let best = id, bd = basket.delta(id) - 0.05;
      for (const r of pools[m.slot]) {
        if (used.has(r.id)) continue;
        const d = basket.delta(r.id);
        if (d < bd) { bd = d; best = r.id; }
      }
      if (best !== id) { m.recipeId = best; used.delete(id); used.add(best); improved = true; }
      basket.add(best);
    }
    const order = mains.slice().sort((a, b) => basket.delta(a.recipeId, -1) - basket.delta(b.recipeId, -1));
    for (const m of order) {
      if (basket.total() <= budget) break;
      const cur = ke(prefs.country, m.recipeId);
      const rest = mains.filter((x) => x !== m).map((x) => ke(prefs.country, x.recipeId));
      const restAnimal = rest.filter((x) => hebAnim(x, prefs)).length;
      const restEgg = rest.filter(hebEgg).length;
      basket.add(cur.id, -1);
      let best = null, bd = basket.delta(cur.id) - 0.05;
      for (const r of pools.mains) {
        if (used.has(r.id)) continue;
        const d = basket.delta(r.id);
        if (d >= bd) continue;
        if (caps.plan) { if (hebKinds(r).fam !== hebKinds(cur).fam) continue; }
        else if (hebEgg(r) && restEgg >= 2) continue;
        if (animal && hebAnim(cur, prefs) && !hebAnim(r, prefs) && restAnimal < minAnimal && pass < 5) continue;
        if (!hebMainFits(meals, prefs, m, r, caps)) continue;
        bd = d; best = r;
      }
      if (best) {
        m.recipeId = best.id;
        m.courses.plat = best.id;
        used.delete(cur.id); used.add(best.id);
        basket.add(best.id);
        improved = true;
      } else basket.add(cur.id);
    }
    if (!improved && pass >= 5) break;
  }
}

function hebFinalize(plan, prefs) {
  for (const m of plan.meals) m.cost = hebMealCost(m, prefs);
  return { ...plan, totalCost: Math.round(rt(plan, prefs) * 100) / 100, themeId: prefs.menuTheme, themeLabel: fe(prefs.menuTheme) };
}

function gt(input) {
  const prefs = ct(input);
  const pools = hebPools(prefs);
  const need = hebCheckSupply(prefs, pools);
  const usage = new Map(pools.all.map((r) => [r.id, nt(r.id, prefs)]));
  let caps = hebCaps(pools, need.plat, prefs);
  let best = null;
  const search = (c) => {
    let found = null;
    for (const pressure of [0.2, 0.6, 1, 1.5, 2.2, 3, 4, 6, 6, 8]) {
      const cand = hebBuild(prefs, pools, usage, pressure, c);
      if (!cand) continue;
      if (!found || cand.total < found.total) found = cand;
      if (cand.total <= hebTarget(prefs)) break;
    }
    return found;
  };
  const base = caps;
  for (let relax = 0; relax < 4 && !best; relax++) {
    best = search(caps);
    if (!best) caps = { ...caps, prot: caps.prot + 1, carb: caps.carb + 1, looseStyle: relax >= 1 };
  }
  if (best && best.total > prefs.budget && caps !== base) {
    const loose = { ...caps, looseStyle: true };
    delete loose.plan; delete loose.min; delete loose.max; delete loose.fresh;
    const alt = search(loose);
    if (alt && alt.total < best.total) { best = alt; caps = loose; }
  }
  // A tight budget may need fewer meat mains; the default profile keeps the full quota whenever it fits.
  const roomy = prefs.budget - Math.min(1.5, prefs.budget * 0.02);
  if (best && best.total > roomy && caps.min) {
    const n = need.plat;
    const days = ot.filter((d) => hebDaySlots(prefs, d).some(ut)).length;
    for (const [mm, ff, ll] of [[5, 4, 3], [4, 4, 4], [3, 4, 5], [2, 4, 6]]) {
      const sh = (x) => Math.round((x / 14) * n);
      const plan = { viande: Math.min(days, sh(mm)), poisson: Math.min(days, sh(ff)), legumineuse: Math.min(days, sh(ll)) };
      plan.oeuf = n - plan.viande - plan.poisson - plan.legumineuse;
      if (plan.oeuf < 0 || plan.oeuf > days) continue;
      const c = { ...caps, fresh: false, plan, min: { viande: plan.viande }, max: { legumineuse: plan.legumineuse, oeuf: plan.oeuf } };
      const alt = search(c);
      if (alt && alt.total < best.total) { best = alt; caps = c; }
      if (best.total <= roomy) break;
    }
    if (best.total > prefs.budget) {
      const loose = { ...caps };
      delete loose.plan; delete loose.min; delete loose.max; delete loose.fresh;
      let alt = search(loose);
      let lc = loose;
      for (let i = 0; i < 2 && (!alt || alt.total > prefs.budget); i++) {
        const c2 = { ...lc, prot: lc.prot + 1, carb: lc.carb + 1, looseStyle: true };
        const a2 = search(c2);
        if (a2 && (!alt || a2.total < alt.total)) { alt = a2; lc = c2; }
      }
      if (alt && alt.total < best.total) { best = alt; caps = lc; }
    }
  }
  if (best && best.total > prefs.budget && caps.plan && !caps.min) {
    const loose = { ...caps };
    delete loose.plan;
    const alt = search(loose);
    if (alt && alt.total < best.total) { best = alt; caps = loose; }
  }
  if (!best) {
    caps = { v: 2, prot: base.prot + 3, carb: base.carb + 3, looseStyle: true, fams: base.fams };
    best = search(caps);
    if (!best && caps.fams) { caps = { ...caps, fams: false }; best = search(caps); }
  }
  if (!best) throw hebFail('Pas assez de plats variés avec ces préférences. Augmentez le temps de cuisson, retirez un filtre ou désactivez un repas.');
  const plan = hebFinalize({ meals: best.meals, caps }, prefs);
  const missing = hebSideRoles.filter((role) => ot.some((d) => hebDayStruct(prefs, d)[role] && hebDaySlots(prefs, d).some(ut) && !hebRolesFor(prefs, d, pools).includes(role)));
  if (missing.length) plan.missingCourses = missing;
  return plan;
}

function bt(plan, input, day, slot) {
  const prefs = ct(input);
  const pools = hebPools(prefs);
  const idx = plan.meals.findIndex((m) => m.day === day && m.slot === slot);
  if (idx < 0) return plan;
  const meals = plan.meals.map((m) => ({ ...m, courses: m.courses ? { ...m.courses } : undefined }));
  const m = meals[idx];
  const cur = ke(prefs.country, m.recipeId);
  const seen = new Set([...(m.swapSeen || []), m.recipeId]);
  const used = hebUsedIds(meals);
  const basket = hebBasket(prefs);
  for (const x of meals) for (const id of hebMealIds(x)) basket.add(id);
  const before = basket.total();
  basket.add(m.recipeId, -1);
  const limit = Math.max(prefs.budget, before);
  const caps = plan.caps || hebCaps(pools, meals.filter((x) => ut(x.slot)).length, prefs);
  const sameFam = ut(slot) && caps.plan && cur ? hebKinds(cur).fam : null;
  const cands = ut(slot)
    ? pools.mains.filter((r) => !used.has(r.id) && (!sameFam || hebKinds(r).fam === sameFam) && hebMainFits(meals, prefs, m, r, caps))
    : pools[slot].filter((r) => !used.has(r.id));
  const fits = cands.filter((r) => basket.total() + basket.delta(r.id) <= limit + 0.001);
  if (!fits.length) return { ...plan, swapNote: 'Aucun autre plat compatible ne tient dans le budget pour ce repas.' };
  let fresh = fits.filter((r) => !seen.has(r.id));
  let nextSeen = [...seen];
  if (!fresh.length) { fresh = fits; nextSeen = [m.recipeId]; }
  const scored = fresh.map((r) => {
    let s = basket.delta(r.id) * 2 + Math.random() * 1.2;
    s -= hebPrefBonus(r, prefs, slot, nt(r.id, prefs)) * 0.6;
    if (cur && hebFam(r) === hebFam(cur)) s += 2;
    if (ut(slot) && cur && hebKinds(r).prot === hebKinds(cur).prot) s += 3;
    if (ut(slot) && cur && hebKinds(r).style === hebKinds(cur).style) s += 4;
    if (ut(slot) && hebWantAnim(prefs) && hebAnim(r, prefs)) s -= 1;
    return { r, s };
  }).sort((a, b) => a.s - b.s);
  const pick = scored[0].r;
  m.recipeId = pick.id;
  if (ut(slot)) m.courses = { ...m.courses, plat: pick.id };
  m.swapSeen = nextSeen.slice(-12);
  const next = hebFinalize({ ...plan, meals }, prefs);
  delete next.swapNote;
  return next;
}

function hebPlanComplete(plan, prefs) {
  if (!plan || !Array.isArray(plan.meals) || !plan.caps || plan.caps.v !== 2) return false;
  const pools = hebPools(prefs);
  let count = 0;
  const ids = new Set(), titles = new Set();
  for (const day of ot) {
    for (const slot of hebDaySlots(prefs, day)) {
      count++;
      const m = plan.meals.find((x) => x.day === day && x.slot === slot);
      if (!m || !m.recipeId) return false;
      const rec = ke(prefs.country, m.recipeId);
      if (!rec || !hebRecOk(rec, prefs, slot, 'plat')) return false;
      if (ut(slot)) {
        if (!m.courses || m.courses.plat !== m.recipeId) return false;
        const roles = hebRolesFor(prefs, day, pools);
        for (const role of hebSideRoles) {
          const id = m.courses[role];
          if (roles.includes(role) !== !!id) return false;
          if (id) {
            const r = ke(prefs.country, id);
            if (!r || hebCourse(r) !== role || !hebSideOk(r, prefs)) return false;
          }
        }
        if (!hebMainFits(plan.meals, prefs, m, rec, plan.caps)) return false;
      } else if (!pools[slot].some((r) => r.id === rec.id)) return false;
      for (const id of hebMealIds(m)) {
        const tk = hebTitleKey(ke(prefs.country, id));
        if (ids.has(id) || titles.has(tk)) return false;
        ids.add(id); titles.add(tk);
      }
    }
    const seen = new Set();
    for (const m of plan.meals) {
      if (m.day !== day || !ut(m.slot)) continue;
      for (const id of hebMealIds(m)) for (const v of hebVegs(ke(prefs.country, id))) {
        if (seen.has(v)) return false;
        seen.add(v);
      }
    }
  }
  return count === plan.meals.length && hebQuotaOk(plan.meals, prefs, plan.caps);
}
