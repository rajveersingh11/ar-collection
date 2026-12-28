import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { db, initDatabase, listProducts, seedDefaultProducts } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_UPLOADS_DIR = path.join(ROOT_DIR, 'public', 'images', 'uploads');
const DIST_UPLOADS_DIR = path.join(DIST_DIR, 'images', 'uploads');

const PORT = Number(process.env.PORT || 3001);
const ADMIN_PIN = process.env.ADMIN_PIN || '331505';
const DEFAULT_SITE_URL = 'https://arcollection.skyonitsolutions.com';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

function getSiteUrl() {
  const raw = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || DEFAULT_SITE_URL;
  return String(raw).replace(/\/+$/, '');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

initDatabase();

function sendJson(res, status, data) {
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-pin',
  });
  res.end(JSON.stringify(data));
}

function readBody(req, maxBytes = 6_000_000) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function isAuthorized(req) {
  return req.headers['x-admin-pin'] === ADMIN_PIN;
}

function serveStaticFile(res, filePath, reqPath = '') {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const isImmutableAsset = reqPath.startsWith('/assets/');
  const cacheControl = isImmutableAsset
    ? 'public, max-age=31536000, immutable'
    : ext === '.html' || reqPath === '/sw.js'
    ? 'no-cache'
    : 'public, max-age=3600';

  res.writeHead(200, {
    ...SECURITY_HEADERS,
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  });
  fs.createReadStream(filePath).pipe(res);
}

