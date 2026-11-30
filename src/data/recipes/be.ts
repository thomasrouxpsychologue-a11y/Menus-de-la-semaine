import { ing, recipe } from './helpers'
import type { Recipe } from '../../domain/types'
import { RECIPES_FR } from './fr'

const P = 'be'
const A = {
  fl: 'Fruits & légumes',
  bou: 'Boucherie',
  cre: 'Crèmerie',
  epi: 'Épicerie salée',
  boulang: 'Boulangerie',
} as const

/** Mini-pack BE — cuisine maison + héritage FR. */
const LOCAL_BE: Recipe[] = [
  recipe({
    packId: P, title: 'Carbonnade flamande et frites maison', slots: ['lunch', 'dinner'], timeMin: 60,
    protein: 'viande', hasCarbs: true, hasVeggies: true, cuisines: ['belge'],
    ingredients: [
      ing('Bœuf à mijoter', A.bou, 700, 'g', 9.0),
      ing('Bière brune', 'Boissons', 33, 'cl', 1.8),
      ing('Pain d’épices', A.boulang, 2, 'tr.', 0.8),
      ing('Oignons', A.fl, 3, 'pce', 0.8, true),
      ing('Pommes de terre', A.fl, 1, 'kg', 1.5, true),
      ing('Huile d’olive', A.epi, 5, 'cl', 0.6),
    ],
    steps: [
      { text: 'Couper le bœuf en cubes. Faire dorer à feu vif, réserver.' },
      { text: 'Faire fondre les oignons émincés. Remettre la viande, napper de bière, ajouter le pain d’épices émietté.' },
      { text: 'Mijoter à couvert 45 min à feu doux jusqu’à viande fondante.', timerMin: 45 },
      { text: 'Frites maison : tailler les pommes de terre en bâtonnets, rincer, sécher. Première friture 5 min à 150 °C, égoutter ; deuxième à 180 °C jusqu’à doré.', timerMin: 12 },
      { text: 'Servir la carbonnade avec les frites croustillantes.' },
    ],
  }),
  recipe({
    packId: P, title: 'Gaufres liégeoises maison', slots: ['snack', 'breakfast'], timeMin: 40,
    hasCarbs: true, protein: 'oeuf', cuisines: ['belge'], allergens: ['gluten', 'oeuf', 'lait'], dietTags: ['vege'],
    ingredients: [
      ing('Farine', A.epi, 250, 'g', 0.4),
      ing('Beurre', A.cre, 100, 'g', 1.1),
      ing('Sucre', 'Épicerie sucrée', 80, 'g', 0.2),
      ing('Œufs', A.cre, 2, 'pce', 0.6, true),
      ing('Lait', A.cre, 10, 'cl', 0.15),
      ing('Levure de boulanger', A.epi, 1, 'sachet', 0.45),
    ],
    steps: [
      { text: 'Délayer la levure dans le lait tiède. Mélanger farine, sucre, œufs, beurre fondu et levure jusqu’à pâte souple.' },
      { text: 'Laisser lever 20 min à température ambiante.', timerMin: 20 },
      { text: 'Cuire dans un gaufrier chaud 3–4 min par gaufre jusqu’à doré.', timerMin: 12 },
      { text: 'Laisser tiédir légèrement avant de déguster.' },
    ],
  }),
]

export const RECIPES_BE: Recipe[] = [
  ...LOCAL_BE,
  ...RECIPES_FR.map((r) => ({ ...r, packId: P, id: `be-${r.id}` })),
]
