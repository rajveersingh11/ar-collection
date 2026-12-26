export const STORE_CONFIG = {
  brandName: 'AR COLLECTION',
  subLabel: 'PARIHARA',
  instagramHandle: '@arcollection_hub',
  instagramUrl: 'https://www.instagram.com/arcollection_hub/',
  whatsappNumber: '918824115887',
  displayPhone: '+91 88241 15887',
  address: 'WHH5+38M, Parihara, Rajasthan 331505',
  storeHours: '10:00 AM – 8:30 PM (Open All Days)',
  googleMapsShortUrl: 'https://maps.app.goo.gl/K6abCKfDsQXhLHJU6',
  googleMapsPlaceUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x3914c9b209610461:0xb704af2a5c497467',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=WHH5%2B38M%2C+Parihara%2C+Rajasthan+331505&output=embed',
  upiId: '8824115887@ybl',
  upiName: 'AR Collection Parihara',
} as const;

export function buildUpiUrl(amount?: number, note = 'AR Collection Order'): string {
  const params = new URLSearchParams({
    pa: STORE_CONFIG.upiId,
    pn: STORE_CONFIG.upiName,
    cu: 'INR',
    tn: note,
  });
  if (amount && amount > 0) {
    params.set('am', String(amount));
  }
  return `upi://pay?${params.toString()}`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildPairShareUrl(pairId: string, size?: string): string {
  const url = new URL(window.location.href);
  url.searchParams.set('pair', pairId);
  if (size) {
    url.searchParams.set('size', size);
  }
  return url.toString();
}