export const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-pin',
    });
    return res.end();
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, engine: 'node:sqlite' });
    }

    if (req.method === 'POST' && pathname === '/api/admin/verify') {
      const body = await readBody(req);
      if (String(body.pin || '').trim() === ADMIN_PIN) {
        return sendJson(res, 200, { ok: true });
      }
      return sendJson(res, 401, { ok: false, error: 'Invalid PIN' });
    }

    if (req.method === 'GET' && pathname === '/api/products') {
      return sendJson(res, 200, { products: listProducts() });
    }

    if (req.method === 'POST' && pathname === '/api/upload') {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const body = await readBody(req);
      const dataUrl = String(body.dataUrl || '');
      const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
      if (!match) {
        return sendJson(res, 400, { error: 'Invalid image data URL' });
      }
      const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
      const buffer = Buffer.from(match[2], 'base64');
      const safeName = `drop-${Date.now()}.${ext}`;

      fs.mkdirSync(PUBLIC_UPLOADS_DIR, { recursive: true });
      fs.writeFileSync(path.join(PUBLIC_UPLOADS_DIR, safeName), buffer);

      if (fs.existsSync(DIST_DIR)) {
        fs.mkdirSync(DIST_UPLOADS_DIR, { recursive: true });
        fs.writeFileSync(path.join(DIST_UPLOADS_DIR, safeName), buffer);
      }

      return sendJson(res, 201, { url: `/images/uploads/${safeName}` });
    }

    if (req.method === 'POST' && pathname === '/api/products') {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const body = await readBody(req);
      if (!body.name) return sendJson(res, 400, { error: 'Missing product name' });

      const id =
        body.id ||
        `${String(body.name)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

      const sizes = Array.isArray(body.sizes)
        ? body.sizes
        : ['UK 7', 'UK 8', 'UK 9', 'UK 10'];

      db.prepare(`
        INSERT INTO products (id, name, subtitle, category, badge, price, sizes_json, image, sort_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, -1)
      `).run(
        id,
        String(body.name),
        String(body.subtitle || 'Fresh weekly drop • Parihara stock'),
        String(body.category || 'Sneakers'),
        body.badge || 'Just Arrived',
        Number(body.price) || 1999,
        JSON.stringify(sizes),
        String(body.image || '/images/product-gum-sole.png')
      );

      return sendJson(res, 201, { products: listProducts() });
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/products/')) {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const id = decodeURIComponent(pathname.replace('/api/products/', ''));
      const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(id);
      if (!existing) return sendJson(res, 404, { error: 'Product not found' });

      const body = await readBody(req);
      const nextPrice =
        body.price !== undefined ? Number(body.price) : existing.price;
      const nextSizes = Array.isArray(body.sizes)
        ? JSON.stringify(body.sizes)
        : existing.sizes_json;
      const nextInStock =
        body.inStock !== undefined
          ? body.inStock
            ? 1
            : 0
          : existing.in_stock ?? 1;

      db.prepare(
        'UPDATE products SET price = ?, sizes_json = ?, in_stock = ? WHERE id = ?'
      ).run(nextPrice, nextSizes, nextInStock, id);

      return sendJson(res, 200, { products: listProducts() });
    }

    if (req.method === 'POST' && pathname === '/api/products/reset') {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      seedDefaultProducts();
      return sendJson(res, 200, { products: listProducts() });
    }

    if (req.method === 'GET' && pathname === '/api/orders') {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const rows = db
        .prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 50')
        .all()
        .map((r) => ({
          id: r.id,
          items: JSON.parse(r.items_json),
          fulfillment: r.fulfillment,
          totalPrice: r.total_price,
          status: r.status || 'Pending',
          createdAt: r.created_at,
        }));
      return sendJson(res, 200, { orders: rows });
    }

    if (req.method === 'POST' && pathname === '/api/orders') {
      const body = await readBody(req);
      const items = Array.isArray(body.items) ? body.items : [];
      const result = db
        .prepare(
          'INSERT INTO orders (items_json, fulfillment, total_price) VALUES (?, ?, ?)'
        )
        .run(
          JSON.stringify(items),
          String(body.fulfillment || 'shipping'),
          Number(body.totalPrice) || 0
        );
      return sendJson(res, 201, { id: Number(result.lastInsertRowid) });
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/orders/')) {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const id = Number(pathname.replace('/api/orders/', ''));
      const body = await readBody(req);
      db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(
        String(body.status || 'Pending'),
        id
      );
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'GET' && pathname === '/api/video-requests') {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const rows = db
        .prepare('SELECT * FROM video_requests ORDER BY id DESC LIMIT 50')
        .all();
      return sendJson(res, 200, { requests: rows });
    }

    if (req.method === 'POST' && pathname === '/api/video-requests') {
      const body = await readBody(req);
      const result = db
        .prepare(
          'INSERT INTO video_requests (product_name, selected_size, customer_name, whatsapp_number) VALUES (?, ?, ?, ?)'
        )
        .run(
          String(body.productName || ''),
          String(body.selectedSize || ''),
          String(body.customerName || ''),
          String(body.whatsappNumber || '')
        );
      return sendJson(res, 201, { id: Number(result.lastInsertRowid) });
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/video-requests/')) {
      if (!isAuthorized(req)) return sendJson(res, 401, { error: 'Unauthorized' });
      const id = Number(pathname.replace('/api/video-requests/', ''));
      const body = await readBody(req);
      db.prepare('UPDATE video_requests SET status = ? WHERE id = ?').run(
        String(body.status || 'Pending'),
        id
      );
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'GET' && pathname === '/api/track') {
      const q = (url.searchParams.get('q') || '').trim().replace(/^#/, '');
      if (!q) {
        return sendJson(res, 400, { error: 'Missing query' });
      }
      const numericId = /^\d+$/.test(q) ? Number(q) : -1;
      const orders =
        numericId > 0
          ? db
              .prepare('SELECT * FROM orders WHERE id = ? ORDER BY id DESC LIMIT 10')
              .all(numericId)
              .map((r) => ({
                id: r.id,
                items: JSON.parse(r.items_json),
                fulfillment: r.fulfillment,
                totalPrice: r.total_price,
                status: r.status || 'Pending',
                createdAt: r.created_at,
              }))
          : [];

      const digits = q.replace(/\D/g, '');
      const videoRequests =
        digits.length >= 4
          ? db
              .prepare(
                'SELECT * FROM video_requests WHERE whatsapp_number LIKE ? ORDER BY id DESC LIMIT 10'
              )
              .all(`%${digits}%`)
          : [];

      return sendJson(res, 200, { orders, videoRequests });
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: 'Not found' });
    }

    if (req.method === 'GET' && pathname === '/robots.txt') {
      const siteUrl = getSiteUrl();
      const robotsTxt = [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        '',
        `Sitemap: ${siteUrl}/sitemap.xml`,
        '',
      ].join('\n');
      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': MIME_TYPES['.txt'],
        'Cache-Control': 'public, max-age=3600',
      });
      return res.end(robotsTxt);
    }

    if (req.method === 'GET' && pathname === '/sitemap.xml') {
      const siteUrl = getSiteUrl();
      const lastmod = new Date().toISOString().slice(0, 10);
      const products = listProducts().filter((p) => p.inStock !== false);

      const urlEntries = [
        { loc: `${siteUrl}/`, changefreq: 'daily', priority: '1.0' },
        ...products.map((product) => ({
          loc: `${siteUrl}/?pair=${encodeURIComponent(product.id)}`,
          changefreq: 'weekly',
          priority: '0.8',
        })),
      ];

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urlEntries.map(
          (entry) =>
            `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
        ),
        '</urlset>',
        '',
      ].join('\n');

      res.writeHead(200, {
        ...SECURITY_HEADERS,
        'Content-Type': MIME_TYPES['.xml'],
        'Cache-Control': 'public, max-age=3600',
      });
      return res.end(xml);
    }

    // Serve uploaded images from public/images/uploads even before rebuild
    if (req.method === 'GET' && pathname.startsWith('/images/uploads/')) {
      const rel = pathname.replace('/images/uploads/', '');
      const uploadFile = path.join(PUBLIC_UPLOADS_DIR, path.basename(rel));
      if (fs.existsSync(uploadFile)) {
        return serveStaticFile(res, uploadFile, pathname);
      }
    }

    // Serve production build from dist/ for single-command `npm start`
    if (req.method === 'GET' && fs.existsSync(DIST_DIR)) {
      const safePath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const candidate = path.join(DIST_DIR, safePath);
      if (candidate.startsWith(DIST_DIR) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return serveStaticFile(res, candidate, pathname);
      }
      const fallback = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(fallback)) {
        return serveStaticFile(res, fallback, '/index.html');
      }
    }

    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    return sendJson(res, 500, {
      error: err instanceof Error ? err.message : 'Server error',
    });
  }
});

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'))) {
  server.listen(PORT, () => {
    console.log(`AR Collection server running on http://localhost:${PORT}`);
  });
}
