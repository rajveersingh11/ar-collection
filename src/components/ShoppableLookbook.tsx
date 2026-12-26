import type { Product } from '../data/catalog';

interface LookbookHotspot {
  id: string;
  productId: string;
  label: string;
  x: number;
  y: number;
}

interface LookbookFrame {
  id: string;
  title: string;
  caption: string;
  image: string;
  hotspots: LookbookHotspot[];
}

const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'look-1',
    title: 'In-Hand Sneaker Wall • Parihara',
    caption: 'Tap any pulsing hotspot to inspect sizing & book on WhatsApp.',
    image: '/images/ig-wall-1.jpg',
    hotspots: [
      {
        id: 'hs-1',
        productId: 'retro-gum-sole-low',
        label: 'Retro Gum-Sole Low',
        x: 42,
        y: 52,
      },
      {
        id: 'hs-2',
        productId: 'chalk-suede-street-low',
        label: 'Chalk & Suede Low',
        x: 78,
        y: 30,
      },
    ],
  },
  {
    id: 'look-2',
    title: 'Box-in-Box Dispatch Check',
    caption: 'Every pair is checked in-hand before sealing for Pan-India courier.',
    image: '/images/ig-wall-2.jpg',
    hotspots: [
      {
        id: 'hs-3',
        productId: 'triple-white-court',
        label: 'Triple-White Court',
        x: 52,
        y: 44,
      },
      {
        id: 'hs-4',
        productId: 'obsidian-chunky-kicks',
        label: 'Obsidian Chunky Kicks',
        x: 24,
        y: 22,
      },
    ],
  },
];

interface ShoppableLookbookProps {
  products: Product[];
  onQuickView: (product: Product, size: string) => void;
}

export function ShoppableLookbook({
  products,
  onQuickView,
}: ShoppableLookbookProps) {
  const handleHotspotClick = (productId: string) => {
    const match = products.find((p) => p.id === productId) ?? products[0];
    if (match) {
      onQuickView(match, match.sizes[0] ?? 'UK 8');
    }
  };

  return (
    <section className="bg-[#542c5f] text-[#f5f1e8] py-14 sm:py-16 border-t border-[#f5f1e8]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c7e84b]">
            Shoppable Lookbook
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
            Tap the Pair in Hand
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {LOOKBOOK_FRAMES.map((frame) => (
            <div
              key={frame.id}
              className="relative rounded-xl overflow-hidden bg-[#3e1e47] border border-[#f5f1e8]/15"
            >
              <div className="relative aspect-[4/3]">
                <img
                  src={frame.image}
                  alt={frame.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {frame.hotspots.map((hs) => (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => handleHotspotClick(hs.productId)}
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    aria-label={`Inspect ${hs.label}`}
                  >
                    <span className="relative flex h-6 w-6">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c7e84b] opacity-75" />
                      <span className="relative inline-flex rounded-full h-6 w-6 bg-[#c7e84b] border-2 border-[#26132c]" />
                    </span>
                    <span className="hidden sm:inline-block mt-1.5 px-2.5 py-1 rounded bg-[#26132c]/90 text-[#c7e84b] text-[10px] font-bold whitespace-nowrap shadow-lg">
                      {hs.label} →
                    </span>
                  </button>
                ))}
              </div>

              <div className="p-4 sm:p-5">
                <h3 className="font-display text-base font-bold">
                  {frame.title}
                </h3>
                <p className="text-xs text-[#f5f1e8]/75 mt-1">{frame.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
