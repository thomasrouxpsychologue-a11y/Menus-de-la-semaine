/* Recognizable homemade dishes for every course of the week. */
function hebCatalogMore(list) {
  const I = {
    oil: ['Huile d’olive', 'epi', 2, 'càs'], onion: ['Oignon', 'fl', 1, 'pce'], garlic: ['Ail', 'fl', 2, 'gousses'],
    lemon: ['Citron', 'fl', 0.5, 'pce'], mustard: ['Moutarde', 'epi', 1, 'càc'], soy: ['Sauce soja', 'epi', 2, 'càs'],
    rice: ['Riz', 'epi', 220, 'g'], pasta: ['Pâtes', 'epi', 280, 'g'], potato: ['Pommes de terre', 'fl', 500, 'g'],
    semolina: ['Semoule', 'epi', 220, 'g'], bulgur: ['Boulgour', 'epi', 250, 'g'], polenta: ['Polenta', 'epi', 200, 'g'],
    quinoa: ['Quinoa', 'epi', 220, 'g'], noodles: ['Nouilles de riz', 'epi', 250, 'g'], bread: ['Pain de campagne', 'boulang', 0.4, 'pce'],
    baguette: ['Baguette', 'boulang', 0.5, 'pce'], oats: ['Flocons d’avoine', 'epi', 180, 'g'], flour: ['Farine', 'epi', 150, 'g'],
    buckwheat: ['Farine de sarrasin', 'epi', 150, 'g'], corn: ['Maïs en grains (conserve nature)', 'epi', 140, 'g'],
    carrot: ['Carottes', 'fl', 3, 'pce'], zucchini: ['Courgettes', 'fl', 2, 'pce'], greenbeans: ['Haricots verts', 'fl', 400, 'g'],
    peas: ['Petits pois', 'epi', 300, 'g'], canned: ['Tomates concassées', 'epi', 300, 'g'], tomato: ['Tomates', 'fl', 3, 'pce'],
    lettuce: ['Salade', 'fl', 0.4, 'pce'], cabbage: ['Chou blanc', 'fl', 400, 'g'], redcabbage: ['Chou rouge', 'fl', 400, 'g'],
    spinach: ['Épinards frais', 'fl', 200, 'g'], mushroom: ['Champignons', 'fl', 300, 'g'], broccoli: ['Brocoli', 'fl', 1, 'pce'],
    cauliflower: ['Chou-fleur', 'fl', 1, 'pce'], leek: ['Poireau', 'fl', 1.5, 'pce'], pepper: ['Poivron', 'fl', 1, 'pce'],
    eggplant: ['Aubergine', 'fl', 1, 'pce'], cucumber: ['Concombre', 'fl', 1, 'pce'], squash: ['Courge butternut', 'fl', 0.5, 'pce'],
    beet: ['Betteraves cuites', 'fl', 300, 'g'], radish: ['Radis', 'fl', 1, 'botte'], celery: ['Céleri-rave', 'fl', 300, 'g'],
    endive: ['Endives', 'fl', 4, 'pce'], fennel: ['Fenouil', 'fl', 1, 'pce'], turnip: ['Navets', 'fl', 400, 'g'],
    cherry: ['Tomates cerises', 'fl', 200, 'g'], avocado: ['Avocat', 'fl', 1, 'pce'],
    chicken: ['Blancs de poulet', 'bou', 400, 'g'], thighs: ['Cuisses de poulet', 'bou', 500, 'g'], turkey: ['Escalopes de dinde', 'bou', 400, 'g'],
    beef: ['Bœuf haché', 'bou', 350, 'g'], steak: ['Steaks hachés', 'bou', 4, 'pce'], ham: ['Jambon blanc', 'bou', 4, 'tr.'],
    bacon: ['Lardons', 'bou', 200, 'g'], pork: ['Côtes de porc', 'bou', 4, 'pce'], sausage: ['Saucisses de Toulouse', 'bou', 4, 'pce'],
    veal: ['Sauté de veau', 'bou', 400, 'g'], stewbeef: ['Bœuf à mijoter', 'bou', 450, 'g'], roastpork: ['Rôti de porc', 'bou', 500, 'g'], lasagna: ['Pâtes à lasagnes', 'epi', 250, 'g'], lamb: ['Épaule d’agneau', 'bou', 400, 'g'], duck: ['Aiguillettes de canard', 'bou', 400, 'g'],
    tuna: ['Thon au naturel (boîte)', 'epi', 2, 'boîtes'], hake: ['Filets de colin', 'poi', 400, 'g'], salmon: ['Pavés de saumon', 'poi', 4, 'pce'],
    cod: ['Filets de cabillaud', 'poi', 400, 'g'], sardine: ['Sardines à l’huile', 'epi', 2, 'boîtes'], mackerel: ['Filets de maquereau', 'epi', 2, 'boîtes'],
    trout: ['Filets de truite', 'poi', 400, 'g'], shrimp: ['Crevettes décortiquées', 'poi', 300, 'g'],
    egg: ['Œufs', 'cre', 6, 'pce'], lentils: ['Lentilles vertes', 'epi', 220, 'g'], coral: ['Lentilles corail', 'epi', 220, 'g'],
    chickpeas: ['Pois chiches', 'epi', 200, 'g'], redbeans: ['Haricots rouges', 'epi', 200, 'g'], whitebeans: ['Haricots blancs', 'epi', 200, 'g'],
    splitpeas: ['Pois cassés', 'epi', 250, 'g'], tofu: ['Tofu nature', 'epi', 400, 'g'],
    milk: ['Lait', 'cre', 40, 'cl'], oatmilk: ['Boisson d’avoine', 'epi', 50, 'cl'], soymilk: ['Boisson de soja', 'epi', 50, 'cl'],
    yogurt: ['Yaourt nature', 'cre', 2, 'pot'], soyyogurt: ['Yaourt au soja', 'cre', 3, 'pot'], fromageblanc: ['Fromage blanc', 'cre', 250, 'g'],
    cream: ['Crème fraîche', 'cre', 10, 'cl'], butter: ['Beurre', 'cre', 20, 'g'], grated: ['Fromage râpé', 'cre', 60, 'g'],
    parmesan: ['Parmesan', 'cre', 40, 'g'], mozzarella: ['Mozzarella', 'cre', 125, 'g'], feta: ['Feta', 'cre', 100, 'g'],
    ricotta: ['Ricotta', 'cre', 125, 'g'], goat: ['Bûche de chèvre', 'cre', 100, 'g'], camembert: ['Camembert', 'cre', 100, 'g'],
    comte: ['Comté', 'cre', 100, 'g'], emmental: ['Emmental en bloc', 'cre', 100, 'g'], brie: ['Brie', 'cre', 100, 'g'],
    tomme: ['Tomme de Savoie', 'cre', 100, 'g'], mimolette: ['Mimolette', 'cre', 100, 'g'], cantal: ['Cantal', 'cre', 100, 'g'],
    saintnectaire: ['Saint-Nectaire', 'cre', 100, 'g'], reblochon: ['Reblochon', 'cre', 100, 'g'], bleu: ['Bleu d’Auvergne', 'cre', 100, 'g'],
    roquefort: ['Roquefort', 'cre', 80, 'g'], munster: ['Munster', 'cre', 100, 'g'], morbier: ['Morbier', 'cre', 100, 'g'],
    apple: ['Pommes', 'fl', 2, 'pce'], banana: ['Banane', 'fl', 2, 'pce'], pear: ['Poires', 'fl', 2, 'pce'], orange: ['Oranges', 'fl', 2, 'pce'],
    clementine: ['Clémentines', 'fl', 4, 'pce'], kiwi: ['Kiwis', 'fl', 3, 'pce'], grapes: ['Raisin', 'fl', 300, 'g'],
    pineapple: ['Ananas', 'fl', 0.5, 'pce'], mango: ['Mangue', 'fl', 1, 'pce'], berries: ['Fruits rouges', 'fl', 200, 'g'],
    raisins: ['Raisins secs', 'suc', 40, 'g'], apricot: ['Abricots secs', 'suc', 60, 'g'], prunes: ['Pruneaux', 'suc', 80, 'g'],
    dates: ['Dattes', 'suc', 80, 'g'], sugar: ['Sucre', 'suc', 30, 'g'], honey: ['Miel', 'suc', 1, 'càs'], maple: ['Sirop d’érable', 'suc', 1, 'càs'],
    choco: ['Chocolat noir', 'suc', 40, 'g'], cocoa: ['Cacao en poudre', 'suc', 2, 'càs'], coconut: ['Lait de coco', 'epi', 200, 'ml'],
    walnuts: ['Noix', 'epi', 30, 'g'], almonds: ['Amandes', 'epi', 30, 'g'], peanut: ['Purée de cacahuète', 'epi', 40, 'g'],
    seeds: ['Graines de courge', 'epi', 30, 'g'], chia: ['Graines de chia', 'epi', 40, 'g'], tahini: ['Tahin (purée de sésame)', 'epi', 2, 'càs'],
    olives: ['Olives noires', 'epi', 50, 'g'], parsley: ['Persil', 'fl', 0.25, 'botte'], chives: ['Ciboulette', 'fl', 0.25, 'botte'],
    basil: ['Basilic', 'fl', 0.25, 'botte'], coriander: ['Coriandre', 'fl', 0.25, 'botte'], ginger: ['Gingembre', 'fl', 0.5, 'morceau'],
    cumin: ['Cumin', 'epi', 1, 'càc'], curry: ['Curry (épices mélangées)', 'epi', 1, 'càc'], paprika: ['Paprika', 'epi', 1, 'càc'],
    turmeric: ['Curcuma', 'epi', 1, 'càc'], thyme: ['Thym', 'epi', 1, 'càc'], herbs: ['Herbes de Provence', 'epi', 1, 'càc'],
    cinnamon: ['Cannelle', 'epi', 1, 'càc'], yeast: ['Levure chimique', 'epi', 0.5, 'sachet'], broth: ['Bouillon de légumes', 'epi', 50, 'cl'],
  };
  const parse = (spec) => spec.split(' ').filter(Boolean).map((tok) => {
    const [k, q] = tok.split(':');
    const d = I[k];
    if (!d) throw new Error('unknown ingredient ' + k);
    return C(d[0], E[d[1]], q ? Number(q) : d[2], d[3], 1, d[1] === 'fl');
  });
  const allergenOf = (ings) => {
    const n = ings.map((i) => i.name.toLowerCase()).join('|');
    const a = [];
    if (/pâtes|semoule|boulgour|pain|baguette|farine(?! de sarrasin)|avoine/.test(n)) a.push('gluten');
    if (/lait(?! de coco)|fromage|yaourt nature|beurre|crème|emmental|mozzarella|parmesan|ricotta|chèvre|camembert|comté|brie|feta|tomme|mimolette|cantal|nectaire|reblochon|bleu d|roquefort|munster|morbier|chocolat/.test(n)) a.push('lait');
    if (/œuf/.test(n)) a.push('oeuf');
    if (/thon|colin|saumon|cabillaud|sardine|maquereau|truite/.test(n)) a.push('poisson');
    if (/crevette/.test(n)) a.push('crustaces');
    if (/soja|tofu/.test(n)) a.push('soja');
    if (/noix|amandes/.test(n)) a.push('fruits à coque');
    if (/cacahuète/.test(n)) a.push('arachide');
    if (/sésame/.test(n)) a.push('sesame');
    return a;
  };
  const dietOf = (ings, a) => {
    const n = ings.map((i) => i.name.toLowerCase()).join('|');
    if (/poulet|dinde|bœuf|steak|jambon|lardon|porc|saucisse|veau|agneau|canard/.test(n) || a.includes('poisson') || a.includes('crustaces')) return [];
    if (a.includes('lait') || a.includes('oeuf') || /miel/.test(n)) return ['vege'];
    return ['vege', 'vegan'];
  };
  const make = (o) => {
    const ingredients = parse(o.ing);
    const allergens = allergenOf(ingredients);
    const rec = w({ packId: T, title: o.t, slots: o.slots, course: o.course, timeMin: o.min, protein: o.p || 'none',
      hasVeggies: !!o.v, hasCarbs: !!o.c, cuisines: [o.cu || 'française'], allergens, dietTags: dietOf(ingredients, allergens),
      localBias: (o.cu || 'française') === 'française', ingredients,
      steps: o.s.split(' / ').map((x) => { const m = x.match(/^(.*)@(\d+)$/); return m ? { text: m[1], timerMin: Number(m[2]) } : { text: x }; }) });
    if (alt) rec.hebAlt = true;
    list.push(rec);
  };
  let alt = false;

  const rename = {
    'Quiche lorraine et salade verte': 'Quiche lorraine maison et salade verte',
    'Hachis Parmentier et salade verte': 'Hachis parmentier maison et salade verte',
    'Gratin dauphinois, saucisses et haricots verts': 'Gratin dauphinois aux saucisses et haricots verts',
    'Papillote saumon-courgette et riz': 'Saumon en papillote et riz',
    'Filet mignon miel-moutarde, riz et haricots': 'Filet mignon à la moutarde et riz',
    'Poulet citron-thym, riz et haricots verts': 'Poulet au citron et thym, riz et haricots verts',
    'Cabillaud meunière, riz et haricots verts': 'Cabillaud meunière et riz',
    'Pavé de saumon, riz et brocoli vapeur': 'Pavé de saumon au riz et brocoli',
    'Steak haché, purée maison et haricots verts': 'Steak haché et purée maison',
    'Lasagnes épinards-ricotta maison': 'Lasagnes aux épinards et ricotta',
    'Poulet tikka, épinards et riz': 'Poulet tikka masala et riz',
    'Tajine poulet-abricots à la semoule': 'Tajine de poulet aux abricots et semoule',
    'Œufs brouillés aux champignons': 'Œufs brouillés aux champignons et pain de campagne',
    'Chili sin carne aux haricots rouges': 'Chili sin carne et riz',
    'Omelette champignons et salade verte': 'Omelette aux champignons et pommes de terre sautées',
    'Salade lentilles tièdes au chèvre': 'Salade tiède de lentilles au chèvre et pommes de terre',
    'Poêlée lentilles saucisses et carottes': 'Saucisses aux lentilles et pommes de terre',
    'Soupe de lentilles vertes du Puy': 'Soupe de lentilles du Puy et pain de campagne',
    'Salade niçoise au thon naturel': 'Salade niçoise au thon et pommes de terre',
    'Dahl de lentilles corail au lait de coco': 'Dahl de lentilles corail et riz',
    'Curry de pois chiches épinards': 'Curry de pois chiches aux épinards et riz',
    'Cabillaud pané maison et légumes rôtis': 'Cabillaud pané maison et pommes de terre rôties',
    'Bœuf bourguignon express': 'Bœuf bourguignon et pommes de terre',
    'Salade pois chiches, semoule et feta': 'Taboulé de pois chiches à la feta',
  };
  for (const [from, to] of Object.entries(rename)) {
    const r = list.find((x) => x.title === from);
    if (!r) throw new Error('missing rename ' + from);
    r.title = to;
  }
  const feta = list.find((r) => r.title === 'Taboulé de pois chiches à la feta');
  if (feta) { const x = feta.ingredients.find((i) => i.name === 'Fromage râpé'); if (x) x.name = 'Feta'; }
  const lasagne = list.find((r) => r.title === 'Lasagnes aux épinards et ricotta');
  if (lasagne) lasagne.protein = 'oeuf';

  // Drop breakfasts and snacks that are not ordinary homemade ones, and mains without a protein.
  const drop = new Set(['Yaourt quinoa et fruits frais', 'Tartines avocat-citron et tomates', 'Toast ricotta-concombre', 'Houmous maison et bâtonnets de légumes', 'Bâtonnets de légumes et dip yaourt-herbes', 'Smoothie épinards-banane-lait', 'Tartines ricotta-miel-noix', 'Yaourt nature maison-style granola d’avoine',
    'Crêpes nature au sarrasin (blé noir)', 'Buddha bowl quinoa, pois chiches et avocat', 'Pizza margherita pâte maison', 'Tacos poulet maison (tortillas farine)', 'Croque-monsieur gratiné et salade', 'Wraps thon-crudités (galettes farine maison)', 'Wraps crudités-thon yaourt', 'Pâtes aglio e olio au persil', 'Gnocchis pomme de terre sauce tomate basilic']);
  for (let i = list.length - 1; i >= 0; i--) if (drop.has(list[i].title)) list.splice(i, 1);
  const renameSide = {
    'Bol d’avoine pomme-cannelle': 'Porridge à la pomme et à la cannelle',
    'Cookies avoine-chocolat maison': 'Cookies maison au chocolat',
    'Banana bread maison': 'Cake à la banane',
    'Cake citron-yaourt maison': 'Gâteau au yaourt et citron',
    'Pain perdu brioche et fruits': 'Pain perdu maison',
    'Omelette fromage-fines herbes': 'Omelette au fromage',
    'Œufs cocotte aux herbes': 'Œufs cocotte et mouillettes',
    'Concombre au yaourt-aneth': 'Concombre au yaourt',
    'Velouté de potiron express': 'Velouté de potiron',
    'Soupe courge-carotte au lait de coco': 'Soupe de courge et carottes',
    'Salade verte vinaigrette maison': 'Salade verte vinaigrette',
    'Carottes râpées vinaigrette maison': 'Carottes râpées',
    'Betteraves vinaigrette maison': 'Betteraves vinaigrette',
    'Tartine chèvre-miel et salade': 'Salade de chèvre chaud',
    'Salade de tomates mozzarella basilic': 'Tomates mozzarella',
    'Plateau fromages & pain': 'Plateau de fromages',
    'Chèvre frais & pain grillé': 'Chèvre frais et pain grillé',
    'Comté & noix': 'Comté et noix',
    'Camembert & salade': 'Camembert et salade',
    'Compote de pommes maison': 'Compote de pommes',
    'Compote de poires maison': 'Compote de poires',
    'Fromage blanc fruits frais et miel': 'Fromage blanc aux fruits',
    'Bananes rôties miel-cannelle': 'Bananes rôties au miel',
    'Pommes au four cannelle': 'Pommes au four',
    'Yaourt nature miel-noix': 'Yaourt au miel et aux noix',
    'Mousse chocolat yaourt maison': 'Mousse au chocolat',
  };
  for (const [from, to] of Object.entries(renameSide)) {
    const r = list.find((x) => x.title === from);
    if (!r) throw new Error('missing rename ' + from);
    r.title = to;
  }
  for (const r of list) {
    if (r.course === 'dessert') r.slots = ['lunch', 'dinner'];
    if (r.title === 'Omelette au fromage') r.ingredients.push(...parse('bread:0.4'));
    if (r.title === 'Omelette au fromage') { r.hasCarbs = true; r.steps.push({ text: 'Servir avec du pain de campagne.' }); }
  }
  for (const r of list) if (r.slots.every((s) => s === 'breakfast' || s === 'snack') && r.course == null) r.course = 'plat';

  const M = (t, min, p, cu, ing, s) => make({ t, min, p, cu, ing: ing + ' oil', s, slots: ['lunch', 'dinner'], course: 'plat', v: 1, c: 1 });

  // Meat
  M('Blanquette de veau et riz', 50, 'viande', 'française', 'veal rice carrot:2 mushroom:200 onion cream', 'Faire blanchir le veau puis le mijoter avec carottes et oignon.@35 / Ajouter les champignons et lier à la crème.@10 / Servir avec le riz.');
  M('Curry de poulet et riz', 30, 'viande', 'indienne', 'chicken rice peas onion canned curry yogurt:1', 'Faire revenir oignon, poulet et curry.@8 / Ajouter la tomate et les petits pois, mijoter.@12 / Lier au yaourt et servir avec le riz.');
  M('Chili con carne et riz', 30, 'viande', 'mexicane', 'beef:300 redbeans:150 canned onion rice cumin', 'Faire revenir bœuf et oignon.@6 / Ajouter tomate, haricots rouges et cumin, mijoter.@20 / Servir avec le riz.');
  M('Couscous au poulet', 35, 'viande', 'maghrebine', 'thighs semolina carrot zucchini:1 chickpeas:80 onion cumin broth', 'Faire revenir le poulet et l’oignon au cumin.@8 / Mijoter avec les légumes et le bouillon.@25 / Servir sur la semoule.');
  M('Lasagnes maison', 50, 'viande', 'italienne', 'beef lasagna canned carrot:1 onion milk:30 flour:30 grated', 'Préparer la sauce bolognaise.@20 / Monter les lasagnes avec la béchamel. / Gratiner au four.@25');
  M('Tomates farcies et riz', 45, 'viande', 'française', 'beef tomato:6 onion garlic parsley rice', 'Évider les tomates et les farcir de bœuf haché. / Enfourner.@30 / Servir avec le riz.');
  M('Pot-au-feu aux pommes de terre', 60, 'viande', 'française', 'stewbeef potato carrot leek turnip:200 onion broth', 'Porter le bœuf à frémissement dans le bouillon.@10 / Ajouter les légumes et mijoter.@45 / Servir avec les pommes de terre.');
  M('Endives au jambon gratinées et pommes de terre', 35, 'viande', 'française', 'ham endive potato:500 milk:25 flour:25 grated butter', 'Précuire les endives.@12 / Rouler dans le jambon, napper de béchamel et gratiner.@15 / Servir avec les pommes de terre.');
  M('Carbonara aux courgettes', 20, 'viande', 'italienne', 'bacon egg:3 pasta zucchini:1 parmesan', 'Cuire les pâtes.@10 / Faire revenir lardons et courgettes.@8 / Lier hors du feu avec œufs et parmesan.');
  M('Tartiflette et salade verte', 45, 'viande', 'française', 'bacon reblochon:200 potato:800 onion lettuce', 'Cuire les pommes de terre.@15 / Faire revenir lardons et oignon. / Couvrir de reblochon et gratiner.@20');
  M('Choucroute garnie maison', 35, 'viande', 'française', 'sausage:2 bacon:150 cabbage:500 potato:500 onion', 'Faire fondre le chou émincé avec l’oignon.@20 / Ajouter saucisses, lardons et pommes de terre.@15 / Servir bien chaud.');
  M('Potée au chou et saucisses', 40, 'viande', 'française', 'sausage cabbage potato:500 carrot onion thyme', 'Dorer les saucisses.@8 / Mijoter avec chou, carottes et pommes de terre.@30 / Servir dans le bouillon.');
  M('Rôti de porc et pommes de terre aux carottes', 55, 'viande', 'française', 'roastpork potato carrot onion thyme', 'Saisir le rôti.@8 / Enfourner avec pommes de terre et carottes.@45 / Laisser reposer avant de trancher.');
  M('Côtes de porc à la moutarde et purée', 30, 'viande', 'française', 'pork potato:700 greenbeans mustard:6 cream milk:10', 'Cuire pommes de terre et haricots verts.@18 / Poêler les côtes et napper de sauce moutarde.@10 / Écraser la purée.');
  M('Sauté de porc aux champignons et pâtes', 30, 'viande', 'française', 'pork pasta mushroom onion cream', 'Dorer le porc en morceaux.@8 / Ajouter oignon et champignons, mijoter.@12 / Lier à la crème et servir avec les pâtes.');
  M('Escalope de dinde à la crème et riz', 25, 'viande', 'française', 'turkey rice greenbeans onion cream', 'Cuire riz et haricots verts.@12 / Dorer la dinde avec l’oignon puis lier à la crème.@10 / Servir ensemble.');
  M('Dinde à la normande et pommes de terre', 30, 'viande', 'française', 'turkey potato mushroom apple:1 cream', 'Dorer la dinde.@8 / Ajouter champignons, pomme et crème.@12 / Servir avec les pommes de terre.');
  M('Poulet à la moutarde et pommes de terre', 30, 'viande', 'française', 'thighs potato peas onion mustard:6 cream', 'Dorer le poulet et l’oignon.@8 / Ajouter pommes de terre, moutarde et un fond d’eau.@18 / Finir avec petits pois et crème.');
  M('Poulet chasseur et pâtes', 35, 'viande', 'française', 'thighs pasta mushroom canned:200 onion thyme', 'Dorer le poulet.@8 / Mijoter avec champignons, oignon et tomate.@20 / Servir avec les pâtes.');
  M('Poulet sauté aux légumes et nouilles', 20, 'viande', 'asiatique', 'chicken noodles pepper:1 carrot:2 garlic ginger soy', 'Cuire les nouilles.@6 / Sauter le poulet avec ail et gingembre.@8 / Ajouter les légumes et la sauce soja.@5');
  M('Riz cantonais au poulet', 20, 'viande', 'asiatique', 'chicken:300 egg:2 rice peas carrot:2 onion soy', 'Cuire le riz.@12 / Sauter poulet, oignon et légumes.@8 / Ajouter riz, œufs et sauce soja.');
  M('Paëlla au poulet', 35, 'viande', 'méditerranéenne', 'thighs rice pepper:1 peas:200 canned:200 onion paprika', 'Dorer le poulet avec oignon et poivron.@10 / Ajouter riz, tomate, paprika et eau.@18 / Finir avec les petits pois.');
  M('Boulettes de bœuf à la tomate et spaghetti', 30, 'viande', 'italienne', 'beef pasta canned onion garlic basil', 'Façonner les boulettes et les dorer.@8 / Mijoter dans la sauce tomate.@15 / Servir sur les spaghetti.');
  M('Bœuf carottes et pommes de terre', 60, 'viande', 'française', 'stewbeef carrot:5 potato:500 onion thyme', 'Saisir le bœuf avec l’oignon.@10 / Mijoter avec les carottes.@35 / Ajouter les pommes de terre.@15');
  M('Bœuf sauté au brocoli et riz', 20, 'viande', 'asiatique', 'beef rice broccoli garlic ginger soy', 'Cuire le riz.@12 / Sauter le bœuf avec ail et gingembre.@6 / Ajouter brocoli et sauce soja.@6');
  M('Navarin d’agneau et pommes de terre', 55, 'viande', 'française', 'lamb potato:500 carrot turnip:200 peas:150 onion', 'Dorer l’agneau.@10 / Mijoter avec les légumes.@40 / Ajouter les petits pois en fin de cuisson.');
  M('Tajine d’agneau aux légumes et semoule', 50, 'viande', 'maghrebine', 'lamb semolina zucchini:1 carrot onion cumin', 'Dorer l’agneau au cumin.@10 / Mijoter avec les légumes.@35 / Servir sur la semoule.');
  M('Canard aux pommes et pommes de terre', 30, 'viande', 'française', 'duck potato redcabbage:300 apple:1', 'Faire fondre le chou rouge.@15 / Cuire les pommes de terre.@15 / Saisir le canard avec la pomme.@6');
  M('Parmentier de canard', 40, 'viande', 'française', 'duck potato:800 carrot:2 onion milk:10 grated', 'Cuire les pommes de terre et les écraser.@18 / Faire revenir canard, oignon et carottes.@10 / Monter et gratiner.@15');
  M('Osso buco de dinde et riz', 40, 'viande', 'italienne', 'turkey rice carrot:2 canned onion garlic', 'Dorer la dinde.@8 / Mijoter avec carottes, oignon et tomate.@25 / Servir avec le riz.');
  M('Gratin de pâtes au poulet et brocoli', 30, 'viande', 'française', 'chicken pasta broccoli cream grated', 'Cuire pâtes et brocoli.@10 / Dorer le poulet.@8 / Mélanger à la crème et gratiner.@10');
  M('Salade de pâtes au poulet', 20, 'viande', 'healthy', 'chicken pasta tomato:2 cucumber:0.5 lettuce yogurt:1 lemon', 'Cuire les pâtes et poêler le poulet.@10 / Mélanger avec les crudités et une sauce yaourt-citron.');
  M('Poêlée paysanne aux lardons', 25, 'viande', 'française', 'bacon egg:4 potato:700 cabbage:300 onion', 'Faire sauter les pommes de terre.@15 / Ajouter lardons, oignon et chou.@8 / Finir avec les œufs.');
  M('Escalope milanaise et spaghetti à la tomate', 25, 'viande', 'italienne', 'turkey pasta canned egg:1 flour:40 bread:0.1', 'Paner les escalopes et les dorer.@8 / Cuire les spaghetti et la sauce tomate.@10 / Servir ensemble.');
  M('Boulettes de dinde à la tomate et semoule', 30, 'viande', 'maghrebine', 'turkey semolina canned zucchini:1 onion cumin', 'Hacher la dinde et façonner des boulettes. / Mijoter dans la tomate avec la courgette.@15 / Servir sur la semoule.');
  M('Poulet à la provençale et riz', 30, 'viande', 'française', 'thighs rice zucchini:1 tomato:2 onion herbs', 'Dorer le poulet.@8 / Mijoter avec tomates, courgette et herbes.@18 / Servir avec le riz.');
  M('Steak haché à la provençale et pâtes', 20, 'viande', 'française', 'steak pasta canned onion herbs', 'Cuire les pâtes.@10 / Poêler les steaks et préparer la sauce tomate.@8 / Servir ensemble.');
  M('Porc au caramel et riz', 25, 'viande', 'asiatique', 'pork rice carrot:2 broccoli:0.5 sugar:20 soy garlic', 'Caraméliser le sucre et y saisir le porc.@10 / Ajouter sauce soja et légumes.@10 / Servir avec le riz.');
  M('Quiche au poulet et poireaux', 45, 'viande', 'française', 'chicken:300 leek egg:3 cream:15 flour:200 butter:80', 'Préparer la pâte brisée. / Faire revenir poulet et poireaux.@10 / Garnir et cuire.@30');
  M('Gratin de chou-fleur au jambon et pommes de terre', 40, 'viande', 'française', 'ham cauliflower potato:400 milk:30 flour:30 grated', 'Précuire chou-fleur et pommes de terre.@12 / Napper de béchamel avec le jambon et gratiner.@20');
  M('Goulasch de dinde et boulgour', 25, 'viande', 'française', 'turkey bulgur pepper:1 onion paprika cream', 'Cuire le boulgour.@12 / Sauter la dinde avec oignon, poivron et paprika.@10 / Lier à la crème.');
  M('Coquillettes au jambon et petits pois', 15, 'viande', 'française', 'ham pasta peas butter grated', 'Cuire les coquillettes.@9 / Réchauffer petits pois et jambon au beurre.@4 / Mélanger avec le fromage.');
  M('Poulet aux olives et semoule', 20, 'viande', 'maghrebine', 'chicken semolina carrot:2 zucchini:1 lemon cumin olives:40', 'Poêler le poulet au cumin.@8 / Ajouter les légumes, les olives et le citron.@8 / Servir sur la semoule.');
  M('Fondue de poireaux au porc et riz', 20, 'viande', 'française', 'pork rice leek cream', 'Cuire le riz.@12 / Saisir le porc et faire fondre les poireaux.@10 / Lier à la crème.');
  M('Stroganoff de dinde et pâtes', 20, 'viande', 'française', 'turkey pasta mushroom onion paprika', 'Cuire les pâtes.@10 / Sauter dinde, oignon et champignons au paprika.@10 / Servir ensemble.');
  M('Poulet tandoori et riz', 30, 'viande', 'indienne', 'thighs rice cauliflower:0.5 yogurt:2 paprika cumin', 'Mariner le poulet dans le yaourt épicé. / Cuire au four avec le chou-fleur.@20 / Servir avec le riz.');
  M('Riz pilaf au poulet et petits pois', 25, 'viande', 'française', 'chicken rice peas onion broth', 'Faire revenir poulet et oignon.@6 / Nacrer le riz et cuire au bouillon.@15 / Ajouter les petits pois.');
  M('Saucisses grillées et purée maison', 30, 'viande', 'française', 'sausage potato:700 cabbage:300 milk:10', 'Cuire la purée.@18 / Griller les saucisses et faire revenir le chou.@12 / Servir ensemble.');
  M('Côtes de porc aux oignons et riz', 25, 'viande', 'française', 'pork rice greenbeans onion:2', 'Cuire riz et haricots verts.@12 / Poêler les côtes avec les oignons.@12 / Servir ensemble.');
  M('Steak haché aux oignons et riz', 20, 'viande', 'française', 'steak rice peas onion:2', 'Cuire le riz.@12 / Poêler les steaks avec les oignons.@8 / Servir avec les petits pois.');
  M('Poulet aux herbes et pommes de terre vapeur', 30, 'viande', 'française', 'chicken potato greenbeans cream herbs', 'Cuire pommes de terre et haricots verts à la vapeur.@18 / Poêler le poulet et napper de crème aux herbes.@10');

  M('Poulet à la crème et coquillettes', 20, 'viande', 'française', 'chicken pasta peas cream onion', 'Cuire les coquillettes.@9 / Saisir le poulet avec l’oignon et lier à la crème.@10 / Servir avec les petits pois.');
  M('Parmentier express à la poêle', 20, 'viande', 'française', 'beef potato:600 carrot:2 onion milk:10', 'Cuire les pommes de terre en petits dés.@12 / Faire revenir bœuf, oignon et carottes.@8 / Monter et dorer à la poêle.');
  M('Kefta de bœuf et semoule', 20, 'viande', 'maghrebine', 'beef semolina zucchini:1 canned:200 onion cumin', 'Façonner les keftas au cumin et les griller.@10 / Préparer la sauce tomate-courgette.@8 / Servir sur la semoule.');
  M('Yakitori de poulet et riz', 20, 'viande', 'asiatique', 'chicken rice broccoli:0.7 soy sugar:15 ginger', 'Cuire le riz et le brocoli.@12 / Laquer les brochettes de poulet.@10 / Servir ensemble.');
  M('Salade de riz au jambon', 20, 'viande', 'française', 'ham rice corn tomato:2 cucumber:0.5 mustard', 'Cuire le riz.@12 / Mélanger avec jambon, maïs et crudités. / Assaisonner à la vinaigrette.');
  M('Escalope de dinde panée et purée', 20, 'viande', 'française', 'turkey potato:700 peas egg:1 flour:40 bread:0.1 milk:10', 'Cuire les pommes de terre en dés et les écraser.@15 / Paner et dorer les escalopes.@8 / Servir avec les petits pois.');
  M('Porc sauté à l’ananas et riz', 20, 'viande', 'asiatique', 'pork rice pepper:1 pineapple:0.25 soy onion', 'Cuire le riz.@12 / Sauter le porc avec poivron et ananas.@10 / Assaisonner à la sauce soja.');
  M('Riz pilaf aux lardons', 20, 'viande', 'française', 'bacon rice peas onion', 'Faire revenir lardons et oignon.@4 / Nacrer le riz et cuire.@12 / Ajouter les petits pois.');
  M('Saucisses aux pommes et purée', 20, 'viande', 'française', 'sausage potato:700 apple:1 cabbage:300 milk:10', 'Cuire la purée.@15 / Griller les saucisses avec la pomme et le chou.@12 / Servir ensemble.');
  M('Steak haché au poivre et semoule', 15, 'viande', 'française', 'steak semolina greenbeans cream:5', 'Gonfler la semoule et cuire les haricots verts.@10 / Poêler les steaks et déglacer à la crème.@8');
  M('Canard laqué et nouilles', 20, 'viande', 'asiatique', 'duck noodles cabbage:300 carrot:2 soy honey', 'Cuire les nouilles.@6 / Laquer le canard et sauter les légumes.@10 / Mélanger.');
  M('Escalope de veau à la crème et riz', 20, 'viande', 'française', 'veal rice mushroom:250 cream', 'Cuire le riz.@12 / Saisir le veau et les champignons, lier à la crème.@10');
  M('Brochettes d’agneau et semoule', 20, 'viande', 'maghrebine', 'lamb semolina zucchini:1 onion cumin', 'Saisir l’agneau en fines lamelles au cumin.@8 / Ajouter la courgette.@8 / Servir sur la semoule.');
  M('Carbonara de dinde', 20, 'viande', 'italienne', 'turkey pasta egg:3 peas parmesan', 'Cuire les pâtes.@10 / Saisir la dinde avec les petits pois.@8 / Lier avec œufs et parmesan.');
  M('Cocotte de poulet aux carottes et pommes de terre', 35, 'viande', 'française', 'thighs potato carrot onion thyme broth', 'Dorer le poulet.@8 / Mijoter en cocotte avec pommes de terre et carottes.@25');
  M('Bœuf stroganoff et riz', 25, 'viande', 'française', 'beef rice mushroom onion paprika cream', 'Cuire le riz.@12 / Saisir bœuf, oignon et champignons au paprika.@10 / Lier à la crème.');
  M('Paupiettes de jambon aux épinards et riz', 25, 'viande', 'française', 'ham spinach rice cream grated', 'Cuire le riz.@12 / Rouler les épinards dans le jambon, napper de crème et gratiner.@12');
  M('Sauté de veau Marengo et pâtes', 35, 'viande', 'française', 'veal pasta canned mushroom:200 onion', 'Dorer le veau.@6 / Mijoter avec tomate et champignons.@25 / Servir avec les pâtes.');
  M('Poulet coco-citron et riz', 25, 'viande', 'asiatique', 'chicken rice zucchini:1 coconut lemon ginger', 'Cuire le riz.@12 / Mijoter poulet et courgette au lait de coco.@12 / Finir au citron.');
  M('Gratin de riz au jambon', 30, 'viande', 'française', 'ham rice canned:200 zucchini:1 grated cream', 'Cuire le riz.@12 / Mélanger avec jambon, légumes et crème. / Gratiner.@12');
  M('Boulettes de porc à la tomate et riz', 25, 'viande', 'française', 'pork rice canned carrot:2 onion', 'Hacher le porc et façonner des boulettes. / Mijoter dans la tomate avec les carottes.@15 / Servir avec le riz.');
  M('Curry de dinde et semoule', 20, 'viande', 'indienne', 'turkey semolina carrot:2 peas:150 onion curry', 'Faire revenir dinde, oignon et curry.@8 / Ajouter les légumes.@8 / Servir sur la semoule.');
  M('Bœuf aux oignons et riz', 20, 'viande', 'asiatique', 'beef rice onion:3 carrot:2 soy', 'Cuire le riz.@12 / Sauter bœuf, oignons et carottes.@10 / Assaisonner à la sauce soja.');
  M('Poulet au paprika et pommes de terre', 30, 'viande', 'française', 'thighs potato pepper:1 onion paprika', 'Dorer le poulet au paprika.@8 / Mijoter avec pommes de terre et poivron.@20');

  M('Jambon sauce crème et riz', 20, 'viande', 'française', 'ham rice peas cream:8', 'Cuire le riz.@12 / Réchauffer jambon et petits pois à la crème.@6');
  M('Gratin savoyard aux lardons', 30, 'viande', 'française', 'bacon potato:600 cabbage:250 onion milk:15 grated:40', 'Précuire les pommes de terre.@12 / Monter avec lardons, chou et lait et gratiner.@15');
  M('Penne aux lardons et courgettes', 20, 'viande', 'française', 'bacon pasta zucchini:1 onion', 'Cuire les pâtes.@10 / Faire revenir lardons, oignon et courgette.@8');
  M('Fricassée de poulet et semoule', 30, 'viande', 'française', 'thighs semolina carrot onion thyme', 'Dorer le poulet.@8 / Mijoter avec les carottes.@20 / Servir sur la semoule.');
  M('Riz à l’espagnole au jambon', 20, 'viande', 'française', 'ham rice canned onion', 'Cuire le riz.@12 / Préparer la sauce tomate au jambon.@8');
  M('Omelette au jambon et pommes de terre sautées', 20, 'viande', 'française', 'ham egg:4 potato:500 lettuce', 'Faire sauter les pommes de terre.@12 / Cuire l’omelette au jambon.@6');
  M('Penne à la saucisse et tomate', 20, 'viande', 'italienne', 'sausage:3 pasta canned onion', 'Cuire les pâtes.@10 / Mijoter les saucisses dans la tomate.@12');
  M('Ragoût de porc à la tomate et pâtes', 20, 'viande', 'française', 'pork:3 pasta canned onion', 'Cuire les pâtes.@10 / Saisir le porc et mijoter dans la tomate.@10');
  M('Dinde à la provençale et riz', 20, 'viande', 'française', 'turkey rice canned onion herbs', 'Cuire le riz.@12 / Mijoter la dinde dans la tomate.@10');
  M('Poulet yassa et riz', 25, 'viande', 'française', 'chicken rice onion:3 carrot:2 lemon mustard', 'Cuire le riz.@12 / Mijoter poulet, oignons et carottes au citron et à la moutarde.@15');
  M('Courgettes farcies au bœuf et riz', 30, 'viande', 'française', 'beef rice zucchini onion herbs', 'Farcir les courgettes de bœuf haché. / Enfourner.@20 / Servir avec le riz.');

  // Fish
  M('Cabillaud en papillote et riz', 25, 'poisson', 'française', 'cod rice zucchini:1 leek:1 lemon', 'Enfermer le cabillaud avec les légumes et le citron. / Enfourner.@15 / Servir avec le riz.');
  M('Brandade de cabillaud et salade verte', 35, 'poisson', 'française', 'cod potato:600 milk:10 garlic lettuce', 'Cuire pommes de terre et cabillaud.@15 / Écraser ensemble avec lait et ail. / Gratiner et servir avec la salade.@10');
  M('Gratin de poisson aux poireaux et pommes de terre', 35, 'poisson', 'française', 'hake leek potato:500 milk:25 flour:25 grated', 'Faire fondre les poireaux.@10 / Monter avec poisson, pommes de terre et béchamel. / Gratiner.@15');
  M('Parmentier de poisson', 35, 'poisson', 'française', 'hake potato:800 spinach onion milk:10', 'Cuire les pommes de terre et les écraser.@18 / Faire revenir poisson, oignon et épinards.@8 / Monter et gratiner.@10');
  M('Saumon au four et pommes de terre', 30, 'poisson', 'française', 'salmon potato greenbeans lemon', 'Cuire pommes de terre et haricots verts.@18 / Enfourner le saumon au citron.@12 / Servir ensemble.');
  M('Pâtes au saumon et épinards', 20, 'poisson', 'italienne', 'salmon:3 pasta spinach cream', 'Cuire les pâtes.@10 / Poêler le saumon, ajouter épinards et crème.@8 / Mélanger aux pâtes.');
  M('Risotto aux crevettes', 30, 'poisson', 'italienne', 'shrimp rice zucchini:1 peas:150 onion broth', 'Faire revenir l’oignon et nacrer le riz.@5 / Ajouter le bouillon peu à peu.@18 / Incorporer crevettes et légumes.@5');
  M('Curry de poisson et riz', 25, 'poisson', 'indienne', 'hake rice spinach canned:200 coconut onion curry', 'Faire revenir oignon et curry.@4 / Ajouter tomate et lait de coco.@8 / Pocher le poisson avec les épinards.@8');
  M('Colin à la provençale et riz', 25, 'poisson', 'française', 'hake rice canned zucchini:1 onion garlic herbs', 'Préparer la sauce tomate aux herbes.@10 / Pocher le colin.@8 / Servir avec le riz.');
  M('Truite meunière et pommes de terre', 25, 'poisson', 'française', 'trout potato greenbeans butter lemon', 'Cuire pommes de terre et haricots verts.@18 / Poêler la truite au beurre.@8 / Arroser de citron.');
  M('Pâtes au thon à la tomate', 20, 'poisson', 'italienne', 'tuna pasta canned zucchini:1 garlic', 'Cuire les pâtes.@10 / Préparer la sauce tomate aux courgettes.@8 / Ajouter le thon et mélanger.');
  M('Salade de riz au thon', 20, 'poisson', 'française', 'tuna rice corn tomato:2 pepper:0.5 mustard', 'Cuire le riz.@12 / Mélanger avec thon, maïs, tomates et poivron. / Assaisonner à la vinaigrette.');
  M('Gratin de pâtes au thon', 30, 'poisson', 'française', 'tuna pasta peas milk:25 flour:25 grated', 'Précuire les pâtes.@8 / Mélanger avec thon, petits pois et béchamel. / Gratiner.@15');
  M('Colin pané maison et purée', 25, 'poisson', 'française', 'hake potato:700 carrot egg:1 flour:40 bread:0.1', 'Cuire pommes de terre et carottes.@18 / Paner et dorer le colin.@8 / Servir avec la purée.');
  M('Maquereaux à la moutarde et pommes de terre', 20, 'poisson', 'française', 'mackerel potato lettuce tomato:2 mustard:6', 'Cuire les pommes de terre.@15 / Servir avec les maquereaux à la moutarde et la salade.');
  M('Sardines grillées et pommes de terre', 20, 'poisson', 'française', 'sardine potato tomato:2 lettuce lemon', 'Cuire les pommes de terre.@15 / Réchauffer les sardines. / Servir avec tomates et salade.');
  M('Nouilles sautées aux crevettes', 20, 'poisson', 'asiatique', 'shrimp noodles broccoli:0.5 carrot:2 garlic ginger soy', 'Cuire les nouilles.@6 / Sauter légumes, ail et gingembre.@6 / Ajouter crevettes et sauce soja.@4');
  M('Quiche au saumon et épinards', 45, 'poisson', 'française', 'salmon:3 spinach egg:3 cream:15 flour:200 butter:80', 'Préparer la pâte. / Garnir de saumon, épinards et appareil. / Cuire au four.@30');
  M('Cabillaud à la chermoula et semoule', 20, 'poisson', 'maghrebine', 'cod semolina canned zucchini:1 onion cumin', 'Préparer la sauce tomate au cumin.@8 / Pocher le cabillaud.@8 / Servir sur la semoule.');
  M('Poisson au four et pommes de terre rôties', 35, 'poisson', 'française', 'hake potato zucchini:1 pepper:1 onion herbs', 'Rôtir les légumes.@20 / Ajouter le poisson et poursuivre.@12 / Servir aussitôt.');
  M('Riz pilaf au thon', 20, 'poisson', 'française', 'tuna rice peas carrot:2 onion', 'Faire revenir l’oignon et nacrer le riz.@4 / Cuire avec les carottes.@12 / Ajouter petits pois et thon.');
  M('Taboulé au thon', 15, 'poisson', 'maghrebine', 'tuna semolina tomato:2 cucumber:0.5 lemon parsley', 'Gonfler la semoule.@5 / Mélanger avec thon, crudités, citron et persil.');
  M('Colin au beurre citronné et riz', 20, 'poisson', 'française', 'hake rice greenbeans butter lemon', 'Cuire riz et haricots verts.@12 / Poêler le colin.@8 / Napper de beurre citronné.');
  M('Saumon teriyaki et riz', 20, 'poisson', 'asiatique', 'salmon rice broccoli soy honey ginger', 'Cuire le riz et le brocoli.@12 / Laquer le saumon sauce soja-miel.@8 / Servir ensemble.');
  M('Spaghetti aux sardines', 15, 'poisson', 'italienne', 'sardine pasta canned garlic parsley', 'Cuire les pâtes.@10 / Préparer la sauce tomate à l’ail.@8 / Ajouter les sardines.');

  M('Cabillaud au four et purée maison', 20, 'poisson', 'française', 'cod potato:700 spinach milk:10 lemon', 'Cuire la purée.@15 / Enfourner le cabillaud au citron.@12 / Servir avec les épinards.');
  M('Saumon poêlé et semoule', 15, 'poisson', 'française', 'salmon semolina zucchini:1 lemon', 'Gonfler la semoule.@5 / Poêler saumon et courgette.@10 / Arroser de citron.');
  M('Colin meunière et coquillettes', 20, 'poisson', 'française', 'hake pasta peas butter lemon', 'Cuire les pâtes.@10 / Poêler le colin au beurre.@8 / Servir avec les petits pois.');
  M('Crevettes à l’ail et pâtes', 15, 'poisson', 'italienne', 'shrimp pasta zucchini:1 garlic parsley', 'Cuire les pâtes.@10 / Sauter crevettes et courgette à l’ail.@6 / Mélanger.');
  M('Salade piémontaise au thon', 20, 'poisson', 'française', 'tuna potato greenbeans:250 tomato:2 mustard', 'Cuire pommes de terre et haricots verts.@15 / Mélanger avec thon, tomates et vinaigrette.');
  M('Curry de crevettes et riz', 20, 'poisson', 'indienne', 'shrimp rice peas coconut onion curry', 'Cuire le riz.@12 / Mijoter crevettes et petits pois au curry et lait de coco.@10');
  M('Maquereaux à la tomate et semoule', 15, 'poisson', 'française', 'mackerel semolina canned onion', 'Gonfler la semoule.@5 / Réchauffer les maquereaux dans la tomate.@8');
  M('Sardines à la tomate et riz', 20, 'poisson', 'française', 'sardine rice canned onion garlic', 'Cuire le riz.@12 / Préparer la sauce tomate et y ajouter les sardines.@8');
  M('Truite au four et riz', 20, 'poisson', 'française', 'trout rice carrot lemon', 'Cuire riz et carottes.@12 / Enfourner la truite au citron.@12');
  M('Tagliatelles au cabillaud et poireaux', 20, 'poisson', 'française', 'cod pasta leek cream', 'Cuire les pâtes.@10 / Faire fondre les poireaux, ajouter cabillaud et crème.@10');

  M('Spaghetti aux maquereaux', 15, 'poisson', 'française', 'mackerel pasta canned garlic', 'Cuire les pâtes.@10 / Réchauffer les maquereaux dans la tomate.@6');
  M('Sardines à la marocaine et semoule', 15, 'poisson', 'maghrebine', 'sardine semolina carrot:2 lemon cumin', 'Gonfler la semoule.@5 / Faire revenir les carottes au cumin.@8 / Servir avec les sardines.');
  M('Thon à la basquaise et pommes de terre', 20, 'poisson', 'française', 'tuna potato canned pepper:0.5 onion', 'Cuire les pommes de terre.@15 / Préparer la sauce basquaise au thon.@8');
  M('Colin à la vapeur et riz', 20, 'poisson', 'française', 'hake rice carrot lemon', 'Cuire riz et carottes.@12 / Poêler le colin.@8');
  M('Maquereaux grillés au citron et riz', 20, 'poisson', 'française', 'mackerel rice peas lemon', 'Cuire le riz.@12 / Servir avec maquereaux, petits pois et citron.');
  M('Pasta con le sarde', 15, 'poisson', 'italienne', 'sardine pasta zucchini:1 garlic', 'Cuire les pâtes.@10 / Poêler la courgette et ajouter les sardines.@6');

  // Egg
  M('Tortilla espagnole et salade', 30, 'oeuf', 'méditerranéenne', 'egg potato onion lettuce tomato:2', 'Faire fondre pommes de terre et oignon.@15 / Verser les œufs battus et cuire des deux côtés.@10 / Servir avec la salade.');
  M('Chakchouka et pain de campagne', 25, 'oeuf', 'maghrebine', 'egg canned pepper:1 onion bread cumin', 'Faire revenir oignon et poivron.@6 / Ajouter tomate et cumin.@10 / Casser les œufs et couvrir.@6');
  M('Frittata aux légumes et pommes de terre', 25, 'oeuf', 'italienne', 'egg potato:500 zucchini:1 pepper:1 onion', 'Faire revenir les légumes.@12 / Verser les œufs et cuire à feu doux.@10 / Servir en parts.');
  M('Œufs mimosa et pommes de terre', 20, 'oeuf', 'française', 'egg potato greenbeans mustard', 'Cuire œufs, pommes de terre et haricots verts.@15 / Garnir les œufs mimosa et servir.');
  M('Galette de sarrasin œuf-fromage', 30, 'oeuf', 'française', 'buckwheat:200 egg:4 mushroom grated', 'Préparer la pâte de sarrasin. / Cuire les galettes.@12 / Garnir d’œuf, champignons et fromage.');
  M('Riz cantonais végétarien', 20, 'oeuf', 'asiatique', 'egg:5 rice peas carrot:2 onion soy', 'Cuire le riz.@12 / Sauter les légumes.@6 / Ajouter œufs, riz et sauce soja.');
  M('Quiche aux poireaux', 45, 'oeuf', 'française', 'leek egg:4 cream:15 flour:200 butter:80 grated', 'Préparer la pâte. / Faire fondre les poireaux.@10 / Garnir et cuire.@30');
  M('Omelette aux courgettes et pommes de terre', 20, 'oeuf', 'française', 'egg zucchini potato:500 onion', 'Faire sauter pommes de terre et courgettes.@12 / Verser les œufs et cuire.@6');
  M('Œufs à la florentine et riz', 20, 'oeuf', 'française', 'egg spinach rice milk:20 flour:20 grated', 'Cuire le riz.@12 / Faire tomber les épinards et napper de béchamel. / Ajouter les œufs durs et gratiner.@5');
  M('Clafoutis salé aux tomates et chèvre', 40, 'oeuf', 'française', 'tomato:4 goat egg:4 milk:20 flour:100', 'Mélanger œufs, lait et farine. / Garnir de tomates et chèvre. / Cuire au four.@30');
  M('Gratin de macaronis aux œufs', 30, 'oeuf', 'française', 'egg:5 pasta spinach milk:25 flour:25 grated', 'Précuire pâtes et œufs.@10 / Mélanger avec épinards et béchamel. / Gratiner.@15');

  M('Œufs pochés à la tomate et pâtes', 20, 'oeuf', 'française', 'egg pasta canned onion', 'Cuire les pâtes.@10 / Pocher les œufs dans la sauce tomate.@10');
  M('Pad thaï aux œufs', 15, 'oeuf', 'asiatique', 'egg:5 noodles carrot:2 cabbage:200 soy', 'Cuire les nouilles.@6 / Sauter légumes et œufs.@6 / Mélanger avec la sauce soja.');
  M('Pipérade aux œufs et semoule', 20, 'oeuf', 'méditerranéenne', 'egg semolina pepper:1 onion tomato:2', 'Faire revenir les légumes.@8 / Cuire l’omelette.@8 / Servir avec la semoule.');
  M('Œufs durs à la béchamel et pommes de terre', 20, 'oeuf', 'française', 'egg potato greenbeans milk:20 flour:20', 'Cuire œufs, pommes de terre et haricots verts.@15 / Napper les œufs de béchamel.');
  M('Risotto printanier aux œufs', 30, 'oeuf', 'italienne', 'egg:5 rice peas zucchini:1 onion broth parmesan', 'Faire revenir l’oignon et nacrer le riz.@5 / Ajouter le bouillon peu à peu.@18 / Servir avec les œufs.');
  M('Taboulé aux œufs durs', 15, 'oeuf', 'maghrebine', 'egg:5 semolina tomato:2 cucumber:0.5 lemon parsley', 'Cuire les œufs durs.@10 / Mélanger à la semoule et aux crudités.');
  M('Gratin de pommes de terre aux œufs', 30, 'oeuf', 'française', 'egg:5 potato spinach milk:20 grated', 'Précuire pommes de terre et œufs.@12 / Monter avec épinards et lait, puis gratiner.@15');

  // Legumes
  M('Couscous de légumes aux pois chiches', 35, 'legumineuse', 'maghrebine', 'chickpeas semolina carrot zucchini turnip:200 onion cumin broth', 'Faire revenir l’oignon et le cumin.@4 / Mijoter légumes et pois chiches.@25 / Servir sur la semoule.');
  M('Minestrone aux haricots blancs', 30, 'legumineuse', 'italienne', 'whitebeans pasta:200 carrot:2 zucchini:1 canned onion broth', 'Faire revenir l’oignon.@4 / Mijoter légumes et haricots.@15 / Ajouter les pâtes.@10');
  M('Gratin de lentilles et pommes de terre', 40, 'legumineuse', 'française', 'lentils potato:500 carrot:2 onion canned:200 grated', 'Cuire lentilles et pommes de terre.@20 / Mélanger avec carottes et tomate. / Gratiner.@15');
  M('Falafels maison et taboulé', 30, 'legumineuse', 'maghrebine', 'chickpeas semolina tomato:2 cucumber:0.5 onion cumin parsley lemon', 'Mixer pois chiches, oignon et épices, former des boulettes. / Les dorer.@10 / Servir avec le taboulé.');
  M('Soupe de pois cassés et pain de campagne', 40, 'legumineuse', 'française', 'splitpeas carrot:2 leek:1 onion bread thyme', 'Faire revenir l’oignon.@4 / Cuire pois cassés et légumes.@30 / Mixer et servir avec le pain.');
  M('Cassoulet végétarien aux pommes de terre', 40, 'legumineuse', 'française', 'whitebeans potato:400 carrot:2 canned onion garlic thyme', 'Faire revenir oignon et ail.@4 / Mijoter haricots blancs, légumes et tomate.@30 / Servir bien chaud.');
  M('Pâtes à la bolognaise de lentilles', 30, 'legumineuse', 'italienne', 'lentils pasta:250 canned carrot:2 onion garlic', 'Cuire les lentilles.@20 / Préparer la sauce tomate.@10 / Mélanger aux pâtes.');
  M('Galettes de lentilles aux pommes de terre', 30, 'legumineuse', 'healthy', 'coral egg:2 potato:400 carrot onion lemon', 'Cuire lentilles et pommes de terre.@15 / Former des galettes et dorer.@8 / Servir avec les carottes râpées.');
  M('Tajine de légumes aux pois chiches et semoule', 35, 'legumineuse', 'maghrebine', 'chickpeas semolina squash carrot:2 onion cumin cinnamon', 'Faire revenir l’oignon aux épices.@4 / Mijoter légumes et pois chiches.@25 / Servir sur la semoule.');
  M('Aloo gobi aux pois chiches et riz', 25, 'legumineuse', 'indienne', 'chickpeas rice:200 potato:300 cauliflower:0.7 canned:200 onion curry', 'Cuire le riz.@12 / Mijoter chou-fleur, pommes de terre, pois chiches et tomate au curry.@15 / Servir ensemble.');
  M('Haricots blancs à la provençale et riz', 20, 'legumineuse', 'française', 'whitebeans rice canned onion garlic herbs', 'Cuire le riz.@12 / Mijoter haricots blancs et tomate.@12 / Servir ensemble.');
  M('Taboulé libanais aux pois chiches', 15, 'legumineuse', 'maghrebine', 'chickpeas bulgur tomato:2 cucumber:0.5 lemon parsley', 'Cuire le boulgour.@12 / Mélanger avec pois chiches, crudités, citron et persil.');
  M('Mujaddara de lentilles et riz', 30, 'legumineuse', 'française', 'lentils:200 rice:200 carrot:2 onion cumin', 'Cuire les lentilles.@20 / Préparer le riz pilaf avec oignon et carottes.@15 / Mélanger.');
  M('Couscous minute aux pois chiches', 20, 'legumineuse', 'maghrebine', 'chickpeas semolina zucchini:1 carrot:2 lemon cumin', 'Faire revenir pois chiches et légumes au cumin.@10 / Arroser de citron et servir sur la semoule.');
  M('Risotto aux lentilles corail', 25, 'legumineuse', 'italienne', 'coral:200 rice:200 mushroom onion broth', 'Faire revenir oignon et champignons.@5 / Cuire riz et lentilles corail au bouillon.@18');
  M('Chili sin carne aux pommes de terre', 25, 'legumineuse', 'mexicane', 'redbeans potato canned pepper:1 onion cumin', 'Cuire les pommes de terre.@15 / Mijoter haricots, poivron et tomate.@15');
  M('Khichdi de lentilles et riz', 20, 'legumineuse', 'française', 'coral rice:200 carrot:2 onion cumin', 'Faire revenir oignon et carottes.@4 / Cuire lentilles et riz.@15');
  M('Pâtes à la provençale aux pois chiches', 20, 'legumineuse', 'française', 'chickpeas pasta canned onion herbs', 'Cuire les pâtes.@10 / Mijoter pois chiches et tomate aux herbes.@10');
  M('Gratin de haricots blancs et pommes de terre', 30, 'legumineuse', 'française', 'whitebeans potato:500 canned onion garlic', 'Précuire les pommes de terre.@12 / Monter avec haricots et tomate et gratiner.@15');
  M('Wok de pois chiches aux nouilles', 15, 'legumineuse', 'asiatique', 'chickpeas noodles broccoli:0.7 carrot:2 soy ginger', 'Cuire les nouilles.@6 / Sauter pois chiches et légumes.@8 / Mélanger.');
  M('Pilaf de boulgour aux haricots rouges', 20, 'legumineuse', 'française', 'redbeans bulgur zucchini:1 onion cumin', 'Faire revenir oignon et courgette.@5 / Cuire le boulgour avec les haricots.@12');
  M('Polenta aux lentilles', 30, 'legumineuse', 'italienne', 'lentils polenta canned onion', 'Cuire les lentilles.@20 / Préparer la polenta et la sauce tomate.@8');
  M('Salade de quinoa aux pois chiches', 20, 'legumineuse', 'healthy', 'chickpeas quinoa zucchini:1 carrot:2 lemon', 'Cuire le quinoa.@15 / Faire revenir les légumes.@8 / Mélanger avec les pois chiches.');
  M('Curry de haricots blancs et riz', 20, 'legumineuse', 'indienne', 'whitebeans rice spinach coconut onion curry', 'Cuire le riz.@12 / Mijoter haricots et épinards au curry.@10');
  M('Ragoût de lentilles aux pommes de terre', 30, 'legumineuse', 'française', 'lentils potato:500 carrot onion thyme', 'Faire revenir l’oignon.@4 / Mijoter lentilles, pommes de terre et carottes.@25');
  M('Penne mexicaines aux haricots rouges', 20, 'legumineuse', 'italienne', 'redbeans pasta canned pepper:1 cumin', 'Cuire les penne.@10 / Mijoter haricots, poivron et tomate au cumin.@10');
  M('Couscous aux lentilles corail', 20, 'legumineuse', 'maghrebine', 'coral semolina carrot:2 zucchini:1 onion cumin', 'Mijoter lentilles corail et légumes au cumin.@15 / Servir sur la semoule.');
  M('Falafels maison et riz pilaf', 20, 'legumineuse', 'healthy', 'chickpeas rice carrot onion cumin flour:30', 'Cuire le riz.@12 / Former des galettes de pois chiches et dorer.@8 / Servir avec les carottes.');
  M('Pasta e fagioli', 20, 'legumineuse', 'italienne', 'whitebeans pasta canned spinach garlic', 'Cuire les pâtes.@10 / Mijoter haricots, tomate et épinards.@10');
  M('Purée de pois cassés et pommes de terre', 35, 'legumineuse', 'française', 'splitpeas potato:400 carrot onion thyme', 'Faire revenir l’oignon.@4 / Mijoter pois cassés et légumes.@30');
  M('Riz mexicain aux haricots rouges', 20, 'legumineuse', 'mexicane', 'redbeans rice pepper:1 corn onion cumin', 'Cuire le riz.@12 / Sauter haricots et légumes au cumin.@8');
  M('Tajine de haricots blancs et semoule', 20, 'legumineuse', 'maghrebine', 'whitebeans semolina zucchini:1 carrot:2 cumin', 'Faire revenir légumes et haricots au cumin.@12 / Servir sur la semoule.');
  M('Pilaf de boulgour aux lentilles corail', 20, 'legumineuse', 'healthy', 'coral bulgur spinach onion cumin', 'Faire revenir l’oignon.@4 / Cuire boulgour et lentilles.@12 / Ajouter les épinards.');
  alt = true;
  M('Poulet rôti au quinoa', 25, 'viande', 'healthy', 'chicken quinoa zucchini:1 carrot:2 herbs', 'Cuire le quinoa.@15 / Rôtir le poulet avec les légumes.@15');
  M('Polenta à la bolognaise', 20, 'viande', 'italienne', 'beef polenta canned onion', 'Cuire la polenta.@8 / Mijoter le bœuf dans la tomate.@10');
  M('Fricassée de dinde et quinoa', 20, 'viande', 'healthy', 'turkey quinoa mushroom onion', 'Cuire le quinoa.@15 / Sauter dinde et champignons.@10');
  M('Polenta gratinée au jambon', 25, 'viande', 'italienne', 'ham polenta spinach grated', 'Cuire la polenta.@8 / Garnir de jambon et d’épinards et gratiner.@12');
  M('Sauté de porc au paprika et quinoa', 20, 'viande', 'healthy', 'pork quinoa carrot:2 onion paprika', 'Cuire le quinoa.@15 / Sauter porc et carottes au paprika.@10');
  M('Colin meunière et polenta', 20, 'poisson', 'italienne', 'hake polenta zucchini:1 lemon', 'Cuire la polenta.@8 / Poêler colin et courgette.@8');
  M('Salade de quinoa au thon', 20, 'poisson', 'healthy', 'tuna quinoa tomato:2 cucumber:0.5 lemon', 'Cuire le quinoa.@15 / Mélanger avec thon et crudités.');
  M('Galette de sarrasin aux sardines', 20, 'poisson', 'française', 'sardine buckwheat:200 tomato:2 lettuce', 'Cuire les galettes.@12 / Garnir de sardines et tomates.');
  M('Cabillaud au citron et quinoa', 20, 'poisson', 'healthy', 'cod quinoa peas carrot:2 lemon', 'Cuire le quinoa.@15 / Poêler cabillaud et légumes.@8');
  M('Polenta aux maquereaux', 15, 'poisson', 'italienne', 'mackerel polenta canned', 'Cuire la polenta.@8 / Réchauffer les maquereaux dans la tomate.@6');
  M('Polenta aux œufs brouillés', 15, 'oeuf', 'italienne', 'egg polenta spinach', 'Cuire la polenta.@8 / Brouiller les œufs avec les épinards.@5');
  M('Salade de quinoa aux œufs', 20, 'oeuf', 'healthy', 'egg quinoa tomato:2 cucumber:0.5 lemon', 'Cuire quinoa et œufs.@15 / Mélanger avec les crudités.');
  M('Polenta à la provençale aux pois chiches', 20, 'legumineuse', 'italienne', 'chickpeas polenta canned onion', 'Cuire la polenta.@8 / Mijoter pois chiches et tomate.@10');
  M('Pilaf de quinoa aux lentilles corail', 20, 'legumineuse', 'healthy', 'coral quinoa carrot:2 onion cumin', 'Cuire quinoa et lentilles.@15 / Ajouter les carottes.');
  M('Galette de sarrasin aux lentilles', 30, 'legumineuse', 'française', 'lentils buckwheat:200 mushroom onion', 'Cuire les lentilles.@20 / Cuire les galettes et garnir.@10');
  M('Pilaf de boulgour au poulet', 20, 'viande', 'healthy', 'chicken bulgur zucchini:1 onion', 'Cuire le boulgour.@12 / Sauter poulet et courgette.@10');
  M('Boulgour à la bolognaise', 20, 'viande', 'française', 'beef bulgur canned onion', 'Cuire le boulgour.@12 / Mijoter le bœuf dans la tomate.@10');
  M('Colin poêlé et boulgour', 20, 'poisson', 'française', 'hake bulgur peas lemon', 'Cuire le boulgour.@12 / Poêler le colin.@8');
  M('Taboulé de boulgour au thon', 20, 'poisson', 'healthy', 'tuna bulgur zucchini:1 tomato:2', 'Cuire le boulgour.@12 / Mélanger avec thon et légumes.');
  M('Boulgour pilaf aux sardines', 15, 'poisson', 'française', 'sardine bulgur carrot:2 lemon', 'Cuire le boulgour.@12 / Servir avec sardines et carottes.');
  M('Omelette aux courgettes et boulgour', 20, 'oeuf', 'française', 'egg bulgur zucchini:1 onion', 'Cuire le boulgour.@12 / Préparer l’omelette.@8');
  M('Boulgour façon risotto au jambon', 15, 'viande', 'française', 'ham bulgur peas onion', 'Cuire le boulgour.@12 / Ajouter jambon et petits pois.');
  M('Pad thaï au tofu', 20, 'legumineuse', 'asiatique', 'tofu noodles carrot:2 cabbage:200 garlic ginger soy lemon', 'Cuire les nouilles.@6 / Dorer le tofu.@6 / Sauter les légumes et ajouter la sauce soja.@6');
  M('Curry de tofu et riz', 25, 'legumineuse', 'indienne', 'tofu rice peas spinach:100 onion curry coconut', 'Cuire le riz.@12 / Faire revenir oignon et curry.@4 / Mijoter tofu et légumes au lait de coco.@10');
  M('Tofu teriyaki et riz', 20, 'legumineuse', 'asiatique', 'tofu rice broccoli:0.7 carrot:2 ginger soy sugar:15', 'Cuire le riz.@12 / Laquer le tofu au soja et au gingembre.@10 / Ajouter les légumes.');
  M('Spaghetti à la bolognaise de tofu', 20, 'legumineuse', 'italienne', 'tofu pasta canned zucchini:1 garlic', 'Cuire les pâtes.@10 / Dorer le tofu émietté et ajouter la tomate.@10 / Mélanger.');

  alt = false;
  const En = (t, min, ing, s, p = 'none') => make({ t, min, p, ing, s, slots: ['lunch', 'dinner'], course: 'entree', v: 1 });
  En('Céleri rémoulade', 10, 'celery mustard lemon oil', 'Râper le céleri. / Mélanger avec moutarde, citron et huile.');
  En('Salade d’endives aux pommes', 8, 'endive:3 apple:1 lemon oil', 'Émincer endives et pomme. / Assaisonner au citron.');
  En('Poireaux vinaigrette', 20, 'leek mustard oil', 'Cuire les poireaux.@15 / Servir tièdes avec la vinaigrette.');
  En('Champignons à la grecque', 20, 'mushroom:250 canned:200 onion coriander', 'Faire revenir l’oignon.@4 / Mijoter champignons et tomate.@15 / Servir froid.');
  En('Velouté de brocoli', 20, 'broccoli onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire brocoli et pomme de terre puis mixer.@15');
  En('Velouté de chou-fleur', 20, 'cauliflower:0.5 onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire chou-fleur et pomme de terre puis mixer.@15');
  En('Soupe poireaux-pommes de terre', 20, 'leek potato:150 oil', 'Couper poireaux et pommes de terre. / Cuire dans l’eau puis mixer.@15');
  En('Avocat vinaigrette', 5, 'avocado lemon oil mustard', 'Couper l’avocat. / Assaisonner de vinaigrette.');
  En('Velouté de courgettes', 20, 'zucchini:1.5 onion potato:150 oil', 'Faire revenir l’oignon.@3 / Cuire courgettes et pomme de terre puis mixer.@15');
  En('Poivrons marinés', 20, 'pepper:2 garlic oil', 'Griller les poivrons.@15 / Mariner avec ail et huile.');
  En('Caviar d’aubergine', 30, 'eggplant garlic lemon cumin oil', 'Rôtir l’aubergine.@25 / Écraser la chair avec ail, citron et cumin.');
  En('Haricots verts vinaigrette', 15, 'greenbeans:250 onion:0.5 mustard oil', 'Cuire les haricots verts.@10 / Assaisonner à la vinaigrette.');
  En('Gaspacho', 10, 'tomato:4 cucumber:0.5 pepper:0.5 garlic oil', 'Mixer tous les légumes. / Servir bien frais.');
  En('Œufs durs mayonnaise maison', 15, 'egg:5 mustard lettuce:0.2 oil', 'Cuire quatre œufs durs.@10 / Monter une mayonnaise avec le dernier jaune, la moutarde et l’huile.', 'oeuf');
  En('Salade de tomates', 5, 'tomato:3 onion:0.5 oil', 'Couper les tomates en rondelles. / Assaisonner d’oignon et d’huile.');
  En('Salade de chou blanc', 10, 'cabbage:250 carrot:1 mustard lemon oil', 'Émincer le chou et râper la carotte. / Assaisonner à la vinaigrette.');
  En('Soupe de carottes au cumin', 20, 'carrot:4 onion cumin oil', 'Faire revenir l’oignon.@3 / Cuire les carottes puis mixer.@15');
  En('Radis au beurre', 5, 'radish butter', 'Laver les radis et servir avec le beurre.');
  En('Salade de maïs', 5, 'corn tomato:1 lemon oil', 'Égoutter le maïs et mélanger avec la tomate et le citron.');
  En('Velouté de petits pois', 15, 'peas onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire petits pois et pomme de terre puis mixer.@10');
  En('Soupe de tomates', 20, 'canned onion garlic basil oil', 'Faire revenir oignon et ail.@4 / Mijoter la tomate puis mixer.@12');
  En('Salade de fenouil', 8, 'fennel lemon oil', 'Émincer le fenouil. / Assaisonner au citron.');
  En('Salade de chou rouge', 10, 'redcabbage:250 apple:1 lemon oil', 'Émincer chou rouge et pomme. / Assaisonner au citron.');
  En('Soupe à l’oignon', 25, 'onion:3 broth thyme butter', 'Faire fondre les oignons.@10 / Ajouter le bouillon et cuire.@12');
  En('Salade de concombre', 5, 'cucumber:0.75 lemon oil', 'Couper le concombre et assaisonner au citron.');
  En('Velouté de champignons', 20, 'mushroom onion potato:100 oil', 'Faire revenir oignon et champignons.@5 / Cuire puis mixer.@12');
  En('Salade piémontaise', 20, 'potato:250 tomato:1 egg:2 mustard oil', 'Cuire pommes de terre et œufs.@15 / Mélanger avec la tomate et la vinaigrette.', 'oeuf');
  En('Soupe de légumes', 25, 'carrot:2 leek:1 potato:100 turnip:100 onion oil', 'Couper les légumes. / Cuire dans l’eau puis mixer.@20');
  En('Tomates cerises au basilic', 5, 'cherry basil oil', 'Couper les tomates et mélanger au basilic.');
  En('Salade de betteraves et pommes', 8, 'beet:250 apple:1 lemon oil', 'Couper betteraves et pomme. / Assaisonner au citron.');
  En('Velouté de navets', 20, 'turnip:300 potato:100 onion oil', 'Faire revenir l’oignon.@3 / Cuire navets et pomme de terre puis mixer.@15');

  En('Carottes glacées', 15, 'carrot:3 sugar:5 oil', 'Cuire les carottes en rondelles et les glacer.@12');
  En('Salade de navets aux herbes', 20, 'turnip:300 parsley mustard oil', 'Cuire les navets.@15 / Assaisonner avec moutarde et persil.');
  En('Soupe au chou', 20, 'cabbage:200 carrot:2 onion oil', 'Faire revenir l’oignon.@3 / Cuire chou et carottes.@15');
  En('Betteraves au cumin', 5, 'beet:250 cumin lemon oil', 'Couper les betteraves et assaisonner au cumin et au citron.');
  En('Courgettes poêlées à l’ail', 12, 'zucchini:1 garlic oil', 'Poêler les courgettes à l’ail.@8');
  En('Jardinière de petits pois et carottes', 12, 'peas:150 carrot:2 oil', 'Cuire carottes et petits pois.@10 / Servir tiède.');
  En('Velouté de carottes et lentilles corail', 20, 'carrot:3 coral:60 onion oil', 'Cuire carottes, lentilles corail et oignon puis mixer.@15', 'legumineuse');
  En('Salade de concombre et maïs', 5, 'corn:100 cucumber:0.5 lemon oil', 'Mélanger maïs et concombre avec le citron.');
  En('Salade verte au maïs', 5, 'lettuce:0.3 corn:80 mustard oil', 'Mélanger salade et maïs avec la vinaigrette.');
  En('Soupe de courgettes et carottes', 20, 'zucchini:1 carrot:2 onion oil', 'Faire revenir l’oignon.@3 / Cuire courgette et carottes puis mixer.@15');

  const Fr = (t, ing) => make({ t, min: 5, p: 'laitier', ing, s: 'Sortir le fromage à l’avance et le servir avec l’accompagnement.', slots: ['lunch', 'dinner'], course: 'fromage', c: /bread|baguette/.test(ing), v: /lettuce|cucumber|cherry|radish|carrot|tomato/.test(ing) });
  Fr('Tomme de Savoie et baguette', 'tomme baguette:0.25');
  Fr('Mimolette et pomme', 'mimolette apple:1');
  Fr('Cantal et pain de campagne', 'cantal bread:0.15');
  Fr('Saint-Nectaire et salade', 'saintnectaire lettuce:0.25 oil');
  Fr('Reblochon et baguette', 'reblochon baguette:0.25');
  Fr('Bleu d’Auvergne et poire', 'bleu pear:1');
  Fr('Roquefort et noix', 'roquefort walnuts:20');
  Fr('Munster au cumin', 'munster cumin bread:0.15');
  Fr('Morbier et baguette', 'morbier baguette:0.25');
  Fr('Emmental et pain de campagne', 'emmental bread:0.15');
  Fr('Brie et baguette', 'brie baguette:0.25');
  Fr('Fromage frais aux herbes', 'fromageblanc chives');
  Fr('Feta aux herbes et concombre', 'feta herbs cucumber:0.5 oil');
  Fr('Mozzarella et tomates cerises', 'mozzarella cherry:150 basil oil');
  Fr('Ricotta aux herbes et radis', 'ricotta chives radish:0.5 oil');
  Fr('Parmesan et poire', 'parmesan:60 pear:1');

  Fr('Tomme de Savoie et poire', 'tomme pear:1');
  Fr('Cantal et pomme', 'cantal apple:1');
  Fr('Reblochon et raisin', 'reblochon grapes:150');
  Fr('Munster et pomme', 'munster apple:1');
  Fr('Morbier et poire', 'morbier pear:1');
  Fr('Emmental et pomme', 'emmental apple:1');
  Fr('Brie et raisin', 'brie grapes:150');
  Fr('Saint-Nectaire et pomme', 'saintnectaire apple:1');
  Fr('Chèvre et pomme', 'goat apple:1');
  Fr('Camembert et poire', 'camembert pear:1');
  Fr('Comté et raisin', 'comte grapes:150');
  Fr('Mimolette et raisin', 'mimolette grapes:150');
  Fr('Emmental et salade', 'emmental lettuce:0.25 oil');
  Fr('Brie et salade', 'brie lettuce:0.25 oil');
  Fr('Camembert et baguette', 'camembert baguette:0.25');
  Fr('Comté et pain de campagne', 'comte bread:0.15');
  Fr('Chèvre et salade', 'goat lettuce:0.25 oil');
  Fr('Feta et tomate', 'feta tomato:1 oil');
  Fr('Mozzarella et salade', 'mozzarella lettuce:0.25 oil');
  Fr('Fromage frais et radis', 'fromageblanc radish:0.5');
  Fr('Ricotta au citron et concombre', 'ricotta lemon cucumber:0.5');
  Fr('Bleu d’Auvergne et noix', 'bleu walnuts:20');
  Fr('Cantal et baguette', 'cantal baguette:0.25');
  Fr('Mimolette et pain de campagne', 'mimolette bread:0.15');
  Fr('Tomme de Savoie et salade', 'tomme lettuce:0.25 oil');
  Fr('Emmental et baguette', 'emmental baguette:0.25');
  Fr('Brie et pain de campagne', 'brie bread:0.15');
  Fr('Feta et salade', 'feta lettuce:0.25 oil');
  Fr('Camembert et pomme', 'camembert apple:1');
  Fr('Chèvre et baguette', 'goat baguette:0.25');

  const De = (t, min, ing, s, p = 'none') => make({ t, min, p, ing, s, slots: ['lunch', 'dinner'], course: 'dessert' });
  De('Salade de fruits frais', 10, 'apple:1 banana:1 orange:1 lemon', 'Couper les fruits et arroser de citron.');
  De('Riz au lait', 25, 'rice:80 milk:50 sugar:25 cinnamon', 'Cuire le riz dans le lait sucré.@20 / Ajouter la cannelle.', 'laitier');
  De('Crème au chocolat', 15, 'milk:40 choco:60 egg:2 sugar:20', 'Chauffer le lait avec le chocolat. / Lier avec les jaunes d’œufs.@8', 'laitier');
  De('Île flottante', 20, 'milk:40 egg:3 sugar:40', 'Pocher les blancs montés.@5 / Préparer la crème anglaise.@8', 'laitier');
  De('Clafoutis aux poires', 35, 'pear:2 egg:2 milk:20 flour:60 sugar:40', 'Mélanger œufs, lait, farine et sucre. / Verser sur les poires et cuire.@30', 'laitier');
  De('Tarte aux pommes', 35, 'apple:3 flour:120 butter:60 sugar:20', 'Préparer la pâte. / Garnir de pommes et cuire.@25');
  De('Crumble aux pommes', 30, 'apple:3 flour:60 butter:40 sugar oats:30', 'Disposer les pommes dans un plat. / Couvrir de crumble et cuire.@25');
  De('Poires au sirop', 20, 'pear:3 sugar cinnamon', 'Pocher les poires dans le sirop.@15');
  De('Compote pomme-poire', 20, 'apple:2 pear:1 sugar:15', 'Couper les fruits. / Mijoter à couvert.@15');
  De('Salade d’oranges à la cannelle', 8, 'orange:3 cinnamon', 'Peler les oranges à vif et saupoudrer de cannelle.');
  De('Fromage blanc aux fruits rouges', 5, 'fromageblanc berries:150 sugar:10', 'Mélanger fromage blanc et fruits rouges.', 'laitier');
  De('Yaourt aux fruits', 5, 'yogurt banana:1 apple:1', 'Mélanger yaourt et fruits.', 'laitier');
  De('Semoule au lait', 12, 'semolina:60 milk:50 sugar:25', 'Cuire la semoule dans le lait sucré.@8', 'laitier');
  De('Flan maison', 35, 'milk:50 egg:3 sugar:50', 'Mélanger lait, œufs et sucre. / Cuire au bain-marie.@30', 'laitier');
  De('Mousse au citron', 10, 'fromageblanc lemon sugar:20', 'Fouetter le fromage blanc avec citron et sucre.', 'laitier');
  De('Bananes caramélisées', 10, 'banana:3 butter sugar:20', 'Poêler les bananes au beurre et au sucre.@8');
  De('Ananas rôti', 15, 'pineapple sugar:15 cinnamon', 'Rôtir l’ananas avec sucre et cannelle.@12');
  De('Salade de kiwis et oranges', 5, 'kiwi:2 orange:2', 'Peler et couper les fruits.');
  De('Fruits rouges au sucre', 3, 'berries sugar:10', 'Servir les fruits rouges légèrement sucrés.');
  De('Raisin et clémentines', 3, 'grapes:200 clementine:2', 'Servir les fruits frais.');
  De('Mangue fraîche', 5, 'mango lemon', 'Couper la mangue et arroser de citron.');
  De('Compote de pommes et bananes', 15, 'apple:2 banana:1 cinnamon', 'Cuire les pommes.@10 / Ajouter la banane et écraser.');
  De('Pommes caramélisées', 12, 'apple:3 sugar:20 cinnamon', 'Poêler les pommes avec sucre et cannelle.@10');
  De('Crème caramel', 35, 'milk:40 egg:3 sugar:60', 'Préparer un caramel. / Verser l’appareil et cuire au bain-marie.@30', 'laitier');
  De('Gâteau de semoule', 30, 'semolina:80 milk:50 egg:2 sugar:40', 'Cuire la semoule dans le lait.@8 / Ajouter les œufs et cuire au four.@20', 'laitier');
  De('Far breton aux pruneaux', 40, 'flour:100 egg:3 milk:40 sugar:50 prunes', 'Mélanger la pâte. / Ajouter les pruneaux et cuire.@35', 'laitier');
  De('Salade de fruits d’hiver', 8, 'orange:1 kiwi:1 clementine:2 pear:1', 'Couper les fruits et mélanger.');
  De('Fromage blanc à la banane', 5, 'fromageblanc banana:1 cinnamon', 'Mélanger fromage blanc et banane.', 'laitier');
  De('Poires au chocolat', 15, 'pear:3 choco:40', 'Pocher les poires.@10 / Napper de chocolat fondu.');
  De('Salade de bananes et kiwis', 5, 'banana:2 kiwi:2', 'Couper les fruits et mélanger.');
  De('Clémentines et pommes', 5, 'clementine:3 apple:1', 'Couper les fruits et mélanger.');
  De('Compote de mangue', 10, 'mango banana:1 lemon', 'Mixer mangue et banane avec le citron.');
  De('Salade d’ananas et orange', 8, 'pineapple orange:1', 'Couper les fruits et mélanger.');
  De('Pommes râpées au citron', 5, 'apple:3 lemon raisins:20', 'Râper les pommes et ajouter citron et raisins secs.');
  alt = true; De('Crumble aux pommes et flocons d’avoine', 30, 'apple:3 oats:80 sugar maple oil', 'Disposer les pommes. / Couvrir d’avoine et cuire.@25');
  alt = true; De('Riz au lait de coco', 25, 'rice:80 coconut:200 oatmilk:30 sugar:20', 'Cuire le riz dans le lait de coco.@20');
  alt = true; De('Mousse au chocolat et tofu', 10, 'tofu:200 cocoa:3 maple:2', 'Mixer tofu, cacao et sirop d’érable. / Réserver au frais.');
  alt = true; De('Yaourt au soja et fruits rouges', 5, 'soyyogurt berries:150', 'Servir le yaourt au soja avec les fruits rouges.');
  alt = true; De('Yaourt au soja et banane', 5, 'soyyogurt banana:1 cinnamon', 'Mélanger yaourt au soja et banane.');
  alt = true; De('Semoule au lait de soja', 15, 'semolina:60 soymilk:40 sugar:25', 'Cuire la semoule dans la boisson de soja.@8');
  alt = true; De('Riz au lait de soja', 25, 'rice:80 soymilk:50 sugar:20 cinnamon', 'Cuire le riz dans la boisson de soja.@20');
  alt = true; De('Pudding de chia à la mangue', 10, 'chia soymilk:30 mango:0.5', 'Mélanger chia et boisson de soja, laisser gonfler et garnir de mangue.');
  alt = true; De('Bananes rôties au sirop d’érable', 10, 'banana:3 maple', 'Poêler les bananes au sirop d’érable.@8');
  alt = false;
  De('Salade de poires et raisins', 5, 'pear:2 grapes:150', 'Couper les poires et mélanger au raisin.');
  De('Poires rôties à la cannelle', 20, 'pear:3 cinnamon sugar:10', 'Rôtir les poires à la cannelle.@18');
  De('Yaourt au cacao', 5, 'yogurt cocoa:1 sugar:15', 'Mélanger yaourt, cacao et sucre.', 'laitier');
  De('Fromage blanc à la pomme', 5, 'fromageblanc apple:1 cinnamon', 'Mélanger fromage blanc et pomme râpée.', 'laitier');

  De('Bananes au four', 15, 'banana:3 cinnamon lemon', 'Enfourner les bananes avec cannelle et citron.@12');
  De('Salade pomme-kiwi', 5, 'apple:2 kiwi:2', 'Couper les fruits et mélanger.');
  De('Salade poire-orange', 5, 'pear:2 orange:1', 'Couper les fruits et mélanger.');
  De('Yaourt à la banane', 5, 'yogurt banana:1', 'Mélanger yaourt et banane.', 'laitier');
  De('Fromage blanc au miel', 3, 'fromageblanc honey', 'Servir le fromage blanc au miel.', 'laitier');
  De('Compote de pommes aux raisins secs', 15, 'apple:3 raisins:20', 'Cuire les pommes avec les raisins secs.@12');
  De('Crème pâtissière au citron', 15, 'milk:40 egg:2 sugar:30 flour:20 lemon', 'Chauffer le lait au citron et lier avec œufs, sucre et farine.@8', 'laitier');
  De('Poires pochées au citron', 15, 'pear:3 lemon sugar:15', 'Pocher les poires au citron.@12');

  const B = (t, min, p, ing, s) => make({ t, min, p, ing, s, slots: ['breakfast'], course: 'plat', c: 1 });
  B('Tartines beurre-confiture', 10, 'laitier', 'bread butter apple:2 sugar:20 lemon milk:50', 'Cuire les pommes râpées en confiture.@8 / Tartiner le pain beurré et servir avec un bol de lait.');
  B('Chocolat chaud et tartines', 8, 'laitier', 'milk:50 cocoa:3 sugar:20 bread butter', 'Chauffer le lait avec le cacao. / Servir avec des tartines beurrées.');
  B('Œufs à la coque et mouillettes', 10, 'oeuf', 'egg:4 bread:0.4 butter:10 orange:2', 'Cuire les œufs à la coque.@3 / Servir avec mouillettes et orange.');
  B('Pancakes maison', 20, 'oeuf', 'flour:150 egg:2 milk:20 sugar:20 maple', 'Mélanger la pâte. / Cuire les pancakes.@12');
  B('Crêpes du matin', 20, 'oeuf', 'flour:150 egg:2 milk:30 sugar:20', 'Préparer la pâte. / Cuire les crêpes.@12');
  B('Fromage blanc, miel et tartines', 5, 'laitier', 'fromageblanc:300 honey bread:0.4', 'Servir le fromage blanc au miel avec des tartines.');
  B('Yaourt aux fruits et flocons d’avoine', 5, 'laitier', 'yogurt:3 banana:1 apple:1 oats:60', 'Mélanger yaourt, fruits et flocons.');
  B('Œufs brouillés et tartines', 10, 'oeuf', 'egg:5 bread:0.4 butter:10', 'Brouiller les œufs au beurre.@4 / Servir avec des tartines.');
  B('Bol de lait et tartines au miel', 5, 'laitier', 'milk:50 bread honey:2', 'Servir le lait chaud avec des tartines au miel.');
  B('Muesli maison', 5, 'laitier', 'oats milk:50 raisins apple:1', 'Mélanger flocons, raisins secs et pomme avec le lait.');
  B('Porridge à la banane', 10, 'laitier', 'oats milk:50 banana:2', 'Cuire les flocons dans le lait.@6 / Ajouter la banane.');
  B('Œufs au plat et pain grillé', 10, 'oeuf', 'egg:4 bread:0.4 butter:10', 'Cuire les œufs au plat.@4 / Servir avec le pain grillé.');
  B('Compote et fromage blanc', 15, 'laitier', 'apple:3 fromageblanc:300 oats:60', 'Cuire la compote.@12 / Servir avec le fromage blanc et les flocons.');
  B('Tartines de fromage frais et orange', 5, 'laitier', 'bread fromageblanc:200 orange:2', 'Tartiner le fromage frais et servir avec l’orange.');
  B('Gaufres maison', 25, 'oeuf', 'flour:150 egg:2 milk:25 sugar:20 butter', 'Préparer la pâte. / Cuire les gaufres.@15');
  B('Smoothie banane-lait et tartines', 5, 'laitier', 'banana:2 milk:50 bread:0.3', 'Mixer banane et lait. / Servir avec des tartines.');
  B('Tartines au chocolat et lait', 5, 'laitier', 'bread choco:40 milk:50', 'Servir le pain avec le chocolat et un bol de lait.');
  B('Tartines de fromage et bol de lait', 5, 'laitier', 'bread emmental:80 milk:50 apple:1', 'Garnir le pain de fromage et servir avec un bol de lait et une pomme.');
  B('Scones maison et confiture', 25, 'oeuf', 'flour:200 egg:1 milk:10 butter:40 sugar:30 yeast apple:2', 'Préparer les scones et cuire.@15 / Servir avec une confiture de pommes.');
  B('Jus d’orange pressé et tartines beurrées', 5, 'laitier', 'orange:4 bread butter yogurt:2', 'Presser les oranges et servir avec tartines beurrées et yaourt.');
  B('Porridge au chocolat', 10, 'laitier', 'oats milk:50 choco:30 banana:1', 'Cuire les flocons dans le lait.@6 / Ajouter chocolat et banane.');
  B('Œufs durs, tartines et fruits', 12, 'oeuf', 'egg:4 bread:0.4 apple:2', 'Cuire les œufs durs.@9 / Servir avec tartines et pommes.');
  B('Fromage blanc et banane', 5, 'laitier', 'fromageblanc:300 banana:2 oats:40', 'Mélanger fromage blanc, banane et flocons.');
  B('Yaourt à la pomme et cannelle', 5, 'laitier', 'yogurt:3 apple:2 cinnamon oats:40', 'Mélanger yaourt, pomme, cannelle et flocons.');
  B('Tartines œuf dur et tomate', 12, 'oeuf', 'bread:0.4 egg:4 tomato:2', 'Cuire les œufs durs.@10 / Garnir le pain d’œuf et de tomate.');
  B('Porridge à la poire', 10, 'laitier', 'oats milk:50 pear:2', 'Cuire les flocons dans le lait.@6 / Ajouter la poire.');
  // Diet-specific breakfasts
  alt = true;
  B('Porridge au lait de soja et pomme', 10, 'legumineuse', 'oats soymilk:50 apple:2 cinnamon', 'Cuire les flocons dans la boisson de soja.@6 / Ajouter la pomme.');
  B('Porridge au lait d’avoine et banane', 10, 'none', 'oats oatmilk:50 banana:2', 'Cuire les flocons dans la boisson d’avoine.@6 / Ajouter la banane.');
  B('Tartines de confiture maison', 10, 'none', 'bread apple:2 sugar:20 lemon orange:2', 'Cuire la confiture de pommes.@8 / Tartiner le pain et servir avec l’orange.');
  B('Yaourt au soja et fruits', 5, 'legumineuse', 'soyyogurt:3 banana:1 kiwi:2 oats:40', 'Mélanger yaourt au soja, fruits et flocons.');
  B('Crêpes de sarrasin à la compote', 20, 'none', 'buckwheat:150 apple:2 sugar:10 oil', 'Cuire les crêpes de sarrasin.@12 / Servir avec la compote.');
  B('Pancakes de sarrasin', 20, 'oeuf', 'buckwheat:150 egg:2 milk:25 apple:1', 'Mélanger la pâte. / Cuire les pancakes.@12');
  B('Œufs brouillés et galette de sarrasin', 20, 'oeuf', 'egg:4 buckwheat:120 oil', 'Cuire les galettes de sarrasin.@12 / Brouiller les œufs.@4');
  B('Riz au lait de soja et cannelle', 20, 'legumineuse', 'rice:120 soymilk:50 sugar:20 cinnamon', 'Cuire le riz dans la boisson de soja.@18 / Ajouter la cannelle.');
  B('Smoothie banane au lait de soja', 5, 'legumineuse', 'banana:3 soymilk:50 oats:40', 'Mixer tous les ingrédients.');
  B('Muesli au lait d’avoine', 5, 'none', 'oats oatmilk:50 raisins apple:1', 'Mélanger flocons, fruits et boisson d’avoine.');
  B('Tartines à la banane et cannelle', 5, 'none', 'bread banana:2 cinnamon', 'Écraser la banane sur le pain.');
  B('Chocolat chaud au lait de soja et tartines', 8, 'legumineuse', 'soymilk:50 cocoa:3 sugar:20 bread', 'Chauffer la boisson de soja au cacao. / Servir avec des tartines.');
  B('Yaourt au soja, poire et flocons', 5, 'legumineuse', 'soyyogurt:3 pear:2 oats:40', 'Mélanger yaourt au soja, poire et flocons.');
  B('Compote de pommes et yaourt au soja', 15, 'legumineuse', 'apple:3 soyyogurt:3', 'Cuire la compote.@12 / Servir avec le yaourt au soja.');
  B('Porridge de quinoa aux fruits', 20, 'none', 'quinoa:150 coconut:150 banana:1 apple:1', 'Cuire le quinoa.@15 / Servir avec les fruits.');
  B('Pudding de chia à la banane', 5, 'legumineuse', 'chia:60 soymilk:40 banana:2', 'Mélanger chia et boisson de soja, laisser gonfler et garnir de banane.');
  B('Fromage blanc et fruits', 5, 'laitier', 'fromageblanc:300 pear:1 banana:1', 'Servir le fromage blanc avec les fruits.');
  B('Yaourt et compote de poires', 15, 'laitier', 'yogurt:3 pear:3', 'Cuire la compote de poires.@12 / Servir avec le yaourt.');
  B('Œufs au plat et salade de fruits', 10, 'oeuf', 'egg:4 apple:1 banana:1 orange:1 oil', 'Cuire les œufs au plat.@4 / Servir avec la salade de fruits.');
  B('Smoothie fruits rouges et lait', 5, 'laitier', 'berries:150 banana:1 milk:50', 'Mixer tous les ingrédients.');
  B('Salade de fruits et yaourt au soja', 8, 'legumineuse', 'soyyogurt:3 apple:1 orange:1 banana:1', 'Couper les fruits et servir avec le yaourt au soja.');
  B('Salade de fruits et amandes', 8, 'none', 'apple:2 banana:2 orange:2 almonds:40', 'Couper les fruits et parsemer d’amandes.');
  B('Compote de poires et noix', 15, 'none', 'pear:4 walnuts:40', 'Cuire la compote de poires.@12 / Servir avec les noix.');
  B('Riz au lait et fruits', 20, 'laitier', 'rice:120 milk:50 banana:1 pear:1', 'Cuire le riz dans le lait.@18 / Servir avec les fruits.');

  alt = false;
  const S = (t, min, p, ing, s) => make({ t, min, p, ing, s, slots: ['snack'], course: 'plat', c: 1 });
  S('Pain et chocolat', 3, 'none', 'bread:0.25 choco:40 milk:30', 'Glisser le chocolat dans le pain et servir avec un verre de lait.');
  S('Tartine de confiture', 10, 'none', 'bread:0.25 apple:2 sugar:20', 'Cuire la confiture de pommes.@8 / Tartiner le pain.');
  S('Pomme et carré de chocolat', 3, 'none', 'apple:3 choco:40', 'Servir les pommes avec un carré de chocolat.');
  S('Madeleines maison', 25, 'oeuf', 'flour:120 egg:2 sugar:60 butter:60 yeast', 'Préparer la pâte. / Cuire en moules à madeleines.@12');
  S('Quatre-quarts', 35, 'oeuf', 'flour:100 egg:2 sugar:100 butter:100', 'Mélanger les ingrédients à poids égal. / Cuire au four.@30');
  S('Muffins à la pomme', 30, 'oeuf', 'flour:150 egg:2 apple:2 sugar:50 milk:10 yeast', 'Mélanger la pâte avec les pommes. / Cuire en moules.@20');
  S('Sablés maison', 25, 'oeuf', 'flour:150 butter:80 sugar:50 egg:1', 'Préparer la pâte sablée. / Découper et cuire.@12');
  S('Gâteau marbré', 35, 'oeuf', 'flour:150 egg:2 sugar:80 butter:80 cocoa:2 yeast', 'Préparer la pâte et marbrer au cacao. / Cuire au four.@30');
  S('Crêpes au sucre', 25, 'oeuf', 'flour:120 egg:2 milk:25 sugar:20', 'Préparer la pâte. / Cuire les crêpes et sucrer.@15');
  S('Yaourt, banane et flocons', 3, 'laitier', 'yogurt banana:2 oats:30', 'Servir le yaourt avec la banane et quelques flocons.');
  S('Fromage blanc à la cannelle', 3, 'laitier', 'fromageblanc cinnamon sugar:10 bread:0.2', 'Servir le fromage blanc à la cannelle avec un morceau de pain.');
  S('Tartine beurrée et lait', 3, 'laitier', 'bread:0.25 butter milk:30', 'Beurrer le pain et servir avec un verre de lait.');
  S('Pain perdu sucré', 15, 'oeuf', 'bread:0.3 egg:2 milk:15 sugar:20 butter:10', 'Tremper le pain dans le lait et les œufs. / Dorer à la poêle.@8');
  S('Financiers maison', 25, 'oeuf', 'almonds:60 egg:2 sugar:60 butter:60 flour:30', 'Mélanger la pâte. / Cuire en petits moules.@12');
  S('Cake aux pommes', 35, 'oeuf', 'flour:150 egg:2 apple:2 sugar:60 milk:10 yeast', 'Mélanger la pâte avec les pommes. / Cuire au four.@30');
  S('Smoothie banane et fruits rouges', 5, 'laitier', 'banana:2 berries:150 milk:40', 'Mixer tous les ingrédients.');
  S('Tartine au miel', 3, 'none', 'bread:0.25 honey:2 apple:1', 'Tartiner le miel et servir avec une pomme.');
  S('Poire et noix', 2, 'none', 'pear:3 walnuts', 'Servir les poires avec quelques noix.');
  S('Clémentines, pain et verre de lait', 3, 'laitier', 'clementine bread:0.25 milk:30', 'Servir les clémentines avec du pain et un verre de lait.');
  S('Gaufres sucrées', 25, 'oeuf', 'flour:120 egg:2 milk:20 sugar:20 butter', 'Préparer la pâte. / Cuire les gaufres.@15');
  S('Tuiles aux amandes', 20, 'oeuf', 'almonds:60 egg:2 sugar:60 flour:30', 'Mélanger les ingrédients. / Cuire en fines tuiles.@10');
  S('Orange pressée et tartine', 5, 'none', 'orange:3 bread:0.25 butter:10', 'Presser les oranges et servir avec une tartine.');
  S('Brownie maison', 30, 'oeuf', 'choco:100 egg:2 butter:80 sugar:60 flour:60', 'Faire fondre chocolat et beurre. / Mélanger et cuire.@20');
  S('Pomme et banane', 2, 'none', 'apple:2 banana:2', 'Couper les fruits et servir.');
  S('Poire et clémentine', 2, 'none', 'pear:2 clementine:2', 'Servir les fruits.');
  S('Fromage blanc et pomme', 3, 'laitier', 'fromageblanc apple:2', 'Mélanger fromage blanc et pomme.');
  S('Smoothie banane-pomme', 5, 'laitier', 'banana:2 apple:1 milk:40', 'Mixer tous les ingrédients.');
  S('Tartine au fromage frais', 3, 'laitier', 'bread:0.25 fromageblanc:150 honey', 'Tartiner le fromage frais et ajouter un filet de miel.');
  // Diet-specific snacks
  alt = true;
  S('Cookies banane-avoine', 20, 'none', 'oats:120 banana:2 cocoa:1', 'Écraser les bananes, mélanger et cuire.@15');
  S('Pomme et amandes', 2, 'none', 'apple:3 almonds', 'Servir les pommes avec quelques amandes.');
  S('Clémentines et graines de courge', 2, 'none', 'clementine seeds', 'Servir les clémentines avec les graines.');
  S('Smoothie fruits rouges-banane', 5, 'none', 'berries:150 banana:2 oatmilk:40', 'Mixer tous les ingrédients.');
  S('Yaourt au soja et kiwi', 3, 'legumineuse', 'soyyogurt kiwi:2', 'Servir le yaourt au soja avec le kiwi.');
  S('Tartine banane-cacao', 3, 'none', 'bread:0.25 banana:2 cocoa:1', 'Écraser la banane sur le pain et saupoudrer de cacao.');
  S('Boules d’énergie dattes-avoine', 10, 'none', 'dates:100 oats:80 cocoa:1', 'Mixer et former des boules.');
  S('Crêpe de sarrasin au sucre', 20, 'none', 'buckwheat:100 sugar:20 oil', 'Cuire les crêpes de sarrasin et sucrer.@12');
  S('Banane au cacao', 3, 'none', 'banana:3 cocoa:1', 'Saupoudrer les bananes de cacao.');
  S('Orange et kiwi', 3, 'none', 'orange:2 kiwi:2', 'Peler et couper les fruits.');
  S('Gâteau aux pommes et sarrasin', 35, 'oeuf', 'buckwheat:120 egg:2 apple:2 sugar:50 milk:10 yeast', 'Mélanger la pâte. / Cuire au four.@30');
  S('Muffins à la banane', 30, 'oeuf', 'flour:150 egg:2 banana:2 sugar:40 soymilk:10 yeast oil', 'Mélanger la pâte. / Cuire en moules.@20');
  S('Ananas frais', 5, 'none', 'pineapple', 'Peler l’ananas et le couper en morceaux.');
  S('Brochettes de fruits', 8, 'none', 'banana:1 apple:1 kiwi:1 grapes:100', 'Couper les fruits et les enfiler sur des piques.');
  S('Mangue et banane', 5, 'none', 'mango banana:1', 'Couper les fruits en morceaux.');
  S('Poire et raisins secs', 2, 'none', 'pear:3 raisins', 'Servir les poires avec quelques raisins secs.');
  S('Tartine à la purée de cacahuète', 3, 'none', 'bread:0.25 peanut apple:1', 'Tartiner le pain et servir avec une pomme.');
  S('Raisin frais', 2, 'none', 'grapes', 'Rincer et servir le raisin.');
  S('Yaourt au soja et pomme', 3, 'legumineuse', 'soyyogurt apple:2', 'Mélanger yaourt au soja et pomme.');
  alt = false;

  // Weeknight versions of the classics, so they fit the default 35-minute setting.
  const quick = {
    'Poulet rôti aux pommes de terre et carottes': 'Couper pommes de terre et carottes en petits morceaux et les précuire.@8 / Rôtir le tout avec les cuisses de poulet, l’ail et le thym à 220 °C.@27',
    'Hachis parmentier maison et salade verte': 'Cuire les pommes de terre en dés et les écraser au lait.@15 / Faire revenir le bœuf haché avec l’oignon.@8 / Monter, couvrir de fromage et gratiner.@12',
    'Gratin dauphinois aux saucisses et haricots verts': 'Précuire les fines rondelles de pommes de terre dans le lait et la crème.@10 / Gratiner au four pendant que les saucisses dorent.@20 / Servir avec les haricots verts.',
    'Quiche lorraine maison et salade verte': 'Étaler la pâte brisée et la précuire.@5 / Garnir de lardons et de l’appareil œufs-crème, puis cuire.@25 / Servir avec la salade verte.',
    'Ratatouille provençale aux pois chiches et semoule': 'Couper les légumes en petits dés et les faire revenir.@10 / Mijoter avec les pois chiches.@20 / Servir sur la semoule.',
    'Risotto au poulet et champignons': 'Faire revenir oignon, poulet et champignons.@8 / Nacrer le riz et ajouter le bouillon peu à peu.@18 / Finir avec petits pois et parmesan.',
    'Blanquette de veau et riz': 'Couper le veau en petits morceaux et le faire blanchir.@5 / Mijoter à couvert avec carottes, oignon et champignons.@25 / Lier à la crème et servir avec le riz.',
    'Lasagnes maison': 'Préparer la sauce bolognaise et la béchamel.@10 / Monter les lasagnes et gratiner au four.@22',
    'Tomates farcies et riz': 'Évider les tomates et les farcir de bœuf haché. / Enfourner à 200 °C.@25 / Servir avec le riz.',
    'Tartiflette et salade verte': 'Cuire les pommes de terre en rondelles.@12 / Faire revenir lardons et oignon.@5 / Couvrir de reblochon et gratiner.@15',
    'Potée au chou et saucisses': 'Dorer les saucisses.@6 / Mijoter avec chou, carottes et pommes de terre en petits morceaux.@25 / Servir dans le bouillon.',
    'Rôti de porc et pommes de terre aux carottes': 'Saisir le rôti.@6 / Enfourner à 200 °C avec pommes de terre et carottes en petits morceaux.@28 / Laisser reposer avant de trancher.',
    'Parmentier de canard': 'Cuire les pommes de terre en dés et les écraser.@15 / Faire revenir canard, oignon et carottes.@8 / Monter et gratiner.@10',
    'Osso buco de dinde et riz': 'Dorer la dinde.@6 / Mijoter avec carottes, oignon et tomate.@25 / Servir avec le riz.',
    'Quiche au poulet et poireaux': 'Étaler la pâte et faire revenir poulet et poireaux.@8 / Garnir et cuire.@25',
    'Gratin de chou-fleur au jambon et pommes de terre': 'Précuire chou-fleur et pommes de terre.@12 / Napper de béchamel avec le jambon et gratiner.@18',
    'Quiche au saumon et épinards': 'Étaler la pâte et garnir de saumon, d’épinards et d’appareil. / Cuire au four.@25',
    'Quiche aux poireaux': 'Étaler la pâte et faire fondre les poireaux.@8 / Garnir et cuire.@25',
    'Clafoutis salé aux tomates et chèvre': 'Mélanger œufs, lait et farine et garnir de tomates et chèvre. / Cuire au four.@28',
    'Gratin de lentilles et pommes de terre': 'Cuire lentilles et pommes de terre.@20 / Mélanger avec carottes et tomate et gratiner.@12',
    'Soupe de pois cassés et pain de campagne': 'Faire revenir l’oignon.@4 / Cuire pois cassés et légumes.@28 / Mixer et servir avec le pain.',
    'Cassoulet végétarien aux pommes de terre': 'Faire revenir oignon et ail.@4 / Mijoter haricots blancs, légumes et tomate.@28 / Servir bien chaud.',
    'Spaghetti bolognaise maison': 'Faire revenir bœuf, oignon et carotte.@8 / Mijoter avec la tomate.@20 / Servir sur les spaghetti.',
    'Tajine de poulet aux abricots et semoule': 'Dorer le poulet et l’oignon aux épices.@8 / Mijoter avec légumes et abricots.@22 / Servir sur la semoule.',
    'Soupe de lentilles du Puy et pain de campagne': 'Faire revenir les légumes.@5 / Cuire avec les lentilles.@25 / Servir avec le pain de campagne.',
    'Filet mignon à la moutarde et riz': 'Saisir le filet mignon.@8 / Finir la cuisson avec miel et moutarde.@15 / Servir avec riz et haricots.',
    'Poulet tikka masala et riz': 'Mariner le poulet dans le yaourt épicé. / Cuire le poulet et ajouter les épinards.@15 / Servir avec le riz.',
    'Lasagnes aux épinards et ricotta': 'Préparer la pâte fraîche et la garniture épinards-ricotta.@10 / Monter les lasagnes et gratiner.@22',
    'Poulet basquaise et riz': 'Dorer le poulet.@8 / Mijoter avec poivrons, oignon et tomate.@22 / Servir avec le riz.',
    'Gâteau au yaourt et citron': 'Mélanger yaourt, œufs, sucre, farine, huile et citron. / Cuire au four.@28',
    'Cake à la banane': 'Écraser les bananes et mélanger à la pâte. / Cuire au four.@30',
    'Far breton aux pruneaux': 'Mélanger la pâte et ajouter les pruneaux. / Cuire au four.@30',
  };
  for (const [t, steps] of Object.entries(quick)) {
    const r = list.find((x) => x.title === t);
    if (!r) throw new Error('missing quick ' + t);
    r.timeMin = 35;
    r.steps = steps.split(' / ').map((x) => { const m = x.match(/^(.*)@(\d+)$/); return m ? { text: m[1], timerMin: Number(m[2]) } : { text: x }; });
  }
  const classics = ['Poulet rôti aux pommes de terre et carottes', 'Hachis parmentier maison et salade verte', 'Blanquette de veau et riz', 'Cabillaud en papillote et riz', 'Ratatouille provençale aux pois chiches et semoule', 'Gratin dauphinois aux saucisses et haricots verts', 'Chili con carne et riz', 'Risotto au poulet et champignons', 'Curry de poulet et riz', 'Quiche lorraine maison et salade verte', 'Couscous au poulet', 'Lasagnes maison', 'Spaghetti bolognaise maison', 'Poulet basquaise et riz', 'Tomates farcies et riz', 'Endives au jambon gratinées et pommes de terre', 'Salade niçoise au thon et pommes de terre', 'Carbonara aux courgettes', 'Tartiflette et salade verte', 'Paëlla au poulet', 'Brandade de cabillaud et salade verte', 'Saumon en papillote et riz', 'Cabillaud meunière et riz', 'Parmentier de poisson', 'Tortilla espagnole et salade', 'Chakchouka et pain de campagne', 'Couscous de légumes aux pois chiches', 'Dahl de lentilles corail et riz', 'Omelette aux champignons et pommes de terre sautées', 'Galette de sarrasin œuf-fromage', 'Œufs à la florentine et riz', 'Quiche aux poireaux', 'Frittata aux légumes et pommes de terre', 'Chili sin carne et riz', 'Minestrone aux haricots blancs', 'Curry de pois chiches aux épinards et riz', 'Falafels maison et taboulé', 'Pâtes à la bolognaise de lentilles', 'Tajine de légumes aux pois chiches et semoule', 'Risotto aux crevettes', 'Curry de poisson et riz', 'Colin à la provençale et riz', 'Truite meunière et pommes de terre', 'Saumon au four et pommes de terre', 'Poulet chasseur et pâtes', 'Côtes de porc à la moutarde et purée', 'Boulettes de bœuf à la tomate et spaghetti', 'Rôti de porc et pommes de terre aux carottes', 'Choucroute garnie maison', 'Tajine de poulet aux abricots et semoule', 'Escalope de dinde à la crème et riz', 'Steak haché et purée maison', 'Riz cantonais au poulet'];
  for (const t of classics) {
    const r = list.find((x) => x.title === t);
    if (!r) throw new Error('missing classic ' + t);
    r.hebClassic = true;
  }
}
