import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { server } from './index.js';

let baseUrl = '';

describe('AR Collection SQLite API', () => {
  before(async () => {
    await new Promise((resolve) => {
      server.listen(0, () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  it('GET /api/health reports node:sqlite engine', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.engine, 'node:sqlite');
  });

  it('GET /api/products returns seeded catalog', async () => {
    const res = await fetch(`${baseUrl}/api/products`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.ok(Array.isArray(data.products));
    assert.ok(data.products.length >= 8);
  });

  it('POST /api/admin/verify validates server-side PIN', async () => {
    const bad = await fetch(`${baseUrl}/api/admin/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '000000' }),
    });
    assert.equal(bad.status, 401);

    const good = await fetch(`${baseUrl}/api/admin/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: process.env.ADMIN_PIN || '331505' }),
    });
    assert.equal(good.status, 200);
  });

  it('POST /api/products rejects missing PIN with 401', async () => {
    const res = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Unauthorized Drop' }),
    });
    assert.equal(res.status, 401);
  });

  it('POST /api/orders and PATCH /api/orders/:id persist order status', async () => {
    const createRes = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: [{ name: 'Retro Gum-Sole Low Sneakers', selectedSize: 'UK 8', quantity: 1 }],
        fulfillment: 'Parihara Pickup',
        totalPrice: 2199,
      }),
    });
    assert.equal(createRes.status, 201);
    const { id } = await createRes.json();
    assert.ok(id > 0);

    const patchRes = await fetch(`${baseUrl}/api/orders/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': '331505',
      },
      body: JSON.stringify({ status: 'Dispatched' }),
    });
    assert.equal(patchRes.status, 200);

    const listRes = await fetch(`${baseUrl}/api/orders`, {
      headers: { 'x-admin-pin': '331505' },
    });
    assert.equal(listRes.status, 200);
    const { orders } = await listRes.json();
    const updated = orders.find((o) => o.id === id);
    assert.equal(updated.status, 'Dispatched');
  });

  it('POST /api/video-requests and PATCH /api/video-requests/:id persist status', async () => {
    const createRes = await fetch(`${baseUrl}/api/video-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productName: 'Stealth Black Runner',
        selectedSize: 'UK 9',
        customerName: 'Rahul',
        whatsappNumber: '9876543210',
      }),
    });
    assert.equal(createRes.status, 201);
    const { id } = await createRes.json();
    assert.ok(id > 0);

    const patchRes = await fetch(`${baseUrl}/api/video-requests/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': '331505',
      },
      body: JSON.stringify({ status: 'Video Sent' }),
    });
    assert.equal(patchRes.status, 200);

    const trackRes = await fetch(`${baseUrl}/api/track?q=9876543210`);
    assert.equal(trackRes.status, 200);
    const trackData = await trackRes.json();
    assert.ok(trackData.videoRequests.some((v) => v.id === id && v.status === 'Video Sent'));
  });

  it('PATCH /api/products/:id toggles inStock status', async () => {
    const offRes = await fetch(`${baseUrl}/api/products/royal-crest-chronograph`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': '331505',
      },
      body: JSON.stringify({ inStock: false }),
    });
    assert.equal(offRes.status, 200);
    const offData = await offRes.json();
    const watchOff = offData.products.find((p) => p.id === 'royal-crest-chronograph');
    assert.equal(watchOff.inStock, false);

    const onRes = await fetch(`${baseUrl}/api/products/royal-crest-chronograph`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-pin': '331505',
      },
      body: JSON.stringify({ inStock: true }),
    });
    assert.equal(onRes.status, 200);
  });

  it('GET /robots.txt returns crawler rules and sitemap URL', async () => {
    const res = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /^text\/plain/);
    const body = await res.text();
    assert.match(body, /User-agent: \*/);
    assert.match(body, /Disallow: \/api\//);
    assert.match(body, /Sitemap: https:\/\/arcollection\.skyonitsolutions\.com\/sitemap\.xml/);
  });

  it('GET /sitemap.xml returns valid XML with root and in-stock product URLs', async () => {
    const res = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /^application\/xml/);
    const xml = await res.text();
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
    assert.match(xml, /<loc>https:\/\/arcollection\.skyonitsolutions\.com\/<\/loc>/);
    assert.match(xml, /<loc>https:\/\/arcollection\.skyonitsolutions\.com\/\?pair=retro-gum-sole-low<\/loc>/);
  });
});
