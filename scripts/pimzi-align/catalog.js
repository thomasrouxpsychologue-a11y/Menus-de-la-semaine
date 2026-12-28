/* Catalog completion: every main dish really contains protein, vegetables and starch. */
function hebCatalogFix(list) {
  const ing = (name, aisle, qty, unit, price, local = false) => C(name, E[aisle], qty, unit, price, local);
  const byTitle = (t) => list.find((r) => r.title === t);
  const add = (t, patch, extra = [], step) => {
    const r = byTitle(t);
    if (!r) throw new Error('missing recipe ' + t);
    Object.assign(r, patch);
    for (const x of extra) r.ingredients.push(x);
    if (step) r.steps = [...r.steps, { text: step }];
    return r;
  };
  const qty = (t, name, q, unit) => {
    const r = byTitle(t);
    const x = r && r.ingredients.find((i) => i.name === name);
    if (!x) throw new Error('missing ingredient ' + t + ' / ' + name);
    x.qty = q;
    if (unit) x.unit = unit;
  };

  add('Ratatouille provençale et semoule', { title: 'Ratatouille provençale aux pois chiches et semoule', protein: 'legumineuse' },
    [ing('Pois chiches', 'epi', 200, 'g', 0.8)], 'Ajouter les pois chiches cuits dans la ratatouille pour les 10 dernières minutes de mijotage.');
  add('Wok de légumes et nouilles de riz', { title: 'Wok de poulet aux légumes et nouilles de riz', protein: 'viande', dietTags: [] },
    [ing('Blancs de poulet', 'bou', 400, 'g', 4.8)], 'Faire sauter le poulet en lanières dans le wok, puis le mélanger aux légumes et aux nouilles.');
  add('Sauté de courgettes à l’ail et semoule', { title: 'Couscous minute au poulet', protein: 'viande', dietTags: [] },
    [ing('Blancs de poulet', 'bou', 400, 'g', 4.8)], 'Faire dorer le poulet en dés avec les courgettes et le cumin avant de servir sur la semoule.');
  add('Gnocchis pomme de terre sauce tomate basilic', { protein: 'none' });
  add('Omelette champignons et salade verte', { course: 'plat', slots: ['lunch', 'dinner'], allergens: ['oeuf', 'lait'] },
    [ing('Pommes de terre', 'fl', 500, 'g', 0.8, true)], 'Servir l’omelette avec des pommes de terre sautées dorées à la poêle.');
  add('Quiche lorraine traditionnelle', { title: 'Quiche lorraine et salade verte', hasVeggies: true },
    [ing('Salade', 'fl', 1, 'pce', 1.5, true)], 'Servir la quiche avec une salade verte assaisonnée.');
  add('Gratin dauphinois et saucisses de Toulouse', { title: 'Gratin dauphinois, saucisses et haricots verts', hasVeggies: true },
    [ing('Haricots verts', 'fl', 400, 'g', 2, true)], 'Cuire les haricots verts 10 min à l’eau bouillante et les servir en accompagnement.');
  add('Hachis Parmentier maison', { title: 'Hachis Parmentier et salade verte', hasVeggies: true },
    [ing('Salade', 'fl', 1, 'pce', 1.5, true)], 'Accompagner le hachis d’une salade verte croquante.');
  add('Poulet tikka yaourt-épices et riz', { title: 'Poulet tikka, épinards et riz', hasVeggies: true },
    [ing('Épinards frais', 'fl', 200, 'g', 1.8, true)], 'Faire tomber les épinards dans la sauce tikka en fin de cuisson.');
  add('Poulet poêlé citron-thym et riz minute', { title: 'Poulet citron-thym, riz et haricots verts', hasVeggies: true },
    [ing('Haricots verts', 'fl', 400, 'g', 2, true)], 'Cuire les haricots verts à la vapeur pendant que le poulet dore.');
  add('Salade niçoise au thon naturel', { hasCarbs: true, timeMin: 20 },
    [ing('Pommes de terre', 'fl', 400, 'g', 0.6, true)], 'Ajouter des pommes de terre cuites en rondelles, comme dans la salade niçoise traditionnelle.');
  add('Filet de cabillaud meunière express', { title: 'Cabillaud meunière, riz et haricots verts', hasCarbs: true },
    [ing('Riz', 'epi', 250, 'g', 0.8)], 'Cuire le riz pendant la préparation du poisson et servir avec les haricots verts.');
  add('Salade lentilles tièdes au chèvre', { hasCarbs: true, protein: 'legumineuse' },
    [ing('Pommes de terre', 'fl', 400, 'g', 0.6, true)], 'Ajouter des pommes de terre cuites en dés à la salade tiède.');
  add('Salade de tomates mozzarella basilic', { course: 'entree', hasCarbs: true, allergens: ['lait', 'gluten'] });
  add('Salade pois chiches concombre-feta', { title: 'Salade pois chiches, semoule et feta', allergens: ['lait', 'gluten'] },
    [ing('Semoule', 'epi', 200, 'g', 0.5)], 'Gonfler la semoule à l’eau bouillante, l’égrainer et la mélanger à la salade.');
  add('Œufs brouillés aux champignons', { slots: ['lunch', 'dinner'], allergens: ['oeuf', 'lait', 'gluten'] });
  add('Tajine poulet-abricots à la semoule', { allergens: ['gluten'] },
    [ing('Carottes', 'fl', 3, 'pce', 0.5, true), ing('Courgettes', 'fl', 1, 'pce', 0.8, true)], 'Faire mijoter carottes et courgettes avec le poulet et les abricots.');
  add('Soupe de lentilles vertes du Puy', { allergens: ['gluten'] });
  add('Poêlée lentilles saucisses et carottes', {},
    [ing('Pommes de terre', 'fl', 400, 'g', 0.6, true)], 'Ajouter des dés de pommes de terre à la poêlée pour un plat complet.');
  add('Croque-monsieur gratiné et salade', { course: 'plat', slots: ['snack'], protein: 'viande', hasVeggies: true });
  add('Tartine chèvre-miel et salade', { course: 'entree', slots: ['lunch', 'dinner'], hasCarbs: true });
  add('Tartines avocat-citron et tomates', { slots: ['breakfast'] });
  add('Carottes rapées vinaigrette maison', { title: 'Carottes râpées vinaigrette maison', course: 'entree', slots: ['lunch', 'dinner'] });
  add('Compote de pommes maison', { course: 'dessert', slots: ['lunch', 'dinner', 'snack'], hasCarbs: false, timeMin: 20 });
  add('Fromage blanc fruits frais et miel', { course: 'dessert', slots: ['lunch', 'dinner', 'snack', 'breakfast'], allergens: ['lait', 'fruits à coque'] });
  add('Bananes rôties miel-cannelle', { course: 'dessert', slots: ['lunch', 'dinner', 'snack'], dietTags: ['vege'], allergens: ['lait'], hasCarbs: false });
  add('Pommes au four cannelle', { dietTags: ['vege'], timeMin: 30 });
  add('Comté & noix', { dietTags: ['vege'], allergens: ['lait', 'fruits à coque', 'gluten'] });
  add('Camembert & salade', { dietTags: ['vege'], allergens: ['lait', 'gluten'], hasCarbs: true });
  add('Soupe courge-carotte au lait de coco', { course: 'entree', hasCarbs: true, allergens: ['gluten'] });
  add('Œufs cocotte aux herbes', { hasCarbs: true, allergens: ['oeuf', 'lait', 'gluten'] });
  add('Bowl quinoa yaourt et fruits', { title: 'Yaourt quinoa et fruits frais', allergens: ['lait', 'fruits à coque'] });
  add('Pâtes aglio e olio au persil', { dietTags: ['vege'], allergens: ['gluten', 'lait'] });
  add('Bœuf bourguignon express', { allergens: ['gluten'] });
  add('Risotto crémeux aux champignons', { title: 'Risotto au poulet et champignons', protein: 'viande', dietTags: [] },
    [ing('Blancs de poulet', 'bou', 350, 'g', 4.2), ing('Petits pois', 'epi', 200, 'g', 0.7)], 'Faire dorer le poulet en dés et l’incorporer au risotto avec les petits pois en fin de cuisson.');

  // Realistic course portions for 4 people.
  qty('Carottes râpées vinaigrette maison', 'Carottes', 300);
  qty('Carottes râpées vinaigrette maison', 'Citron', 0.5);
  qty('Salade verte vinaigrette maison', 'Salade', 0.4);
  qty('Betteraves vinaigrette maison', 'Betteraves cuites', 300);
  qty('Plateau fromages & pain', 'Camembert', 80, 'g');
  qty('Plateau fromages & pain', 'Comté', 60);
  qty('Plateau fromages & pain', 'Pain de campagne', 0.15);
  qty('Chèvre frais & pain grillé', 'Bûche de chèvre', 120, 'g');
  qty('Chèvre frais & pain grillé', 'Pain de campagne', 0.15);
  qty('Comté & noix', 'comté', 100);
  qty('Comté & noix', 'pain', 60);
  qty('Camembert & salade', 'camembert', 120);
  qty('Camembert & salade', 'salade', 60);
  qty('Camembert & salade', 'pain', 60);
  qty('Tartine chèvre-miel et salade', 'Bûche de chèvre', 120, 'g');
  qty('Tartine chèvre-miel et salade', 'Salade', 0.5);
  qty('Salade de tomates mozzarella basilic', 'Mozzarella', 125);
  qty('Salade de tomates mozzarella basilic', 'Tomates', 3);
  qty('Salade de tomates mozzarella basilic', 'Pain de campagne', 0.25);
  qty('Mousse chocolat yaourt maison', 'Chocolat noir', 100);
  qty('Mousse chocolat yaourt maison', 'Yaourt nature', 2);
  qty('Fromage blanc fruits frais et miel', 'Fromage blanc', 400);
  qty('Fromage blanc fruits frais et miel', 'Banane', 1);
  qty('Compote de pommes maison', 'Pommes', 3);
  qty('Pommes au four cannelle', 'Pommes', 3);
  qty('Compote de poires maison', 'Poires', 3);
  qty('Bananes rôties miel-cannelle', 'Banane', 3);
  qty('Concombre au yaourt-aneth', 'Yaourt nature', 1);
  qty('Yaourt nature miel-noix', 'Yaourt nature', 3);
  qty('Velouté de potiron express', 'Courge butternut', 0.5);
  qty('Bol d’avoine pomme-cannelle', 'Flocons d’avoine', 200);
  qty('Bol d’avoine pomme-cannelle', 'Lait', 0.8);
  qty('Bol d’avoine pomme-cannelle', 'Pomme', 2);
  qty('Smoothie épinards-banane-lait', 'Banane', 3);
  qty('Smoothie épinards-banane-lait', 'Lait', 0.8);
  qty('Smoothie épinards-banane-lait', 'Flocons d’avoine', 80);
  qty('Smoothie épinards-banane-lait', 'Épinards frais', 60);
  qty('Œufs cocotte aux herbes', 'Œufs', 6);
  qty('Œufs cocotte aux herbes', 'Persil', 0.25);
  qty('Omelette fromage-fines herbes', 'Ciboulette', 0.25);
  qty('Bâtonnets de légumes et dip yaourt-herbes', 'Ciboulette', 0.25);
  qty('Toast ricotta-concombre', 'Ricotta', 125);
  qty('Tartines ricotta-miel-noix', 'Ricotta', 125);
  qty('Tartines avocat-citron et tomates', 'Avocats', 1);
  qty('Tartines avocat-citron et tomates', 'Tomates cerises', 150);
  qty('Houmous maison et bâtonnets de légumes', 'Pois chiches secs (cuits)', 150);
  qty('Houmous maison et bâtonnets de légumes', 'Concombre', 0.5);
  qty('Houmous maison et bâtonnets de légumes', 'Carottes', 2);
  qty('Bâtonnets de légumes et dip yaourt-herbes', 'Concombre', 0.5);
  qty('Bâtonnets de légumes et dip yaourt-herbes', 'Carottes', 2);
  qty('Yaourt nature maison-style granola d’avoine', 'Amandes', 20);
  qty('Yaourt nature maison-style granola d’avoine', 'Pomme', 2);
  qty('Soupe courge-carotte au lait de coco', 'Courge butternut', 600);
  qty('Soupe courge-carotte au lait de coco', 'Pain de campagne', 0.25);
  qty('Dahl de lentilles corail au lait de coco', 'Lait de coco', 200);
  qty('Curry de pois chiches épinards', 'Lait de coco', 200);
  qty('Curry de pois chiches épinards', 'Pois chiches secs (cuits)', 250);
  qty('Salade pois chiches, semoule et feta', 'Pois chiches', 200);
  qty('Salade pois chiches, semoule et feta', 'Fromage râpé', 80);
  qty('Chili sin carne aux haricots rouges', 'Haricots rouges (conserve)', 250);
  qty('Chili sin carne aux haricots rouges', 'Poivron', 1);
  qty('Wok de poulet aux légumes et nouilles de riz', 'Poivron', 1);
  qty('Couscous minute au poulet', 'Courgettes', 2);
  qty('Ratatouille provençale aux pois chiches et semoule', 'Poivrons', 1);
  qty('Poulet basquaise et riz', 'Poivrons', 2);
  qty('Poulet basquaise et riz', 'Cuisses de poulet', 600);
  qty('Poulet rôti aux pommes de terre et carottes', 'Cuisses de poulet', 600);
  qty('Tajine poulet-abricots à la semoule', 'Blancs de poulet', 450);
  qty('Tajine poulet-abricots à la semoule', 'Abricots secs', 80);
  qty('Poulet tikka, épinards et riz', 'Blancs de poulet', 450);
  qty('Poulet citron-thym, riz et haricots verts', 'Blancs de poulet', 450);
  qty('Cabillaud pané maison et légumes rôtis', 'Filets de cabillaud', 400);
  qty('Cabillaud meunière, riz et haricots verts', 'Filets de cabillaud', 400);
  qty('Hachis Parmentier et salade verte', 'Bœuf haché', 400);
  qty('Filet mignon miel-moutarde, riz et haricots', 'Filet mignon de porc', 500);
  qty('Bœuf bourguignon express', 'Bœuf à mijoter', 500);
  qty('Bœuf bourguignon express', 'Vin rouge', 25);
  qty('Lasagnes épinards-ricotta maison', 'Épinards frais', 300);
  qty('Salade lentilles tièdes au chèvre', 'Bûche de chèvre', 120, 'g');
  qty('Salade lentilles tièdes au chèvre', 'Salade verte', 0.5);
  qty('Omelette champignons et salade verte', 'Salade verte', 0.5);
  qty('Omelette champignons et salade verte', 'Champignons', 250);
  qty('Œufs brouillés aux champignons', 'Champignons', 250);
  qty('Croque-monsieur gratiné et salade', 'Salade verte', 0.5);
  qty('Croque-monsieur gratiné et salade', 'Fromage râpé', 100);
  qty('Risotto au poulet et champignons', 'Champignons', 300);
  qty('Risotto au poulet et champignons', 'Parmesan', 60);
  qty('Salade de tomates mozzarella basilic', 'Basilic', 0.25);
  qty('Gnocchis pomme de terre sauce tomate basilic', 'Basilic', 0.25);
  qty('Pâtes aglio e olio au persil', 'Persil', 0.5);
  qty('Carottes râpées vinaigrette maison', 'Persil', 0.25);
  qty('Œufs brouillés aux champignons', 'Persil', 0.25);

  hebCatalogMore(list);
  const tag = (r, a) => { if (!r.allergens.includes(a)) r.allergens = [...r.allergens, a]; };
  for (const r of list) {
    const n = r.ingredients.map((i) => i.name.toLowerCase()).join('|');
    if (/pâtes|semoule|pain|farine(?! de sarrasin)|baguette|avoine/.test(n)) tag(r, 'gluten');
    if (/lait(?! de coco)|fromage|yaourt(?! au soja)|beurre|crème|emmental|mozzarella|parmesan|ricotta|chèvre|camembert|comté|brie/.test(n)) tag(r, 'lait');
    if (/œuf|oeuf/.test(n)) tag(r, 'oeuf');
  }
  return list;
}
