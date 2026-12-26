import { useEffect, useRef, useState } from 'react';
import { Check, Ruler, Share2, ShoppingBag } from 'lucide-react';
import { buildPairShareUrl, buildWhatsAppUrl } from '../config/store';
import {
  CONFIGURATOR_ADDONS,
  CONFIGURATOR_INSOLES,
  CONFIGURATOR_WIDTHS,
  SIZE_UK_TO_EU,
  type StagePair,
} from '../data/stagePairs';
import { WhatsAppIcon } from './BrandCrest';
import { PincodeEstimator } from './PincodeEstimator';
import { SizeFinderWidget } from './SizeFinderWidget';

export interface ConfiguredBagPayload {
  pair: StagePair;
  sizeLabel: string;
  width: string;
  insole: string;
  addons: string[];
  unitPrice: number;
}

interface PickYourPairPanelProps {
  pair: StagePair;
  inStock?: boolean;
  initialUkSize?: string;
  dmPriceMode: boolean;
  onAddToBag: (payload: ConfiguredBagPayload, sourceEl: HTMLElement | null) => void;
  onOpenBag: () => void;
}

const UK_OPTIONS = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];

export function PickYourPairPanel({
  pair,
  inStock = true,
  initialUkSize,
  dmPriceMode,
  onAddToBag,
  onOpenBag,
}: PickYourPairPanelProps) {
  const [sizeSystem, setSizeSystem] = useState<'UK' | 'EU'>('UK');
  const [selectedUk, setSelectedUk] = useState<string>(
    initialUkSize && UK_OPTIONS.includes(initialUkSize) ? initialUkSize : 'UK 8'
  );
  const [selectedWidth, setSelectedWidth] = useState<string>(
    CONFIGURATOR_WIDTHS[0]
  );
  const [selectedInsoleId, setSelectedInsoleId] = useState<string>(
    CONFIGURATOR_INSOLES[0].id
  );
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [justAdded, setJustAdded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showSizeFinder, setShowSizeFinder] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (initialUkSize && UK_OPTIONS.includes(initialUkSize)) {
      setSelectedUk(initialUkSize);
    }
  }, [initialUkSize]);

  const selectedInsole =
    CONFIGURATOR_INSOLES.find((i) => i.id === selectedInsoleId) ??
    CONFIGURATOR_INSOLES[0];

  const selectedAddons = CONFIGURATOR_ADDONS.filter((a) =>
    selectedAddonIds.includes(a.id)
  );

  const extrasTotal =
    selectedInsole.price +
    selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const livePrice = pair.basePrice + extrasTotal;

  const displaySize =
    sizeSystem === 'UK' ? selectedUk : SIZE_UK_TO_EU[selectedUk] ?? selectedUk;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    onAddToBag(
      {
        pair,
        sizeLabel: `${selectedUk} (${SIZE_UK_TO_EU[selectedUk]})`,
        width: selectedWidth,
        insole: selectedInsole.name,
        addons: selectedAddons.map((a) => a.name),
        unitPrice: livePrice,
      },
      addBtnRef.current
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const directWhatsAppMsg = `Hi AR Collection! I want to order:\n• ${pair.name}\n• Size: ${selectedUk} (${SIZE_UK_TO_EU[selectedUk]})\n• Width: ${selectedWidth}\n• Insole: ${selectedInsole.name}${
    selectedAddons.length > 0
      ? `\n• Add-ons: ${selectedAddons.map((a) => a.name).join(', ')}`
      : ''
  }`;

  return (
    <div className="bg-[#f5f1e8] rounded-2xl border border-[#f5f1e8]/20 p-5 sm:p-6 shadow-xl space-y-5 text-[#26132c]">
      {/* Header & Live Price */}
      <div className="flex items-start justify-between gap-3 border-b border-[#542c5f]/15 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#542c5f]">
            Pick Your Pair
          </p>
          <h2 className="font-display text-xl font-extrabold text-[#26132c] mt-0.5">
            {pair.name}
          </h2>
          <p className="text-xs text-[#542c5f]/75 mt-1 line-clamp-2">
            {pair.description}
          </p>
        </div>

        <div className="text-right shrink-0">
          {dmPriceMode ? (
            <>
              <span className="inline-block text-xs font-bold text-[#26132c] bg-[#c7e84b] px-2.5 py-1 rounded">
                DM for Best Price
              </span>
              {extrasTotal > 0 && (
                <p className="text-[11px] text-[#542c5f]/75 mt-1 tabular-nums">
                  +₹{extrasTotal} add-ons
                </p>
              )}
            </>
          ) : (
            <p className="font-display text-2xl font-extrabold text-[#26132c] tabular-nums">
              ₹{livePrice.toLocaleString('en-IN')}
            </p>
          )}
        </div>
      </div>

      {/* UK / EU Size Grid */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#26132c]">
              Select Size ({displaySize})
            </span>
            <button
              type="button"
              onClick={() => setShowSizeFinder((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[10px] font-bold text-[#542c5f] hover:underline cursor-pointer"
            >
              <Ruler className="w-3 h-3" />
              <span>{showSizeFinder ? 'Hide Finder' : 'Size Finder'}</span>
            </button>
          </div>
          <div className="inline-flex rounded-md bg-white p-0.5 border border-[#542c5f]/15 text-[11px] font-semibold">
            {(['UK', 'EU'] as const).map((sys) => (
              <button
                key={sys}
                type="button"
                onClick={() => setSizeSystem(sys)}
                className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  sizeSystem === sys
                    ? 'bg-[#542c5f] text-[#f5f1e8]'
                    : 'text-[#542c5f]/70'
                }`}
              >
                {sys}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
          {UK_OPTIONS.map((uk) => {
            const label = sizeSystem === 'UK' ? uk : SIZE_UK_TO_EU[uk];
            const active = selectedUk === uk;
            return (
              <button
                key={uk}
                type="button"
                onClick={() => setSelectedUk(uk)}
                className={`py-2 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#c7e84b] text-[#26132c] border-[#542c5f] font-bold'
                    : 'bg-white text-[#26132c] border-[#542c5f]/15 hover:border-[#542c5f]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {showSizeFinder && (
          <div className="mt-2.5">
            <SizeFinderWidget
              onSelectUk={(uk) => {
                setSelectedUk(uk);
                setShowSizeFinder(false);
              }}
            />
          </div>
        )}
      </div>

      {/* Width & Insole */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <span className="block text-xs font-semibold text-[#26132c] mb-1.5">
            Width
          </span>
          <div className="space-y-1.5">
            {CONFIGURATOR_WIDTHS.map((width) => (
              <button
                key={width}
                type="button"
                onClick={() => setSelectedWidth(width)}
                className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  selectedWidth === width
                    ? 'bg-[#542c5f] text-[#f5f1e8] border-[#542c5f]'
                    : 'bg-white text-[#26132c] border-[#542c5f]/15 hover:border-[#542c5f]'
                }`}
              >
                {width}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#26132c] mb-1.5">
            Insole
          </span>
          <div className="space-y-1.5">
            {CONFIGURATOR_INSOLES.map((insole) => (
              <button
                key={insole.id}
                type="button"
                onClick={() => setSelectedInsoleId(insole.id)}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  selectedInsoleId === insole.id
                    ? 'bg-[#542c5f] text-[#f5f1e8] border-[#542c5f]'
                    : 'bg-white text-[#26132c] border-[#542c5f]/15 hover:border-[#542c5f]'
                }`}
              >
                <span>{insole.name}</span>
                <span className="text-[10px] opacity-80 tabular-nums">
                  {insole.price === 0 ? 'Incl.' : `+₹${insole.price}`}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add-ons */}
      <div>
        <span className="block text-xs font-semibold text-[#26132c] mb-1.5">
          Optional Care Add-Ons
        </span>
        <div className="flex flex-wrap gap-1.5">
          {CONFIGURATOR_ADDONS.map((addon) => {
            const active = selectedAddonIds.includes(addon.id);
            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => toggleAddon(addon.id)}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium border transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#c7e84b] border-[#542c5f] text-[#26132c] font-semibold'
                    : 'bg-white border-[#542c5f]/15 text-[#542c5f] hover:border-[#542c5f]'
                }`}
              >
                {active ? '✓ ' : '+ '}
                {addon.name} (+₹{addon.price})
              </button>
            );
          })}
        </div>
      </div>

      {/* Fly-to-Bag + WhatsApp Direct */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          ref={addBtnRef}
          type="button"
          disabled={!inStock}
          onClick={handleAdd}
          className={`inline-flex items-center justify-center gap-2 font-semibold text-xs py-3 px-4 rounded-md transition-colors ${
            !inStock
              ? 'bg-[#542c5f]/25 text-[#26132c]/50 cursor-not-allowed'
              : 'bg-[#542c5f] hover:bg-[#3e1e47] text-[#f5f1e8] cursor-pointer'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4 text-[#c7e84b]" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4 text-[#c7e84b]" />
              <span>{inStock ? 'Add to Bag' : 'Out of Stock'}</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(
            inStock
              ? directWhatsAppMsg
              : `Hi AR Collection! Please notify me on WhatsApp when ${pair.name} (${selectedUk}) is back in stock.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs py-3 px-4 rounded-md transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>{inStock ? 'Book on WhatsApp' : 'Notify Me on WhatsApp'}</span>
        </a>
      </div>

      {justAdded && (
        <button
          type="button"
          onClick={onOpenBag}
          className="w-full text-center text-xs font-bold text-[#542c5f] hover:underline cursor-pointer"
        >
          Open Bag Drawer →
        </button>
      )}

      <PincodeEstimator />

      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => {
            const url = buildPairShareUrl(pair.id, selectedUk);
            navigator.clipboard?.writeText(url).catch(() => {});
            setCopiedLink(true);
            setTimeout(() => setCopiedLink(false), 1800);
          }}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#542c5f]/75 hover:text-[#26132c] cursor-pointer"
        >
          <Share2 className="w-3 h-3" />
          <span>{copiedLink ? 'Share Link Copied!' : 'Share This Pair'}</span>
        </button>
      </div>
    </div>
  );
}
