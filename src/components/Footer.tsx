import { Instagram, MapPin } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config/store';
import { BrandCrest, WhatsAppIcon } from './BrandCrest';

interface FooterProps {
  onOpenInfoModal: (type: 'size-guide' | 'shipping') => void;
  onOpenAdmin: () => void;
  onOpenTrack: () => void;
}

export function Footer({
  onOpenInfoModal,
  onOpenAdmin,
  onOpenTrack,
}: FooterProps) {
  const footerWhatsApp = buildWhatsAppUrl(
    'Hi AR Collection! I have a question about your footwear collection.'
  );

  return (
    <footer className="bg-[#3e1e47] text-[#f5f1e8] border-t border-[#f5f1e8]/15 pt-12 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#f5f1e8]/15">
          {/* Branding */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrest className="w-14 h-14" />
              <div>
                <span className="font-display text-xl font-bold tracking-wider block">
                  {STORE_CONFIG.brandName}
                </span>
                <span className="text-[10px] font-semibold tracking-[0.25em] text-[#c7e84b] uppercase block">
                  {STORE_CONFIG.subLabel} • RAJASTHAN
                </span>
              </div>
            </div>
            <p className="text-sm text-[#f5f1e8]/75 max-w-sm leading-relaxed">
              Parihara&apos;s curated streetwear &amp; lifestyle footwear boutique.
              Real-hand checks, honest quality, and fast Pan-India dispatch.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#f5f1e8]/70">
              <MapPin className="w-4 h-4 text-[#c7e84b] shrink-0" />
              <span>{STORE_CONFIG.address}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#c7e84b]">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#f5f1e8]/80">
              <li>
                <a href="#catalog" className="hover:text-[#c7e84b] transition-colors">
                  New Drops
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('size-guide')}
                  className="hover:text-[#c7e84b] transition-colors cursor-pointer"
                >
                  UK Size Guide
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('shipping')}
                  className="hover:text-[#c7e84b] transition-colors cursor-pointer"
                >
                  Shipping &amp; Exchange Policy
                </button>
              </li>
              <li>
                <a href="#visit-store" className="hover:text-[#c7e84b] transition-colors">
                  Store Location
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrack}
                  className="hover:text-[#c7e84b] transition-colors cursor-pointer"
                >
                  Track Order / Video
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-[#f5f1e8]/55 hover:text-[#c7e84b] transition-colors cursor-pointer text-xs"
                >
                  Store Admin
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#c7e84b]">
              Connect &amp; Order
            </h4>
            <p className="text-xs text-[#f5f1e8]/75">
              WhatsApp: <span className="text-[#f5f1e8] font-semibold tabular-nums">{STORE_CONFIG.displayPhone}</span>
            </p>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 pt-1">
              <a
                href={footerWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs px-4 py-2.5 rounded-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#f5f1e8]/25 hover:border-[#c7e84b] text-[#f5f1e8] font-semibold text-xs px-4 py-2.5 rounded-md transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#c7e84b]" />
                <span>{STORE_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#f5f1e8]/60">
          <p>
            © {new Date().getFullYear()} AR Collection ({STORE_CONFIG.instagramHandle}). All rights reserved.
          </p>
          <p>Parihara, Rajasthan 331505 • Pan-India Shipping</p>
        </div>
      </div>
    </footer>
  );
}
