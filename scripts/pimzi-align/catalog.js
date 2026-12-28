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
  add('Wok de légumes et nouilles de riz', { title: 'Wok de légumes au tofu et nouilles de riz', protein: 'legumineuse' },
    [ing('Tofu nature', 'epi', 400, 'g', 2.8)], 'Faire dorer le tofu coupé en dés dans le wok, puis le mélanger aux légumes et aux nouilles.');
  add('Sauté de courgettes à l’ail et semoule', { title: 'Sauté de courgettes aux pois chiches et semoule', protein: 'legumineuse' },
    [ing('Pois chiches', 'epi', 200, 'g', 0.8)], 'Réchauffer les pois chiches cuits avec les courgettes et le cumin avant de servir sur la semoule.');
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
  add('Risotto crémeux aux champignons', { title: 'Risotto aux champignons et petits pois', protein: 'legumineuse' },
    [ing('Pois chiches', 'epi', 150, 'g', 0.5), ing('Petits pois', 'epi', 200, 'g', 0.7)], 'Incorporer pois chiches et petits pois au risotto en fin de cuisson.');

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
  qty('Wok de légumes au tofu et nouilles de riz', 'Poivron', 1);
  qty('Sauté de courgettes aux pois chiches et semoule', 'Courgettes', 2);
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
  qty('Risotto aux champignons et petits pois', 'Champignons', 300);
  qty('Risotto aux champignons et petits pois', 'Parmesan', 60);
  qty('Salade de tomates mozzarella basilic', 'Basilic', 0.25);
  qty('Gnocchis pomme de terre sauce tomate basilic', 'Basilic', 0.25);
  qty('Pâtes aglio e olio au persil', 'Persil', 0.5);
  qty('Carottes râpées vinaigrette maison', 'Persil', 0.25);
  qty('Œufs brouillés aux champignons', 'Persil', 0.25);

  const oil = () => ing('Huile d’olive', 'epi', 2, 'càs', 0.3);
  const onion = () => ing('Oignon', 'fl', 1, 'pce', 0.35, true);
  const garlic = () => ing('Ail', 'fl', 2, 'gousses', 0.15, true);
  const rice = () => ing('Riz', 'epi', 250, 'g', 0.8);
  const pasta = () => ing('Pâtes', 'epi', 300, 'g', 0.6);
  const potato = (g = 600) => ing('Pommes de terre', 'fl', g, 'g', 1.1, true);
  const semolina = () => ing('Semoule', 'epi', 250, 'g', 0.65);
  const carrots = (n = 3) => ing('Carottes', 'fl', n, 'pce', 0.6, true);
  const zucchini = (n = 2) => ing('Courgettes', 'fl', n, 'pce', 1.6, true);
  const beans = () => ing('Haricots verts', 'fl', 400, 'g', 2, true);
  const peas = () => ing('Petits pois', 'epi', 300, 'g', 1.1);
  const canned = () => ing('Tomates concassées', 'epi', 400, 'g', 1.05);
  const tomato = (n = 3) => ing('Tomates', 'fl', n, 'pce', 1.6, true);
  const salad = () => ing('Salade', 'fl', 0.4, 'pce', 0.6, true);
  const cabbage = () => ing('Chou blanc', 'fl', 400, 'g', 0.8, true);
  const spinach = () => ing('Épinards frais', 'fl', 200, 'g', 1.8, true);
  const chicken = () => ing('Blancs de poulet', 'bou', 400, 'g', 4.8);
  const thighs = () => ing('Cuisses de poulet', 'bou', 500, 'g', 3.25, true);
  const turkey = () => ing('Escalopes de dinde', 'bou', 400, 'g', 4);
  const beef = () => ing('Bœuf haché', 'bou', 400, 'g', 5.5);
  const halfBeef = () => ing('Bœuf haché', 'bou', 300, 'g', 4.1);
  const ham = () => ing('Jambon blanc', 'bou', 4, 'tr.', 2.8);
  const bacon = () => ing('Lardons', 'bou', 200, 'g', 2.5);
  const pork = () => ing('Côtes de porc', 'bou', 4, 'pce', 4.8);
  const sausage = () => ing('Saucisses de Toulouse', 'bou', 4, 'pce', 5.5);
  const tuna = () => ing('Thon au naturel (boîte)', 'epi', 2, 'boîtes', 3.4);
  const hake = () => ing('Filets de colin', 'poi', 400, 'g', 4.8);
  const sardines = () => ing('Sardines à l’huile', 'epi', 3, 'boîtes', 3.6);
  const eggs = (n = 8) => ing('Œufs', 'cre', n, 'pce', 2.9, true);
  const lentils = () => ing('Lentilles vertes', 'epi', 250, 'g', 1.1, true);
  const coral = () => ing('Lentilles corail', 'epi', 250, 'g', 1);
  const chickpeas = () => ing('Pois chiches', 'epi', 200, 'g', 0.7);
  const redbeans = () => ing('Haricots rouges', 'epi', 200, 'g', 0.8);
  const tofu = () => ing('Tofu nature', 'epi', 400, 'g', 2.8);
  const cream = () => ing('Crème fraîche', 'cre', 10, 'cl', 0.7);
  const cheese = () => ing('Fromage râpé', 'cre', 80, 'g', 0.85);
  const yogurt = (n = 2) => ing('Yaourt nature', 'cre', n, 'pot', 0.9);
  const lemon = () => ing('Citron', 'fl', 0.5, 'pce', 0.2);
  const spice = (n) => ing(n, 'epi', 1, 'càc', 0.1);
  const soy = () => ing('Sauce soja', 'epi', 3, 'càs', 0.4);

  const plat = (title, timeMin, protein, cuisine, allergens, dietTags, ingredients, steps) =>
    w({ packId: T, title, slots: ['lunch', 'dinner'], course: 'plat', timeMin, protein, hasVeggies: true, hasCarbs: true,
      cuisines: [cuisine], allergens, dietTags, localBias: cuisine === 'française', ingredients,
      steps: steps.map((s) => (Array.isArray(s) ? { text: s[0], timerMin: s[1] } : { text: s })) });
  const course = (role, title, timeMin, protein, flags, allergens, dietTags, ingredients, steps, slots = ['lunch', 'dinner']) =>
    w({ packId: T, title, slots, course: role, timeMin, protein, hasVeggies: !!flags.v, hasCarbs: !!flags.c,
      cuisines: ['française'], allergens, dietTags, ingredients,
      steps: steps.map((s) => (Array.isArray(s) ? { text: s[0], timerMin: s[1] } : { text: s })) });
  const side = (slot, title, timeMin, protein, flags, allergens, dietTags, ingredients, steps) =>
    w({ packId: T, title, slots: [slot], timeMin, protein, hasVeggies: !!flags.v, hasCarbs: !!flags.c,
      cuisines: ['française'], allergens, dietTags, ingredients,
      steps: steps.map((s) => (Array.isArray(s) ? { text: s[0], timerMin: s[1] } : { text: s })) });
  const V = ['vege'], VG = ['vege', 'vegan'];

  const extra = [
    plat('Émincé de dinde aux carottes et semoule', 20, 'viande', 'française', ['gluten'], [],
      [turkey(), carrots(), onion(), semolina(), spice('Cumin'), oil()],
      ['Couper la dinde en lanières et les carottes en fines rondelles.', ['Faire revenir l’oignon, les carottes et la dinde 12 min avec le cumin.', 12], 'Gonfler la semoule à l’eau bouillante et servir avec l’émincé.']),
    plat('Riz sauté au poulet et petits pois', 20, 'viande', 'asiatique', ['soja'], [],
      [chicken(), peas(), carrots(2), onion(), rice(), soy(), oil()],
      [['Cuire le riz 12 min.', 12], ['Saisir le poulet en dés avec l’oignon et les carottes râpées.', 8], 'Ajouter le riz, les petits pois et la sauce soja, puis faire sauter 3 min.']),
    plat('Pâtes au jambon, courgettes et crème', 20, 'viande', 'italienne', ['gluten', 'lait'], [],
      [ham(), zucchini(), onion(), pasta(), cream(), oil()],
      [['Cuire les pâtes dans l’eau salée.', 10], ['Faire revenir l’oignon et les courgettes en dés.', 8], 'Ajouter le jambon et la crème, puis mélanger aux pâtes.']),
    plat('Poulet au paprika, pommes de terre et chou', 30, 'viande', 'française', [], [],
      [thighs(), potato(), cabbage(), onion(), spice('Paprika'), oil()],
      [['Dorer les morceaux de poulet avec l’oignon et le paprika.', 8], ['Ajouter pommes de terre en dés, chou émincé et un verre d’eau, couvrir 20 min.', 20], 'Rectifier l’assaisonnement et servir bien chaud.']),
    plat('Boulettes de bœuf à la tomate et semoule', 30, 'viande', 'maghrebine', ['gluten'], [],
      [halfBeef(), canned(), zucchini(1), onion(), semolina(), spice('Cumin'), oil()],
      ['Façonner des boulettes de bœuf avec l’oignon haché et le cumin.', ['Les dorer puis mijoter 15 min avec la tomate et la courgette.', 15], 'Servir sur la semoule gonflée.']),
    plat('Côtes de porc, purée et carottes', 30, 'viande', 'française', ['lait'], [],
      [pork(), potato(800), carrots(), ing('Lait', 'cre', 10, 'cl', 0.1), ing('Beurre', 'cre', 20, 'g', 0.2), oil()],
      [['Cuire pommes de terre et carottes 20 min.', 20], ['Poêler les côtes de porc 5 min par face.', 10], 'Écraser les pommes de terre avec lait et beurre et servir avec les carottes.']),
    plat('Poêlée de pommes de terre, lardons et chou', 25, 'viande', 'française', [], [],
      [bacon(), potato(800), cabbage(), onion(), oil()],
      [['Faire sauter les pommes de terre en dés 15 min.', 15], ['Ajouter lardons, oignon et chou émincé et poursuivre 10 min.', 10], 'Poivrer et servir aussitôt.']),
    plat('Saucisses rôties aux pommes de terre et carottes', 35, 'viande', 'française', [], [],
      [sausage(), potato(), carrots(), onion(), spice('Thym'), oil()],
      ['Préchauffer le four à 200 °C.', ['Enfourner saucisses, pommes de terre et carottes en morceaux 30 min.', 30], 'Arroser du jus de cuisson avant de servir.']),
    plat('Dinde à la crème, riz et haricots verts', 25, 'viande', 'française', ['lait'], [],
      [turkey(), rice(), beans(), onion(), cream(), oil()],
      [['Cuire le riz et les haricots verts.', 12], ['Dorer la dinde avec l’oignon puis lier à la crème.', 10], 'Dresser la dinde avec le riz et les haricots.']),
    plat('Pâtes au thon, tomate et courgette', 20, 'poisson', 'italienne', ['gluten', 'poisson'], [],
      [tuna(), pasta(), canned(), zucchini(1), garlic(), oil()],
      [['Cuire les pâtes al dente.', 10], ['Faire revenir l’ail et la courgette puis ajouter la tomate.', 8], 'Incorporer le thon émietté et mélanger aux pâtes.']),
    plat('Colin poêlé, riz et carottes glacées', 20, 'poisson', 'française', ['poisson'], [],
      [hake(), rice(), carrots(), lemon(), oil()],
      [['Cuire le riz et les carottes en fines rondelles.', 12], ['Poêler le colin 4 min par face.', 8], 'Arroser de jus de citron et servir.']),
    plat('Salade de pommes de terre aux sardines', 20, 'poisson', 'française', ['poisson'], [],
      [sardines(), potato(600), tomato(), salad(), onion(), ing('Moutarde', 'epi', 1, 'càc', 0.1), oil()],
      [['Cuire les pommes de terre en dés 15 min.', 15], 'Préparer une vinaigrette à la moutarde.', 'Mélanger pommes de terre, tomates, oignon, salade et sardines.']),
    plat('Riz pilaf au thon et petits pois', 20, 'poisson', 'française', ['poisson'], [],
      [tuna(), rice(), peas(), carrots(2), onion(), oil()],
      [['Faire revenir l’oignon, nacrer le riz et cuire 15 min avec les carottes.', 15], 'Ajouter les petits pois et le thon émietté.', 'Laisser reposer 2 min avant de servir.']),
    plat('Colin à la tomate et semoule', 20, 'poisson', 'maghrebine', ['poisson', 'gluten'], [],
      [hake(), canned(), zucchini(1), onion(), semolina(), spice('Cumin'), oil()],
      [['Faire mijoter oignon, courgette et tomate au cumin.', 8], ['Pocher le colin dans la sauce 8 min.', 8], 'Servir avec la semoule.']),
    plat('Tortilla de pommes de terre et salade', 30, 'oeuf', 'française', ['oeuf'], V,
      [eggs(), potato(600), onion(), salad(), tomato(2), oil()],
      [['Faire fondre pommes de terre et oignon à la poêle.', 15], ['Verser les œufs battus et cuire la tortilla des deux côtés.', 10], 'Servir avec salade et tomates.']),
    plat('Riz cantonais maison aux œufs et légumes', 20, 'oeuf', 'asiatique', ['oeuf', 'soja'], V,
      [eggs(6), rice(), peas(), carrots(2), onion(), soy(), oil()],
      [['Cuire le riz.', 12], ['Sauter oignon, carottes et petits pois.', 6], 'Ajouter les œufs brouillés, le riz et la sauce soja.']),
    plat('Lentilles corail à la tomate et riz', 25, 'legumineuse', 'indienne', [], VG,
      [coral(), canned(), carrots(2), onion(), garlic(), rice(), spice('Curry (épices mélangées)'), oil()],
      [['Faire revenir oignon, ail et carottes avec le curry.', 5], ['Ajouter lentilles corail, tomate et eau, mijoter 15 min.', 15], 'Servir avec le riz.']),
    plat('Couscous de légumes aux pois chiches', 35, 'legumineuse', 'maghrebine', ['gluten'], VG,
      [chickpeas(), carrots(3), zucchini(), onion(), canned(), semolina(), spice('Cumin'), oil()],
      [['Faire revenir l’oignon et le cumin.', 4], ['Mijoter carottes, courgettes, tomate et pois chiches 25 min.', 25], 'Servir sur la semoule.']),
    plat('Pâtes aux lentilles et légumes', 25, 'legumineuse', 'italienne', ['gluten'], VG,
      [lentils(), ing('Pâtes', 'epi', 250, 'g', 0.5), canned(), carrots(2), onion(), garlic(), oil()],
      [['Cuire les lentilles 20 min.', 20], ['Préparer une sauce tomate avec oignon, ail et carottes.', 10], 'Mélanger pâtes cuites, lentilles et sauce.']),
    plat('Tofu sauté, riz et chou', 20, 'legumineuse', 'asiatique', ['soja'], VG,
      [tofu(), rice(), cabbage(), carrots(2), garlic(), soy(), oil()],
      [['Cuire le riz.', 12], ['Dorer le tofu en dés.', 6], ['Sauter chou, carottes et ail puis ajouter le tofu et la sauce soja.', 6]]),
    plat('Haricots rouges mijotés, pommes de terre et carottes', 25, 'legumineuse', 'française', [], VG,
      [redbeans(), potato(600), carrots(3), onion(), canned(), spice('Thym'), oil()],
      [['Faire revenir l’oignon.', 4], ['Ajouter pommes de terre, carottes, tomate et thym, cuire 20 min.', 20], 'Incorporer les haricots rouges cuits et réchauffer.']),
    plat('Pois chiches rôtis, semoule et courgettes', 20, 'legumineuse', 'maghrebine', ['gluten'], VG,
      [chickpeas(), zucchini(), tomato(2), semolina(), spice('Paprika'), lemon(), oil()],
      [['Faire sauter pois chiches et courgettes au paprika.', 10], 'Gonfler la semoule.', 'Mélanger avec les tomates et le citron.']),
    plat('Galettes de lentilles corail et salade de carottes', 30, 'legumineuse', 'healthy', ['oeuf'], V,
      [coral(), eggs(2), ing('Pommes de terre', 'fl', 400, 'g', 0.6, true), carrots(4), onion(), lemon(), oil()],
      [['Cuire lentilles corail et pommes de terre puis écraser.', 15], ['Lier avec les œufs et l’oignon, former des galettes et dorer.', 8], 'Servir avec les carottes râpées au citron.']),
    plat('Poulet au curry doux, riz et petits pois', 25, 'viande', 'indienne', ['lait'], [],
      [chicken(), rice(), peas(), onion(), canned(), yogurt(1), spice('Curry (épices mélangées)'), oil()],
      [['Faire revenir oignon, poulet et curry.', 8], ['Ajouter la tomate et les petits pois, mijoter 10 min.', 10], 'Lier au yaourt hors du feu et servir avec le riz.']),
    plat('Haché de bœuf aux courgettes et riz', 20, 'viande', 'française', [], [],
      [halfBeef(), zucchini(), onion(), rice(), garlic(), spice('Herbes de Provence'), oil()],
      [['Cuire le riz.', 12], ['Faire revenir bœuf, oignon, ail et courgettes 10 min.', 10], 'Assaisonner aux herbes et servir.']),
    plat('Salade de pâtes au poulet et crudités', 20, 'viande', 'healthy', ['gluten', 'lait'], [],
      [chicken(), pasta(), tomato(), ing('Concombre', 'fl', 1, 'pce', 0.95, true), salad(), yogurt(1), lemon(), oil()],
      [['Cuire les pâtes et poêler le poulet.', 10], 'Préparer une sauce yaourt-citron.', 'Mélanger pâtes, poulet et crudités.']),
    plat('Gratin de pâtes au jambon et épinards', 30, 'viande', 'française', ['gluten', 'lait'], [],
      [ham(), pasta(), spinach(), ing('Lait', 'cre', 30, 'cl', 0.3), ing('Farine', 'epi', 30, 'g', 0.05), cheese(), ing('Beurre', 'cre', 20, 'g', 0.2)],
      [['Précuire les pâtes et faire tomber les épinards.', 8], 'Préparer une béchamel légère.', ['Mélanger avec le jambon, couvrir de fromage et gratiner 15 min.', 15]]),
    plat('Poulet à la moutarde, pommes de terre et petits pois', 30, 'viande', 'française', ['lait'], [],
      [thighs(), potato(), peas(), onion(), ing('Moutarde', 'epi', 2, 'càs', 0.2), cream(), oil()],
      [['Dorer le poulet et l’oignon.', 8], ['Ajouter pommes de terre, moutarde et un fond d’eau, cuire 18 min.', 18], 'Finir avec les petits pois et la crème.']),
    plat('Dinde façon basquaise et semoule', 25, 'viande', 'française', ['gluten'], [],
      [turkey(), ing('Poivron', 'fl', 1, 'pce', 1.1, true), canned(), onion(), semolina(), spice('Paprika'), oil()],
      [['Faire revenir oignon et poivron.', 6], ['Ajouter la dinde, la tomate et le paprika, mijoter 12 min.', 12], 'Servir avec la semoule.']),
    plat('Colin, purée de pommes de terre et épinards', 25, 'poisson', 'française', ['poisson', 'lait'], [],
      [hake(), potato(800), spinach(), ing('Lait', 'cre', 10, 'cl', 0.1), lemon(), oil()],
      [['Cuire les pommes de terre et les écraser au lait.', 18], ['Poêler le colin et faire tomber les épinards.', 8], 'Servir avec un filet de citron.']),
    plat('Omelette aux courgettes et pommes de terre', 20, 'oeuf', 'française', ['oeuf'], V,
      [eggs(), zucchini(), potato(500), onion(), oil()],
      [['Faire sauter pommes de terre en petits dés et courgettes.', 12], ['Verser les œufs battus et cuire à feu doux.', 6], 'Plier l’omelette et servir.']),
    plat('Lentilles vertes mijotées aux carottes et pommes de terre', 30, 'legumineuse', 'française', [], VG,
      [lentils(), carrots(4), potato(400), onion(), spice('Thym'), oil()],
      [['Faire revenir l’oignon.', 4], ['Ajouter lentilles, carottes, pommes de terre, thym et eau, cuire 25 min.', 25], 'Servir bien chaud.']),
    plat('Pâtes au tofu, tomate et courgette', 20, 'legumineuse', 'italienne', ['gluten', 'soja'], VG,
      [tofu(), pasta(), canned(), zucchini(1), garlic(), oil()],
      [['Cuire les pâtes.', 10], ['Dorer le tofu émietté avec l’ail et la courgette puis ajouter la tomate.', 10], 'Mélanger aux pâtes.']),
    plat('Pois chiches au curry, riz et épinards', 20, 'legumineuse', 'indienne', [], VG,
      [chickpeas(), rice(), spinach(), canned(), onion(), spice('Curry (épices mélangées)'), oil()],
      [['Cuire le riz.', 12], ['Faire revenir oignon et curry, ajouter tomate et pois chiches.', 10], 'Ajouter les épinards en fin de cuisson.']),
    plat('Thon, semoule et carottes au cumin', 15, 'poisson', 'maghrebine', ['poisson', 'gluten'], [],
      [tuna(), semolina(), carrots(), lemon(), spice('Cumin'), oil()],
      ['Gonfler la semoule à l’eau bouillante.', 'Râper les carottes et les assaisonner au citron et au cumin.', 'Mélanger avec le thon émietté.']),
    plat('Jambon, coquillettes et petits pois', 15, 'viande', 'française', ['gluten', 'lait'], [],
      [ham(), pasta(), peas(), ing('Beurre', 'cre', 20, 'g', 0.2), cheese()],
      [['Cuire les coquillettes.', 9], ['Réchauffer les petits pois au beurre.', 3], 'Mélanger avec le jambon en dés et le fromage râpé.']),
    plat('Escalope de dinde, pâtes et haricots verts', 20, 'viande', 'française', ['gluten'], [],
      [turkey(), pasta(), beans(), garlic(), spice('Herbes de Provence'), oil()],
      [['Cuire pâtes et haricots verts.', 10], ['Poêler la dinde aux herbes.', 8], 'Faire revenir les haricots à l’ail et servir.']),
    plat('Poulet au soja, riz et carottes', 20, 'viande', 'asiatique', ['soja'], [],
      [chicken(), rice(), carrots(), garlic(), soy(), oil()],
      [['Cuire le riz.', 12], ['Saisir le poulet avec l’ail et les carottes émincées.', 10], 'Déglacer à la sauce soja et servir.']),
    plat('Chili con carne et riz', 30, 'viande', 'mexicane', [], [],
      [ing('Bœuf haché', 'bou', 300, 'g', 4.1), ing('Haricots rouges', 'epi', 150, 'g', 0.6), canned(), onion(), rice(), spice('Cumin'), oil()],
      [['Faire revenir bœuf et oignon.', 6], ['Ajouter tomate, haricots rouges et cumin, mijoter 20 min.', 20], 'Servir avec le riz.']),
    plat('Tofu au curry, pommes de terre et petits pois', 25, 'legumineuse', 'indienne', ['soja'], VG,
      [tofu(), potato(600), peas(), onion(), canned(), spice('Curry (épices mélangées)'), oil()],
      [['Faire revenir oignon et curry.', 4], ['Cuire pommes de terre et tomate 15 min.', 15], 'Ajouter tofu doré et petits pois.']),
    plat('Œufs à la tomate et pain de campagne', 20, 'oeuf', 'maghrebine', ['oeuf', 'gluten'], V,
      [eggs(8), canned(), ing('Poivron', 'fl', 1, 'pce', 1.1, true), onion(), ing('Pain de campagne', 'boulang', 0.5, 'pce', 1.1, true), spice('Cumin'), oil()],
      [['Faire revenir oignon et poivron puis ajouter tomate et cumin.', 10], ['Casser les œufs dans la sauce et couvrir 6 min.', 6], 'Servir avec le pain de campagne.']),
    plat('Colin au paprika, semoule et petits pois', 20, 'poisson', 'française', ['poisson', 'gluten'], [],
      [hake(), semolina(), peas(), carrots(2), spice('Paprika'), oil()],
      [['Cuire carottes et petits pois.', 10], ['Poêler le colin au paprika.', 8], 'Servir sur la semoule.']),
    plat('Porc sauté au chou et riz', 20, 'viande', 'asiatique', ['soja'], [],
      [pork(), rice(), cabbage(), carrots(2), garlic(), soy(), oil()],
      [['Cuire le riz.', 12], ['Sauter le porc en lanières avec l’ail.', 6], ['Ajouter chou, carottes et sauce soja.', 6]]),
    plat('Haricots rouges à la mexicaine, riz et maïs', 20, 'legumineuse', 'mexicane', [], VG,
      [redbeans(), rice(), ing('Maïs en grains (conserve nature)', 'epi', 140, 'g', 0.95), canned(), onion(), spice('Cumin'), oil()],
      [['Cuire le riz.', 12], ['Faire revenir l’oignon, ajouter tomate, haricots, maïs et cumin.', 10], 'Servir le mélange sur le riz.']),
    plat('Pâtes aux œufs, petits pois et parmesan', 20, 'oeuf', 'italienne', ['gluten', 'oeuf', 'lait'], V,
      [eggs(6), pasta(), peas(), zucchini(1), ing('Parmesan', 'cre', 40, 'g', 0.8), oil()],
      [['Cuire les pâtes avec les petits pois.', 10], ['Faire revenir la courgette.', 6], 'Hors du feu, lier avec les œufs battus et le parmesan.']),

    plat('Poulet mijoté aux carottes et riz', 20, 'viande', 'française', [], [],
      [thighs(), carrots(), onion(), rice(), spice('Thym'), oil()],
      [['Dorer le poulet désossé en morceaux avec l’oignon.', 6], ['Ajouter carottes en rondelles, thym et un fond d’eau, cuire 12 min.', 12], 'Servir avec le riz cuit en parallèle.']),
    plat('Semoule au poulet et courgettes', 20, 'viande', 'maghrebine', ['gluten'], [],
      [thighs(), zucchini(), onion(), semolina(), spice('Cumin'), oil()],
      [['Faire revenir le poulet en dés avec l’oignon et le cumin.', 8], ['Ajouter les courgettes et cuire 8 min.', 8], 'Servir sur la semoule.']),
    plat('Pâtes au poulet et petits pois', 20, 'viande', 'italienne', ['gluten', 'lait'], [],
      [thighs(), pasta(), peas(), onion(), cream(), oil()],
      [['Cuire les pâtes.', 10], ['Saisir le poulet en dés avec l’oignon et les petits pois.', 10], 'Lier à la crème et mélanger aux pâtes.']),
    plat('Poulet à la tomate et pommes de terre', 30, 'viande', 'française', [], [],
      [thighs(), potato(), canned(), onion(), garlic(), spice('Herbes de Provence'), oil()],
      [['Dorer le poulet avec l’oignon et l’ail.', 8], ['Ajouter pommes de terre en dés et tomate, mijoter 20 min.', 20], 'Parsemer d’herbes et servir.']),
    plat('Poulet sauté au chou et pâtes', 20, 'viande', 'asiatique', ['gluten', 'soja'], [],
      [thighs(), pasta(), cabbage(), carrots(2), soy(), oil()],
      [['Cuire les pâtes.', 10], ['Sauter le poulet, le chou et les carottes.', 10], 'Ajouter les pâtes et la sauce soja.']),
    plat('Dinde aux lardons, riz et carottes', 20, 'viande', 'française', [], [],
      [ing('Escalopes de dinde', 'bou', 300, 'g', 3), ing('Lardons', 'bou', 100, 'g', 1.25), rice(), carrots(), onion(), oil()],
      [['Cuire le riz et les carottes.', 12], ['Faire revenir lardons, oignon et dinde.', 10], 'Mélanger et servir.']),
    plat('Lardons, pommes de terre et petits pois', 20, 'viande', 'française', ['oeuf'], [],
      [bacon(), eggs(4), potato(), peas(), onion()],
      [['Faire sauter les pommes de terre en petits dés.', 12], ['Ajouter lardons, oignon et petits pois.', 5], 'Casser les œufs dessus et laisser prendre.']),
    plat('Jambon, riz et courgettes sautées', 20, 'viande', 'française', [], [],
      [ham(), rice(), zucchini(), onion(), garlic(), oil()],
      [['Cuire le riz.', 12], ['Sauter oignon, ail et courgettes.', 8], 'Ajouter le jambon en lanières et le riz.']),
    plat('Saucisses, lentilles et pommes de terre', 30, 'viande', 'française', [], [],
      [ing('Saucisses de Toulouse', 'bou', 2, 'pce', 2.75), ing('Lentilles vertes', 'epi', 200, 'g', 0.9, true), potato(400), carrots(), onion(), spice('Thym'), oil()],
      [['Dorer les saucisses en tronçons avec l’oignon.', 6], ['Ajouter lentilles, pommes de terre, carottes et eau, cuire 22 min.', 22], 'Servir bien chaud.']),
    plat('Bœuf haché aux lentilles et riz', 25, 'viande', 'française', [], [],
      [ing('Bœuf haché', 'bou', 250, 'g', 3.4), ing('Lentilles corail', 'epi', 150, 'g', 0.6), canned(), onion(), rice(), spice('Cumin'), oil()],
      [['Faire revenir bœuf et oignon.', 6], ['Ajouter lentilles corail, tomate, cumin et eau, mijoter 15 min.', 15], 'Servir avec le riz.']),
    plat('Maquereau, pommes de terre et salade', 20, 'poisson', 'française', ['poisson'], [],
      [ing('Filets de maquereau', 'epi', 3, 'boîtes', 3.6), potato(), salad(), tomato(2), ing('Moutarde', 'epi', 1, 'càc', 0.1), oil()],
      [['Cuire les pommes de terre.', 15], 'Préparer une vinaigrette moutarde.', 'Servir avec le maquereau, la salade et les tomates.']),
    plat('Sardines, riz et courgettes', 20, 'poisson', 'française', ['poisson'], [],
      [sardines(), rice(), zucchini(), canned(), garlic(), oil()],
      [['Cuire le riz.', 12], ['Faire revenir ail, courgettes et tomate.', 8], 'Ajouter les sardines et servir avec le riz.']),
    plat('Maquereau, pâtes et tomate', 15, 'poisson', 'italienne', ['poisson', 'gluten'], [],
      [ing('Filets de maquereau', 'epi', 3, 'boîtes', 3.6), pasta(), canned(), zucchini(1), garlic(), oil()],
      [['Cuire les pâtes.', 10], ['Faire revenir ail et courgette puis la tomate.', 8], 'Ajouter le maquereau émietté et les pâtes.']),
    plat('Œufs durs, pommes de terre et haricots verts', 20, 'oeuf', 'française', ['oeuf'], V,
      [eggs(), potato(), beans(), ing('Moutarde', 'epi', 1, 'càc', 0.1), oil()],
      [['Cuire pommes de terre, haricots verts et œufs.', 15], 'Assaisonner d’une vinaigrette moutarde.']),
    plat('Dinde, pommes de terre et petits pois', 25, 'viande', 'française', [], [],
      [turkey(), potato(), peas(), onion(), spice('Thym'), oil()],
      [['Cuire les pommes de terre en dés.', 15], ['Poêler la dinde avec l’oignon et les petits pois.', 8], 'Servir ensemble.']),
    plat('Poulet, pommes de terre et haricots verts', 25, 'viande', 'française', [], [],
      [thighs(), potato(), beans(), garlic(), spice('Thym'), oil()],
      [['Cuire pommes de terre et haricots verts.', 15], ['Poêler le poulet à l’ail et au thym.', 12], 'Dresser et servir.']),
    plat('Tofu, pommes de terre et chou', 25, 'legumineuse', 'asiatique', ['soja'], VG,
      [tofu(), potato(), cabbage(), garlic(), soy(), oil()],
      [['Cuire les pommes de terre.', 15], ['Sauter tofu, chou et ail.', 8], 'Assaisonner à la sauce soja.']),

    course('entree', 'Tomates à la vinaigrette', 8, 'none', { v: 1 }, [], VG, [tomato(2), ing('Oignon', 'fl', 0.5, 'pce', 0.2, true), oil(), lemon()], ['Couper les tomates en rondelles.', 'Assaisonner d’oignon, citron et huile.']),
    course('entree', 'Salade de chou blanc râpé', 10, 'none', { v: 1 }, [], VG, [ing('Chou blanc', 'fl', 300, 'g', 0.6, true), carrots(1), ing('Moutarde', 'epi', 1, 'càc', 0.1), lemon(), oil()], ['Émincer finement le chou et râper la carotte.', 'Mélanger avec la vinaigrette moutarde-citron.']),
    course('entree', 'Soupe de carottes au cumin', 20, 'none', { v: 1 }, [], VG, [carrots(4), onion(), spice('Cumin'), oil()], [['Faire revenir oignon et carottes.', 4], ['Couvrir d’eau, cuire 15 min puis mixer.', 15]]),
    course('entree', 'Radis et concombre croquants', 8, 'none', { v: 1 }, [], VG, [ing('Radis', 'fl', 1, 'botte', 1.2, true), ing('Concombre', 'fl', 0.5, 'pce', 0.5, true), lemon(), oil()], ['Laver les radis et couper le concombre.', 'Assaisonner au citron et à l’huile.']),
    course('entree', 'Velouté de courgettes', 20, 'none', { v: 1 }, [], VG, [zucchini(1.5), onion(), potato(150), oil()], [['Faire revenir l’oignon.', 3], ['Cuire courgettes et pomme de terre 15 min puis mixer.', 15]]),
    course('entree', 'Salade de maïs et tomates', 8, 'none', { v: 1, c: 1 }, [], VG, [ing('Maïs en grains (conserve nature)', 'epi', 140, 'g', 0.95), tomato(2), lemon(), oil()], ['Égoutter le maïs et couper les tomates.', 'Assaisonner au citron.']),
    course('fromage', 'Emmental et pain de campagne', 5, 'laitier', { c: 1 }, ['lait', 'gluten'], V, [ing('Emmental en bloc', 'cre', 100, 'g', 1.1), ing('Pain de campagne', 'boulang', 0.15, 'pce', 0.35, true)], ['Couper l’emmental en tranches et servir avec le pain.']),
    course('fromage', 'Brie et baguette', 5, 'laitier', { c: 1 }, ['lait', 'gluten'], V, [ing('Brie', 'cre', 100, 'g', 1.15), ing('Baguette', 'boulang', 0.3, 'pce', 0.35)], ['Sortir le brie à l’avance et servir avec la baguette.']),
    course('fromage', 'Fromage frais aux herbes', 5, 'laitier', {}, ['lait'], V, [ing('Fromage blanc', 'cre', 300, 'g', 1), ing('Ciboulette', 'fl', 0.25, 'botte', 0.2, true)], ['Mélanger le fromage blanc avec la ciboulette, saler et poivrer.']),
    course('fromage', 'Comté et pomme', 5, 'laitier', {}, ['lait'], V, [ing('Comté', 'cre', 100, 'g', 2.1), ing('Pommes', 'fl', 1, 'pce', 0.35, true)], ['Servir le comté en lamelles avec la pomme en quartiers.']),
    course('fromage', 'Brie et salade verte', 5, 'laitier', { v: 1 }, ['lait'], V, [ing('Brie', 'cre', 100, 'g', 1.15), ing('Salade', 'fl', 0.25, 'pce', 0.4, true), oil()], ['Servir le brie avec quelques feuilles de salade assaisonnées.']),
    course('dessert', 'Salade de fruits frais' , 10, 'none', {}, [], VG, [ing('Pommes', 'fl', 2, 'pce', 0.7, true), ing('Banane', 'fl', 1, 'pce', 0.35), lemon()], ['Couper les fruits en morceaux.', 'Arroser de jus de citron.'], ['lunch', 'dinner', 'snack']),
    course('dessert', 'Orange à la cannelle', 5, 'none', {}, [], VG, [ing('Oranges', 'fl', 2, 'pce', 0.8), spice('Cannelle')], ['Peler les oranges à vif et les couper en tranches.', 'Saupoudrer de cannelle.'], ['lunch', 'dinner', 'snack']),
    course('dessert', 'Riz au lait maison', 30, 'laitier', {}, ['lait'], V, [ing('Riz', 'epi', 100, 'g', 0.3), ing('Lait', 'cre', 60, 'cl', 0.6), ing('Sucre', 'suc', 40, 'g', 0.05)], [['Cuire le riz dans le lait sucré à feu doux.', 25], 'Laisser tiédir avant de servir.']),
    course('dessert', 'Banane au chocolat fondu', 8, 'none', {}, ['lait'], V, [ing('Banane', 'fl', 3, 'pce', 1.05), ing('Chocolat noir', 'suc', 40, 'g', 0.65)], ['Faire fondre le chocolat.', 'Napper les bananes en rondelles.'], ['lunch', 'dinner', 'snack']),
    course('dessert', 'Yaourt à la pomme râpée', 5, 'laitier', {}, ['lait'], V, [yogurt(3), ing('Pommes', 'fl', 1, 'pce', 0.35, true), spice('Cannelle')], ['Râper la pomme et la mélanger au yaourt avec la cannelle.'], ['lunch', 'dinner', 'snack']),
    course('dessert', 'Poêlée de pommes caramélisées', 12, 'none', {}, [], VG, [ing('Pommes', 'fl', 3, 'pce', 1, true), ing('Sucre', 'suc', 20, 'g', 0.03), spice('Cannelle')], [['Faire revenir les pommes en quartiers avec le sucre et la cannelle.', 10]], ['lunch', 'dinner', 'snack']),

    side('breakfast', 'Tartines beurre-confiture maison et lait', 8, 'laitier', { c: 1 }, ['gluten', 'lait'], V,
      [ing('Pain de campagne', 'boulang', 0.5, 'pce', 1.1, true), ing('Beurre', 'cre', 20, 'g', 0.2), ing('Pommes', 'fl', 1, 'pce', 0.35, true), ing('Sucre', 'suc', 15, 'g', 0.02), ing('Lait', 'cre', 60, 'cl', 0.6)],
      [['Faire compoter la pomme râpée avec le sucre.', 5], 'Tartiner le pain beurré et servir avec un bol de lait.']),
    side('breakfast', 'Porridge banane-cacao', 10, 'laitier', { c: 1 }, ['gluten', 'lait'], V,
      [ing('Flocons d’avoine', 'epi', 200, 'g', 0.6), ing('Lait', 'cre', 70, 'cl', 0.7), ing('Banane', 'fl', 2, 'pce', 0.7), ing('Chocolat noir', 'suc', 20, 'g', 0.3)],
      [['Cuire les flocons dans le lait.', 6], 'Ajouter banane et copeaux de chocolat.']),
    side('breakfast', 'Porridge pomme-cannelle au lait d’avoine', 10, 'none', { c: 1 }, ['gluten'], VG,
      [ing('Flocons d’avoine', 'epi', 200, 'g', 0.6), ing('Boisson d’avoine', 'epi', 70, 'cl', 1), ing('Pommes', 'fl', 2, 'pce', 0.7, true), spice('Cannelle')],
      [['Cuire les flocons dans la boisson d’avoine.', 6], 'Ajouter la pomme râpée et la cannelle.']),
    side('breakfast', 'Pain grillé, fromage blanc et orange', 8, 'laitier', { c: 1 }, ['gluten', 'lait'], V,
      [ing('Pain de campagne', 'boulang', 0.5, 'pce', 1.1, true), ing('Fromage blanc', 'cre', 300, 'g', 1), ing('Oranges', 'fl', 2, 'pce', 0.8)],
      ['Griller le pain.', 'Servir avec le fromage blanc et l’orange en quartiers.']),
    side('breakfast', 'Tartines purée de cacahuète et banane', 6, 'legumineuse', { c: 1 }, ['gluten', 'arachide'], VG,
      [ing('Pain de campagne', 'boulang', 0.5, 'pce', 1.1, true), ing('Purée de cacahuète', 'epi', 60, 'g', 0.6), ing('Banane', 'fl', 2, 'pce', 0.7)],
      ['Tartiner le pain de purée de cacahuète.', 'Ajouter des rondelles de banane.']),
    side('snack', 'Pomme et carré de chocolat', 3, 'none', {}, ['lait'], V, [ing('Pommes', 'fl', 3, 'pce', 1, true), ing('Chocolat noir', 'suc', 40, 'g', 0.65)], ['Couper les pommes en quartiers et servir avec un carré de chocolat.']),
    side('snack', 'Pain et chocolat noir', 3, 'none', { c: 1 }, ['gluten', 'lait'], V, [ing('Pain de campagne', 'boulang', 0.25, 'pce', 0.55, true), ing('Chocolat noir', 'suc', 40, 'g', 0.65)], ['Glisser le chocolat dans le pain.']),
    side('snack', 'Banane et purée de cacahuète', 3, 'legumineuse', {}, ['arachide'], VG, [ing('Banane', 'fl', 3, 'pce', 1.05), ing('Purée de cacahuète', 'epi', 40, 'g', 0.4)], ['Servir les bananes avec une cuillère de purée de cacahuète.']),
    side('snack', 'Galettes d’avoine à la banane', 20, 'none', { c: 1 }, ['gluten'], VG, [ing('Flocons d’avoine', 'epi', 150, 'g', 0.45), ing('Banane', 'fl', 2, 'pce', 0.7), spice('Cannelle')], ['Écraser les bananes et mélanger aux flocons.', ['Cuire les galettes 15 min au four.', 15]]),
  ];
  list.push(...extra);
  hebCatalogMore(list);
  const tag = (r, a) => { if (!r.allergens.includes(a)) r.allergens = [...r.allergens, a]; };
  for (const r of list) {
    const n = r.ingredients.map((i) => i.name.toLowerCase()).join('|');
    if (/pâtes|semoule|pain|farine(?! de sarrasin)|baguette|avoine/.test(n)) tag(r, 'gluten');
    if (/lait(?! de coco)|fromage|yaourt|beurre|crème|emmental|mozzarella|parmesan|ricotta|chèvre|camembert|comté|brie/.test(n)) tag(r, 'lait');
    if (/œuf|oeuf/.test(n)) tag(r, 'oeuf');
  }
  return list;
}
