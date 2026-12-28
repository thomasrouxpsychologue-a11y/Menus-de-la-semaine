/* Week generator and dish swap. Every lunch/dinner is a unique, balanced homemade main. */
var hebRoles = ['entree', 'plat', 'fromage', 'dessert'];
var hebSideRoles = ['entree', 'fromage', 'dessert'];

function hebIsMain(rec) {
  if (!rec || hebStreet(rec) || hebCourse(rec) !== 'plat') return false;
  if (!rec.slots.includes('lunch') && !rec.slots.includes('dinner')) return false;
  if (!rec.protein || rec.protein === 'none' || !rec.hasVeggies || !rec.hasCarbs) return false;
  const names = rec.ingredients.map((i) => Je(i.name)).join('|');
  const protein = /poulet|dinde|boeuf|steak|porc|jambon|lardon|saucisse|saumon|cabillaud|colin|thon|sardine|maquereau|oeufs|lentilles|pois chiches|haricots rouges|tofu/.test(names);
  const veg = /carottes|courgettes|tomates|haricots verts|haricots plats|petits pois|epinards|champignons|chou|brocoli|salade|poivrons|aubergines|concombre|poireau|courge|mais/.test(names);
  const carb = /riz|pates|pommes de terre|semoule|pain|quinoa|nouilles|farine|baguette/.test(names);
  return protein && veg && carb;
}

function hebMainOk(rec, prefs) {
  return hebIsMain(rec) && pt(rec, prefs);
}

function hebSideOk(rec, prefs) {
  if (!rec || hebStreet(rec)) return false;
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
  const breakfast = all.filter((r) => r.slots.includes('breakfast') && hebSideOk(r, prefs) && !hebIsMain(r));
  const snack = all.filter((r) => r.slots.includes('snack') && hebSideOk(r, prefs) && !hebIsMain(r) && hebCourse(r) !== 'entree' && hebCourse(r) !== 'fromage');
  return { all, mains, sides, breakfast, snack };
}

