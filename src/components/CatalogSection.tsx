import { useState } from 'react';
import {
  GitCompareArrows,
  Heart,
  LayoutGrid,
  Search,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import {
  CATEGORY_TABS,
  UK_SIZES,
  type CatalogCategory,
  type Product,
  type UkSize,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  selectedSize: 'All' | UkSize;
  onSelectSize: (size: 'All' | UkSize) => void;
  selectedCategory: 'All' | CatalogCategory;
  onSelectCategory: (category: 'All' | CatalogCategory) => void;
  dmPriceMode: boolean;
  onToggleDmPriceMode: () => void;
  compareIds: string[];
  wishlistIds: string[];
  onToggleCompare: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenCompare: () => void;
  onRequestLiveVideo: (product: Product, selectedSize: string) => void;
  onQuickView: (product: Product, selectedSize: string) => void;
  onAddToShortlist: (product: Product, selectedSize: string) => void;
}

export function CatalogSection({
  products,
  selectedSize,
  onSelectSize,
  selectedCategory,
  onSelectCategory,
  dmPriceMode,
  onToggleDmPriceMode,
  compareIds,
  wishlistIds,
  onToggleCompare,
  onToggleWishlist,
  onOpenCompare,
  onRequestLiveVideo,
  onQuickView,
  onAddToShortlist,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );
  const [mobileCompact, setMobileCompact] = useState(false);
  const [onlyGrails, setOnlyGrails] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products
    .filter((product) => {
      const isAvail = product.inStock !== false && product.sizes.length > 0;
      const matchesStock = !inStockOnly || isAvail;
      const matchesWishlist = !onlyGrails || wishlistIds.includes(product.id);
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSize =
        selectedSize === 'All' || product.sizes.includes(selectedSize);
      const matchesSearch =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.subtitle.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return (
        matchesStock &&
        matchesWishlist &&
        matchesCategory &&
        matchesSize &&
        matchesSearch
      );
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  const hasActiveFilters =
    selectedSize !== 'All' ||
    selectedCategory !== 'All' ||
    normalizedQuery.length > 0;

  const clearAllFilters = () => {
    onSelectSize('All');
    onSelectCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="catalog" className="bg-[#f5f1e8] text-[#26132c] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Price Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#542c5f]">
              Curated Stock • Parihara &amp; Pan-India
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#26132c] mt-1">
              Explore All Drops
            </h2>
          </div>

          <button
            type="button"
            onClick={onToggleDmPriceMode}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-md bg-white border border-[#542c5f]/20 hover:border-[#542c5f] text-xs font-semibold text-[#26132c] transition-colors cursor-pointer"
          >
            <Tag className="w-3.5 h-3.5 text-[#542c5f]" />
            <span>
              {dmPriceMode
                ? 'Price: DM for Best Price (Show ₹)'
                : 'Price: Indicative ₹ (Switch to DM)'}
            </span>
          </button>
        </div>

        {/* Unified Category + UK Size + Search Dock */}
        <div className="bg-white rounded-xl p-4 border border-[#542c5f]/15 shadow-xs mb-6 space-y-3.5">
          {/* Category Tabs + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => onSelectCategory(tab)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#542c5f] text-[#c7e84b]'
                        : 'bg-[#f5f1e8] text-[#26132c]/80 hover:text-[#26132c]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 lg:w-64">
                <Search className="w-4 h-4 text-[#542c5f]/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sneakers, loafers, watches..."
                  aria-label="Search catalog"
                  className="w-full pl-9 pr-8 py-1.5 rounded-md bg-[#f5f1e8] border border-transparent focus:border-[#542c5f]/30 focus:bg-white focus:outline-none text-xs sm:text-sm text-[#26132c] placeholder:text-[#542c5f]/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#542c5f]/50 hover:text-[#26132c] cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'featured' | 'price-asc' | 'price-desc'
                  )
                }
                aria-label="Sort products"
                className="px-2.5 py-1.5 rounded-md bg-[#f5f1e8] text-xs font-semibold text-[#26132c] border border-[#542c5f]/15 focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileCompact((prev) => !prev)}
                className="sm:hidden p-1.5 rounded-md bg-[#f5f1e8] border border-[#542c5f]/15 text-[#542c5f] cursor-pointer"
                aria-label="Toggle 2-column mobile grid"
                title="Toggle 1/2 column mobile view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <span className="text-xs font-semibold text-[#542c5f]/70 tabular-nums shrink-0">
                {filteredProducts.length} items
              </span>
            </div>
          </div>

          {/* UK Size Chips + Compare / Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#542c5f]/10">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#542c5f]/70 shrink-0 mr-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Size:
              </span>
              <button
                type="button"
                onClick={() => onSelectSize('All')}
                className={`shrink-0 px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  selectedSize === 'All'
                    ? 'bg-[#542c5f] text-[#f5f1e8]'
                    : 'bg-[#f5f1e8] text-[#26132c] hover:bg-[#542c5f]/10'
                }`}
              >
                All
              </button>
              {UK_SIZES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => onSelectSize(size)}
                  className={`shrink-0 px-3 py-1 rounded text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    selectedSize === size
                      ? 'bg-[#c7e84b] text-[#26132c]'
                      : 'bg-[#f5f1e8] text-[#26132c] hover:bg-[#542c5f]/10'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInStockOnly((prev) => !prev)}
                className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                  inStockOnly
                    ? 'bg-[#542c5f] text-[#c7e84b] border-[#542c5f]'
                    : 'bg-[#f5f1e8] text-[#542c5f] border-[#542c5f]/20'
                }`}
              >
                In Stock Only
              </button>

              {wishlistIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setOnlyGrails((prev) => !prev)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer border ${
                    onlyGrails
                      ? 'bg-[#542c5f] text-[#c7e84b] border-[#542c5f]'
                      : 'bg-[#f5f1e8] text-[#542c5f] border-[#542c5f]/20'
                  }`}
                >
                  <Heart className="w-3.5 h-3.5 fill-current" />
                  <span>Grails ({wishlistIds.length})</span>
                </button>
              )}

              {onlyGrails && wishlistIds.length > 0 && (
                <a
                  href={buildWhatsAppUrl(
                    `Hi AR Collection! Here are my Saved Grails:\n${products
                      .filter((p) => wishlistIds.includes(p.id))
                      .map((p, i) => `${i + 1}. ${p.name}`)
                      .join('\n')}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3 py-1.5 rounded-md bg-[#c7e84b] text-[#26132c] text-xs font-bold"
                >
                  Send Grails on WhatsApp
                </a>
              )}

              {compareIds.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#542c5f] text-[#c7e84b] text-xs font-semibold cursor-pointer"
                >
                  <GitCompareArrows className="w-3.5 h-3.5" />
                  <span>Compare ({compareIds.length}/2)</span>
                </button>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#542c5f] hover:underline cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div
            className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5 ${
              mobileCompact ? 'grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                activeSizeFilter={selectedSize}
                dmPriceMode={dmPriceMode}
                isCompared={compareIds.includes(product.id)}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleCompare={onToggleCompare}
                onToggleWishlist={onToggleWishlist}
                onRequestLiveVideo={onRequestLiveVideo}
                onQuickView={onQuickView}
                onAddToShortlist={onAddToShortlist}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-10 text-center border border-[#542c5f]/15">
            <p className="font-display text-lg font-bold text-[#26132c]">
              No pairs match your current filter
            </p>
            <p className="text-sm text-[#542c5f]/70 mt-1">
              Reset filters or message us on WhatsApp for upcoming restocks.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-4 px-4 py-2 rounded-md bg-[#542c5f] text-[#c7e84b] font-semibold text-xs cursor-pointer"
            >
              Show All Pairs
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
