import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AdminStockModal } from './components/AdminStockModal';
import { AnnouncementBar } from './components/AnnouncementBar';
import { CatalogSection } from './components/CatalogSection';
import { CompareModal } from './components/CompareModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InfoModal } from './components/InfoModal';
import { InstagramShowcase } from './components/InstagramShowcase';
import { LiveVideoModal } from './components/LiveVideoModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import type { ConfiguredBagPayload } from './components/PickYourPairPanel';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { RecentlyViewedStrip } from './components/RecentlyViewedStrip';
import { ShoppableLookbook } from './components/ShoppableLookbook';
import { SneakerStage } from './components/SneakerStage';
import { StoreLocation } from './components/StoreLocation';
import { Toast } from './components/Toast';
import { TrackOrderModal } from './components/TrackOrderModal';
import { TrustPillars } from './components/TrustPillars';
import {
  WhatsAppBagDrawer,
  type ShortlistItem,
} from './components/WhatsAppBagDrawer';
import {
  PRODUCTS,
  type CatalogCategory,
  type Product,
  type UkSize,
} from './data/catalog';

const BAG_STORAGE_KEY = 'ar_collection_bag_v1';
const CATALOG_STORAGE_KEY = 'ar_collection_catalog_v1';
const WISHLIST_STORAGE_KEY = 'ar_collection_wishlist_v1';
const RECENT_STORAGE_KEY = 'ar_collection_recent_v1';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface FlyingThumb {
  id: number;
  image: string;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  active: boolean;
}

