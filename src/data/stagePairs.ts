export interface MaterialCutout {
  id: string;
  name: string;
  detail: string;
  swatch: string;
  pattern: 'grain' | 'mesh' | 'gum' | 'suede' | 'metal' | 'stitch';
}

export interface StageMaterialPlacement {
  materialId: string;
  x: number; // percentage offset from center (-45..45)
  y: number; // percentage offset from center (-40..40)
  depth: number; // parallax multiplier (12..34)
  delayMs: number;
}

export interface StagePair {
  id: string;
  name: string;
  category: string;
  giantWord: string;
  tagline: string;
  description: string;
  basePrice: number;
  image: string;
  badge: string;
  inStock?: boolean;
  theme: {
    bg: string;
    surface: string;
    accent: string;
    word: string;
    text: string;
  };
  specs: {
    upper: string;
    sole: string;
    weight: string;
    fit: string;
  };
  materials: StageMaterialPlacement[];
}

export const MATERIALS_LIBRARY: Record<string, MaterialCutout> = {
  'gum-rubber': {
    id: 'gum-rubber',
    name: 'Natural Gum Rubber',
    detail: 'High-traction herringbone tread',
    swatch: '#c88a4b',
    pattern: 'gum',
  },
  'charcoal-suede': {
    id: 'charcoal-suede',
    name: 'Brushed Charcoal Suede',
    detail: '1.6mm split-suede mudguard',
    swatch: '#3a3b40',
    pattern: 'suede',
  },
  'cream-leather': {
    id: 'cream-leather',
    name: 'Cream Tumbled Leather',
    detail: 'Soft-crease quarter panel',
    swatch: '#ede6d8',
    pattern: 'grain',
  },
  'carbon-knit': {
    id: 'carbon-knit',
    name: 'Carbon Engineered Knit',
    detail: 'Breathable zoned airflow weave',
    swatch: '#1f2024',
    pattern: 'mesh',
  },
  'eva-midsole': {
    id: 'eva-midsole',
    name: 'Dual-Density EVA Foam',
    detail: 'Responsive heel-to-toe bounce',
    swatch: '#2d2f36',
    pattern: 'grain',
  },
  'gold-heel-tab': {
    id: 'gold-heel-tab',
    name: 'Royal Gold Heel Tab',
    detail: 'Anodized metallic collar trim',
    swatch: '#d4af37',
    pattern: 'metal',
  },
  'noir-calfskin': {
    id: 'noir-calfskin',
    name: 'Noir Full-Grain Leather',
    detail: 'Hand-burnished almond toe',
    swatch: '#17171a',
    pattern: 'grain',
  },
  'stacked-welt': {
    id: 'stacked-welt',
    name: 'Stacked Leather Welt',
    detail: '360° stitched formal outsole',
    swatch: '#2b241f',
    pattern: 'stitch',
  },
  'triple-white-hide': {
    id: 'triple-white-hide',
    name: 'Triple-White Leather',
    detail: 'Crisp court-grade upper',
    swatch: '#f7f7f5',
    pattern: 'grain',
  },
  'perforated-toe': {
    id: 'perforated-toe',
    name: 'Perforated Toe Box',
    detail: 'Micro-vented forefoot',
    swatch: '#e5e4df',
    pattern: 'mesh',
  },
  'chalk-canvas': {
    id: 'chalk-canvas',
    name: 'Heavy Chalk Canvas',
    detail: '14oz raw-edge street twill',
    swatch: '#e8e2d5',
    pattern: 'stitch',
  },
  'warm-sand-suede': {
    id: 'warm-sand-suede',
    name: 'Warm Sand Suede',
    detail: 'Velvety tonal heel wrap',
    swatch: '#cbb89d',
    pattern: 'suede',
  },
  'gold-lace-lock': {
    id: 'gold-lace-lock',
    name: 'Brushed Gold Lace Lock',
    detail: 'CNC-milled AR crest hardware',
    swatch: '#d4af37',
    pattern: 'metal',
  },
  'tech-mesh': {
    id: 'tech-mesh',
    name: 'Ballistic Tech Mesh',
    detail: 'Layered chunky street cage',
    swatch: '#2a2b30',
    pattern: 'mesh',
  },
};