function hebRolesFor(prefs, day, pools) {
  const st = hebDayStruct(prefs, day);
  const both = hebDaySlots(prefs, day).filter(ut).length > 1;
  return hebSideRoles.filter((role) => st[role] && pools.sides[role].length >= (both ? 2 : 1));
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

function hebKindOf(rec) {
  if (rec.protein === 'viande' || rec.protein === 'poisson') return hebKind(rec);
  return rec.protein;
}

function hebVegOf(rec) {
  for (const i of rec.ingredients) {
    const c = Je(i.name);
    if (/^(carottes|courgettes|haricots verts|haricots plats|petits pois|epinards frais|champignons|chou blanc|brocoli|salade|poivrons|aubergines|concombre|poireau|courge butternut|tomates|tomates concassees|mais)$/.test(c)) return c;
  }
  return 'autre';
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
  return prefs.budget - Math.min(2.5, prefs.budget * 0.025);
}

function hebBuild(prefs, pools, usage, pressure) {
  const basket = hebBasket(prefs);
  const meals = [];
  for (const day of ot) for (const slot of hebDaySlots(prefs, day)) meals.push({ day, slot, recipeId: null, cost: 0 });
  const mains = meals.filter((m) => ut(m.slot));
  const costW = 0.8 + pressure * 1.5;

  for (const slot of ['breakfast', 'snack']) {
    const list = meals.filter((m) => m.slot === slot);
    if (!list.length) continue;
    const pool = pools[slot];
    if (!pool.length) throw hebFail(`Aucune recette de ${slot === 'breakfast' ? 'petit-déjeuner' : 'goûter'} ne correspond à vos préférences.`);
    const ranked = hebShuffle(pool)
      .map((r) => ({ r, s: usage.get(r.id) * costW + Math.random() * 0.7 - hebPrefBonus(r, prefs, slot, usage.get(r.id)) * 0.3 + (hebEgg(r) ? 0.5 : 0) }))
      .sort((a, b) => a.s - b.s);
    const want = Math.min(ranked.length, pressure > 1.5 ? 3 : 4);
    const set = ranked.slice(0, want).map((x) => x.r);
    list.forEach((m, i) => {
      const dayIds = new Set(meals.filter((x) => x.day === m.day && x.recipeId).map((x) => x.recipeId));
      let r = set[i % set.length];
      if (dayIds.has(r.id)) r = set.find((x) => !dayIds.has(x.id)) || ranked.find((x) => !dayIds.has(x.r.id))?.r || r;
      m.recipeId = r.id;
      basket.add(r.id);
    });
  }

  // Pick a compact rotating set of courses per role.
  const sideSets = {};
  for (const role of hebSideRoles) {
    const ranked = hebShuffle(pools.sides[role]).map((r) => ({ r, s: usage.get(r.id) * costW + Math.random() * 0.5 })).sort((a, b) => a.s - b.s);
    sideSets[role] = ranked.slice(0, pressure > 1.5 ? 3 : 5).map((x) => x.r);
  }
  const sideUse = new Map();
  for (const m of mains) {
    m.courses = { plat: null };
    const dayIds = new Set(meals.filter((x) => x.day === m.day && x !== m).flatMap(hebMealIds));
    const mainIds = new Set(mains.filter((x) => x.day === m.day && x !== m).flatMap(hebMealIds));
    for (const role of hebRolesFor(prefs, m.day, pools)) {
      let cands = sideSets[role].filter((r) => !dayIds.has(r.id));
      if (!cands.length) cands = pools.sides[role].filter((r) => !mainIds.has(r.id));
      let best = null, bs = 1e18;
      for (const r of cands) {
        const s = basket.smooth(r.id) * costW + (sideUse.get(r.id) || 0) * 0.45 + Math.random() * 0.3;
        if (s < bs) { bs = s; best = r; }
      }
      m.courses[role] = best.id;
      dayIds.add(best.id);
      sideUse.set(best.id, (sideUse.get(best.id) || 0) + 1);
      basket.add(best.id);
    }
  }

  const animal = hebWantAnim(prefs);
  const targetAnimal = animal ? Math.ceil(mains.length * 0.55) : 0;
  const usedIds = new Set(), usedTitles = new Set();
  const kinds = new Map(), fams = new Map(), vegs = new Map();
  for (const m of mains) for (const role of hebSideRoles) if (m.courses[role]) { const v = hebVegOf(ke(prefs.country, m.courses[role])); vegs.set(v, (vegs.get(v) || 0) + 0.5); }
  let animalN = 0, eggN = 0;
  const noise = new Map(pools.mains.map((r) => [r.id, Math.random() * 1.4]));
  mains.forEach((m, mi) => {
    const other = mains.find((x) => x.day === m.day && x !== m && x.recipeId);
    const otherRec = other && ke(prefs.country, other.recipeId);
    const bf = meals.find((x) => x.day === m.day && x.slot === 'breakfast');
    const bfRec = bf && ke(prefs.country, bf.recipeId);
    const prevIdx = ot.indexOf(m.day) - 1;
    const prev = prevIdx >= 0 ? mains.find((x) => x.day === ot[prevIdx] && x.slot === m.slot) : null;
    const prevRec = prev && prev.recipeId && ke(prefs.country, prev.recipeId);
    const wantAnimal = animal && animalN < Math.ceil(((mi + 1) / mains.length) * targetAnimal);
    let best = null, bs = 1e18;
    for (const r of pools.mains) {
      if (usedIds.has(r.id) || usedTitles.has(hebTitleKey(r))) continue;
      const kind = hebKindOf(r), fam = hebFam(r);
      let s = basket.smooth(r.id) * costW + noise.get(r.id);
      s -= hebPrefBonus(r, prefs, m.slot, usage.get(r.id)) * (pressure > 1.5 ? 0.3 : 0.8);
      s += (kinds.get(kind) || 0) * 0.7 + (fams.get(fam) || 0) * 0.4 + (vegs.get(hebVegOf(r)) || 0) * 0.35;
      if (otherRec) {
        if (hebKindOf(otherRec) === kind) s += 2.2;
        if (hebFam(otherRec) === fam) s += 1.8;
      }
      if (prevRec && hebFam(prevRec) === fam) s += 1;
      if (hebEgg(r)) {
        s += 0.8 + eggN * 1.4 + (eggN >= 3 ? 15 : 0);
        if (otherRec && hebEgg(otherRec)) s += 20;
        if (bfRec && hebEgg(bfRec)) s += 6;
      }
      if (wantAnimal && hebAnim(r, prefs)) s -= pressure > 2 ? 2.5 : 5;
      if (s < bs) { bs = s; best = r; }
    }
    if (!best) throw hebFail(`Seulement ${pools.mains.length} plats équilibrés compatibles pour ${mains.length} repas. Augmentez le temps de cuisson, retirez un filtre ou désactivez un repas.`);
    m.recipeId = best.id;
    m.courses.plat = best.id;
    usedIds.add(best.id);
    usedTitles.add(hebTitleKey(best));
    kinds.set(hebKindOf(best), (kinds.get(hebKindOf(best)) || 0) + 1);
    fams.set(hebFam(best), (fams.get(hebFam(best)) || 0) + 1);
    vegs.set(hebVegOf(best), (vegs.get(hebVegOf(best)) || 0) + 1);
    if (hebAnim(best, prefs)) animalN++;
    if (hebEgg(best)) eggN++;
    basket.add(best.id);
  });

  hebTighten(meals, prefs, pools, basket);
  return { meals, total: basket.total() };
}

function hebTighten(meals, prefs, pools, basket) {
  const budget = hebTarget(prefs);
  const mains = meals.filter((m) => ut(m.slot));
  const animal = hebWantAnim(prefs);
  const minAnimal = animal ? Math.ceil(mains.length * 0.45) : 0;
  for (let pass = 0; pass < 10 && basket.total() > budget; pass++) {
    let improved = false;
    // Courses and sides first, so mains keep their variety.
    for (const role of hebSideRoles) {
      const ids = [...new Set(mains.map((m) => m.courses[role]).filter(Boolean))];
      for (const id of ids) {
        if (basket.total() <= budget) break;
        const group = mains.filter((m) => m.courses[role] === id);
        group.forEach(() => basket.add(id, -1));
        const evalG = (rid) => { group.forEach(() => basket.add(rid)); const t = basket.total(); group.forEach(() => basket.add(rid, -1)); return t; };
        let best = id, bt0 = evalG(id) - 0.05;
        for (const r of pools.sides[role]) {
          if (r.id === id) continue;
          if (group.some((g) => mains.some((x) => x !== g && x.day === g.day && hebMealIds(x).includes(r.id)))) continue;
          const t = evalG(r.id);
          if (t < bt0) { bt0 = t; best = r.id; }
        }
        group.forEach((g) => { g.courses[role] = best; basket.add(best); });
        if (best !== id) improved = true;
      }
    }
    for (const slot of ['breakfast', 'snack']) {
      const list = meals.filter((m) => m.slot === slot);
      const ids = [...new Set(list.map((m) => m.recipeId))];
      for (const id of ids) {
        if (basket.total() <= budget) break;
        const group = list.filter((m) => m.recipeId === id);
        group.forEach(() => basket.add(id, -1));
        const evalG = (rid) => { group.forEach(() => basket.add(rid)); const t = basket.total(); group.forEach(() => basket.add(rid, -1)); return t; };
        let best = id, bt0 = evalG(id) - 0.05;
        for (const r of pools[slot]) {
          if (r.id === id || (ids.includes(r.id) && pass < 4)) continue;
          if (group.some((g) => meals.some((x) => x.day === g.day && x !== g && hebMealIds(x).includes(r.id)))) continue;
          const t = evalG(r.id);
          if (t < bt0) { bt0 = t; best = r.id; }
        }
        group.forEach((g) => { g.recipeId = best; basket.add(best); });
        if (best !== id) improved = true;
      }
    }
    const order = mains.slice().sort((a, b) => basket.delta(a.recipeId, -1) - basket.delta(b.recipeId, -1));
    for (const m of order) {
      if (basket.total() <= budget) break;
      const cur = ke(prefs.country, m.recipeId);
      const rest = mains.filter((x) => x !== m).map((x) => ke(prefs.country, x.recipeId));
      const taken = new Set(rest.map((x) => x.id));
      const titles = new Set(rest.map(hebTitleKey));
      const other = mains.find((x) => x.day === m.day && x !== m);
      const otherRec = other && ke(prefs.country, other.recipeId);
      const restAnimal = rest.filter((x) => hebAnim(x, prefs)).length;
      const restEgg = rest.filter(hebEgg).length;
      basket.add(cur.id, -1);
      let best = null, bd = basket.delta(cur.id) - 0.05;
      for (const r of pools.mains) {
        if (r.id === cur.id || taken.has(r.id) || titles.has(hebTitleKey(r))) continue;
        if (hebEgg(r) && ((otherRec && hebEgg(otherRec)) || restEgg >= 3)) continue;
        if (animal && hebAnim(cur, prefs) && !hebAnim(r, prefs) && restAnimal < minAnimal && pass < 6) continue;
        const d = basket.delta(r.id);
        if (d < bd) { bd = d; best = r; }
      }
      if (best) {
        m.recipeId = best.id;
        m.courses.plat = best.id;
        basket.add(best.id);
        improved = true;
      } else basket.add(cur.id);
    }
    if (!improved && pass >= 6) break;
  }
}

function hebCheapest(source, prefs, pools) {
  const meals = source.map((m) => ({ ...m, courses: m.courses ? { ...m.courses } : undefined }));
  const basket = hebBasket(prefs);
  const mains = meals.filter((m) => ut(m.slot));
  for (const m of meals) for (const id of hebMealIds(m)) if (!(ut(m.slot) && id === m.recipeId)) basket.add(id);
  const used = new Set(), titles = new Set();
  for (const m of mains) {
    let best = null, bs = 1e18;
    for (const r of pools.mains) {
      if (used.has(r.id) || titles.has(hebTitleKey(r))) continue;
      const s = basket.delta(r.id) * 0.6 + basket.smooth(r.id);
      if (s < bs) { bs = s; best = r; }
    }
    m.recipeId = best.id;
    m.courses.plat = best.id;
    used.add(best.id); titles.add(hebTitleKey(best));
    basket.add(best.id);
  }
  hebTighten(meals, prefs, pools, basket);
  return { meals, total: basket.total() };
}

function hebFinalize(plan, prefs) {
  for (const m of plan.meals) m.cost = hebMealCost(m, prefs);
  return { ...plan, totalCost: rt(plan, prefs), themeId: prefs.menuTheme, themeLabel: fe(prefs.menuTheme) };
}

function gt(input) {
  const prefs = ct(input);
  const pools = hebPools(prefs);
  const usage = new Map(pools.all.map((r) => [r.id, nt(r.id, prefs)]));
  let best = null;
  for (const pressure of [0.2, 0.6, 1, 1.5, 2.2, 3, 4]) {
    const cand = hebBuild(prefs, pools, usage, pressure);
    if (!best || cand.total < best.total) best = cand;
    if (cand.total <= hebTarget(prefs)) { best = cand; break; }
  }
  if (best.total > prefs.budget) {
    const cand = hebCheapest(best.meals, prefs, pools);
    if (cand.total < best.total) best = cand;
  }
  const plan = hebFinalize({ meals: best.meals }, prefs);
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
  const dayIds = new Set(meals.filter((x, i) => i !== idx && x.day === day).flatMap(hebMealIds));
  const basket = hebBasket(prefs);
  for (const x of meals) for (const id of hebMealIds(x)) basket.add(id);
  const before = basket.total();
  basket.add(m.recipeId, -1);
  const limit = Math.max(prefs.budget, before);

  let cands;
  if (ut(slot)) {
    const others = meals.filter((x, i) => i !== idx && ut(x.slot));
    const taken = new Set(others.map((x) => x.recipeId));
    const titles = new Set(others.map((x) => hebTitleKey(ke(prefs.country, x.recipeId))));
    cands = pools.mains.filter((r) => r.id !== m.recipeId && !taken.has(r.id) && !titles.has(hebTitleKey(r)) && !dayIds.has(r.id));
  } else {
    cands = pools[slot].filter((r) => r.id !== m.recipeId && !dayIds.has(r.id));
  }
  let fits = cands.filter((r) => basket.total() + basket.delta(r.id) <= limit + 0.001);
  if (!fits.length && ut(slot)) {
    // Free some budget on this meal's own courses before giving up.
    const mainIds = new Set(meals.filter((x, i) => i !== idx && x.day === day && ut(x.slot)).flatMap(hebMealIds));
    for (const role of hebSideRoles) {
      const id = m.courses[role];
      if (!id) continue;
      basket.add(id, -1);
      let best = id, bd = basket.delta(id);
      for (const r of pools.sides[role]) {
        if (mainIds.has(r.id)) continue;
        const d = basket.delta(r.id);
        if (d < bd - 0.01) { bd = d; best = r.id; }
      }
      m.courses[role] = best;
      basket.add(best);
    }
    fits = cands.filter((r) => basket.total() + basket.delta(r.id) <= limit + 0.001);
  }
  if (!fits.length) return { ...plan, swapNote: 'Aucun autre plat compatible ne tient dans le budget pour ce repas.' };
  let fresh = fits.filter((r) => !seen.has(r.id));
  let nextSeen = [...seen];
  if (!fresh.length) { fresh = fits; nextSeen = [m.recipeId]; }
  const other = ut(slot) ? meals.find((x, i) => i !== idx && x.day === day && ut(x.slot)) : null;
  const otherRec = other && ke(prefs.country, other.recipeId);
  const scored = fresh.map((r) => {
    let s = basket.delta(r.id) * 1.2 + Math.random() * 1.5;
    s -= hebPrefBonus(r, prefs, slot, nt(r.id, prefs)) * 0.6;
    if (cur && hebFam(r) === hebFam(cur)) s += 2;
    if (otherRec && hebKindOf(r) === hebKindOf(otherRec)) s += 1.5;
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
  if (!plan || !Array.isArray(plan.meals)) return false;
  const pools = hebPools(prefs);
  let count = 0;
  const ids = new Set(), titles = new Set();
  for (const day of ot) {
    const dayMain = new Set();
    for (const slot of hebDaySlots(prefs, day)) {
      count++;
      const m = plan.meals.find((x) => x.day === day && x.slot === slot);
      if (!m || !m.recipeId) return false;
      const rec = ke(prefs.country, m.recipeId);
      if (!rec || !hebRecOk(rec, prefs, slot, 'plat')) return false;
      if (!ut(slot)) continue;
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
      const tk = hebTitleKey(rec);
      if (ids.has(rec.id) || titles.has(tk)) return false;
      ids.add(rec.id); titles.add(tk);
      for (const id of hebMealIds(m)) {
        if (dayMain.has(id)) return false;
        dayMain.add(id);
      }
    }
  }
  return count === plan.meals.length;
}
