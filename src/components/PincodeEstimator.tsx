import { useState } from 'react';
import { MapPin, Truck } from 'lucide-react';

export function PincodeEstimator() {
  const [pincode, setPincode] = useState('');

  const clean = pincode.replace(/\D/g, '').slice(0, 6);

  const getEstimate = () => {
    if (clean.length !== 6) return null;
    if (clean === '331505') {
      return {
        type: 'pickup' as const,
        label: 'Parihara (331505): Same-day store try-on & pickup available.',
      };
    }
    if (/^3[0-4]/.test(clean)) {
      return {
        type: 'courier' as const,
        label: `Rajasthan (${clean}): 1–2 business days via box-in-box courier.`,
      };
    }
    return {
      type: 'courier' as const,
      label: `Pan-India (${clean}): 3–4 business days with WhatsApp tracking.`,
    };
  };

  const estimate = getEstimate();

  return (
    <div className="pt-2 border-t border-[#542c5f]/15">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="pincode-check"
          className="text-[11px] font-semibold text-[#542c5f] shrink-0"
        >
          Delivery Check:
        </label>
        <input
          id="pincode-check"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={clean}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="Pincode (e.g. 331505)"
          className="w-full max-w-[180px] px-2.5 py-1 rounded bg-white border border-[#542c5f]/20 focus:border-[#542c5f] focus:outline-none text-xs tabular-nums text-[#26132c] placeholder:text-[#542c5f]/45"
        />
      </div>

      {estimate && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#26132c]">
          {estimate.type === 'pickup' ? (
            <MapPin className="w-3.5 h-3.5 text-[#542c5f] shrink-0" />
          ) : (
            <Truck className="w-3.5 h-3.5 text-[#542c5f] shrink-0" />
          )}
          <span>{estimate.label}</span>
        </p>
      )}
    </div>
  );
}