export const STAGE_PAIRS: StagePair[] = [
  {
    id: 'retro-gum-sole-low',
    name: 'Retro Gum-Sole Low Sneakers',
    category: 'Sneakers',
    giantWord: 'GUMSOLE',
    tagline: 'Court Heritage • Everyday Street',
    description:
      'Cream tumbled leather paired with charcoal suede overlays and a classic natural gum outsole. Built for daily rotation in Parihara or on the road.',
    basePrice: 2199,
    image: '/images/product-gum-sole.png',
    badge: 'Hot Drop',
    theme: {
      bg: '#542c5f',
      surface: '#3e1e47',
      accent: '#c7e84b',
      word: '#663873',
      text: '#f5f1e8',
    },
    specs: {
      upper: 'Tumbled Leather + Suede',
      sole: 'Natural Gum Cupsole',
      weight: '365g (UK 8)',
      fit: 'True to UK Size',
    },
    materials: [
      { materialId: 'gum-rubber', x: -26, y: 34, depth: 24, delayMs: 80 },
      { materialId: 'charcoal-suede', x: 24, y: -32, depth: 20, delayMs: 140 },
      { materialId: 'cream-leather', x: -26, y: -32, depth: 16, delayMs: 200 },
    ],
  },
  {
    id: 'stealth-black-runner',
    name: 'Stealth Black Runner',
    category: 'Sports/Runners',
    giantWord: 'STEALTH',
    tagline: 'Featherlight Knit • All-Day Bounce',
    description:
      'Engineered matte-black knit upper with a sculpted carbon midsole and subtle gold heel accent. Zero break-in required.',
    basePrice: 1899,
    image: '/images/product-stealth-runner.png',
    badge: 'Just Arrived',
    theme: {
      bg: '#462350',
      surface: '#34183c',
      accent: '#c7e84b',
      word: '#5b3067',
      text: '#f5f1e8',
    },
    specs: {
      upper: 'Carbon Engineered Knit',
      sole: 'Dual-Density EVA',
      weight: '275g (UK 8)',
      fit: 'Snug Athletic Fit',
    },
    materials: [
      { materialId: 'carbon-knit', x: -38, y: -22, depth: 24, delayMs: 80 },
      { materialId: 'eva-midsole', x: 38, y: 22, depth: 30, delayMs: 140 },
      { materialId: 'gold-heel-tab', x: 34, y: -28, depth: 18, delayMs: 200 },
    ],
  },
  {
    id: 'classic-noir-loafer',
    name: 'Classic Noir Formal Loafer',
    category: 'Formals',
    giantWord: 'NOIR',
    tagline: 'Almond Toe • Occasion Ready',
    description:
      'Full-grain polished black leather penny loafer with a sleek almond silhouette and stacked formal sole for weddings and sharp evenings.',
    basePrice: 1999,
    image: '/images/product-noir-loafer.png',
    badge: 'Just Arrived',
    theme: {
      bg: '#5d3269',
      surface: '#44224e',
      accent: '#c7e84b',
      word: '#70407e',
      text: '#f5f1e8',
    },
    specs: {
      upper: 'Full-Grain Calfskin',
      sole: 'Stacked Formal Welt',
      weight: '410g (UK 8)',
      fit: 'Tailored Almond Fit',
    },
    materials: [
      { materialId: 'noir-calfskin', x: -36, y: -20, depth: 22, delayMs: 80 },
      { materialId: 'stacked-welt', x: 36, y: 24, depth: 28, delayMs: 140 },
    ],
  },
  {
    id: 'triple-white-court',
    name: 'Triple-White Court Trainer',
    category: 'Sneakers',
    giantWord: 'COURT',
    tagline: 'Crisp Minimalist • Clean Cupsole',
    description:
      'All-white tumbled leather court trainer with a perforated toe box and stitched rubber cupsole. Pairs cleanly with everything.',
    basePrice: 1799,
    image: '/images/product-triple-white.png',
    badge: 'Hot Drop',
    theme: {
      bg: '#4d2758',
      surface: '#391a42',
      accent: '#c7e84b',
      word: '#61346e',
      text: '#f5f1e8',
    },
    specs: {
      upper: 'Tumbled White Hide',
      sole: 'Stitched Rubber Cupsole',
      weight: '350g (UK 8)',
      fit: 'True to UK Size',
    },
    materials: [
      { materialId: 'triple-white-hide', x: -38, y: -24, depth: 20, delayMs: 80 },
      { materialId: 'perforated-toe', x: 38, y: 20, depth: 26, delayMs: 140 },
    ],
  },
  {
    id: 'chalk-suede-street-low',
    name: 'Chalk & Suede Street Low',
    category: 'Sneakers',
    giantWord: 'CHALK',
    tagline: 'Raw Canvas • Vintage Sail Sole',
    description:
      'Off-white heavy canvas layered with warm sand suede panels and a vintage sail midsole for effortless retro street styling.',
    basePrice: 2299,
    image: '/images/product-chalk-suede.png',
    badge: 'Limited Stock',
    theme: {
      bg: '#582f64',
      surface: '#401f4a',
      accent: '#c7e84b',
      word: '#6b3c79',
      text: '#f5f1e8',
    },
    specs: {
      upper: '14oz Canvas + Sand Suede',
      sole: 'Vintage Sail Outsole',
      weight: '360g (UK 8)',
      fit: 'Relaxed Street Fit',
    },
    materials: [
      { materialId: 'chalk-canvas', x: -36, y: -22, depth: 22, delayMs: 80 },
      { materialId: 'warm-sand-suede', x: 36, y: 22, depth: 28, delayMs: 140 },
    ],
  },
  {
    id: 'obsidian-chunky-kicks',
    name: 'Obsidian Chunky Street Kicks',
    category: 'Sneakers',
    giantWord: 'OBSIDIAN',
    tagline: 'Sculpted Sole • Gold Lace Lock',
    description:
      'Oversized technical sole paired with layered charcoal leather, ballistic mesh, and a brushed gold lace lock detail.',
    basePrice: 2499,
    image: '/images/product-chunky-street.png',
    badge: 'Hot Drop',
    theme: {
      bg: '#3f1e49',
      surface: '#2d1435',
      accent: '#c7e84b',
      word: '#532b60',
      text: '#f5f1e8',
    },
    specs: {
      upper: 'Ballistic Mesh + Leather',
      sole: 'Sculpted Technical Pod',
      weight: '430g (UK 8)',
      fit: 'Roomy Street Fit',
    },
    materials: [
      { materialId: 'tech-mesh', x: -38, y: -22, depth: 24, delayMs: 80 },
      { materialId: 'gold-lace-lock', x: 38, y: -24, depth: 32, delayMs: 140 },
      { materialId: 'eva-midsole', x: 32, y: 24, depth: 20, delayMs: 200 },
    ],
  },
];

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export const CONFIGURATOR_WIDTHS = ['Standard (D)', 'Wide (2E)'] as const;

export const CONFIGURATOR_INSOLES = [
  { id: 'cloud-eva', name: 'Cloud EVA', price: 0 },
  { id: 'ortho-cork', name: 'Ortho Cork', price: 299 },
] as const;

export const CONFIGURATOR_ADDONS: AddonOption[] = [
  { id: 'crease-guards', name: 'Crease Protectors', price: 199 },
  { id: 'waterproof-spray', name: 'Waterproof Spray', price: 349 },
  { id: 'gold-laces', name: 'Extra Gold Laces', price: 149 },
];

export const SIZE_UK_TO_EU: Record<string, string> = {
  'UK 6': 'EU 40',
  'UK 7': 'EU 41',
  'UK 8': 'EU 42',
  'UK 9': 'EU 43',
  'UK 10': 'EU 44',
  'UK 11': 'EU 45',
};
