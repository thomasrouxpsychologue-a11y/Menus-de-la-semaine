import { ing, recipe } from './helpers'
import type { Recipe } from '../../domain/types'
import { RECIPES_FR } from './fr'

const P = 'ch'
const A = {
  fl: 'Fruits & légumes',
  bou: 'Boucherie',
  cre: 'Crèmerie',
  epi: 'Épicerie salée',
  boulang: 'Boulangerie',
} as const

const LOCAL_CH: Recipe[] = [
  recipe({
    packId: P, title: 'Rösti croustillants et œufs au plat', slots: ['lunch', 'dinner', 'breakfast'], timeMin: 35,
    protein: 'oeuf', hasCarbs: true, cuisines: ['suisse'], allergens: ['oeuf'], dietTags: ['vege'],
    ingredients: [
      ing('Pommes de terre', A.fl, 800, 'g', 2.0, true),
      ing('Œufs', A.cre, 4, 'pce', 1.5, true),
      ing('Beurre', A.cre, 40, 'g', 0.5),
      ing('Oignon', A.fl, 1, 'pce', 0.35, true),
    ],
    steps: [
      { text: 'Éplucher et râper les pommes de terre. Les presser fortement dans un torchon pour extraire l’eau.' },
      { text: 'Mélanger avec l’oignon émincé, saler, poivrer.' },
      { text: 'Faire fondre le beurre dans une poêle. Former un galet, tasser, dorer 8–10 min par face à feu moyen.', timerMin: 18 },
      { text: 'Dans une seconde poêle, cuire les œufs au plat. Servir sur le rösti croustillant.' },
    ],
  }),
  recipe({
    packId: P, title: 'Fondue moitié-moitié maison', slots: ['dinner'], timeMin: 35,
    protein: 'laitier', hasCarbs: true, cuisines: ['suisse'], allergens: ['lait', 'gluten'], dietTags: ['vege'],
    ingredients: [
      ing('Fromage Gruyère', A.cre, 400, 'g', 8.0, true),
      ing('Fromage Vacherin', A.cre, 400, 'g', 8.0, true),
      ing('Vin blanc', 'Boissons', 30, 'cl', 4.0),
      ing('Pain', A.boulang, 1, 'pce', 2.5),
      ing('Ail', A.fl, 1, 'gousse', 0.1, true),
    ],
    steps: [
      { text: 'Frotter le caquelon avec la gousse d’ail. Couper le pain en cubes.' },
      { text: 'Râper les fromages. Chauffer le vin à feu doux, ajouter le fromage par poignées en remuant en 8.', timerMin: 12 },
      { text: 'Quand la fondue est lisse et nappe la cuillère, poivrer. Servir immédiatement avec le pain.' },
    ],
  }),
]

export const RECIPES_CH: Recipe[] = [
  ...LOCAL_CH,
  ...RECIPES_FR.map((r) => ({ ...r, packId: P, id: `ch-${r.id}` })),
]
