import { useEffect, useState } from 'react';
import { Bell, Check, GitCompareArrows, Heart, Plus, Video } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import { UK_SIZES, type Product, type UkSize } from '../data/catalog';
import { WhatsAppIcon } from './BrandCrest';

interface ProductCardProps {
  product: Product;
  activeSizeFilter: 'All' | UkSize;
  dmPriceMode: boolean;
  isCompared: boolean;
  isWishlisted: boolean;
  onToggleCompare: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onRequestLiveVideo: (product: Product, selectedSize: string) => void;
  onQuickView: (product: Product, selectedSize: string) => void;
  onAddToShortlist: (product: Product, selectedSize: string) => void;
}

export function ProductCard({
  product,
  activeSizeFilter,
  dmPriceMode,
  isCompared,
  isWishlisted,
  onToggleCompare,
  onToggleWishlist,
  onRequestLiveVideo,
  onQuickView,
  onAddToShortlist,
}: ProductCardProps) {
  const getInitialSize = () => {
    if (activeSizeFilter !== 'All' && product.sizes.includes(activeSizeFilter)) {
      return activeSizeFilter;
    }
    return product.sizes[0] ?? 'UK 8';
  };

  const [selectedSize, setSelectedSize] = useState<string>(getInitialSize);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (activeSizeFilter !== 'All' && product.sizes.includes(activeSizeFilter)) {
      setSelectedSize(activeSizeFilter);
    }
  }, [activeSizeFilter, product.sizes]);

  const isFootwear = product.category !== 'Watches';
  const displaySizes = isFootwear ? UK_SIZES : product.sizes;
  const isProductInStock = product.inStock !== false && product.sizes.length > 0;
  const isSizeInStock = isProductInStock && product.sizes.includes(selectedSize);

  const whatsappMessage = isSizeInStock
    ? `Hi AR Collection! I want to order ${product.name} in Size ${selectedSize}. Is it available?`
    : `Hi AR Collection! Please notify me on WhatsApp when ${product.name}${
        isProductInStock ? ` in Size ${selectedSize}` : ''
      } is back in stock.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleShortlist = () => {
    onAddToShortlist(product, selectedSize);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  return (
    <article className="group bg-[#ffffff] rounded-xl border border-[#542c5f]/15 hover:border-[#542c5f]/40 hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
      {/* Product Photo */}
      <div className="relative aspect-[4/3] bg-white overflow-hidden border-b border-[#542c5f]/10">
        <button
          type="button"
          onClick={() => onQuickView(product, selectedSize)}
          className="w-full h-full text-left cursor-pointer"
          aria-label={`Quick view ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-contain p-3.5 group-hover:scale-105 transition-transform duration-300 ${
              isProductInStock ? '' : 'opacity-55 grayscale-[30%]'
            }`}
          />
        </button>

        {!isProductInStock ? (
          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider pointer-events-none bg-red-600 text-white">
            Out of Stock
          </span>
        ) : (
          product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider pointer-events-none ${
                product.badge === 'Hot Drop'
                  ? 'bg-[#542c5f] text-[#c7e84b]'
                  : 'bg-[#c7e84b] text-[#26132c]'
              }`}
            >
              {product.badge}
            </span>
          )
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-2.5 right-2.5 p-1.5 rounded-full border transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-[#542c5f] text-[#c7e84b] border-[#542c5f]'
              : 'bg-white/90 text-[#542c5f]/60 border-[#542c5f]/15 hover:text-[#542c5f]'
          }`}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from Saved Grails`
              : `Save ${product.name} to Grails`
          }
          title="Save to Grails"
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedSize)}
              className="text-left cursor-pointer"
            >
              <h3 className="font-display text-sm sm:text-base font-bold text-[#26132c] group-hover:text-[#542c5f] transition-colors leading-snug line-clamp-2">
                {product.name}
              </h3>
            </button>

            <button
              type="button"
              onClick={() => onToggleCompare(product.id)}
              title="Compare pair"
              className={`shrink-0 p-1 rounded border text-[10px] transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#542c5f] text-[#c7e84b] border-[#542c5f]'
                  : 'bg-[#f5f1e8] text-[#542c5f]/60 border-transparent hover:border-[#542c5f]/30'
              }`}
              aria-label={`Compare ${product.name}`}
            >
              <GitCompareArrows className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-xs text-[#542c5f]/70 mt-0.5 line-clamp-2">
            {product.subtitle}
          </p>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            {dmPriceMode ? (
              <span className="inline-block text-[11px] font-bold text-[#542c5f] bg-[#f5f1e8] px-2 py-0.5 rounded">
                DM for Best Price
              </span>
            ) : (
              <span className="text-base font-bold text-[#26132c] tabular-nums">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
            {!isProductInStock ? (
              <span className="text-[10px] font-bold text-red-600 uppercase">
                Sold Out
              </span>
            ) : (
              !isSizeInStock && (
                <span className="text-[10px] font-semibold text-[#542c5f]/70">
                  {selectedSize} Sold Out
                </span>
              )
            )}
          </div>

          {/* Size Chips (In-stock + Sold-out restock notify) */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {displaySizes.map((size) => {
              const inStock = product.sizes.includes(size);
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold tabular-nums transition-colors cursor-pointer border ${
                    isSelected
                      ? inStock
                        ? 'bg-[#c7e84b] text-[#26132c] border-[#542c5f]'
                        : 'bg-[#542c5f] text-[#f5f1e8] border-[#542c5f]'
                      : inStock
                      ? 'bg-[#f5f1e8] text-[#26132c] border-transparent hover:border-[#542c5f]/30'
                      : 'bg-white text-[#542c5f]/40 border-[#542c5f]/10 line-through'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-1.5 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full inline-flex items-center justify-center gap-1.5 font-bold text-xs py-2.5 px-3 rounded-md transition-colors ${
              isSizeInStock
                ? 'bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c]'
                : 'bg-[#542c5f] hover:bg-[#3e1e47] text-[#c7e84b]'
            }`}
          >
            {isSizeInStock ? (
              <>
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Book on WhatsApp ({selectedSize})</span>
              </>
            ) : (
              <>
                <Bell className="w-3.5 h-3.5" />
                <span>Notify Me on WhatsApp ({selectedSize})</span>
              </>
            )}
          </a>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => onRequestLiveVideo(product, selectedSize)}
              className="inline-flex items-center justify-center gap-1.5 bg-[#f5f1e8] hover:bg-[#542c5f]/10 text-[#26132c] border border-[#542c5f]/15 font-semibold text-[11px] py-1.5 px-2 rounded-md transition-colors cursor-pointer"
            >
              <Video className="w-3 h-3 text-[#542c5f] shrink-0" />
              <span>Live Video</span>
            </button>

            <button
              type="button"
              disabled={!isProductInStock}
              onClick={handleShortlist}
              className={`inline-flex items-center justify-center gap-1 border font-semibold text-[11px] py-1.5 px-2 rounded-md transition-colors ${
                !isProductInStock
                  ? 'bg-[#f5f1e8]/60 text-[#542c5f]/35 border-[#542c5f]/10 cursor-not-allowed'
                  : addedFeedback
                  ? 'bg-[#542c5f] border-[#542c5f] text-[#c7e84b] cursor-pointer'
                  : 'bg-[#f5f1e8] hover:bg-[#542c5f]/10 text-[#26132c] border-[#542c5f]/15 cursor-pointer'
              }`}
            >
              {addedFeedback ? (
                <>
                  <Check className="w-3 h-3 shrink-0" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3 text-[#542c5f] shrink-0" />
                  <span>Shortlist</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
