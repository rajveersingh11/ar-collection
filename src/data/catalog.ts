export type UkSize = 'UK 6' | 'UK 7' | 'UK 8' | 'UK 9' | 'UK 10' | 'UK 11';

export type CatalogCategory =
  | 'Sneakers'
  | 'Sports/Runners'
  | 'Formals'
  | 'Watches';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: CatalogCategory;
  badge?: 'Just Arrived' | 'Hot Drop' | 'Limited Stock';
  price: number;
  sizes: string[];
  image: string;
  inStock?: boolean;
}

export interface CategoryStripItem {
  id: string;
  title: string;
  subtitle: string;
  filterCategory: CatalogCategory;
  image: string;
}

export const UK_SIZES: UkSize[] = [
  'UK 6',
  'UK 7',
  'UK 8',
  'UK 9',
  'UK 10',
  'UK 11',
];

export const CATEGORY_TABS: ('All' | CatalogCategory)[] = [
  'All',
  'Sneakers',
  'Sports/Runners',
  'Formals',
  'Watches',
];

export const CATEGORY_STRIP: CategoryStripItem[] = [
  {
    id: 'runners',
    title: 'Everyday Runners & Trainers',
    subtitle: 'Featherlight daily grip',
    filterCategory: 'Sports/Runners',
    image: '/images/product-stealth-runner.png',
  },
  {
    id: 'retro-court',
    title: 'Retro Court & Low-Top Sneakers',
    subtitle: 'Clean gum-sole classics',
    filterCategory: 'Sneakers',
    image: '/images/product-gum-sole.png',
  },
  {
    id: 'formal-loafers',
    title: 'Classic Black & Formal Loafers',
    subtitle: 'Occasion-ready polish',
    filterCategory: 'Formals',
    image: '/images/product-noir-loafer.png',
  },
  {
    id: 'chunky-street',
    title: 'Chunky & Street-Style Kicks',
    subtitle: 'Bold silhouettes & drops',
    filterCategory: 'Sneakers',
    image: '/images/product-chunky-street.png',
  },
  {
    id: 'luxury-watches',
    title: 'Luxury Watches & Accessories',
    subtitle: 'Obsidian & gold finishes',
    filterCategory: 'Watches',
    image: '/images/product-royal-watch.png',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'retro-gum-sole-low',
    name: 'Retro Gum-Sole Low Sneakers',
    subtitle: 'Cream leather, charcoal suede & gum outsole',
    category: 'Sneakers',
    badge: 'Hot Drop',
    price: 2199,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    image: '/images/product-gum-sole.png',
  },
  {
    id: 'stealth-black-runner',
    name: 'Stealth Black Runner',
    subtitle: 'Breathable knit mesh & cushioned carbon sole',
    category: 'Sports/Runners',
    badge: 'Just Arrived',
    price: 1899,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    image: '/images/product-stealth-runner.png',
  },
  {
    id: 'classic-noir-loafer',
    name: 'Classic Noir Formal Loafer',
    subtitle: 'Full-grain matte black leather & stacked sole',
    category: 'Formals',
    badge: 'Just Arrived',
    price: 1999,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image: '/images/product-noir-loafer.png',
  },
  {
    id: 'triple-white-court',
    name: 'Triple-White Court Trainer',
    subtitle: 'Tumbled white leather & stitched cupsole',
    category: 'Sneakers',
    badge: 'Hot Drop',
    price: 1799,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9'],
    image: '/images/product-triple-white.png',
  },
  {
    id: 'chalk-suede-street-low',
    name: 'Chalk & Suede Street Low',
    subtitle: 'Off-white canvas, warm suede & sail midsole',
    category: 'Sneakers',
    badge: 'Limited Stock',
    price: 2299,
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    image: '/images/product-chalk-suede.png',
  },
  {
    id: 'obsidian-chunky-kicks',
    name: 'Obsidian Chunky Street Kicks',
    subtitle: 'Sculpted technical sole with gold lace lock',
    category: 'Sneakers',
    badge: 'Hot Drop',
    price: 2499,
    sizes: ['UK 8', 'UK 9', 'UK 10', 'UK 11'],
    image: '/images/product-chunky-street.png',
  },
  {
    id: 'parihara-daily-trainer',
    name: 'Carbon Knit Daily Trainer',
    subtitle: 'All-day bounce midsole for gym & street',
    category: 'Sports/Runners',
    price: 1699,
    sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
    image: '/images/product-stealth-runner.png',
  },
  {
    id: 'royal-crest-chronograph',
    name: 'Royal Crest Gold Chronograph',
    subtitle: 'Obsidian brushed steel case & gold subdials',
    category: 'Watches',
    badge: 'Just Arrived',
    price: 2599,
    sizes: ['42mm Case', 'Free Size'],
    image: '/images/product-royal-watch.png',
  },
];

export const INSTAGRAM_FEED = [
  {
    id: 'ig-1',
    image: '/images/ig-wall-1.jpg',
    caption: 'Fresh weekly wall restock in Parihara 🔥 UK 7–10 ready',
    tag: 'In-Hand Drop',
    isStudio: false,
  },
  {
    id: 'ig-2',
    image: '/images/ig-wall-2.jpg',
    caption: 'Box-in-box dispatch ready for Pan-India delivery 📦',
    tag: 'Live Check',
    isStudio: false,
  },
  {
    id: 'ig-3',
    image: '/images/product-gum-sole.png',
    caption: 'Retro Gum-Sole Lows — cleanest everyday rotation',
    tag: 'Trending',
    isStudio: true,
  },
  {
    id: 'ig-4',
    image: '/images/product-chunky-street.png',
    caption: 'Obsidian Chunky Street Kicks — heavy sole, zero compromise',
    tag: 'Hot Drop',
    isStudio: true,
  },
  {
    id: 'ig-5',
    image: '/images/product-triple-white.png',
    caption: 'Triple-White Court Trainers back on the shelf ✨',
    tag: 'Restocked',
    isStudio: true,
  },
  {
    id: 'ig-6',
    image: '/images/product-royal-watch.png',
    caption: 'Obsidian & Royal Gold Chronograph — wrist game elevated',
    tag: 'Accessories',
    isStudio: true,
  },
];
