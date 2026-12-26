import { CATEGORY_STRIP, type CatalogCategory } from '../data/catalog';

interface CategoryStripProps {
  onSelectCategory: (category: CatalogCategory) => void;
}

export function CategoryStrip({ onSelectCategory }: CategoryStripProps) {
  const handleCardClick = (category: CatalogCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-[#0b0b0d] py-10 sm:py-12 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#f3f3f5]">
            Shop by Category
          </h2>
          <span className="text-xs text-[#f3f3f5]/50 lg:hidden">
            Swipe →
          </span>
        </div>

        <div className="flex lg:grid lg:grid-cols-5 gap-3.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x snap-mandatory">
          {CATEGORY_STRIP.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleCardClick(item.filterCategory)}
              className="group flex-shrink-0 w-[64%] sm:w-[40%] lg:w-auto snap-start text-left rounded-lg bg-[#141417] border border-white/10 hover:border-[#d4af37]/60 overflow-hidden transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] bg-white overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-3.5">
                <h3 className="text-xs sm:text-sm font-semibold text-[#f3f3f5] group-hover:text-[#d4af37] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#f3f3f5]/55 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
