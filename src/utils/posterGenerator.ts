import type { Product } from '../data/catalog';
import { STORE_CONFIG } from '../config/store';

export async function downloadStoryPoster(product: Product): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Royal Plum background (#542c5f)
  ctx.fillStyle = '#542c5f';
  ctx.fillRect(0, 0, 1080, 1920);

  // Subtle deeper plum inner stage card (#3e1e47)
  ctx.fillStyle = '#3e1e47';
  ctx.beginPath();
  ctx.roundRect(72, 240, 936, 1140, 40);
  ctx.fill();

  // Top Logo + Header
  const logoImg = new Image();
  logoImg.crossOrigin = 'anonymous';
  await new Promise<void>((resolve) => {
    logoImg.onload = () => resolve();
    logoImg.onerror = () => resolve();
    logoImg.src = '/images/ar-logo.png';
  });

  if (logoImg.width > 0) {
    const lSize = 120;
    const lw = (logoImg.width / logoImg.height) * lSize;
    ctx.drawImage(logoImg, (1080 - lw) / 2, 42, lw, lSize);
  }

  ctx.fillStyle = '#c7e84b';
  ctx.font = '700 28px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`AR COLLECTION • ${STORE_CONFIG.instagramHandle}`, 540, 204);

  // Badge pill
  if (product.badge) {
    ctx.fillStyle = '#c7e84b';
    ctx.beginPath();
    ctx.roundRect(390, 290, 300, 56, 12);
    ctx.fill();
    ctx.fillStyle = '#26132c';
    ctx.font = '800 24px Inter, sans-serif';
    ctx.fillText(product.badge.toUpperCase(), 540, 327);
  }

  // Load and draw product PNG
  const img = new Image();
  img.crossOrigin = 'anonymous';
  await new Promise<void>((resolve) => {
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = product.image;
  });

  if (img.width > 0) {
    const maxW = 780;
    const maxH = 620;
    const ratio = Math.min(maxW / img.width, maxH / img.height);
    const drawW = img.width * ratio;
    const drawH = img.height * ratio;
    ctx.drawImage(img, (1080 - drawW) / 2, 420 + (maxH - drawH) / 2, drawW, drawH);
  }

  // Product Name & Subtitle
  ctx.fillStyle = '#f5f1e8';
  ctx.font = '800 54px Plus Jakarta Sans, sans-serif';
  ctx.fillText(product.name, 540, 1140, 860);

  ctx.fillStyle = '#f5f1e8';
  ctx.globalAlpha = 0.78;
  ctx.font = '500 30px Inter, sans-serif';
  ctx.fillText(product.subtitle, 540, 1200, 860);
  ctx.globalAlpha = 1;

  // Available UK Sizes strip
  ctx.fillStyle = '#c7e84b';
  ctx.font = '700 34px Inter, sans-serif';
  ctx.fillText(`SIZES: ${product.sizes.join('  •  ')}`, 540, 1300, 860);

  // Bottom Warm Cream CTA Card (#f5f1e8)
  ctx.fillStyle = '#f5f1e8';
  ctx.beginPath();
  ctx.roundRect(72, 1440, 936, 360, 36);
  ctx.fill();

  ctx.fillStyle = '#26132c';
  ctx.font = '800 40px Plus Jakarta Sans, sans-serif';
  ctx.fillText('DM FOR BEST PRICE OR BOOK ON WHATSAPP', 540, 1545, 860);

  ctx.fillStyle = '#542c5f';
  ctx.font = '700 44px Inter, sans-serif';
  ctx.fillText(STORE_CONFIG.displayPhone, 540, 1630);

  ctx.font = '600 26px Inter, sans-serif';
  ctx.fillText('Pan-India Box-in-Box Shipping • Live 10-Sec Video Check', 540, 1715);

  const link = document.createElement('a');
  link.download = `${product.id}-story.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
