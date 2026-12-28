/* Enough homemade recipes per course for a week with no repeated dish. */
function hebCatalogMore(list) {
  const I = {
    oil: ['Huile d’olive', 'epi', 2, 'càs'], onion: ['Oignon', 'fl', 1, 'pce'], garlic: ['Ail', 'fl', 2, 'gousses'],
    lemon: ['Citron', 'fl', 0.5, 'pce'], mustard: ['Moutarde', 'epi', 1, 'càc'], soy: ['Sauce soja', 'epi', 2, 'càs'],
    rice: ['Riz', 'epi', 250, 'g'], pasta: ['Pâtes', 'epi', 300, 'g'], potato: ['Pommes de terre', 'fl', 600, 'g'],
    semolina: ['Semoule', 'epi', 250, 'g'], bulgur: ['Boulgour', 'epi', 250, 'g'], polenta: ['Polenta', 'epi', 200, 'g'],
    quinoa: ['Quinoa', 'epi', 220, 'g'], noodles: ['Nouilles de riz', 'epi', 250, 'g'], bread: ['Pain de campagne', 'boulang', 0.5, 'pce'],
    baguette: ['Baguette', 'boulang', 0.5, 'pce'], oats: ['Flocons d’avoine', 'epi', 180, 'g'], flour: ['Farine', 'epi', 150, 'g'],
    buckwheat: ['Farine de sarrasin', 'epi', 150, 'g'], corn: ['Maïs en grains (conserve nature)', 'epi', 140, 'g'],
    carrot: ['Carottes', 'fl', 3, 'pce'], zucchini: ['Courgettes', 'fl', 2, 'pce'], greenbeans: ['Haricots verts', 'fl', 400, 'g'],
    peas: ['Petits pois', 'epi', 300, 'g'], canned: ['Tomates concassées', 'epi', 400, 'g'], tomato: ['Tomates', 'fl', 3, 'pce'],
    lettuce: ['Salade', 'fl', 0.4, 'pce'], cabbage: ['Chou blanc', 'fl', 400, 'g'], redcabbage: ['Chou rouge', 'fl', 400, 'g'],
    spinach: ['Épinards frais', 'fl', 200, 'g'], mushroom: ['Champignons', 'fl', 300, 'g'], broccoli: ['Brocoli', 'fl', 1, 'pce'],
    cauliflower: ['Chou-fleur', 'fl', 1, 'pce'], leek: ['Poireau', 'fl', 2, 'pce'], pepper: ['Poivron', 'fl', 1, 'pce'],
    eggplant: ['Aubergine', 'fl', 1, 'pce'], cucumber: ['Concombre', 'fl', 1, 'pce'], squash: ['Courge butternut', 'fl', 0.5, 'pce'],
    beet: ['Betteraves cuites', 'fl', 300, 'g'], radish: ['Radis', 'fl', 1, 'botte'], celery: ['Céleri-rave', 'fl', 300, 'g'],
    endive: ['Endives', 'fl', 4, 'pce'], fennel: ['Fenouil', 'fl', 1, 'pce'], turnip: ['Navets', 'fl', 400, 'g'],
    cherry: ['Tomates cerises', 'fl', 200, 'g'], avocado: ['Avocat', 'fl', 1, 'pce'],
    chicken: ['Blancs de poulet', 'bou', 400, 'g'], thighs: ['Cuisses de poulet', 'bou', 500, 'g'], turkey: ['Escalopes de dinde', 'bou', 400, 'g'],
    beef: ['Bœuf haché', 'bou', 350, 'g'], steak: ['Steaks hachés', 'bou', 4, 'pce'], ham: ['Jambon blanc', 'bou', 4, 'tr.'],
    bacon: ['Lardons', 'bou', 200, 'g'], pork: ['Côtes de porc', 'bou', 4, 'pce'], sausage: ['Saucisses de Toulouse', 'bou', 4, 'pce'],
    veal: ['Sauté de veau', 'bou', 400, 'g'], lamb: ['Épaule d’agneau', 'bou', 400, 'g'], duck: ['Aiguillettes de canard', 'bou', 400, 'g'],
    tuna: ['Thon au naturel (boîte)', 'epi', 2, 'boîtes'], hake: ['Filets de colin', 'poi', 400, 'g'], salmon: ['Pavés de saumon', 'poi', 4, 'pce'],
    cod: ['Filets de cabillaud', 'poi', 400, 'g'], sardine: ['Sardines à l’huile', 'epi', 3, 'boîtes'], mackerel: ['Filets de maquereau', 'epi', 3, 'boîtes'],
    trout: ['Filets de truite', 'poi', 400, 'g'], shrimp: ['Crevettes décortiquées', 'poi', 300, 'g'],
    egg: ['Œufs', 'cre', 8, 'pce'], lentils: ['Lentilles vertes', 'epi', 250, 'g'], coral: ['Lentilles corail', 'epi', 250, 'g'],
    chickpeas: ['Pois chiches', 'epi', 200, 'g'], redbeans: ['Haricots rouges', 'epi', 200, 'g'], whitebeans: ['Haricots blancs', 'epi', 200, 'g'],
    splitpeas: ['Pois cassés', 'epi', 250, 'g'], tofu: ['Tofu nature', 'epi', 400, 'g'],
    milk: ['Lait', 'cre', 50, 'cl'], oatmilk: ['Boisson d’avoine', 'epi', 50, 'cl'], soymilk: ['Boisson de soja', 'epi', 50, 'cl'],
    yogurt: ['Yaourt nature', 'cre', 3, 'pot'], soyyogurt: ['Yaourt au soja', 'cre', 3, 'pot'], fromageblanc: ['Fromage blanc', 'cre', 300, 'g'],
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
    list.push(w({ packId: T, title: o.t, slots: o.slots, course: o.course, timeMin: o.min, protein: o.p || 'none',
      hasVeggies: !!o.v, hasCarbs: !!o.c, cuisines: [o.cu || 'française'], allergens, dietTags: dietOf(ingredients, allergens),
      localBias: (o.cu || 'française') === 'française', ingredients,
      steps: o.s.split(' / ').map((x) => { const m = x.match(/^(.*)@(\d+)$/); return m ? { text: m[1], timerMin: Number(m[2]) } : { text: x }; }) }));
  };

  // Make the starch of existing mains visible in their titles.
  const rename = {
    'Œufs brouillés aux champignons': 'Œufs brouillés aux champignons et pain de campagne',
    'Chili sin carne aux haricots rouges': 'Chili sin carne aux haricots rouges et riz',
    'Omelette champignons et salade verte': 'Omelette aux champignons, pommes de terre et salade',
    'Salade lentilles tièdes au chèvre': 'Salade tiède de lentilles, pommes de terre et chèvre',
    'Poêlée lentilles saucisses et carottes': 'Poêlée de lentilles, saucisses, pommes de terre et carottes',
    'Soupe de lentilles vertes du Puy': 'Soupe de lentilles vertes du Puy et pain de campagne',
    'Salade niçoise au thon naturel': 'Salade niçoise au thon et pommes de terre',
    'Dahl de lentilles corail au lait de coco': 'Dahl de lentilles corail, épinards et riz',
    'Curry de pois chiches épinards': 'Curry de pois chiches, épinards et riz',
    'Cabillaud pané maison et légumes rôtis': 'Cabillaud pané maison, pommes de terre et courgettes',
    'Bœuf bourguignon express': 'Bœuf bourguignon express et pommes de terre',
    'Salade pois chiches, semoule et feta': 'Salade de pois chiches, semoule, concombre et feta',
    'Saucisses, lentilles et pommes de terre': 'Saucisses, lentilles, pommes de terre et carottes',
    'Bœuf haché aux lentilles et riz': 'Bœuf haché aux lentilles, tomate et riz',
    'Chili con carne et riz': 'Chili con carne à la tomate et riz',
    'Quiche lorraine et salade verte': 'Quiche lorraine maison et salade verte',
    'Hachis Parmentier et salade verte': 'Hachis Parmentier de bœuf et salade verte',
  };
  for (const r of list) if (rename[r.title]) r.title = rename[r.title];
  const feta = list.find((r) => r.title.startsWith('Salade de pois chiches, semoule'));
  if (feta) { const x = feta.ingredients.find((i) => i.name === 'Fromage râpé'); if (x) x.name = 'Feta'; }

  const M = (t, min, p, cu, ing, s) => make({ t, min, p, cu, ing: ing + ' oil', s, slots: ['lunch', 'dinner'], course: 'plat', v: 1, c: 1 });
  M('Poulet rôti au four, boulgour et brocoli', 35, 'viande', 'française', 'thighs bulgur broccoli lemon herbs', 'Enfourner le poulet aux herbes.@25 / Cuire le boulgour et le brocoli.@12 / Servir avec un filet de citron.');
  M('Escalope de veau à la crème, polenta et champignons', 30, 'viande', 'italienne', 'veal polenta mushroom onion cream', 'Cuire la polenta.@10 / Faire revenir le veau, l’oignon et les champignons puis lier à la crème.@15 / Servir ensemble.');
  M('Agneau mijoté, semoule et navets', 50, 'viande', 'maghrebine', 'lamb semolina turnip carrot:2 onion cumin', 'Dorer l’agneau avec l’oignon et le cumin.@10 / Mijoter avec navets et carottes.@35 / Servir sur la semoule.');
  M('Aiguillettes de canard, pommes de terre et chou rouge', 30, 'viande', 'française', 'duck potato redcabbage apple:1 onion', 'Faire fondre le chou rouge avec l’oignon et la pomme.@20 / Cuire les pommes de terre.@15 / Saisir le canard.@6');
  M('Truite au four, riz et poireaux', 25, 'poisson', 'française', 'trout rice leek lemon', 'Faire fondre les poireaux.@12 / Cuire le riz et enfourner la truite.@12 / Arroser de citron.');
  M('Crevettes à l’ail, nouilles de riz et brocoli', 20, 'poisson', 'asiatique', 'shrimp noodles broccoli garlic soy ginger', 'Cuire les nouilles de riz.@6 / Sauter le brocoli, l’ail et le gingembre.@6 / Ajouter les crevettes et la sauce soja.@4');
  M('Saumon au four, quinoa et épinards', 25, 'poisson', 'healthy', 'salmon quinoa spinach lemon', 'Cuire le quinoa.@15 / Enfourner le saumon.@12 / Faire tomber les épinards et servir.');
  M('Haricots blancs à la tomate et polenta', 25, 'legumineuse', 'italienne', 'whitebeans canned polenta onion garlic herbs', 'Faire revenir oignon et ail.@4 / Mijoter les haricots blancs dans la tomate.@15 / Servir avec la polenta.');
  M('Purée de pois cassés, boulgour et carottes', 40, 'legumineuse', 'française', 'splitpeas bulgur carrot onion thyme', 'Cuire les pois cassés avec l’oignon et le thym.@30 / Cuire le boulgour et les carottes.@12 / Servir la purée avec les légumes.');
  M('Dinde au curry, boulgour et chou-fleur', 30, 'viande', 'indienne', 'turkey bulgur cauliflower onion curry canned:200', 'Faire revenir oignon, dinde et curry.@8 / Ajouter chou-fleur et tomate, mijoter.@15 / Servir avec le boulgour.');
  M('Bœuf sauté au brocoli et nouilles de riz', 20, 'viande', 'asiatique', 'beef noodles broccoli garlic soy ginger', 'Cuire les nouilles.@6 / Sauter le bœuf avec ail et gingembre.@6 / Ajouter le brocoli et la sauce soja.@6');
  M('Porc au paprika, boulgour et poireaux', 30, 'viande', 'française', 'pork bulgur leek onion paprika', 'Dorer le porc en morceaux.@8 / Faire fondre les poireaux avec le paprika.@12 / Servir avec le boulgour.');
  M('Poulet aux champignons et polenta', 25, 'viande', 'italienne', 'chicken polenta mushroom onion cream', 'Cuire la polenta.@10 / Faire revenir poulet, oignon et champignons.@12 / Lier à la crème.');
  M('Colin au four, boulgour et fenouil', 30, 'poisson', 'française', 'hake bulgur fennel lemon herbs', 'Émincer le fenouil et l’enfourner.@15 / Ajouter le colin.@12 / Servir avec le boulgour.');
  M('Maquereau, boulgour et betteraves', 20, 'poisson', 'française', 'mackerel bulgur beet onion lemon', 'Cuire le boulgour.@12 / Couper betteraves et oignon. / Mélanger avec le maquereau et le citron.');
  M('Sardines, pommes de terre et chou-fleur', 25, 'poisson', 'française', 'sardine potato cauliflower garlic parsley', 'Cuire pommes de terre et chou-fleur.@18 / Faire revenir à l’ail. / Ajouter les sardines et le persil.');
  M('Thon, quinoa et poivrons', 20, 'poisson', 'healthy', 'tuna quinoa pepper:2 tomato:2 lemon', 'Cuire le quinoa.@15 / Faire revenir les poivrons.@8 / Mélanger avec le thon et les tomates.');
  M('Tofu au gingembre, quinoa et brocoli', 20, 'legumineuse', 'asiatique', 'tofu quinoa broccoli ginger soy garlic', 'Cuire le quinoa.@15 / Dorer le tofu avec gingembre et ail.@8 / Ajouter le brocoli et la sauce soja.@5');
  M('Lentilles vertes, boulgour et poireaux', 30, 'legumineuse', 'française', 'lentils bulgur:200 leek onion thyme', 'Cuire les lentilles.@20 / Faire fondre les poireaux.@12 / Mélanger avec le boulgour cuit.');
  M('Pois chiches, polenta et épinards', 20, 'legumineuse', 'italienne', 'chickpeas polenta spinach garlic canned:200', 'Cuire la polenta.@10 / Faire revenir ail, pois chiches et tomate.@8 / Ajouter les épinards.');
  M('Haricots blancs, pâtes et chou', 25, 'legumineuse', 'italienne', 'whitebeans pasta:250 cabbage garlic herbs', 'Cuire les pâtes.@10 / Faire revenir chou et ail.@10 / Ajouter les haricots blancs et mélanger.');
  M('Lentilles corail, quinoa et courge', 30, 'legumineuse', 'healthy', 'coral quinoa:180 squash onion cumin', 'Faire revenir l’oignon et le cumin.@4 / Mijoter courge et lentilles corail.@20 / Servir avec le quinoa.');
  M('Œufs cocotte, pommes de terre et poireaux', 25, 'oeuf', 'française', 'egg:6 potato leek cream', 'Cuire les pommes de terre.@15 / Faire fondre les poireaux.@10 / Cuire les œufs en cocotte sur les poireaux.@10');
  M('Galettes de sarrasin aux œufs et champignons', 30, 'oeuf', 'française', 'buckwheat:200 egg:6 mushroom onion', 'Préparer la pâte de sarrasin. / Cuire les galettes.@12 / Garnir de champignons et d’un œuf.');
  M('Frittata aux poivrons et pommes de terre', 25, 'oeuf', 'italienne', 'egg potato pepper:2 onion', 'Faire revenir pommes de terre, oignon et poivrons.@15 / Verser les œufs battus et cuire.@8 / Servir en parts.');
  M('Poulet, quinoa et courgettes', 20, 'viande', 'healthy', 'chicken quinoa zucchini garlic lemon', 'Cuire le quinoa.@15 / Poêler le poulet et les courgettes à l’ail.@10 / Servir avec le citron.');
  M('Dinde, riz et chou-fleur rôti', 30, 'viande', 'française', 'turkey rice cauliflower paprika', 'Rôtir le chou-fleur au paprika.@20 / Cuire le riz et poêler la dinde.@12 / Servir ensemble.');
  M('Bœuf haché, polenta et poivrons', 25, 'viande', 'italienne', 'beef polenta pepper:2 onion canned:200', 'Cuire la polenta.@10 / Faire revenir bœuf, oignon et poivrons.@12 / Ajouter la tomate.');
  M('Steak haché, boulgour et haricots verts', 20, 'viande', 'française', 'steak bulgur greenbeans garlic', 'Cuire boulgour et haricots verts.@12 / Poêler les steaks.@6 / Faire revenir les haricots à l’ail.');
  M('Jambon, pommes de terre et endives braisées', 30, 'viande', 'française', 'ham potato endive butter', 'Braiser les endives au beurre.@20 / Cuire les pommes de terre.@15 / Servir avec le jambon.');
  M('Lardons, boulgour et poireaux', 20, 'viande', 'française', 'bacon egg:4 bulgur leek', 'Cuire le boulgour.@12 / Faire revenir lardons et poireaux.@10 / Ajouter les œufs brouillés.');
  M('Saucisses, polenta et chou', 30, 'viande', 'française', 'sausage polenta cabbage onion', 'Dorer les saucisses.@10 / Faire revenir chou et oignon.@12 / Servir avec la polenta.');
  M('Poulet, nouilles de riz et poivrons', 20, 'viande', 'asiatique', 'chicken noodles pepper:2 soy garlic ginger', 'Cuire les nouilles.@6 / Sauter poulet, ail et gingembre.@8 / Ajouter poivrons et sauce soja.@5');
  M('Dinde, semoule et chou-fleur', 20, 'viande', 'maghrebine', 'turkey semolina cauliflower cumin onion', 'Cuire le chou-fleur en petits bouquets.@10 / Poêler la dinde au cumin.@8 / Servir sur la semoule.');
  M('Colin, polenta et courgettes', 20, 'poisson', 'italienne', 'hake polenta zucchini lemon', 'Cuire la polenta.@10 / Poêler courgettes et colin.@10 / Arroser de citron.');
  M('Cabillaud, boulgour et poireaux', 25, 'poisson', 'française', 'cod bulgur leek lemon', 'Faire fondre les poireaux.@12 / Cuire le boulgour et le cabillaud.@12 / Servir avec le citron.');
  M('Tofu, polenta et champignons', 20, 'legumineuse', 'italienne', 'tofu polenta mushroom garlic parsley', 'Cuire la polenta.@10 / Dorer tofu, champignons et ail.@10 / Parsemer de persil.');
  M('Pois chiches, riz et chou-fleur au curry', 25, 'legumineuse', 'indienne', 'chickpeas rice cauliflower curry onion canned:200', 'Cuire le riz.@12 / Faire revenir oignon et curry.@4 / Mijoter chou-fleur, pois chiches et tomate.@15');
  M('Haricots rouges, boulgour et poivrons', 20, 'legumineuse', 'mexicane', 'redbeans bulgur pepper:2 onion cumin', 'Cuire le boulgour.@12 / Faire revenir oignon et poivrons au cumin.@8 / Ajouter les haricots rouges.');
  M('Lentilles vertes, riz et brocoli', 30, 'legumineuse', 'healthy', 'lentils rice:200 broccoli onion', 'Cuire les lentilles.@20 / Cuire le riz et le brocoli.@12 / Mélanger avec l’oignon revenu.');
  M('Œufs, riz et brocoli', 20, 'oeuf', 'asiatique', 'egg:6 rice broccoli soy garlic', 'Cuire le riz et le brocoli.@12 / Brouiller les œufs avec l’ail.@4 / Mélanger avec la sauce soja.');
  M('Poulet, pâtes et brocoli', 20, 'viande', 'italienne', 'chicken pasta broccoli garlic cream', 'Cuire pâtes et brocoli.@10 / Poêler le poulet à l’ail.@8 / Lier à la crème.');
  M('Dinde, pommes de terre et poireaux', 30, 'viande', 'française', 'turkey potato leek thyme', 'Cuire les pommes de terre.@15 / Faire fondre les poireaux.@12 / Poêler la dinde au thym.@8');
  M('Thon, pommes de terre et haricots verts', 20, 'poisson', 'française', 'tuna potato greenbeans mustard', 'Cuire pommes de terre et haricots verts.@15 / Mélanger avec le thon et une vinaigrette moutarde.');
  M('Maquereau, riz et chou', 20, 'poisson', 'française', 'mackerel rice cabbage onion lemon', 'Cuire le riz.@12 / Faire revenir chou et oignon.@10 / Ajouter le maquereau et le citron.');
  M('Tofu, nouilles de riz et champignons', 20, 'legumineuse', 'asiatique', 'tofu noodles mushroom soy garlic', 'Cuire les nouilles.@6 / Dorer tofu et champignons.@10 / Mélanger avec la sauce soja.');
  M('Lentilles corail, polenta et poireaux', 25, 'legumineuse', 'française', 'coral polenta leek thyme', 'Cuire les lentilles corail.@15 / Faire fondre les poireaux.@10 / Servir avec la polenta.');
  M('Porc, pommes de terre et poireaux', 30, 'viande', 'française', 'pork potato leek mustard', 'Cuire les pommes de terre.@15 / Faire fondre les poireaux.@12 / Poêler le porc et napper de moutarde.@10');
  M('Bœuf, riz et chou-fleur', 25, 'viande', 'française', 'beef rice cauliflower onion paprika', 'Cuire riz et chou-fleur.@12 / Faire revenir bœuf et oignon au paprika.@10 / Servir ensemble.');
  M('Poulet, pommes de terre et brocoli', 25, 'viande', 'française', 'thighs potato broccoli garlic herbs', 'Cuire pommes de terre et brocoli.@15 / Poêler le poulet à l’ail et aux herbes.@12 / Servir ensemble.');

  M('Poulet, semoule et petits pois', 15, 'viande', 'française', 'chicken semolina peas onion', 'Poêler le poulet avec l’oignon.@8 / Ajouter les petits pois.@4 / Servir sur la semoule.');
  M('Dinde, polenta et épinards', 20, 'viande', 'italienne', 'turkey polenta spinach garlic', 'Cuire la polenta.@10 / Poêler la dinde à l’ail.@8 / Faire tomber les épinards.');
  M('Thon, polenta et courgettes', 15, 'poisson', 'italienne', 'tuna polenta zucchini garlic', 'Cuire la polenta.@10 / Poêler les courgettes à l’ail.@8 / Ajouter le thon.');
  M('Maquereau, semoule et concombre', 10, 'poisson', 'française', 'mackerel semolina cucumber lemon', 'Gonfler la semoule.@5 / Mélanger avec le maquereau, le concombre et le citron.');
  M('Sardines, pâtes et épinards', 15, 'poisson', 'italienne', 'sardine pasta spinach garlic', 'Cuire les pâtes.@10 / Faire tomber les épinards à l’ail.@4 / Ajouter les sardines.');
  M('Jambon, semoule et carottes', 10, 'viande', 'française', 'ham semolina carrot lemon', 'Gonfler la semoule.@5 / Mélanger avec carottes râpées, jambon et citron.');
  M('Lardons, polenta et champignons', 20, 'viande', 'italienne', 'bacon egg:4 polenta mushroom', 'Cuire la polenta.@10 / Faire revenir lardons et champignons.@8 / Ajouter les œufs.');
  M('Bœuf haché, semoule et chou', 20, 'viande', 'française', 'beef semolina cabbage onion', 'Faire revenir bœuf et oignon.@6 / Ajouter le chou émincé.@10 / Servir sur la semoule.');
  M('Œufs, semoule et courgettes', 15, 'oeuf', 'française', 'egg:6 semolina zucchini garlic', 'Poêler les courgettes.@8 / Ajouter les œufs brouillés.@4 / Servir avec la semoule.');
  M('Œufs, pâtes et épinards', 15, 'oeuf', 'italienne', 'egg:6 pasta spinach garlic', 'Cuire les pâtes.@10 / Faire tomber les épinards.@4 / Lier avec les œufs.');
  M('Pois chiches, pâtes et courgettes', 15, 'legumineuse', 'italienne', 'chickpeas pasta zucchini garlic', 'Cuire les pâtes.@10 / Poêler courgettes et pois chiches.@8 / Mélanger.');
  M('Haricots blancs, riz et carottes', 20, 'legumineuse', 'française', 'whitebeans rice carrot onion thyme', 'Cuire le riz.@12 / Faire revenir carottes et oignon.@10 / Ajouter les haricots blancs.');
  M('Haricots blancs, semoule et courgettes', 15, 'legumineuse', 'maghrebine', 'whitebeans semolina zucchini cumin', 'Poêler les courgettes au cumin.@8 / Ajouter les haricots blancs. / Servir sur la semoule.');
  M('Lentilles corail, semoule et carottes', 20, 'legumineuse', 'maghrebine', 'coral semolina:200 carrot onion cumin', 'Cuire lentilles corail et carottes au cumin.@15 / Servir avec la semoule.');
  M('Lentilles corail, pâtes et épinards', 20, 'legumineuse', 'italienne', 'coral:200 pasta:250 spinach garlic', 'Cuire lentilles corail et pâtes.@15 / Ajouter les épinards à l’ail.');
  M('Tofu, semoule et petits pois', 15, 'legumineuse', 'healthy', 'tofu semolina peas soy', 'Dorer le tofu.@8 / Ajouter petits pois et sauce soja. / Servir avec la semoule.');
  M('Tofu, boulgour et courgettes', 20, 'legumineuse', 'healthy', 'tofu bulgur zucchini garlic soy', 'Cuire le boulgour.@12 / Dorer tofu et courgettes.@10 / Assaisonner à la sauce soja.');
  M('Haricots rouges, polenta et tomate', 20, 'legumineuse', 'mexicane', 'redbeans polenta canned onion cumin', 'Cuire la polenta.@10 / Mijoter haricots rouges, tomate et oignon.@12 / Servir ensemble.');
  M('Pois chiches, boulgour et carottes', 20, 'legumineuse', 'maghrebine', 'chickpeas bulgur carrot cumin lemon', 'Cuire le boulgour.@12 / Poêler pois chiches et carottes au cumin.@10 / Arroser de citron.');
  M('Poulet, boulgour et courgettes', 20, 'viande', 'française', 'chicken bulgur zucchini garlic herbs', 'Cuire le boulgour.@12 / Poêler poulet et courgettes.@10 / Servir ensemble.');
  M('Dinde, riz et petits pois', 20, 'viande', 'française', 'turkey rice peas onion', 'Cuire le riz.@12 / Poêler la dinde avec l’oignon et les petits pois.@10 / Servir ensemble.');
  M('Colin, pâtes et épinards', 20, 'poisson', 'italienne', 'hake pasta spinach garlic lemon', 'Cuire les pâtes.@10 / Poêler le colin et les épinards.@8 / Arroser de citron.');

  const En = (t, min, ing, s, p = 'none') => make({ t, min, p, ing, s, slots: ['lunch', 'dinner'], course: 'entree', v: 1 });
  En('Céleri rémoulade maison', 10, 'celery mustard lemon oil', 'Râper le céleri. / Mélanger avec moutarde, citron et huile.');
  En('Salade d’endives aux pommes', 8, 'endive:3 apple:1 lemon oil', 'Émincer les endives et la pomme. / Assaisonner au citron.');
  En('Fenouil cru au citron', 8, 'fennel lemon oil', 'Émincer finement le fenouil. / Assaisonner au citron et à l’huile.');
  En('Salade de chou rouge aux raisins secs', 10, 'redcabbage:250 raisins:20 lemon oil', 'Émincer le chou rouge. / Mélanger avec les raisins secs et le citron.');
  En('Poireaux vinaigrette', 20, 'leek mustard oil', 'Cuire les poireaux.@15 / Servir tièdes avec la vinaigrette.');
  En('Champignons à la grecque', 20, 'mushroom:250 canned:200 onion coriander', 'Faire revenir l’oignon.@4 / Mijoter champignons et tomate.@15 / Servir froid.');
  En('Velouté de brocoli', 20, 'broccoli onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire brocoli et pomme de terre puis mixer.@15');
  En('Velouté de chou-fleur', 20, 'cauliflower:0.5 onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire chou-fleur et pomme de terre puis mixer.@15');
  En('Soupe de poireaux et pommes de terre', 20, 'leek potato:150 oil', 'Couper poireaux et pommes de terre. / Cuire dans l’eau puis mixer.@15');
  En('Avocat au citron', 5, 'avocado lemon oil', 'Couper l’avocat en tranches. / Assaisonner au citron.');
  En('Tomates cerises au basilic', 5, 'cherry basil oil', 'Couper les tomates cerises. / Mélanger avec le basilic et l’huile.');
  En('Courgettes râpées au citron', 8, 'zucchini:1 lemon oil', 'Râper la courgette. / Assaisonner au citron.');
  En('Poivrons marinés à l’ail', 20, 'pepper:2 garlic oil', 'Griller les poivrons.@15 / Mariner avec l’ail et l’huile.');
  En('Caviar d’aubergine maison', 30, 'eggplant garlic lemon cumin oil', 'Rôtir l’aubergine.@25 / Écraser la chair avec ail, citron et cumin.');
  En('Haricots verts à l’oignon', 15, 'greenbeans:250 onion:0.5 mustard oil', 'Cuire les haricots verts.@10 / Assaisonner avec l’oignon et la moutarde.');
  En('Salade de petits pois au citron', 10, 'peas:200 lemon oil', 'Réchauffer les petits pois.@3 / Assaisonner au citron.');
  En('Gaspacho de tomates', 10, 'tomato:4 cucumber:0.5 pepper:0.5 garlic oil', 'Mixer tous les légumes. / Servir bien frais.');
  En('Soupe de navets', 20, 'turnip:300 potato:100 onion oil', 'Faire revenir l’oignon.@3 / Cuire navets et pomme de terre puis mixer.@15');
  En('Œufs mimosa', 15, 'egg:4 mustard lettuce:0.2 oil', 'Cuire les œufs durs.@10 / Écraser les jaunes avec la moutarde et garnir les blancs.', 'oeuf');
  En('Salade de concombre et radis au yaourt', 8, 'cucumber:0.5 radish:0.5 yogurt:1 chives', 'Couper concombre et radis. / Mélanger au yaourt et à la ciboulette.', 'laitier');
  En('Betteraves et pommes', 8, 'beet:250 apple:1 lemon oil', 'Couper betteraves et pomme en dés. / Assaisonner au citron.');
  En('Carottes au cumin et orange', 8, 'carrot:3 orange:1 cumin oil', 'Râper les carottes. / Assaisonner au jus d’orange et au cumin.');
  En('Velouté de petits pois', 15, 'peas:300 onion potato:100 oil', 'Faire revenir l’oignon.@3 / Cuire petits pois et pomme de terre puis mixer.@10');
  En('Salade de lentilles vertes', 25, 'lentils:120 onion:0.5 mustard oil parsley', 'Cuire les lentilles.@20 / Assaisonner avec oignon, moutarde et persil.', 'legumineuse');
  En('Houmous et bâtonnets de carotte', 10, 'chickpeas:100 tahini:1 lemon carrot:2 oil', 'Mixer pois chiches, tahin et citron. / Servir avec les carottes.', 'legumineuse');
  En('Soupe de tomates maison', 20, 'canned onion garlic basil oil', 'Faire revenir oignon et ail.@4 / Mijoter la tomate puis mixer.@12');
  En('Endives et noix', 8, 'endive:3 walnuts:20 mustard oil', 'Émincer les endives. / Ajouter les noix et la vinaigrette.');
  En('Salade de chou-fleur cru', 10, 'cauliflower:0.5 lemon parsley oil', 'Râper le chou-fleur. / Assaisonner au citron et au persil.');

  const Fr = (t, ing, s = 'Couper le fromage et servir avec l’accompagnement.') => make({ t, min: 5, p: 'laitier', ing, s, slots: ['lunch', 'dinner'], course: 'fromage', c: /bread|baguette/.test(ing), v: /lettuce|cucumber|cherry|radish|carrot/.test(ing) });
  Fr('Tomme de Savoie et raisin', 'tomme grapes:150');
  Fr('Mimolette et pomme', 'mimolette apple:1');
  Fr('Cantal et noix', 'cantal walnuts:20');
  Fr('Saint-Nectaire et pain de campagne', 'saintnectaire bread:0.15');
  Fr('Reblochon et salade', 'reblochon lettuce:0.25 oil');
  Fr('Bleu d’Auvergne et poire', 'bleu pear:1');
  Fr('Roquefort et noix', 'roquefort walnuts:20');
  Fr('Munster au cumin et pain', 'munster cumin bread:0.15');
  Fr('Morbier et baguette', 'morbier baguette:0.3');
  Fr('Feta aux herbes et concombre', 'feta herbs cucumber:0.5 oil');
  Fr('Mozzarella, tomates cerises et basilic', 'mozzarella cherry:150 basil oil');
  Fr('Chèvre, miel et pomme', 'goat honey apple:1');
  Fr('Camembert et pomme', 'camembert apple:1');
  Fr('Comté et raisin', 'comte grapes:150');
  Fr('Emmental et poire', 'emmental pear:1');
  Fr('Brie et raisin', 'brie grapes:150');
  Fr('Ricotta aux herbes et radis', 'ricotta chives radish:0.5 oil');
  Fr('Copeaux de parmesan et poire', 'parmesan:60 pear:1');
  Fr('Tomme, noix et pain', 'tomme walnuts:20 bread:0.15');
  Fr('Cantal et baguette', 'cantal baguette:0.3');
  Fr('Mimolette et raisin', 'mimolette grapes:150');
  Fr('Fromage blanc au cumin et carottes', 'fromageblanc cumin carrot:1');

  const De = (t, min, ing, s, p = 'none') => make({ t, min, p, ing, s, slots: ['lunch', 'dinner'], course: 'dessert' });
  De('Clémentines et graines de courge grillées', 5, 'clementine seeds:20', 'Griller les graines à sec.@3 / Servir avec les clémentines.');
  De('Kiwis en rondelles', 5, 'kiwi', 'Peler les kiwis et les couper en rondelles.');
  De('Ananas frais en morceaux', 8, 'pineapple', 'Peler l’ananas et le couper en morceaux.');
  De('Mangue au citron', 5, 'mango lemon', 'Couper la mangue en dés et arroser de citron.');
  De('Fruits rouges au sirop d’érable', 3, 'berries maple', 'Servir les fruits rouges avec un filet de sirop d’érable.');
  De('Raisin et pomme au citron', 5, 'grapes:200 apple:1 lemon', 'Mélanger le raisin et la pomme en dés avec le citron.');
  De('Poires pochées à la cannelle', 20, 'pear:3 sugar cinnamon', 'Pocher les poires dans l’eau sucrée à la cannelle.@15');
  De('Compote pomme-poire', 20, 'apple:2 pear:1 sugar:15', 'Couper les fruits. / Mijoter à couvert.@15');
  De('Compote pomme-banane', 15, 'apple:2 banana:1 cinnamon', 'Cuire les pommes.@10 / Ajouter la banane et écraser.');
  De('Salade d’agrumes', 8, 'orange:2 clementine:2', 'Peler les agrumes à vif et mélanger.');
  De('Salade kiwi-banane', 5, 'kiwi:2 banana:2', 'Couper les fruits et mélanger.');
  De('Pudding de chia au lait de coco', 10, 'chia coconut:150 oatmilk:150 mango:0.5', 'Mélanger chia, lait de coco et boisson d’avoine. / Laisser gonfler et garnir de mangue.');
  De('Mousse au chocolat végétale', 10, 'tofu:200 cocoa:3 maple:2', 'Mixer tofu, cacao et sirop d’érable. / Réserver au frais.');
  De('Yaourt au soja et fruits rouges', 5, 'soyyogurt berries:150', 'Répartir le yaourt au soja et ajouter les fruits rouges.');
  De('Yaourt au soja, banane et cannelle', 5, 'soyyogurt banana:1 cinnamon', 'Mélanger le yaourt au soja, la banane et la cannelle.');
  De('Bananes poêlées au sirop d’érable', 10, 'banana:3 maple', 'Poêler les bananes avec le sirop d’érable.@6');
  De('Pommes râpées au citron et raisins secs', 5, 'apple:3 lemon raisins:30', 'Râper les pommes, ajouter citron et raisins secs.');
  De('Pruneaux et abricots secs', 3, 'prunes apricot', 'Servir les fruits secs en coupelle.');
  De('Dattes et amandes', 3, 'dates almonds', 'Garnir les dattes d’une amande.');
  De('Riz au lait de coco', 25, 'rice:80 coconut:200 oatmilk:300 sugar:20', 'Cuire le riz dans le lait de coco et la boisson d’avoine.@20');
  De('Semoule au lait de soja', 15, 'semolina:60 soymilk:400 sugar:25', 'Porter la boisson de soja à ébullition et verser la semoule.@8');
  De('Crumble pomme-avoine', 30, 'apple:3 oats:80 sugar maple oil', 'Disposer les pommes dans un plat. / Couvrir d’avoine, sucre et huile puis cuire.@25');
  De('Fromage blanc aux fruits rouges', 5, 'fromageblanc berries:150 sugar:10', 'Mélanger le fromage blanc et les fruits rouges.', 'laitier');
  De('Yaourt à la poire', 5, 'yogurt pear:1', 'Couper la poire et la mélanger au yaourt.', 'laitier');
  De('Crème au chocolat maison', 15, 'milk:400 choco:60 egg:2 sugar:20', 'Chauffer le lait avec le chocolat. / Lier avec les jaunes d’œufs.@8', 'laitier');
  De('Île flottante simplifiée', 20, 'milk:400 egg:3 sugar:40', 'Pocher les blancs montés.@5 / Préparer la crème anglaise.@8', 'laitier');
  De('Clafoutis aux poires', 35, 'pear:2 egg:2 milk:200 flour:60 sugar:40', 'Mélanger œufs, lait, farine et sucre. / Verser sur les poires et cuire.@30', 'laitier');
  De('Tarte fine aux pommes', 35, 'apple:3 flour:120 butter:60 sugar:20', 'Préparer une pâte rapide. / Garnir de pommes et cuire.@25');
  De('Mousse de fromage blanc au citron', 8, 'fromageblanc lemon sugar:20', 'Fouetter le fromage blanc avec citron et sucre.', 'laitier');
  De('Yaourt au cacao', 5, 'yogurt cocoa:1 sugar:15', 'Mélanger yaourt, cacao et sucre.', 'laitier');
  De('Ananas poêlé à la cannelle', 10, 'pineapple cinnamon sugar:10', 'Poêler l’ananas avec la cannelle.@8');
  De('Salade de fruits d’hiver', 8, 'orange:1 kiwi:1 clementine:2', 'Couper les fruits et mélanger.');
  De('Bananes écrasées au citron', 5, 'banana:3 lemon', 'Écraser les bananes avec le citron.');

  const B = (t, min, p, ing, s) => make({ t, min, p, ing, s, slots: ['breakfast'], course: 'plat', c: 1 });
  B('Porridge poire-cannelle au soja', 10, 'legumineuse', 'oats soymilk:600 pear:2 cinnamon', 'Cuire les flocons dans la boisson de soja.@6 / Ajouter la poire et la cannelle.');
  B('Porridge banane-cacao au soja', 10, 'legumineuse', 'oats soymilk:600 banana:2 cocoa:2', 'Cuire les flocons avec le cacao.@6 / Ajouter la banane.');
  B('Flocons d’avoine trempés aux fruits rouges', 5, 'legumineuse', 'oats soymilk:500 berries:150', 'Laisser tremper les flocons. / Ajouter les fruits rouges.');
  B('Bol de quinoa aux fruits', 20, 'legumineuse', 'quinoa:150 oatmilk:400 apple:1 banana:1 cinnamon', 'Cuire le quinoa.@15 / Servir avec les fruits et la cannelle.');
  B('Polenta sucrée aux fruits', 15, 'none', 'polenta:120 soymilk:500 maple apple:1', 'Cuire la polenta dans la boisson de soja.@10 / Servir avec la pomme et le sirop d’érable.');
  B('Galettes de sarrasin à la compote', 20, 'none', 'buckwheat:150 apple:2 sugar:10 oil', 'Préparer et cuire les galettes.@12 / Servir avec la compote de pommes.');
  B('Crêpes de sarrasin à la banane', 20, 'none', 'buckwheat:150 banana:2 maple oil', 'Cuire les crêpes de sarrasin.@12 / Garnir de banane et de sirop d’érable.');
  B('Tofu brouillé et pommes de terre', 20, 'legumineuse', 'tofu:300 potato:400 turmeric onion:0.5 oil', 'Faire sauter les pommes de terre.@12 / Émietter le tofu avec le curcuma.@6');
  B('Riz au lait de soja et cannelle', 20, 'legumineuse', 'rice:120 soymilk:600 sugar:20 cinnamon', 'Cuire le riz dans la boisson de soja.@18 / Saupoudrer de cannelle.');
  B('Smoothie banane-avoine', 5, 'none', 'banana:3 oats:80 oatmilk:600', 'Mixer tous les ingrédients.');
  B('Smoothie mangue-soja', 5, 'legumineuse', 'mango soymilk:600 oats:60', 'Mixer tous les ingrédients.');
  B('Yaourt au soja, kiwi et graines', 5, 'legumineuse', 'soyyogurt:4 kiwi:2 seeds', 'Répartir le yaourt au soja et garnir de kiwi et de graines.');
  B('Yaourt au soja, poire et avoine', 5, 'legumineuse', 'soyyogurt:4 pear:2 oats:60', 'Mélanger le yaourt au soja, la poire et les flocons.');
  B('Tartines de confiture maison', 10, 'none', 'bread apple:2 sugar:20 lemon', 'Cuire les pommes râpées avec sucre et citron.@8 / Tartiner le pain.');
  B('Tartines avocat, tomate et citron', 8, 'none', 'bread avocado tomato:2 lemon', 'Écraser l’avocat sur le pain et ajouter la tomate.');
  B('Tartines tahin-banane', 5, 'none', 'bread tahini banana:2', 'Tartiner le pain de tahin et ajouter la banane.');
  B('Tartines houmous-concombre', 10, 'legumineuse', 'bread chickpeas:100 tahini:1 lemon cucumber:0.5', 'Mixer le houmous et tartiner avec le concombre.');
  B('Œufs au plat et pommes de terre', 20, 'oeuf', 'egg:6 potato:500 oil', 'Faire sauter les pommes de terre.@15 / Cuire les œufs au plat.@4');
  B('Omelette aux tomates et pommes de terre', 20, 'oeuf', 'egg:6 tomato:2 potato:400 oil', 'Faire sauter les pommes de terre.@12 / Cuire l’omelette aux tomates.@6');
  B('Œufs à la coque et mouillettes', 10, 'oeuf', 'egg:4 bread:0.4 butter:10', 'Cuire les œufs à la coque.@3 / Servir avec des mouillettes beurrées.');
  B('Pancakes à la banane', 20, 'oeuf', 'flour:150 egg:2 milk:200 banana:2', 'Mélanger la pâte. / Cuire les pancakes.@12');
  B('Pancakes sans gluten à la pomme', 20, 'oeuf', 'buckwheat:150 egg:2 soymilk:250 apple:2', 'Mélanger la pâte avec la pomme râpée. / Cuire les pancakes.@12');
  B('Fromage blanc, kiwi et graines de courge', 5, 'laitier', 'fromageblanc:400 kiwi:2 seeds', 'Répartir le fromage blanc et garnir.');
  B('Yaourt, mangue et avoine', 5, 'laitier', 'yogurt:4 mango:1 oats:60', 'Mélanger yaourt, mangue et flocons.');
  B('Semoule au lait et raisins secs', 15, 'laitier', 'semolina:100 milk:600 sugar:20 raisins:30', 'Cuire la semoule dans le lait.@8 / Ajouter les raisins secs.');
  B('Pain perdu à la pomme', 15, 'oeuf', 'bread egg:2 milk:200 apple:1 cinnamon', 'Tremper le pain dans l’œuf et le lait. / Dorer avec la pomme.@8');
  B('Bol de riz au lait d’avoine et fruits', 15, 'none', 'rice:150 oatmilk:400 pear:1 banana:1', 'Cuire le riz.@12 / Servir avec les fruits.');
  B('Pudding de chia à la banane', 5, 'legumineuse', 'chia:60 soymilk:400 banana:2', 'Mélanger chia et boisson de soja, laisser gonfler et garnir de banane.');
  B('Tartines de ricotta et poire', 5, 'laitier', 'bread ricotta pear:1', 'Tartiner la ricotta et ajouter la poire.');
  B('Galettes de pommes de terre et œuf', 20, 'oeuf', 'potato:500 egg:4 onion:0.5 oil', 'Râper les pommes de terre et former des galettes.@12 / Servir avec un œuf.');
  B('Muesli maison aux fruits secs', 5, 'none', 'oats raisins apricot:30 seeds oatmilk:500', 'Mélanger flocons, fruits secs et graines, puis ajouter la boisson d’avoine.');
  B('Compote tiède et yaourt', 15, 'laitier', 'apple:3 yogurt:4 cinnamon', 'Cuire la compote.@12 / Servir avec le yaourt.');

  const S = (t, min, p, ing, s) => make({ t, min, p, ing, s, slots: ['snack'], course: 'plat', c: 1 });
  S('Pomme et amandes', 2, 'none', 'apple:3 almonds', 'Servir les pommes avec quelques amandes.');
  S('Poire et noix', 2, 'none', 'pear:3 walnuts', 'Servir les poires avec quelques noix.');
  S('Clémentines et graines de courge', 2, 'none', 'clementine seeds', 'Servir les clémentines avec les graines.');
  S('Kiwi et banane', 3, 'none', 'kiwi:2 banana:2', 'Couper les fruits et servir.');
  S('Bâtonnets de carotte et houmous', 10, 'legumineuse', 'carrot:3 chickpeas:100 tahini:1 lemon', 'Mixer le houmous et servir avec les carottes.');
  S('Concombre et dip de haricots blancs', 10, 'legumineuse', 'cucumber:1 whitebeans:100 lemon garlic', 'Mixer les haricots blancs avec citron et ail. / Servir avec le concombre.');
  S('Tartine aux amandes mixées', 5, 'none', 'bread:0.3 almonds:50 honey', 'Mixer les amandes et tartiner le pain.');
  S('Pain et compote de pommes', 15, 'none', 'bread:0.3 apple:2 cinnamon', 'Cuire la compote.@12 / Servir avec le pain.');
  S('Galettes de sarrasin à la banane', 20, 'none', 'buckwheat:100 banana:2 oil', 'Cuire de petites galettes.@12 / Garnir de banane.');
  S('Boules d’énergie dattes-avoine', 10, 'none', 'dates:100 oats:80 cocoa:1', 'Mixer et former des boules.');
  S('Barres d’avoine aux raisins secs', 25, 'none', 'oats:150 banana:2 raisins:30', 'Mélanger et cuire au four.@20');
  S('Muffins à la pomme', 30, 'oeuf', 'flour:150 egg:2 apple:2 sugar:50 milk:100 yeast', 'Mélanger la pâte avec les pommes. / Cuire en moules.@20');
  S('Cookies banane-avoine sans œuf', 20, 'none', 'oats:120 banana:2 cocoa:1', 'Écraser les bananes, mélanger et cuire.@15');
  S('Yaourt au soja, mangue et graines', 3, 'legumineuse', 'soyyogurt mango:0.5 seeds:20', 'Servir le yaourt au soja avec la mangue et les graines.');
  S('Fromage blanc et poire', 3, 'laitier', 'fromageblanc pear:2', 'Servir le fromage blanc avec la poire.');
  S('Smoothie fruits rouges-banane', 5, 'none', 'berries:150 banana:2 oatmilk:400', 'Mixer tous les ingrédients.');
  S('Pois chiches grillés au paprika', 20, 'legumineuse', 'chickpeas:120 paprika oil', 'Griller les pois chiches au paprika.@15');
  S('Radis et fromage frais', 5, 'laitier', 'radish fromageblanc:200 chives', 'Servir les radis avec le fromage blanc aux herbes.');
  S('Tartine de chèvre et pomme', 5, 'laitier', 'bread:0.3 goat:80 apple:1', 'Tartiner le chèvre et ajouter la pomme.');
  S('Œuf dur et tomates cerises', 12, 'oeuf', 'egg:4 cherry:150', 'Cuire les œufs durs.@10 / Servir avec les tomates cerises.');
  S('Gâteau au yaourt et poire', 35, 'laitier', 'yogurt:1 flour:150 egg:2 sugar:60 pear:1 yeast', 'Mélanger la pâte. / Ajouter la poire et cuire.@30');
  S('Crêpes à la pomme', 25, 'oeuf', 'flour:120 egg:2 milk:250 apple:2', 'Préparer la pâte et cuire les crêpes.@15 / Garnir de pommes poêlées.');
  S('Pain de polenta maison', 30, 'none', 'polenta:120 flour:60 soymilk:200 yeast oil', 'Mélanger et cuire au four.@25');
  S('Salade de fruits et graines', 5, 'none', 'apple:1 pear:1 banana:1 seeds:20', 'Couper les fruits et parsemer de graines.');
  S('Tartine tahin et pomme', 5, 'none', 'bread:0.3 tahini:2 apple:1', 'Tartiner le tahin et ajouter la pomme.');
  S('Compote de poires et amandes', 15, 'none', 'pear:3 almonds:20', 'Cuire la compote.@12 / Parsemer d’amandes.');
  S('Banane et cacao', 3, 'none', 'banana:3 cocoa:1', 'Saupoudrer les bananes de cacao.');
  S('Raisin et fromage', 3, 'laitier', 'grapes:250 emmental:60', 'Servir le raisin avec quelques dés d’emmental.');
  S('Ananas au lait de coco', 5, 'none', 'pineapple coconut:50', 'Couper l’ananas et arroser d’un peu de lait de coco.');
  S('Galettes de riz maison à la banane', 20, 'none', 'rice:100 banana:2 oil', 'Cuire le riz.@12 / Former des galettes avec la banane et dorer.@6');

  // Budget-friendly dishes built on a shared core basket.
  En('Carottes râpées au citron', 8, 'carrot:3 lemon oil', 'Râper les carottes et assaisonner au citron.');
  En('Salade de pommes de terre aux herbes', 20, 'potato:300 parsley mustard oil', 'Cuire les pommes de terre.@15 / Assaisonner avec moutarde et persil.');
  En('Chou blanc au citron', 8, 'cabbage:250 lemon oil', 'Émincer le chou blanc et assaisonner au citron.');
  En('Soupe de chou et carottes', 20, 'cabbage:200 carrot:2 onion oil', 'Faire revenir l’oignon.@3 / Cuire chou et carottes.@15');
  En('Tomates et oignons', 5, 'tomato:2 onion:0.5 oil', 'Couper tomates et oignon et arroser d’huile.');
  En('Concombre à la moutarde', 5, 'cucumber:0.75 mustard oil', 'Couper le concombre et assaisonner à la moutarde.');
  En('Betteraves au cumin', 5, 'beet:250 cumin lemon oil', 'Couper les betteraves et assaisonner au cumin et au citron.');
  En('Salade de maïs et concombre', 5, 'corn:100 cucumber:0.5 lemon oil', 'Mélanger maïs et concombre avec le citron.');
  En('Velouté de carottes et lentilles corail', 20, 'carrot:3 coral:60 onion oil', 'Cuire carottes, lentilles corail et oignon puis mixer.@15', 'legumineuse');
  En('Courgettes poêlées à l’ail', 12, 'zucchini:1 garlic oil', 'Poêler les courgettes à l’ail.@8');
  En('Salade verte et maïs', 5, 'lettuce:0.3 corn:80 mustard oil', 'Mélanger salade et maïs avec la vinaigrette.');
  En('Petits pois et carottes', 12, 'peas:150 carrot:2 oil', 'Cuire carottes et petits pois.@10 / Servir tiède.');
  En('Soupe à l’oignon maison', 25, 'onion:3 potato:100 thyme oil', 'Faire fondre les oignons.@10 / Ajouter pomme de terre et eau puis cuire.@12');
  En('Poireaux et carottes en vinaigrette', 20, 'leek:1 carrot:2 mustard oil', 'Cuire poireau et carottes.@15 / Assaisonner à la vinaigrette.');

  Fr('Fromage blanc aux fines herbes', 'fromageblanc:250 parsley chives');
  Fr('Fromage blanc et concombre', 'fromageblanc:250 cucumber:0.5');
  Fr('Fromage blanc et radis', 'fromageblanc:250 radish:0.5');
  Fr('Fromage blanc, ail et persil', 'fromageblanc:250 garlic:1 parsley');
  Fr('Emmental et baguette', 'emmental:80 baguette:0.25');
  Fr('Emmental et pomme', 'emmental:80 apple:1');
  Fr('Emmental et concombre', 'emmental:80 cucumber:0.5');
  Fr('Camembert et baguette', 'camembert:80 baguette:0.25');
  Fr('Camembert et poire', 'camembert:80 pear:1');
  Fr('Brie et pomme', 'brie:80 apple:1');
  Fr('Brie et pain de campagne', 'brie:80 bread:0.15');
  Fr('Feta et tomate', 'feta:80 tomato:1 oil');
  Fr('Feta et salade', 'feta:80 lettuce:0.25 oil');
  Fr('Chèvre et pomme', 'goat:80 apple:1');
  Fr('Chèvre et salade', 'goat:80 lettuce:0.25 oil');
  Fr('Mozzarella et concombre', 'mozzarella:100 cucumber:0.5 oil');
  Fr('Mimolette et baguette', 'mimolette:80 baguette:0.25');
  Fr('Cantal et pomme', 'cantal:80 apple:1');
  Fr('Tomme et poire', 'tomme:80 pear:1');
  Fr('Comté et baguette', 'comte:80 baguette:0.25');

  De('Pomme au four et raisins secs', 25, 'apple:3 raisins:20 cinnamon', 'Garnir les pommes de raisins secs et cuire au four.@20');
  De('Banane et pomme poêlées', 10, 'banana:2 apple:1 cinnamon', 'Poêler banane et pomme à la cannelle.@8');
  De('Orange et banane', 5, 'orange:2 banana:1', 'Couper les fruits et mélanger.');
  De('Clémentine et pomme', 5, 'clementine:3 apple:1', 'Couper les fruits et mélanger.');
  De('Kiwi et orange', 5, 'kiwi:2 orange:1', 'Peler et couper les fruits.');
  De('Poire et cannelle', 5, 'pear:3 cinnamon', 'Couper les poires et saupoudrer de cannelle.');
  De('Compote de bananes au citron', 8, 'banana:3 lemon cinnamon', 'Écraser les bananes avec citron et cannelle.');
  De('Salade pomme-kiwi', 5, 'apple:2 kiwi:2', 'Couper les fruits et mélanger.');
  De('Salade poire-orange', 5, 'pear:2 orange:1', 'Couper les fruits et mélanger.');
  De('Salade banane-clémentine', 5, 'banana:2 clementine:2', 'Couper les fruits et mélanger.');
  De('Fromage blanc à la banane', 5, 'fromageblanc banana:1 cinnamon', 'Mélanger fromage blanc, banane et cannelle.', 'laitier');
  De('Fromage blanc à la pomme', 5, 'fromageblanc apple:1 cinnamon', 'Mélanger fromage blanc et pomme râpée.', 'laitier');
  De('Yaourt à la banane', 5, 'yogurt banana:1', 'Mélanger yaourt et banane.', 'laitier');
  De('Yaourt au kiwi', 5, 'yogurt kiwi:2', 'Mélanger yaourt et kiwi.', 'laitier');
  De('Riz au lait à la cannelle', 25, 'rice:80 milk:500 sugar:25 cinnamon', 'Cuire le riz dans le lait sucré.@20 / Ajouter la cannelle.', 'laitier');
  De('Semoule au lait', 12, 'semolina:60 milk:500 sugar:25', 'Cuire la semoule dans le lait sucré.@8', 'laitier');
  De('Crème de polenta à la cannelle', 12, 'polenta:50 milk:400 sugar:20 cinnamon', 'Cuire la polenta dans le lait sucré.@8', 'laitier');
  De('Pommes caramélisées au four', 25, 'apple:3 sugar:20', 'Enfourner les pommes sucrées.@20');
  De('Bananes au four', 15, 'banana:3 cinnamon lemon', 'Enfourner les bananes avec cannelle et citron.@12');
  De('Compote de pommes au citron', 15, 'apple:3 lemon', 'Cuire les pommes avec le citron.@12');
  De('Yaourt au soja et pomme', 5, 'soyyogurt apple:1 cinnamon', 'Mélanger yaourt au soja et pomme.');
  De('Yaourt au soja et poire', 5, 'soyyogurt pear:1', 'Mélanger yaourt au soja et poire.');
  De('Riz au lait de soja et banane', 20, 'rice:80 soymilk:500 banana:1 sugar:15', 'Cuire le riz dans la boisson de soja.@18 / Ajouter la banane.');
  De('Polenta sucrée au soja', 12, 'polenta:50 soymilk:400 sugar:20 cinnamon', 'Cuire la polenta dans la boisson de soja.@8');

  B('Riz au lait de soja et pomme', 20, 'legumineuse', 'rice:120 soymilk:600 apple:2 cinnamon', 'Cuire le riz dans la boisson de soja.@18 / Ajouter la pomme.');
  B('Polenta au soja et banane', 12, 'legumineuse', 'polenta:120 soymilk:600 banana:2', 'Cuire la polenta dans la boisson de soja.@8 / Ajouter la banane.');
  B('Galettes de sarrasin et pomme', 20, 'none', 'buckwheat:150 apple:2 cinnamon oil', 'Cuire les galettes.@12 / Garnir de pomme.');
  B('Galettes de riz et œuf', 20, 'oeuf', 'rice:120 egg:4 oil', 'Cuire le riz.@12 / Former des galettes avec l’œuf et dorer.@6');
  B('Œufs brouillés et pommes de terre', 20, 'oeuf', 'egg:6 potato:500 oil', 'Faire sauter les pommes de terre.@12 / Brouiller les œufs.@4');
  B('Yaourt au soja, pomme et cannelle', 5, 'legumineuse', 'soyyogurt:4 apple:2 cinnamon', 'Mélanger yaourt au soja, pomme et cannelle.');
  B('Yaourt au soja et banane', 5, 'legumineuse', 'soyyogurt:4 banana:2', 'Mélanger yaourt au soja et banane.');
  B('Smoothie banane-soja', 5, 'legumineuse', 'banana:3 soymilk:600 cinnamon', 'Mixer tous les ingrédients.');
  B('Smoothie pomme-banane au soja', 5, 'legumineuse', 'apple:2 banana:2 soymilk:500', 'Mixer tous les ingrédients.');
  B('Polenta au lait et pomme', 12, 'laitier', 'polenta:120 milk:600 apple:2 cinnamon', 'Cuire la polenta dans le lait.@8 / Ajouter la pomme.');
  B('Riz au lait et banane', 20, 'laitier', 'rice:120 milk:600 banana:2', 'Cuire le riz dans le lait.@18 / Ajouter la banane.');
  B('Galettes de sarrasin, œuf et fromage', 20, 'oeuf', 'buckwheat:150 egg:4 grated:40 oil', 'Cuire les galettes.@12 / Garnir d’œuf et de fromage.');
  B('Fromage blanc et banane', 5, 'laitier', 'fromageblanc:400 banana:2', 'Mélanger fromage blanc et banane.');
  B('Yaourt, pomme et cannelle', 5, 'laitier', 'yogurt:4 apple:2 cinnamon', 'Mélanger yaourt, pomme et cannelle.');
  B('Porridge banane au lait', 10, 'laitier', 'oats milk:600 banana:2', 'Cuire les flocons dans le lait.@6 / Ajouter la banane.');
  B('Porridge pomme au soja', 10, 'legumineuse', 'oats soymilk:600 apple:2', 'Cuire les flocons dans la boisson de soja.@6 / Ajouter la pomme.');
  B('Tartines de banane écrasée', 5, 'none', 'bread banana:2 cinnamon', 'Écraser la banane sur le pain et saupoudrer de cannelle.');
  B('Tartines œuf dur et tomate', 12, 'oeuf', 'bread egg:4 tomato:2', 'Cuire les œufs durs.@10 / Garnir le pain d’œuf et de tomate.');
  B('Semoule au soja et pomme', 12, 'legumineuse', 'semolina:100 soymilk:600 apple:2 cinnamon', 'Cuire la semoule dans la boisson de soja.@8 / Ajouter la pomme.');
  B('Pommes de terre sautées et tofu', 20, 'legumineuse', 'potato:500 tofu:250 onion:0.5 paprika oil', 'Faire sauter pommes de terre, oignon et tofu au paprika.@15');

  S('Pomme et banane', 2, 'none', 'apple:2 banana:2', 'Couper les fruits et servir.');
  S('Poire et clémentine', 2, 'none', 'pear:2 clementine:2', 'Servir les fruits.');
  S('Orange et kiwi', 3, 'none', 'orange:2 kiwi:2', 'Peler et couper les fruits.');
  S('Tartine de banane', 3, 'none', 'bread:0.3 banana:2', 'Écraser la banane sur le pain.');
  S('Tartine de fromage blanc et concombre', 5, 'laitier', 'bread:0.3 fromageblanc:150 cucumber:0.5', 'Tartiner le fromage blanc et ajouter le concombre.');
  S('Carottes et dip de pois chiches', 8, 'legumineuse', 'carrot:3 chickpeas:100 lemon oil', 'Mixer les pois chiches au citron et servir avec les carottes.');
  S('Galettes de sarrasin à la pomme', 20, 'none', 'buckwheat:100 apple:2 oil', 'Cuire de petites galettes.@12 / Garnir de pomme.');
  S('Polenta grillée et compote', 20, 'none', 'polenta:80 apple:2 oil', 'Cuire la polenta et la griller en tranches.@12 / Servir avec la compote.');
  S('Banane au yaourt de soja', 3, 'legumineuse', 'soyyogurt banana:2 cinnamon', 'Mélanger yaourt au soja, banane et cannelle.');
  S('Fromage blanc et pomme', 3, 'laitier', 'fromageblanc apple:2', 'Mélanger fromage blanc et pomme.');
  S('Œuf dur et concombre', 12, 'oeuf', 'egg:4 cucumber:0.5', 'Cuire les œufs durs.@10 / Servir avec le concombre.');
  S('Riz au lait de soja', 20, 'legumineuse', 'rice:80 soymilk:400 sugar:15', 'Cuire le riz dans la boisson de soja.@18');
  S('Compote de pommes et banane', 15, 'none', 'apple:2 banana:1', 'Cuire les pommes.@12 / Ajouter la banane.');
  S('Smoothie banane-pomme', 5, 'none', 'banana:2 apple:1 soymilk:400', 'Mixer tous les ingrédients.');
}
