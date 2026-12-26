import { Ruler, Truck, X } from 'lucide-react';
import { SizeFinderWidget } from './SizeFinderWidget';

interface InfoModalProps {
  type: 'size-guide' | 'shipping' | null;
  onClose: () => void;
}

const SIZE_CHART = [
  { uk: 'UK 6', eu: '40', cm: '25.0 cm' },
  { uk: 'UK 7', eu: '41', cm: '25.8 cm' },
  { uk: 'UK 8', eu: '42', cm: '26.7 cm' },
  { uk: 'UK 9', eu: '43', cm: '27.5 cm' },
  { uk: 'UK 10', eu: '44', cm: '28.3 cm' },
  { uk: 'UK 11', eu: '45', cm: '29.2 cm' },
];

export function InfoModal({ type, onClose }: InfoModalProps) {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-[#3e1e47] border border-[#c7e84b]/40 text-[#f5f1e8] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f5f1e8]/15">
          <div className="flex items-center gap-2.5">
            {type === 'size-guide' ? (
              <Ruler className="w-5 h-5 text-[#c7e84b]" />
            ) : (
              <Truck className="w-5 h-5 text-[#c7e84b]" />
            )}
            <h3 className="font-display text-lg font-bold uppercase tracking-wide">
              {type === 'size-guide'
                ? 'UK Footwear Size Guide'
                : 'Shipping & Exchange Policy'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#f3f3f5]/60 hover:text-[#f3f3f5] hover:bg-white/10 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-sm text-[#f3f3f5]/80 space-y-4">
          {type === 'size-guide' ? (
            <>
              <SizeFinderWidget darkTheme />
              <p className="text-xs text-[#f3f3f5]/65">
                Unsure about your UK size? Slide your foot length above or
                request a quick insole measurement on WhatsApp.
              </p>
              <div className="overflow-hidden rounded-xl border border-white/10">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-[#0b0b0d] text-[#d4af37] uppercase">
                    <tr>
                      <th className="py-2.5 px-4">UK Size</th>
                      <th className="py-2.5 px-4">EU Size</th>
                      <th className="py-2.5 px-4">Foot Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {SIZE_CHART.map((row) => (
                      <tr key={row.uk} className="hover:bg-white/5">
                        <td className="py-2.5 px-4 font-bold text-[#f3f3f5]">
                          {row.uk}
                        </td>
                        <td className="py-2.5 px-4">{row.eu}</td>
                        <td className="py-2.5 px-4">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <ul className="space-y-3 text-sm leading-relaxed">
              <li>
                <strong className="text-[#d4af37]">Live Video Check:</strong>{' '}
                Every out-of-station order receives a 10-second video clip of
                your exact pair and box before dispatch.
              </li>
              <li>
                <strong className="text-[#d4af37]">Pan-India Dispatch:</strong>{' '}
                Dispatched within 24 hours in double-layer box-in-box packaging
                with tracking ID shared on WhatsApp.
              </li>
              <li>
                <strong className="text-[#d4af37]">In-Store Pickup:</strong>{' '}
                Reserve any UK size on WhatsApp and try it on at our Parihara
                store (`10:00 AM – 8:30 PM`).
              </li>
              <li>
                <strong className="text-[#d4af37]">Size Exchange:</strong>{' '}
                Unused pairs with intact tags and box can be exchanged within 3
                days of delivery (subject to UK size availability).
              </li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
