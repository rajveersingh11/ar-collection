import { Flame, MapPin } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import { WhatsAppIcon } from './BrandCrest';

export function MobileBottomBar() {
  const quickOrderUrl = buildWhatsAppUrl(
    'Hi AR Collection! I want to order a pair from your latest drops.'
  );

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#542c5f]/95 backdrop-blur-md border-t border-[#f5f1e8]/15 px-3 py-2">
      <div className="grid grid-cols-3 gap-2">
        <a
          href="#catalog"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-md text-[#f5f1e8]/90 hover:text-[#c7e84b] transition-colors"
        >
          <Flame className="w-4 h-4 text-[#c7e84b]" />
          <span className="text-[11px] font-medium">Drops</span>
        </a>

        <a
          href="#visit-store"
          className="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-md text-[#f5f1e8]/90 hover:text-[#c7e84b] transition-colors"
        >
          <MapPin className="w-4 h-4 text-[#c7e84b]" />
          <span className="text-[11px] font-medium">Store Map</span>
        </a>

        <a
          href={quickOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-md bg-[#c7e84b] text-[#26132c] font-bold text-xs"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>WhatsApp Order</span>
        </a>
      </div>
    </div>
  );
}
