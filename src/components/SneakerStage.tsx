import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  MATERIALS_LIBRARY,
  STAGE_PAIRS,
  type StagePair,
} from '../data/stagePairs';
import type { Product } from '../data/catalog';
import { DropCountdown } from './DropCountdown';
import { PickYourPairPanel, type ConfiguredBagPayload } from './PickYourPairPanel';

interface SneakerStageProps {
  products: Product[];
  dmPriceMode: boolean;
  initialPairId?: string | null;
  initialUkSize?: string;
  onAddConfiguredToBag: (payload: ConfiguredBagPayload, sourceEl: HTMLElement | null) => void;
  onOpenBag: () => void;
}

export function SneakerStage({
  products,
  dmPriceMode,
  initialPairId,
  initialUkSize,
  onAddConfiguredToBag,
  onOpenBag,
}: SneakerStageProps) {
  const customStagePairs: StagePair[] = products
    .filter((p) => !STAGE_PAIRS.some((sp) => sp.id === p.id))
    .map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      giantWord: p.name.split(/\s+/)[0]?.toUpperCase() || 'DROP',
      tagline: `${p.category} • Parihara Fresh Drop`,
      description: p.subtitle,
      basePrice: p.price,
      image: p.image,
      badge: p.badge || 'Just Arrived',
      theme: {
        bg: '#542c5f',
        surface: '#3e1e47',
        accent: '#c7e84b',
        word: '#663873',
        text: '#f5f1e8',
      },
      specs: {
        upper: p.subtitle,
        sole: 'Parihara Verified Pair',
        weight: 'In Stock',
        fit: 'True to UK Size',
      },
      materials: [],
    }));

  const syncedStagePairs = STAGE_PAIRS.map((sp) => {
    const live = products.find((p) => p.id === sp.id);
    if (!live) return sp;
    return {
      ...sp,
      basePrice: live.price,
      badge:
        live.inStock === false || live.sizes.length === 0
          ? 'Out of Stock'
          : sp.badge,
      inStock: live.inStock !== false && live.sizes.length > 0,
    };
  });

  const allStagePairs: StagePair[] = [
    ...customStagePairs.map((p) => ({
      ...p,
      inStock:
        (products.find((pr) => pr.id === p.id)?.inStock ?? true) &&
        (products.find((pr) => pr.id === p.id)?.sizes.length ?? 1) > 0,
    })),
    ...syncedStagePairs,
  ];

  const initialIdx = initialPairId
    ? Math.max(
        0,
        allStagePairs.findIndex((p) => p.id === initialPairId)
      )
    : 0;

  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [showLayers, setShowLayers] = useState(true);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const dragStartX = useRef<number | null>(null);

  const safeIndex = activeIndex % allStagePairs.length;
  const activePair: StagePair = allStagePairs[safeIndex];

  const goToIndex = (nextIdx: number, dir: 'next' | 'prev') => {
    const wrapped = (nextIdx + allStagePairs.length) % allStagePairs.length;
    setDirection(dir);
    setActiveIndex(wrapped);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') goToIndex(activeIndex + 1, 'next');
      if (e.key === 'ArrowLeft') goToIndex(activeIndex - 1, 'prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx, y: ny });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goToIndex(activeIndex + 1, 'next');
      else goToIndex(activeIndex - 1, 'prev');
    }
  };

  const stageStyle = {
    '--stage-bg': activePair.theme.bg,
    '--stage-surface': activePair.theme.surface,
    '--stage-accent': activePair.theme.accent,
    '--stage-word': activePair.theme.word,
    '--stage-text': activePair.theme.text,
  } as CSSProperties;

  return (
    <section
      id="top"
      style={stageStyle}
      className="morph-stage relative overflow-hidden border-b border-[#f5f1e8]/15 select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        {/* Top Stage Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f5f1e8]/90">
            <Sparkles
              className="w-3.5 h-3.5"
              style={{ color: 'var(--stage-accent)' }}
            />
            <span>Parihara Lookbook Stage • @arcollection_hub</span>
          </div>

          <div className="flex items-center gap-2">
            <DropCountdown />

            <button
              type="button"
              onClick={() => setShowLayers((prev) => !prev)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold border border-[#f5f1e8]/20 bg-[#3e1e47]/70 text-[#f5f1e8] hover:border-[#c7e84b] transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#c7e84b]" />
              <span>{showLayers ? 'Hide Material Layers' : 'Show Material Layers'}</span>
            </button>

            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-medium bg-[#f5f1e8]/10 text-[#f5f1e8]/85">
              <MoveHorizontal className="w-3.5 h-3.5 text-[#c7e84b]" />
              Drag / Swipe
            </span>
          </div>
        </div>

        {/* Main 12-Col Stage + Pick Your Pair Panel */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left/Center 7 Cols: Interactive Plum Sneaker Stage */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setParallax({ x: 0, y: 0 })}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] rounded-2xl flex flex-col justify-between p-5 sm:p-8 cursor-grab active:cursor-grabbing overflow-hidden border border-[#f5f1e8]/15"
            style={{ backgroundColor: 'var(--stage-surface)' }}
          >
            {/* Giant Background Word (Parallax Layer 1) */}
            <div
              key={`word-${activePair.id}`}
              className="animate-word-rise absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
              style={{
                transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -10}px, 0)`,
                transition: 'transform 180ms ease-out',
              }}
            >
              <span
                className="font-display font-extrabold uppercase tracking-tighter text-[76px] sm:text-[120px] lg:text-[148px] leading-none whitespace-nowrap"
                style={{ color: 'var(--stage-word)' }}
              >
                {activePair.giantWord}
              </span>
            </div>

            {/* Top Pair Header */}
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#c7e84b] text-[#26132c]">
                  {activePair.badge}
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#f5f1e8]/70 mt-2">
                  {activePair.tagline}
                </p>
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#f5f1e8] mt-0.5">
                  {activePair.name}
                </h1>
              </div>

              <span className="font-display text-sm font-bold tabular-nums text-[#c7e84b] shrink-0">
                0{safeIndex + 1} / 0{allStagePairs.length}
              </span>
            </div>

            {/* Center Shoe + Floating Material Bursts */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-4">
              {/* Floating Material Layer Cards */}
              {showLayers &&
                activePair.materials.map((placement) => {
                  const mat = MATERIALS_LIBRARY[placement.materialId];
                  if (!mat) return null;
                  return (
                    <div
                      key={`${activePair.id}-${mat.id}`}
                      className="animate-material-burst hidden sm:flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#f5f1e8]/95 backdrop-blur-sm border border-[#c7e84b]/60 shadow-lg absolute z-20 pointer-events-none min-w-[168px] max-w-[205px]"
                      style={{
                        left: `${50 + placement.x}%`,
                        top: `${50 + placement.y}%`,
                        animationDelay: `${placement.delayMs}ms`,
                        transform: `translate(-50%, -50%) translate3d(${parallax.x * placement.depth}px, ${parallax.y * placement.depth}px, 0)`,
                      }}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#542c5f]/30 shrink-0"
                        style={{ backgroundColor: mat.swatch }}
                      />
                      <div className="leading-tight">
                        <p className="text-[11px] font-bold text-[#26132c]">
                          {mat.name}
                        </p>
                        <p className="text-[10px] text-[#542c5f]/75">
                          {mat.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}

              {/* Transparent PNG Sneaker Cut-Out */}
              <div
                key={`shoe-${activePair.id}`}
                className={
                  direction === 'next' ? 'animate-shoe-right' : 'animate-shoe-left'
                }
              >
                <img
                  src={activePair.image}
                  alt={activePair.name}
                  draggable={false}
                  className="w-[260px] sm:w-[360px] lg:w-[420px] h-auto object-contain drop-shadow-[0_26px_32px_rgba(20,8,24,0.55)]"
                  style={{
                    transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 12}px, 0)`,
                    transition: 'transform 160ms ease-out',
                  }}
                />
              </div>
            </div>

            {/* Bottom Stage Controls & Specs */}
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#f5f1e8]/15">
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-x-5 gap-y-1 text-[11px] text-[#f5f1e8]">
                <span>
                  <strong className="text-[#c7e84b] font-semibold">Upper:</strong>{' '}
                  <span className="font-medium">{activePair.specs.upper}</span>
                </span>
                <span>
                  <strong className="text-[#c7e84b] font-semibold">Sole:</strong>{' '}
                  <span className="font-medium">{activePair.specs.sole}</span>
                </span>
                <span className="hidden md:inline">
                  <strong className="text-[#c7e84b] font-semibold">Weight:</strong>{' '}
                  <span className="font-medium tabular-nums">{activePair.specs.weight}</span>
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <button
                  type="button"
                  onClick={() => goToIndex(activeIndex - 1, 'prev')}
                  className="p-2 rounded-full bg-[#f5f1e8]/15 hover:bg-[#c7e84b] text-[#f5f1e8] hover:text-[#26132c] transition-colors cursor-pointer"
                  aria-label="Previous pair"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5 px-1">
                  {allStagePairs.map((pair, idx) => (
                    <button
                      key={pair.id}
                      type="button"
                      onClick={() =>
                        goToIndex(idx, idx >= safeIndex ? 'next' : 'prev')
                      }
                      aria-label={`Select ${pair.name}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-6 bg-[#c7e84b]'
                          : 'w-2 bg-[#f5f1e8]/30'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goToIndex(activeIndex + 1, 'next')}
                  className="p-2 rounded-full bg-[#f5f1e8]/15 hover:bg-[#c7e84b] text-[#f5f1e8] hover:text-[#26132c] transition-colors cursor-pointer"
                  aria-label="Next pair"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Warm Cream Pick Your Pair Configurator */}
          <div className="lg:col-span-5">
            <PickYourPairPanel
              pair={activePair}
              inStock={activePair.inStock !== false}
              initialUkSize={initialUkSize}
              dmPriceMode={dmPriceMode}
              onAddToBag={onAddConfiguredToBag}
              onOpenBag={onOpenBag}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
