/**
 * Conditionnements magasin (packs) — produits bruts / peu transformés uniquement.
 * Pas de plats cuisinés, goûters industriels, sauces prêtes « repas », nuggets, etc.
 * La liste courses achète des packs entiers (arrondi supérieur).
 */

export type PackFamily = 'mass' | 'volume' | 'count' | 'other'

export interface StorePack {
  /** Clé = nom canonique (même que shopping normalizeName) */
  id: string
  label: string
  aisle: string
  /** Contenu d’un pack, dans l’unité de base (g, ml, pce) */
  packSize: number
  family: PackFamily
  /** Libellé pack pour l’UI */
  packLabel: string
  /** Prix d’un pack entier (EUR réf.) */
  packPrice: number
  local?: boolean
}

/** Catalogue packs FR — rayon brut / base cuisine maison. */
export const STORE_PACKS: StorePack[] = [
  // Crèmerie
  { id: 'oeufs', label: 'Œufs', aisle: 'Crèmerie', packSize: 6, family: 'count', packLabel: 'boîte de 6', packPrice: 2.15, local: true },
  { id: 'lait', label: 'Lait', aisle: 'Crèmerie', packSize: 1000, family: 'volume', packLabel: 'brique 1 L', packPrice: 1.05 },
  { id: 'beurre', label: 'Beurre', aisle: 'Crèmerie', packSize: 250, family: 'mass', packLabel: 'plaquette 250 g', packPrice: 2.4 },
  { id: 'yaourt', label: 'Yaourt nature', aisle: 'Crèmerie', packSize: 4, family: 'count', packLabel: 'pack 4 pots', packPrice: 1.8 },
  { id: 'fromage blanc', label: 'Fromage blanc', aisle: 'Crèmerie', packSize: 500, family: 'mass', packLabel: 'pot 500 g', packPrice: 1.6 },
  { id: 'creme fraiche', label: 'Crème fraîche', aisle: 'Crèmerie', packSize: 200, family: 'volume', packLabel: 'pot 20 cl', packPrice: 1.35 },
  { id: 'creme liquide', label: 'Crème liquide', aisle: 'Crèmerie', packSize: 250, family: 'volume', packLabel: 'brique 25 cl', packPrice: 1.2 },
  { id: 'fromage rape', label: 'Fromage râpé', aisle: 'Crèmerie', packSize: 200, family: 'mass', packLabel: 'sachet 200 g', packPrice: 2.1 },
  { id: 'mozzarella', label: 'Mozzarella', aisle: 'Crèmerie', packSize: 125, family: 'mass', packLabel: 'boule 125 g', packPrice: 1.2 },
  { id: 'parmesan', label: 'Parmesan', aisle: 'Crèmerie', packSize: 200, family: 'mass', packLabel: 'morceau 200 g', packPrice: 3.8 },
  { id: 'ricotta', label: 'Ricotta', aisle: 'Crèmerie', packSize: 250, family: 'mass', packLabel: 'pot 250 g', packPrice: 2.4 },
  { id: 'buche de chevre', label: 'Bûche de chèvre', aisle: 'Crèmerie', packSize: 1, family: 'count', packLabel: '1 bûche', packPrice: 2.8, local: true },
  { id: 'fromage gruyere', label: 'Fromage Gruyère', aisle: 'Crèmerie', packSize: 200, family: 'mass', packLabel: 'morceau 200 g', packPrice: 4.5, local: true },
  { id: 'fromage vacherin', label: 'Fromage Vacherin', aisle: 'Crèmerie', packSize: 200, family: 'mass', packLabel: 'morceau 200 g', packPrice: 5.0, local: true },

  // Épicerie de base
  { id: 'farine', label: 'Farine', aisle: 'Épicerie salée', packSize: 1000, family: 'mass', packLabel: 'paquet 1 kg', packPrice: 0.85 },
  { id: 'farine de sarrasin', label: 'Farine de sarrasin', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 2.2 },
  { id: 'sucre', label: 'Sucre', aisle: 'Épicerie sucrée', packSize: 1000, family: 'mass', packLabel: 'paquet 1 kg', packPrice: 1.1 },
  { id: 'riz', label: 'Riz', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.6 },
  { id: 'pates', label: 'Pâtes', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.0 },
  { id: 'semoule', label: 'Semoule', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.3 },
  { id: 'quinoa', label: 'Quinoa', aisle: 'Épicerie salée', packSize: 400, family: 'mass', packLabel: 'paquet 400 g', packPrice: 3.2 },
  { id: 'flocons d avoine', label: 'Flocons d’avoine', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.5 },
  { id: 'lentilles corail', label: 'Lentilles corail', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 2.0 },
  { id: 'lentilles vertes', label: 'Lentilles vertes', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 2.2, local: true },
  { id: 'pois chiches', label: 'Pois chiches secs', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.8 },
  { id: 'haricots rouges', label: 'Haricots rouges secs', aisle: 'Épicerie salée', packSize: 500, family: 'mass', packLabel: 'paquet 500 g', packPrice: 1.9 },
  { id: 'mais', label: 'Maïs en grains', aisle: 'Épicerie salée', packSize: 1, family: 'count', packLabel: 'boîte 140 g nature', packPrice: 0.95 },
  { id: 'tomates concassees', label: 'Tomates concassées', aisle: 'Épicerie salée', packSize: 400, family: 'mass', packLabel: 'boîte 400 g', packPrice: 1.05 },
  { id: 'huile dolive', label: "Huile d'olive", aisle: 'Épicerie salée', packSize: 500, family: 'volume', packLabel: 'bouteille 50 cl', packPrice: 5.5 },
  { id: 'sauce soja', label: 'Sauce soja', aisle: 'Épicerie salée', packSize: 250, family: 'volume', packLabel: 'bouteille 25 cl', packPrice: 2.2 },
  { id: 'moutarde', label: 'Moutarde', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot 200 g', packPrice: 1.4 },
  { id: 'miel', label: 'Miel', aisle: 'Épicerie sucrée', packSize: 250, family: 'mass', packLabel: 'pot 250 g', packPrice: 3.5, local: true },
  { id: 'chocolat noir', label: 'Chocolat noir', aisle: 'Épicerie sucrée', packSize: 100, family: 'mass', packLabel: 'tablette 100 g', packPrice: 1.6 },
  { id: 'thon naturel', label: 'Thon au naturel', aisle: 'Épicerie salée', packSize: 1, family: 'count', packLabel: 'boîte 140 g', packPrice: 1.7 },
  { id: 'lait de coco', label: 'Lait de coco', aisle: 'Épicerie salée', packSize: 400, family: 'volume', packLabel: 'boîte 40 cl', packPrice: 1.8 },
  { id: 'nouilles de riz', label: 'Nouilles de riz', aisle: 'Épicerie salée', packSize: 250, family: 'mass', packLabel: 'paquet 250 g', packPrice: 1.8 },
  { id: 'bouillon legumes', label: 'Bouillon légumes', aisle: 'Épicerie salée', packSize: 1, family: 'count', packLabel: '6 cubes', packPrice: 1.5 },
  { id: 'levure chimique', label: 'Levure chimique', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'sachet', packPrice: 0.35 },
  { id: 'levure de boulanger', label: 'Levure de boulanger', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'sachet 8 g', packPrice: 0.45 },
  { id: 'sel', label: 'Sel', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'boîte / paquet', packPrice: 0.8 },
  { id: 'olives', label: 'Olives', aisle: 'Épicerie salée', packSize: 150, family: 'mass', packLabel: 'pot 150 g', packPrice: 1.8 },
  { id: 'tahin', label: 'Tahin', aisle: 'Épicerie salée', packSize: 300, family: 'mass', packLabel: 'pot 300 g', packPrice: 4.0 },
  { id: 'amandes', label: 'Amandes', aisle: 'Épicerie salée', packSize: 200, family: 'mass', packLabel: 'paquet 200 g', packPrice: 3.5 },
  { id: 'noix', label: 'Noix', aisle: 'Épicerie salée', packSize: 200, family: 'mass', packLabel: 'paquet 200 g', packPrice: 3.2, local: true },
  { id: 'abricots secs', label: 'Abricots secs', aisle: 'Épicerie sucrée', packSize: 250, family: 'mass', packLabel: 'paquet 250 g', packPrice: 2.8 },
  { id: 'cannelle', label: 'Cannelle', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.5 },
  { id: 'cumin', label: 'Cumin', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.4 },
  { id: 'curcuma', label: 'Curcuma', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.4 },
  { id: 'paprika', label: 'Paprika', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.4 },
  { id: 'thym', label: 'Thym', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot / botte', packPrice: 1.2, local: true },
  { id: 'herbes de provence', label: 'Herbes de Provence', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'sachet / pot', packPrice: 1.2 },
  { id: 'epices curry', label: 'Épices curry', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.5 },
  { id: 'epices tajine', label: 'Épices tajine', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 1.8 },
  { id: 'epices tikka', label: 'Épices tikka', aisle: 'Épicerie salée', packSize: 1, family: 'other', packLabel: 'pot', packPrice: 2.0 },

  // Fruits & légumes
  { id: 'bananes', label: 'Bananes', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce / régime', packPrice: 0.35 },
  { id: 'pommes', label: 'Pommes', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 0.4, local: true },
  { id: 'citrons', label: 'Citrons', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 0.4 },
  { id: 'avocats', label: 'Avocat', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 1.3 },
  { id: 'tomates', label: 'Tomates', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce / vrac', packPrice: 0.55, local: true },
  { id: 'tomates cerises', label: 'Tomates cerises', aisle: 'Fruits & légumes', packSize: 250, family: 'mass', packLabel: 'barquette 250 g', packPrice: 2.0, local: true },
  { id: 'carottes', label: 'Carottes', aisle: 'Fruits & légumes', packSize: 1000, family: 'mass', packLabel: 'botte / sachet 1 kg', packPrice: 1.5, local: true },
  { id: 'oignons', label: 'Oignons', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce / filet', packPrice: 0.35, local: true },
  { id: 'ail', label: 'Ail', aisle: 'Fruits & légumes', packSize: 1, family: 'other', packLabel: 'tête / filet', packPrice: 0.8, local: true },
  { id: 'pommes de terre', label: 'Pommes de terre', aisle: 'Fruits & légumes', packSize: 2500, family: 'mass', packLabel: 'filet 2,5 kg', packPrice: 3.5, local: true },
  { id: 'courgettes', label: 'Courgettes', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 0.8, local: true },
  { id: 'aubergines', label: 'Aubergines', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 1.5, local: true },
  { id: 'poivrons', label: 'Poivrons', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 1.1, local: true },
  { id: 'brocoli', label: 'Brocoli', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: '1 tête', packPrice: 1.6, local: true },
  { id: 'concombre', label: 'Concombre', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 0.95, local: true },
  { id: 'champignons', label: 'Champignons', aisle: 'Fruits & légumes', packSize: 250, family: 'mass', packLabel: 'barquette 250 g', packPrice: 1.5, local: true },
  { id: 'epinards frais', label: 'Épinards frais', aisle: 'Fruits & légumes', packSize: 200, family: 'mass', packLabel: 'sachet 200 g', packPrice: 1.8, local: true },
  { id: 'salade', label: 'Salade', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'laitue / batavia', packPrice: 1.5, local: true },
  { id: 'basilic', label: 'Basilic', aisle: 'Fruits & légumes', packSize: 1, family: 'other', packLabel: 'botte / pot', packPrice: 1.5, local: true },
  { id: 'persil', label: 'Persil', aisle: 'Fruits & légumes', packSize: 1, family: 'other', packLabel: 'botte', packPrice: 0.9, local: true },
  { id: 'ciboulette', label: 'Ciboulette', aisle: 'Fruits & légumes', packSize: 1, family: 'other', packLabel: 'botte', packPrice: 0.9, local: true },
  { id: 'gingembre', label: 'Gingembre', aisle: 'Fruits & légumes', packSize: 1, family: 'other', packLabel: 'morceau', packPrice: 0.8 },
  { id: 'poireau', label: 'Poireau', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: 'à la pièce', packPrice: 1.0, local: true },
  { id: 'haricots plats', label: 'Haricots plats', aisle: 'Fruits & légumes', packSize: 500, family: 'mass', packLabel: 'vrac 500 g', packPrice: 2.8, local: true },
  { id: 'haricots verts', label: 'Haricots verts', aisle: 'Fruits & légumes', packSize: 500, family: 'mass', packLabel: 'vrac 500 g', packPrice: 2.5, local: true },
  { id: 'courge butternut', label: 'Courge butternut', aisle: 'Fruits & légumes', packSize: 1, family: 'count', packLabel: '1 pièce', packPrice: 2.5, local: true },

  // Boucherie / poisson
  { id: 'cuisses de poulet', label: 'Cuisses de poulet', aisle: 'Boucherie', packSize: 1000, family: 'mass', packLabel: 'barquette ~1 kg', packPrice: 6.5, local: true },
  { id: 'blancs de poulet', label: 'Blancs de poulet', aisle: 'Boucherie', packSize: 500, family: 'mass', packLabel: 'barquette 500 g', packPrice: 6.0 },
  { id: 'boeuf hache', label: 'Bœuf haché', aisle: 'Boucherie', packSize: 400, family: 'mass', packLabel: 'barquette 400 g', packPrice: 5.5 },
  { id: 'steaks haches', label: 'Steaks hachés', aisle: 'Boucherie', packSize: 4, family: 'count', packLabel: 'pack de 4', packPrice: 6.0 },
  { id: 'boeuf a mijoter', label: 'Bœuf à mijoter', aisle: 'Boucherie', packSize: 500, family: 'mass', packLabel: 'barquette 500 g', packPrice: 7.0 },
  { id: 'filet mignon de porc', label: 'Filet mignon de porc', aisle: 'Boucherie', packSize: 600, family: 'mass', packLabel: 'pièce ~600 g', packPrice: 8.0 },
  { id: 'lardons', label: 'Lardons', aisle: 'Boucherie', packSize: 200, family: 'mass', packLabel: 'barquette 200 g', packPrice: 2.5 },
  { id: 'jambon blanc', label: 'Jambon blanc', aisle: 'Boucherie', packSize: 4, family: 'count', packLabel: 'barquette 4 tr.', packPrice: 2.8 },
  { id: 'saucisses de toulouse', label: 'Saucisses de Toulouse', aisle: 'Boucherie', packSize: 4, family: 'count', packLabel: 'barquette de 4', packPrice: 5.5, local: true },
  { id: 'paves de saumon', label: 'Pavés de saumon', aisle: 'Poissonnerie', packSize: 2, family: 'count', packLabel: 'barquette 2 pavés', packPrice: 7.5 },
  { id: 'filets de cabillaud', label: 'Filets de cabillaud', aisle: 'Poissonnerie', packSize: 400, family: 'mass', packLabel: 'barquette 400 g', packPrice: 7.0 },

  // Boulangerie / boissons cuisine
  { id: 'baguette', label: 'Baguette', aisle: 'Boulangerie', packSize: 1, family: 'count', packLabel: '1 pièce', packPrice: 1.1 },
  { id: 'pain de campagne', label: 'Pain de campagne', aisle: 'Boulangerie', packSize: 1, family: 'count', packLabel: '1 miche / ½', packPrice: 2.2, local: true },
  { id: 'pain', label: 'Pain', aisle: 'Boulangerie', packSize: 1, family: 'count', packLabel: '1 pièce', packPrice: 1.5 },
  { id: 'pain d epices', label: 'Pain d’épices', aisle: 'Boulangerie', packSize: 1, family: 'other', packLabel: 'tranche / pain', packPrice: 2.5 },
  { id: 'vin rouge', label: 'Vin rouge (cuisine)', aisle: 'Boissons', packSize: 750, family: 'volume', packLabel: 'bouteille 75 cl', packPrice: 4.5 },
  { id: 'vin blanc', label: 'Vin blanc', aisle: 'Boissons', packSize: 750, family: 'volume', packLabel: 'bouteille 75 cl', packPrice: 5.5 },
  { id: 'biere brune', label: 'Bière brune', aisle: 'Boissons', packSize: 33, family: 'volume', packLabel: 'bouteille 33 cl', packPrice: 1.8 },
]

const BY_ID = new Map(STORE_PACKS.map((p) => [p.id, p]))

export function packForCanonical(canonical: string): StorePack | undefined {
  return BY_ID.get(canonical)
}

/** Prix d’usage (prorata) pour scoring recettes — pas pour la liste. */
export function usagePrice(
  canonical: string,
  baseQty: number,
  _family: PackFamily,
): number | null {
  const pack = packForCanonical(canonical)
  if (!pack) return null
  if (pack.packSize <= 0) return pack.packPrice
  return (baseQty / pack.packSize) * pack.packPrice
}

export function packsNeeded(baseQty: number, packSize: number): number {
  if (packSize <= 0) return 1
  return Math.max(1, Math.ceil(baseQty / packSize - 1e-9))
}
