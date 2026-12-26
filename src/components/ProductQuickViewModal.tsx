import { useEffect, useState } from 'react';
import { Check, Plus, Ruler, Share2, Store, Video, X } from 'lucide-react';
import { buildPairShareUrl, buildWhatsAppUrl } from '../config/store';
import type { Product } from '../data/catalog';
import { WhatsAppIcon } from './BrandCrest';

const SIZE_CM_MAP: Record<string, string> = {
  'UK 6': '25.0 cm (EU 40)',
  'UK 7': '25.8 cm (EU 41)',
  'UK 8': '26.7 cm (EU 42)',
  'UK 9': '27.5 cm (EU 43)',
  'UK 10': '28.3 cm (EU 44)',
  'UK 11': '29.2 cm (EU 45)',
};

interface ProductQuickViewModalProps {
  product: Product | null;
  companionProduct?: Product | null;
  initialSize: string;
  dmPriceMode: boolean;
  onClose: () => void;
  onAddToShortlist: (product: Product, size: string) => void;
  onRequestLiveVideo: (product: Product, size: string) => void;
}

export function ProductQuickViewModal({
  product,
  companionProduct,
  initialSize,
  dmPriceMode,
  onClose,
  onAddToShortlist,
  onRequestLiveVideo,
}: ProductQuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState(initialSize);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setSelectedSize(initialSize);
    setAddedFeedback(false);
    setCopiedLink(false);
  }, [product, initialSize]);

  if (!product) return null;

  const orderUrl = buildWhatsAppUrl(
    `Hi AR Collection! I want to order ${product.name} in Size ${selectedSize} for Pan-India delivery. Is it available?`
  );
  const reserveUrl = buildWhatsAppUrl(
    `Hi AR Collection! Please reserve ${product.name} in Size ${selectedSize} for an in-store try-on at your Parihara store.`
  );

  const handleShortlist = () => {
    onAddToShortlist(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#3e1e47] border border-[#c7e84b]/40 text-[#f5f1e8] shadow-2xl overflow-hidden grid md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#0b0b0d]/80 text-[#f3f3f5] hover:text-[#d4af37] transition-colors cursor-pointer"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Studio Photo */}
        <div className="bg-white flex items-center justify-center p-6 min-h-[260px] md:min-h-[380px] relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-contain"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0b0b0d] text-[#d4af37] text-[10px] font-bold uppercase tracking-wider">
              {product.badge}
            </span>
          )}
        </div>

        {/* Right: Details & Actions */}
        <div className="p-6 flex flex-col justify-between gap-5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4af37]">
              {product.category}
            </span>
            <h3
              id="quick-view-title"
              className="font-display text-2xl font-bold uppercase text-[#f3f3f5] mt-1"
            >
              {product.name}
            </h3>
            <p className="text-xs text-[#f3f3f5]/70 mt-1.5 leading-relaxed">
              {product.subtitle}
            </p>

            <div className="mt-4">
              {dmPriceMode ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#d4af37] bg-[#0b0b0d] border border-[#d4af37]/40 px-3 py-1 rounded-md">
                  DM for Best Price
                </span>
              ) : (
                <span className="text-xl font-bold text-[#f3f3f5] tabular-nums">
                  ₹{product.price.toLocaleString('en-IN')}{' '}
                  <span className="text-xs font-normal text-[#f3f3f5]/50">
                    incl. box-in-box packing
                  </span>
                </span>
              )}
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-[#f3f3f5]/75">
                  Select Size:
                </span>
                <span className="text-[#d4af37] font-semibold flex items-center gap-1 tabular-nums">
                  <Ruler className="w-3 h-3" />
                  {SIZE_CM_MAP[selectedSize] ?? selectedSize}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-2.5 py-1 rounded-md text-xs font-bold tabular-nums border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#d4af37] text-[#0b0b0d] border-[#d4af37]'
                        : 'bg-[#0b0b0d] text-[#f3f3f5] border-white/15 hover:border-[#d4af37]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Fulfillment & Shortlist Actions */}
          <div className="space-y-2">
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs py-2.5 px-4 rounded-lg transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order for Pan-India Delivery ({selectedSize})</span>
            </a>

            <a
              href={reserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#f5f1e8] hover:bg-white text-[#26132c] font-bold text-xs py-2.5 px-4 rounded-lg transition-colors"
            >
              <Store className="w-3.5 h-3.5" />
              <span>Reserve for Parihara Try-On</span>
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={handleShortlist}
                className="inline-flex items-center justify-center gap-1.5 bg-[#0b0b0d] hover:bg-white/5 border border-white/15 text-[#f3f3f5] font-semibold text-xs py-2 px-3 rounded-lg transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#25d366]" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Shortlist</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestLiveVideo(product, selectedSize);
                }}
                className="inline-flex items-center justify-center gap-1.5 bg-[#0b0b0d] hover:bg-white/5 border border-white/15 text-[#f3f3f5] font-semibold text-xs py-2 px-3 rounded-lg transition-colors cursor-pointer"
              >
                <Video className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Live Video</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const url = buildPairShareUrl(product.id, selectedSize);
                navigator.clipboard?.writeText(url).catch(() => {});
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 1800);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#f5f1e8]/70 hover:text-[#c7e84b] pt-1 cursor-pointer"
            >
              <Share2 className="w-3 h-3" />
              <span>{copiedLink ? 'Share Link Copied!' : 'Copy Shareable Link'}</span>
            </button>

            {companionProduct && companionProduct.id !== product.id && (
              <div className="mt-2 p-2.5 rounded-lg bg-[#542c5f] border border-[#f5f1e8]/15 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={companionProduct.image}
                    alt={companionProduct.name}
                    className="w-10 h-10 rounded bg-white object-contain p-0.5 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#c7e84b]">
                      Complete the Look
                    </p>
                    <p className="text-xs font-semibold text-[#f5f1e8] truncate">
                      + {companionProduct.name}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToShortlist(product, selectedSize);
                    onAddToShortlist(
                      companionProduct,
                      companionProduct.sizes[0] ?? 'Free Size'
                    );
                    setAddedFeedback(true);
                    setTimeout(() => setAddedFeedback(false), 1800);
                  }}
                  className="shrink-0 px-2.5 py-1.5 rounded bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-[10px] cursor-pointer"
                >
                  Add Both
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
