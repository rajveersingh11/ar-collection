import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'ar_collection.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;');

export const DEFAULT_PRODUCTS = [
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
    badge: null,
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

export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      category TEXT NOT NULL,
      badge TEXT,
      price INTEGER NOT NULL,
      sizes_json TEXT NOT NULL,
      image TEXT NOT NULL,
      in_stock INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      items_json TEXT NOT NULL,
      fulfillment TEXT NOT NULL,
      total_price INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS video_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_name TEXT NOT NULL,
      selected_size TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      whatsapp_number TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // Safe migrations for existing databases
  try {
    db.exec("ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'Pending'");
  } catch {
    // Column already exists
  }
  try {
    db.exec(
      "ALTER TABLE video_requests ADD COLUMN status TEXT NOT NULL DEFAULT 'Pending'"
    );
  } catch {
    // Column already exists
  }
  try {
    db.exec(
      'ALTER TABLE products ADD COLUMN in_stock INTEGER NOT NULL DEFAULT 1'
    );
  } catch {
    // Column already exists
  }

  const countRow = db.prepare('SELECT COUNT(*) AS count FROM products').get();
  if (countRow && countRow.count === 0) {
    seedDefaultProducts();
  }
}

export function seedDefaultProducts() {
  db.exec('DELETE FROM products');
  const insert = db.prepare(`
    INSERT INTO products (id, name, subtitle, category, badge, price, sizes_json, image, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  DEFAULT_PRODUCTS.forEach((p, idx) => {
    insert.run(
      p.id,
      p.name,
      p.subtitle,
      p.category,
      p.badge ?? null,
      p.price,
      JSON.stringify(p.sizes),
      p.image,
      idx
    );
  });
}

export function listProducts() {
  const rows = db
    .prepare('SELECT * FROM products ORDER BY sort_order ASC, rowid DESC')
    .all();
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    subtitle: row.subtitle,
    category: row.category,
    ...(row.badge ? { badge: row.badge } : {}),
    price: row.price,
    sizes: JSON.parse(row.sizes_json),
    image: row.image,
    inStock: row.in_stock !== 0,
  }));
}
