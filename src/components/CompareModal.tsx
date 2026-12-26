import { X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import type { Product } from '../data/catalog';
import { STAGE_PAIRS } from '../data/stagePairs';
import { WhatsAppIcon } from './BrandCrest';

interface CompareModalProps {
  products: Product[];
  dmPriceMode: boolean;
  onClose: () => void;
  onRemove: (id: string) => void;
}

export function CompareModal({
  products,
  dmPriceMode,
  onClose,
  onRemove,
}: CompareModalProps) {
  if (products.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Compare Pairs"
    >
      <div className="relative w-full max-w-2xl rounded-xl bg-[#3e1e47] border border-[#f5f1e8]/20 text-[#f5f1e8] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h3 className="font-display text-lg font-bold">
            Side-by-Side Comparison ({products.length}/2)
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#f3f3f5]/60 hover:text-[#f3f3f5] hover:bg-white/10 cursor-pointer"
            aria-label="Close comparison"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[80vh] overflow-y-auto">
          {products.map((product) => {
            const stageMatch = STAGE_PAIRS.find((p) => p.id === product.id);
            const firstSize = product.sizes[0] ?? 'UK 8';
            const waUrl = buildWhatsAppUrl(
              `Hi AR Collection! I'm comparing pairs and want to book ${product.name} in ${firstSize}.`
            );

            return (
              <div
                key={product.id}
                className="rounded-lg bg-[#0b0b0d] border border-white/10 p-4 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#f6f5f2] rounded-md overflow-hidden mb-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-3"
                    />
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      className="absolute top-2 right-2 p-1 rounded bg-black/70 text-white hover:text-[#d4af37] cursor-pointer"
                      aria-label={`Remove ${product.name} from compare`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#d4af37]">
                    {product.category}
                  </p>
                  <h4 className="font-display text-base font-bold mt-0.5">
                    {product.name}
                  </h4>
                  <p className="text-xs text-[#f3f3f5]/60 mt-1">
                    {product.subtitle}
                  </p>

                  <dl className="mt-4 space-y-2 text-xs border-t border-white/10 pt-3">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#f3f3f5]/50">Price</dt>
                      <dd className="font-semibold tabular-nums">
                        {dmPriceMode
                          ? 'DM for Best Price'
                          : `₹${product.price.toLocaleString('en-IN')}`}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#f3f3f5]/50">Sizes</dt>
                      <dd className="font-semibold tabular-nums text-right">
                        {product.sizes.join(', ')}
                      </dd>
                    </div>
                    {stageMatch && (
                      <>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#f3f3f5]/50">Upper</dt>
                          <dd className="text-right">{stageMatch.specs.upper}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#f3f3f5]/50">Sole</dt>
                          <dd className="text-right">{stageMatch.specs.sole}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#f3f3f5]/50">Weight</dt>
                          <dd className="tabular-nums text-right">
                            {stageMatch.specs.weight}
                          </dd>
                        </div>
                      </>
                    )}
                  </dl>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs py-2.5 px-3 rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
