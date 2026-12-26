import { useState } from 'react';
import { Download, Instagram, Menu, ShoppingBag, X } from 'lucide-react';
import { BrandCrest, WhatsAppIcon } from './BrandCrest';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config/store';
import type { CatalogCategory } from '../data/catalog';

interface HeaderProps {
  onSelectCategory: (category: 'All' | CatalogCategory) => void;
  shortlistCount: number;
  onOpenBag: () => void;
  canInstall?: boolean;
  onInstallApp?: () => void;
}

export function Header({
  onSelectCategory,
  shortlistCount,
  onOpenBag,
  canInstall = false,
  onInstallApp,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavCategory = (category: 'All' | CatalogCategory) => {
    onSelectCategory(category);
    setMobileOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navWhatsAppUrl = buildWhatsAppUrl(
    'Hi AR Collection! I saw your website and want to check the latest footwear drops.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#542c5f]/95 backdrop-blur-md border-b border-[#f5f1e8]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2 sm:gap-2.5 shrink-0"
          aria-label="AR Collection Home"
        >
          <BrandCrest className="w-11 h-11 sm:w-12 sm:h-12" />
          <div className="leading-none">
            <span className="font-display text-sm sm:text-lg font-extrabold tracking-tight text-[#f5f1e8] block">
              {STORE_CONFIG.brandName}
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-[#c7e84b] uppercase block mt-0.5">
              {STORE_CONFIG.subLabel}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-7 text-xs font-medium tracking-wide text-[#f5f1e8]/80"
          aria-label="Primary Navigation"
        >
          <button
            type="button"
            onClick={() => handleNavCategory('All')}
            className="hover:text-[#c7e84b] transition-colors cursor-pointer"
          >
            New Drops
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Sneakers')}
            className="hover:text-[#c7e84b] transition-colors cursor-pointer"
          >
            Sneakers
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Formals')}
            className="hover:text-[#c7e84b] transition-colors cursor-pointer"
          >
            Casuals &amp; Formals
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Watches')}
            className="hover:text-[#c7e84b] transition-colors cursor-pointer"
          >
            Watches
          </button>
          <a
            href="#visit-store"
            className="hover:text-[#c7e84b] transition-colors"
          >
            Visit Store
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {canInstall && onInstallApp && (
            <button
              type="button"
              onClick={onInstallApp}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#c7e84b] hover:bg-[#c7e84b]/15 transition-colors px-2.5 py-1.5 rounded-md border border-[#c7e84b]/40 cursor-pointer"
              title="Install AR Collection App"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          )}

          <button
            id="header-bag-btn"
            type="button"
            onClick={onOpenBag}
            className="relative inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f1e8] hover:text-[#c7e84b] transition-colors px-2.5 py-1.5 rounded-md border border-[#f5f1e8]/20 hover:border-[#c7e84b]/60 cursor-pointer"
            aria-label={`Open WhatsApp Shortlist (${shortlistCount} items)`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#c7e84b]" />
            <span className="hidden sm:inline">Bag</span>
            {shortlistCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[16px] h-[16px] px-1 rounded-full bg-[#c7e84b] text-[#26132c] text-[10px] font-bold tabular-nums">
                {shortlistCount}
              </span>
            )}
          </button>

          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#f5f1e8]/85 hover:text-[#c7e84b] transition-colors p-2 rounded-md border border-[#f5f1e8]/20 hover:border-[#c7e84b]/60"
            aria-label="Follow @arcollection_hub on Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
          </a>

          <a
            href={navWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs px-2.5 sm:px-3.5 py-2 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Order on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-1.5 rounded-md text-[#f5f1e8] hover:bg-[#f5f1e8]/10 transition-colors shrink-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#3e1e47] border-t border-[#f5f1e8]/10 px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNavCategory('All')}
            className="block w-full text-left py-2.5 px-3 rounded-md text-sm font-medium text-[#f5f1e8] hover:bg-[#542c5f]"
          >
            New Drops
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Sneakers')}
            className="block w-full text-left py-2.5 px-3 rounded-md text-sm font-medium text-[#f5f1e8] hover:bg-[#542c5f]"
          >
            Sneakers
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Formals')}
            className="block w-full text-left py-2.5 px-3 rounded-md text-sm font-medium text-[#f5f1e8] hover:bg-[#542c5f]"
          >
            Casuals &amp; Formals
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Watches')}
            className="block w-full text-left py-2.5 px-3 rounded-md text-sm font-medium text-[#f5f1e8] hover:bg-[#542c5f]"
          >
            Watches &amp; Accessories
          </button>
          <a
            href="#visit-store"
            onClick={() => setMobileOpen(false)}
            className="block py-2.5 px-3 rounded-md text-sm font-medium text-[#f5f1e8] hover:bg-[#542c5f]"
          >
            Visit Store (Parihara)
          </a>
          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 py-2.5 px-3 rounded-md text-sm font-semibold text-[#c7e84b] hover:bg-[#542c5f]"
          >
            <Instagram className="w-4 h-4" />
            {STORE_CONFIG.instagramHandle}
          </a>
          {canInstall && onInstallApp && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onInstallApp();
              }}
              className="flex items-center gap-2 w-full text-left py-2.5 px-3 rounded-md text-sm font-semibold text-[#c7e84b] bg-[#542c5f]/60"
            >
              <Download className="w-4 h-4" />
              Install AR Collection App
            </button>
          )}
        </div>
      )}
    </header>
  );
}