export function App() {
  const params = new URLSearchParams(window.location.search);
  const deepPairId = params.get('pair');
  const deepSize = params.get('size') ?? undefined;
  const openAdminOnLoad = params.get('admin') === '1';

  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(CATALOG_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as Product[];
    } catch {
      // ignore invalid storage
    }
    return PRODUCTS;
  });

  const [selectedSize, setSelectedSize] = useState<'All' | UkSize>('All');
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | CatalogCategory
  >('All');
  // Defaults to "DM for Best Price" per store preference
  const [dmPriceMode, setDmPriceMode] = useState<boolean>(true);
  const [videoModalState, setVideoModalState] = useState<{
    product: Product;
    selectedSize: string;
  } | null>(null);
  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    selectedSize: string;
  } | null>(null);
  const [infoModalType, setInfoModalType] = useState<
    'size-guide' | 'shipping' | null
  >(null);

  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ShortlistItem[];
    } catch {
      // ignore invalid storage
    }
    return [];
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [flyingThumb, setFlyingThumb] = useState<FlyingThumb | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(openAdminOnLoad);
  const [isTrackOpen, setIsTrackOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore
    }
    return [];
  });

  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore
    }
    return [];
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setIsBagOpen(false);
      setQuickViewState(null);
      setVideoModalState(null);
      setInfoModalType(null);
      setIsCompareOpen(false);
      setIsAdminOpen(false);
      setIsTrackOpen(false);
    };
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 580);
    };
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
      showToast('AR Collection app installed!');
    }
  };

  useEffect(() => {
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.products && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // Fallback to localStorage / static PRODUCTS if API server is not running
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // ignore quota errors
    }
  }, [shortlist]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentlyViewedIds));
    } catch {
      // ignore
    }
  }, [recentlyViewedIds]);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev];
      showToast(exists ? 'Removed from Saved Grails' : 'Saved to Grails');
      return next;
    });
  };

  const handleOpenQuickView = (product: Product, size: string) => {
    setQuickViewState({ product, selectedSize: size });
    setRecentlyViewedIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 5)
    );
  };

  const handleUpdateProducts = (next: Product[]) => {
    setProducts(next);
    try {
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleResetProducts = () => {
    setProducts(PRODUCTS);
    try {
      localStorage.removeItem(CATALOG_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 2) {
        return [prev[1], productId];
      }
      return [...prev, productId];
    });
  };

  const triggerFlyToBag = (image: string, sourceEl: HTMLElement | null) => {
    const bagEl = document.getElementById('header-bag-btn');
    if (!sourceEl || !bagEl) return;

    const srcRect = sourceEl.getBoundingClientRect();
    const dstRect = bagEl.getBoundingClientRect();
    const id = Date.now();
    const startX = srcRect.left + srcRect.width / 2;
    const startY = srcRect.top + srcRect.height / 2;
    const dx = dstRect.left + dstRect.width / 2 - startX;
    const dy = dstRect.top + dstRect.height / 2 - startY;

    setFlyingThumb({ id, image, startX, startY, dx, dy, active: false });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlyingThumb((prev) =>
          prev && prev.id === id ? { ...prev, active: true } : prev
        );
      });
    });
    setTimeout(() => {
      setFlyingThumb((prev) => (prev && prev.id === id ? null : prev));
    }, 620);
  };

  const handleAddToShortlist = (product: Product, size: string) => {
    const key = `${product.id}__${size}`;
    setShortlist((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          name: product.name,
          category: product.category,
          image: product.image,
          selectedSize: size,
          unitPrice: product.price,
          quantity: 1,
        },
      ];
    });
    showToast(`Added ${product.name} (${size}) to Bag`);
  };

  const handleAddConfiguredToBag = (
    payload: ConfiguredBagPayload,
    sourceEl: HTMLElement | null
  ) => {
    const addonsKey = payload.addons.slice().sort().join(',');
    const key = `${payload.pair.id}__${payload.sizeLabel}__${payload.width}__${payload.insole}__${addonsKey}`;

    setShortlist((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          name: payload.pair.name,
          category: payload.pair.category,
          image: payload.pair.image,
          selectedSize: payload.sizeLabel,
          width: payload.width,
          insole: payload.insole,
          addons: payload.addons,
          unitPrice: payload.unitPrice,
          quantity: 1,
        },
      ];
    });

    triggerFlyToBag(payload.pair.image, sourceEl);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setShortlist((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalBagCount = shortlist.reduce((sum, item) => sum + item.quantity, 0);
  const comparedProducts = products.filter((p) => compareIds.includes(p.id));
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <div className="min-h-screen bg-[#542c5f] text-[#f5f1e8] flex flex-col">
      <AnnouncementBar />
      <Header
        onSelectCategory={setSelectedCategory}
        shortlistCount={totalBagCount}
        onOpenBag={() => setIsBagOpen(true)}
        canInstall={Boolean(installPrompt)}
        onInstallApp={handleInstallApp}
      />

      <main className="flex-1">
        <SneakerStage
          products={products}
          dmPriceMode={dmPriceMode}
          initialPairId={deepPairId}
          initialUkSize={deepSize}
          onAddConfiguredToBag={handleAddConfiguredToBag}
          onOpenBag={() => setIsBagOpen(true)}
        />
        <CatalogSection
          products={products}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          dmPriceMode={dmPriceMode}
          onToggleDmPriceMode={() => setDmPriceMode((prev) => !prev)}
          compareIds={compareIds}
          wishlistIds={wishlistIds}
          onToggleCompare={handleToggleCompare}
          onToggleWishlist={handleToggleWishlist}
          onOpenCompare={() => setIsCompareOpen(true)}
          onRequestLiveVideo={(product, size) =>
            setVideoModalState({ product, selectedSize: size })
          }
          onQuickView={handleOpenQuickView}
          onAddToShortlist={handleAddToShortlist}
        />
        <RecentlyViewedStrip
          items={recentlyViewedProducts}
          onQuickView={handleOpenQuickView}
        />
        <ShoppableLookbook
          products={products}
          onQuickView={handleOpenQuickView}
        />
        <TrustPillars />
        <InstagramShowcase />
        <FaqSection />
        <StoreLocation />
      </main>

      <Footer
        onOpenInfoModal={setInfoModalType}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenTrack={() => setIsTrackOpen(true)}
      />
      <MobileBottomBar />

      {/* Fly-to-Bag Cloned Thumbnail */}
      {flyingThumb && (
        <img
          src={flyingThumb.image}
          alt=""
          aria-hidden="true"
          className="fixed z-50 w-14 h-14 object-contain bg-white rounded-full p-1 shadow-xl pointer-events-none"
          style={{
            left: flyingThumb.startX - 28,
            top: flyingThumb.startY - 28,
            transform: flyingThumb.active
              ? `translate3d(${flyingThumb.dx}px, ${flyingThumb.dy}px, 0) scale(0.25)`
              : 'translate3d(0, 0, 0) scale(1)',
            opacity: flyingThumb.active ? 0.15 : 1,
            transition:
              'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 560ms ease',
          }}
        />
      )}

      <ProductQuickViewModal
        product={quickViewState?.product ?? null}
        companionProduct={
          quickViewState?.product.category === 'Watches'
            ? products.find((p) => p.category === 'Sneakers') ?? null
            : products.find((p) => p.category === 'Watches') ?? null
        }
        initialSize={quickViewState?.selectedSize ?? 'UK 8'}
        dmPriceMode={dmPriceMode}
        onClose={() => setQuickViewState(null)}
        onAddToShortlist={handleAddToShortlist}
        onRequestLiveVideo={(product, size) =>
          setVideoModalState({ product, selectedSize: size })
        }
      />

      <WhatsAppBagDrawer
        isOpen={isBagOpen}
        items={shortlist}
        dmPriceMode={dmPriceMode}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={(key) =>
          setShortlist((prev) => prev.filter((item) => item.key !== key))
        }
        onClearAll={() => setShortlist([])}
      />

      <CompareModal
        products={isCompareOpen ? comparedProducts : []}
        dmPriceMode={dmPriceMode}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) =>
          setCompareIds((prev) => prev.filter((item) => item !== id))
        }
      />

      <AdminStockModal
        isOpen={isAdminOpen}
        products={products}
        onClose={() => setIsAdminOpen(false)}
        onUpdateProducts={handleUpdateProducts}
        onResetDefaults={handleResetProducts}
      />

      <LiveVideoModal
        product={videoModalState?.product ?? null}
        selectedSize={videoModalState?.selectedSize ?? 'UK 8'}
        onClose={() => setVideoModalState(null)}
      />

      <InfoModal
        type={infoModalType}
        onClose={() => setInfoModalType(null)}
      />

      <TrackOrderModal
        isOpen={isTrackOpen}
        onClose={() => setIsTrackOpen(false)}
      />

      {showScrollTop && (
        <a
          href="#top"
          className="hidden lg:inline-flex items-center gap-1.5 fixed bottom-6 right-6 z-30 px-3.5 py-2 rounded-full bg-[#3e1e47] border border-[#c7e84b]/60 text-[#c7e84b] text-xs font-bold shadow-lg hover:bg-[#c7e84b] hover:text-[#26132c] transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Stage</span>
        </a>
      )}

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
