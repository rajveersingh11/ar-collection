import { useState, type FormEvent } from 'react';
import { CheckCircle2, Video, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import type { Product } from '../data/catalog';
import { WhatsAppIcon } from './BrandCrest';

interface LiveVideoModalProps {
  product: Product | null;
  selectedSize: string;
  onClose: () => void;
}

export function LiveVideoModal({
  product,
  selectedSize,
  onClose,
}: LiveVideoModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !whatsappNumber.trim()) return;

    fetch('/api/video-requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        productName: product.name,
        selectedSize,
        customerName: customerName.trim(),
        whatsappNumber: whatsappNumber.trim(),
      }),
    }).catch(() => {});

    const msg = `Hi AR Collection! My name is ${customerName.trim()} (WhatsApp: ${whatsappNumber.trim()}). Please send a 10-second live in-hand video (sole, stitching & box) of ${product.name} in Size ${selectedSize}.`;
    const url = buildWhatsAppUrl(msg);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-video-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-[#3e1e47] border border-[#c7e84b]/40 text-[#f5f1e8] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#d4af37]/15 flex items-center justify-center text-[#d4af37]">
              <Video className="w-4 h-4" />
            </div>
            <div>
              <h3
                id="live-video-modal-title"
                className="font-display text-lg font-bold uppercase tracking-wide"
              >
                Request Live Video Check
              </h3>
              <p className="text-[11px] text-[#f3f3f5]/60">
                10-sec real clip of sole, stitching &amp; box
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#f3f3f5]/60 hover:text-[#f3f3f5] hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Selected Product Summary */}
          <div className="flex items-center gap-3.5 p-3 rounded-xl bg-[#0b0b0d] border border-white/10 mb-5">
            <img
              src={product.image}
              alt={product.name}
              className="w-14 h-14 rounded-lg object-contain bg-white p-1 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-display text-sm font-bold uppercase text-[#f3f3f5] truncate">
                {product.name}
              </p>
              <p className="text-xs text-[#d4af37] font-semibold mt-0.5 tabular-nums">
                Selected Size: {selectedSize}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="text-center py-4 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#25d366] mx-auto" />
              <h4 className="font-display text-xl font-bold uppercase">
                Video Request Ready!
              </h4>
              <p className="text-sm text-[#f3f3f5]/75">
                WhatsApp opened with your request for{' '}
                <span className="text-[#d4af37] font-semibold">{product.name}</span>.
                Our Parihara store team will send your live clip shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-[#d4af37] text-[#0b0b0d] font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="video-req-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#f3f3f5]/75 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="video-req-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Aman Rathore"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0d] border border-white/15 focus:border-[#d4af37] focus:outline-none text-sm text-[#f3f3f5] placeholder:text-[#f3f3f5]/35"
                />
              </div>

              <div>
                <label
                  htmlFor="video-req-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#f3f3f5]/75 mb-1.5"
                >
                  Your WhatsApp Number
                </label>
                <input
                  id="video-req-phone"
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="e.g. 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0b0d] border border-white/15 focus:border-[#d4af37] focus:outline-none text-sm text-[#f3f3f5] placeholder:text-[#f3f3f5]/35 tabular-nums"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Video Request on WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
