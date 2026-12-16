export type ProductCategory = 'all' | 'crousty' | 'tenders-sides' | 'sauces-desserts';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  /** Laisser null tant que le tarif officiel de l'établissement n'est pas confirmé. */
  price: number | null;
  priceLabel: string;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
  imageScaleClass?: string;
  featured?: boolean;
}

export const PRODUCT_FILTERS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'Toute la carte' },
  { id: 'crousty', label: 'Barquettes Crousty' },
  { id: 'tenders-sides', label: 'Tenders & Sides' },
  { id: 'sauces-desserts', label: 'Sauces & Desserts' },
];

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_crousty_feast_1797356992142.jpg',
  alt: 'Barquette Tasty Crousty composée de poulet croustillant doré sur riz parfumé, nappée de sauces gourmandes',
};

export const UNIVERSE_MEDIA = [
  {
    id: 'universe-crunch',
    src: '/src/assets/images/product_crousty_original_1797356991419.jpg',
    alt: 'Présentation éditoriale d’une barquette de poulet croustillant sur riz basmati',
    title: 'La signature en barquette',
    caption: 'Poulet doré, riz chaud et finition sauce au moment du service.',
  },
  {
    id: 'universe-tenders',
    src: '/src/assets/images/product_tenders_sauces_1797356993835.jpg',
    alt: 'Tenders panés dorés accompagnés de trois ramequins de sauces gourmandes',
    title: 'Un croustillant net',
    caption: 'Des pièces généreuses pensées pour garder toute leur texture.',
  },
  {
    id: 'universe-daily',
    src: '/src/assets/images/product_crousty_daily_1797356992679.jpg',
    alt: 'Box noire Tasty Crousty ouverte avec poulet croustillant et riz parfumé',
    title: 'L’esprit street-food',
    caption: 'Un format nomade conçu pour la pause déjeuner comme pour le soir.',
  },
];

/**
 * Catalogue facilement modifiable.
 * Aucun prix ni ingrédient officiel non vérifié n'est inventé.
 * Renseignez `price` (ex: 10.9) pour afficher le tarif confirmé en euros.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: 'crousty-original',
    name: 'Crousty Original',
    category: 'crousty',
    categoryLabel: 'Barquette signature',
    description:
      'La référence maison : morceaux de poulet croustillant sur une base de riz parfumé, à personnaliser avec votre sauce. Composition détaillée disponible sur la fiche du restaurant.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_crousty_original_1797356991419.jpg',
    imageAlt: 'Visuel illustratif du Crousty Original : poulet croustillant sur riz et sauce blanche',
    featured: true,
  },
  {
    id: 'crousty-daily',
    name: 'Crousty Daily',
    category: 'crousty',
    categoryLabel: 'Barquette du quotidien',
    description:
      'Le format pensé pour les envies rapides : poulet doré, riz chaud et sauce gourmande au choix selon la carte de votre établissement.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_crousty_daily_1797356992679.jpg',
    imageAlt: 'Visuel illustratif du Crousty Daily : barquette noire ouverte avec riz doré et poulet croustillant',
    featured: true,
  },
  {
    id: 'crousty-mixte',
    name: 'Crousty Mixte',
    category: 'crousty',
    categoryLabel: 'Barquette généreuse',
    description:
      'Une assiette généreuse réunissant plusieurs pièces croustillantes sur lit de riz, idéale pour varier les textures et partager deux sauces.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_crousty_mixte_1797356994732.jpg',
    imageAlt: 'Visuel illustratif du Crousty Mixte : assortiment de bouchées croustillantes, tenders, riz et sauces',
    featured: true,
  },
  {
    id: 'tenders',
    name: 'Tenders',
    category: 'tenders-sides',
    categoryLabel: 'Poulet pané',
    description:
      'Filets de poulet croustillants servis chauds, à tremper dans nos sauces gourmandes. Disponibles selon les formats proposés par chaque restaurant.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_tenders_sauces_1797356993835.jpg',
    imageAlt: 'Visuel illustratif des tenders croustillants dorés sur ardoise',
    imagePositionClass: 'object-left',
  },
  {
    id: 'accompagnements',
    name: 'Accompagnements',
    category: 'tenders-sides',
    categoryLabel: 'Sides chauds',
    description:
      'Frites croustillantes et compléments salés sélectionnés pour accompagner vos barquettes et tenders. Disponibilité variable selon l’établissement.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_sides_desserts_1797356994660.jpg',
    imageAlt: 'Visuel illustratif d’accompagnements chauds et frites assaisonnées',
    imagePositionClass: 'object-left',
  },
  {
    id: 'sauces',
    name: 'Sauces',
    category: 'sauces-desserts',
    categoryLabel: 'Sélection gourmande',
    description:
      'Douces, crémeuses, fromagères ou relevées : retrouvez la liste exacte des sauces proposées directement sur la page de commande de votre restaurant.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_tenders_sauces_1797356993835.jpg',
    imageAlt: 'Visuel illustratif de trois sauces gourmandes en ramequins',
    imagePositionClass: 'object-right',
    imageScaleClass: 'scale-[1.35] origin-right',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    category: 'sauces-desserts',
    categoryLabel: 'Touche sucrée',
    description:
      'Pour conclure le repas sur une note sucrée. La sélection de desserts peut varier selon le restaurant sélectionné.',
    price: null,
    priceLabel: 'Tarif selon restaurant',
    image: '/src/assets/images/product_sides_desserts_1797356994660.jpg',
    imageAlt: 'Visuel illustratif d’un dessert gourmand chocolat et caramel',
    imagePositionClass: 'object-right-bottom',
    imageScaleClass: 'scale-[1.35] origin-bottom-right',
  },
];
