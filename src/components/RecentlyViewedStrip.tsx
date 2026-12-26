import type { Product } from '../data/catalog';

interface RecentlyViewedStripProps {
  items: Product[];
  onQuickView: (product: Product, size: string) => void;
}

export function RecentlyViewedStrip({
  items,
  onQuickView,
}: RecentlyViewedStripProps) {
  if (items.length === 0) return null;

  return (
    <section className="bg-[#f5f1e8] text-[#26132c] py-6 border-t border-[#542c5f]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#542c5f]">
            Recently Viewed
          </p>
          <span className="text-[11px] text-[#542c5f]/65 tabular-nums">
            {items.length} pair{items.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {items.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onQuickView(product, product.sizes[0] ?? 'UK 8')}
              className="flex-shrink-0 flex items-center gap-3 p-2.5 pr-4 rounded-lg bg-white border border-[#542c5f]/15 hover:border-[#542c5f] transition-colors text-left cursor-pointer"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-12 h-12 rounded bg-[#f5f1e8] object-contain p-1 shrink-0"
              />
              <div>
                <p className="font-display text-xs font-bold text-[#26132c] whitespace-nowrap">
                  {product.name}
                </p>
                <p className="text-[11px] text-[#542c5f]/70 tabular-nums">
                  {product.sizes.slice(0, 3).join(' • ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
