import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  QrCode,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { buildUpiUrl, buildWhatsAppUrl, STORE_CONFIG } from '../config/store';
import { WhatsAppIcon } from './BrandCrest';

export interface ShortlistItem {
  key: string;
  name: string;
  category: string;
  image: string;
  selectedSize: string;
  width?: string;
  insole?: string;
  addons?: string[];
  unitPrice: number;
  quantity: number;
}

interface WhatsAppBagDrawerProps {
  isOpen: boolean;
  items: ShortlistItem[];
  dmPriceMode: boolean;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearAll: () => void;
}

export function WhatsAppBagDrawer({
  isOpen,
  items,
  dmPriceMode,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
}: WhatsAppBagDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'shipping' | 'pickup'>(
    'shipping'
  );
  const [demoCheckedOut, setDemoCheckedOut] = useState(false);
  const [showUpi, setShowUpi] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const formattedList = items
    .map((item, idx) => {
      const details = [
        `Size ${item.selectedSize}`,
        item.width,
        item.insole ? `Insole: ${item.insole}` : null,
        item.addons && item.addons.length > 0
          ? `Add-ons: ${item.addons.join(', ')}`
          : null,
      ]
        .filter(Boolean)
        .join(' | ');
      return `${idx + 1}. ${item.name} (x${item.quantity}) — ${details}`;
    })
    .join('\n');

  const fulfillmentLabel =
    fulfillment === 'pickup'
      ? 'Parihara Store Pickup & Try-On'
      : 'Pan-India Courier Dispatch';

  const whatsappMessage = `Hi AR Collection! I'd like to check availability / order:\n${formattedList}\n\nPreference: ${fulfillmentLabel}`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const logOrderToSqlite = () => {
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items,
        fulfillment: fulfillmentLabel,
        totalPrice: subtotal,
      }),
    }).catch(() => {});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#26132c]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="AR Collection Bag Drawer"
    >
      <div className="w-full max-w-md bg-[#3e1e47] text-[#f5f1e8] h-full flex flex-col border-l border-[#f5f1e8]/15 shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#f5f1e8]/15 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-md bg-[#c7e84b]/15 flex items-center justify-center text-[#c7e84b]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold uppercase tracking-wide">
                Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
              </h3>
              <p className="text-[11px] text-[#f3f3f5]/60">
                WhatsApp Order &amp; Demo Checkout
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setDemoCheckedOut(false);
              onClose();
            }}
            className="p-1.5 rounded-md text-[#f3f3f5]/60 hover:text-[#f3f3f5] hover:bg-white/10 cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {demoCheckedOut ? (
            <div className="text-center py-12 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#25d366] mx-auto" />
              <h4 className="font-display text-xl font-bold">
                Demo Order Reserved!
              </h4>
              <p className="text-xs text-[#f3f3f5]/70 max-w-xs mx-auto leading-relaxed">
                This is a Phase 1 lookbook demo confirmation. Tap below to send
                this exact bag to AR Collection on WhatsApp (`+91 88241 15887`)
                for live stock confirmation.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25d366] hover:bg-[#1ebe5d] text-[#0b0b0d] font-semibold text-xs py-3 px-5 rounded-md"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Confirm on WhatsApp Now</span>
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#d4af37]/40 mx-auto" />
              <p className="font-display text-lg font-bold text-[#f3f3f5]">
                Your Bag is Empty
              </p>
              <p className="text-xs text-[#f3f3f5]/60 max-w-xs mx-auto">
                Configure a pair in &ldquo;Pick Your Pair&rdquo; or tap
                &ldquo;+ Shortlist&rdquo; on any catalog card.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex items-start gap-3.5 p-3 rounded-lg bg-[#0b0b0d] border border-white/10"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-md object-contain bg-white p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-sm font-bold text-[#f3f3f5] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#d4af37] font-semibold mt-0.5 tabular-nums">
                    {item.selectedSize}
                  </p>
                  {(item.width || item.insole) && (
                    <p className="text-[11px] text-[#f3f3f5]/60 mt-0.5">
                      {[item.width, item.insole].filter(Boolean).join(' • ')}
                    </p>
                  )}
                  {item.addons && item.addons.length > 0 && (
                    <p className="text-[10px] text-[#f3f3f5]/50 mt-0.5">
                      + {item.addons.join(', ')}
                    </p>
                  )}

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-white/15 rounded">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="p-1 hover:bg-white/10 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, 1)}
                        className="p-1 hover:bg-white/10 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {!dmPriceMode && (
                      <span className="text-xs font-bold tabular-nums">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.key)}
                  className="p-1.5 rounded text-[#f3f3f5]/45 hover:text-red-400 cursor-pointer"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && !demoCheckedOut && (
          <div className="p-5 border-t border-white/10 bg-[#0b0b0d] space-y-3.5">
            {!dmPriceMode && (
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-[#f3f3f5]/70">Estimated Total</span>
                <span className="tabular-nums text-[#d4af37]">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFulfillment('shipping')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  fulfillment === 'shipping'
                    ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#d4af37]'
                    : 'bg-[#141417] border-white/10 text-[#f3f3f5]/70'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Pan-India Ship</span>
              </button>
              <button
                type="button"
                onClick={() => setFulfillment('pickup')}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  fulfillment === 'pickup'
                    ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#d4af37]'
                    : 'bg-[#141417] border-white/10 text-[#f3f3f5]/70'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Parihara Pickup</span>
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={logOrderToSqlite}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-sm py-3 px-4 rounded-md transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order Bag on WhatsApp</span>
            </a>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setShowUpi((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-1 py-2 px-2 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                  showUpi
                    ? 'border-[#c7e84b] bg-[#c7e84b]/15 text-[#c7e84b]'
                    : 'border-white/20 hover:border-[#c7e84b] text-[#f5f1e8]'
                }`}
              >
                <QrCode className="w-3.5 h-3.5" />
                <span>UPI Pay</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  logOrderToSqlite();
                  setDemoCheckedOut(true);
                }}
                className="py-2 px-2 rounded-md border border-white/20 hover:border-[#c7e84b] text-xs font-medium text-[#f5f1e8] transition-colors cursor-pointer"
              >
                Demo Order
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="py-2 px-2 rounded-md text-xs font-medium text-[#f5f1e8]/55 hover:text-[#f5f1e8] transition-colors cursor-pointer"
              >
                Clear Bag
              </button>
            </div>

            {showUpi && (
              <div className="p-3 rounded-lg bg-[#542c5f] border border-[#c7e84b]/40 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#c7e84b]">
                    UPI ID: {STORE_CONFIG.upiId}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(STORE_CONFIG.upiId).catch(() => {});
                      setCopiedUpi(true);
                      setTimeout(() => setCopiedUpi(false), 1600);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#3e1e47] text-[#f5f1e8] text-[10px] cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <a
                  href={buildUpiUrl(dmPriceMode ? undefined : subtotal)}
                  className="block w-full text-center py-1.5 rounded bg-[#f5f1e8] text-[#26132c] font-bold text-[11px]"
                >
                  Open UPI App to Pay
                </a>
                <p className="text-[10px] text-[#f5f1e8]/75">
                  After paying, tap &ldquo;Order Bag on WhatsApp&rdquo; above and
                  share your payment screenshot.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
