import { useEffect, useState, type FormEvent } from 'react';
import {
  Database,
  Download,
  ImagePlus,
  Lock,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import {
  UK_SIZES,
  type CatalogCategory,
  type Product,
} from '../data/catalog';
import { processShoeImageDataUrl } from '../utils/imageProcessor';
import { downloadStoryPoster } from '../utils/posterGenerator';

const STATUS_OPTIONS = ['Pending', 'Video Sent', 'Dispatched', 'Completed'] as const;

interface OrderRecord {
  id: number;
  items: Array<{ name: string; selectedSize: string; quantity: number }>;
  fulfillment: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

interface VideoRequestRecord {
  id: number;
  product_name: string;
  selected_size: string;
  customer_name: string;
  whatsapp_number: string;
  status: string;
  created_at: string;
}

interface AdminStockModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onUpdateProducts: (next: Product[]) => void;
  onResetDefaults: () => void;
}

export function AdminStockModal({
  isOpen,
  products,
  onClose,
  onUpdateProducts,
  onResetDefaults,
}: AdminStockModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [verifiedPin, setVerifiedPin] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [verifyingPin, setVerifyingPin] = useState(false);
  const [activeTab, setActiveTab] = useState<'stock' | 'inquiries'>('stock');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [videoRequests, setVideoRequests] = useState<VideoRequestRecord[]>([]);
  const [sqliteConnected, setSqliteConnected] = useState(false);

  const [newName, setNewName] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newCategory, setNewCategory] = useState<CatalogCategory>('Sneakers');
  const [newPrice, setNewPrice] = useState('1999');
  const [newImageUrl, setNewImageUrl] = useState('/images/product-gum-sole.png');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [autoRemoveBg, setAutoRemoveBg] = useState(true);

  useEffect(() => {
    if (!isOpen || !unlocked || !verifiedPin) return;
    const headers = { 'x-admin-pin': verifiedPin };

    fetch('/api/health')
      .then((r) => (r.ok ? setSqliteConnected(true) : setSqliteConnected(false)))
      .catch(() => setSqliteConnected(false));

    fetch('/api/orders', { headers })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.orders) setOrders(data.orders);
      })
      .catch(() => {});

    fetch('/api/video-requests', { headers })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.requests) setVideoRequests(data.requests);
      })
      .catch(() => {});
  }, [isOpen, unlocked, verifiedPin, activeTab]);

  if (!isOpen) return null;

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault();
    const candidate = pinInput.trim();
    if (!candidate) return;
    setVerifyingPin(true);
    setPinError(false);

    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: candidate }),
      });
      if (res.ok) {
        setVerifiedPin(candidate);
        setUnlocked(true);
        setPinError(false);
      } else {
        setPinError(true);
      }
    } catch {
      setPinError(true);
    } finally {
      setVerifyingPin(false);
    }
  };

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file) return;
    setUploadingPhoto(true);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const rawDataUrl = String(ev.target?.result || '');
      if (!rawDataUrl) {
        setUploadingPhoto(false);
        return;
      }
      const dataUrl = await processShoeImageDataUrl(rawDataUrl, autoRemoveBg).catch(
        () => rawDataUrl
      );
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-pin': verifiedPin,
          },
          body: JSON.stringify({ filename: file.name, dataUrl }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data?.url) {
            setNewImageUrl(data.url);
            setUploadingPhoto(false);
            return;
          }
        }
      } catch {
        // Fallback to data URL if server is offline
      }
      setNewImageUrl(dataUrl);
      setUploadingPhoto(false);
    };
    reader.readAsDataURL(file);
  };

  const toggleProductSize = async (productId: string, size: string) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const exists = target.sizes.includes(size);
    const nextSizes = exists
      ? target.sizes.filter((s) => s !== size)
      : [...target.sizes, size];

    const optimistic = products.map((p) =>
      p.id === productId ? { ...p, sizes: nextSizes } : p
    );
    onUpdateProducts(optimistic);

    try {
      const res = await fetch(`/api/products/${encodeURIComponent(productId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify({ sizes: nextSizes }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.products) onUpdateProducts(data.products);
      }
    } catch {
      // Fallback already persisted in App localStorage
    }
  };

  const updateProductPrice = async (productId: string, priceStr: string) => {
    const parsed = parseInt(priceStr.replace(/\D/g, ''), 10);
    if (Number.isNaN(parsed)) return;

    onUpdateProducts(
      products.map((p) => (p.id === productId ? { ...p, price: parsed } : p))
    );

    try {
      await fetch(`/api/products/${encodeURIComponent(productId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify({ price: parsed }),
      });
    } catch {
      // ignore offline
    }
  };

  const toggleProductInStock = async (productId: string) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    const nextInStock = target.inStock === false;
    onUpdateProducts(
      products.map((p) =>
        p.id === productId ? { ...p, inStock: nextInStock } : p
      )
    );

    try {
      const res = await fetch(`/api/products/${encodeURIComponent(productId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify({ inStock: nextInStock }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.products) onUpdateProducts(data.products);
      }
    } catch {
      // ignore offline
    }
  };

  const handleAddDrop = async (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = `${newName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const newItem: Product = {
      id,
      name: newName.trim(),
      subtitle: newSubtitle.trim() || 'Fresh weekly drop • Parihara stock',
      category: newCategory,
      badge: 'Just Arrived',
      price: parseInt(newPrice, 10) || 1999,
      sizes:
        newCategory === 'Watches'
          ? ['42mm Case', 'Free Size']
          : ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      image: newImageUrl,
    };

    onUpdateProducts([newItem, ...products]);
    setNewName('');
    setNewSubtitle('');
    setNewImageUrl('/images/product-gum-sole.png');

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify(newItem),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.products) onUpdateProducts(data.products);
      }
    } catch {
      // ignore offline
    }
  };

  const handleUpdateStatus = async (
    kind: 'orders' | 'video-requests',
    id: number,
    status: string
  ) => {
    if (kind === 'orders') {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    } else {
      setVideoRequests((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status } : v))
      );
    }

    try {
      await fetch(`/api/${kind}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': verifiedPin,
        },
        body: JSON.stringify({ status }),
      });
    } catch {
      // ignore offline
    }
  };

  const handleReset = async () => {
    onResetDefaults();
    try {
      const res = await fetch('/api/products/reset', {
        method: 'POST',
        headers: { 'x-admin-pin': verifiedPin },
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.products) onUpdateProducts(data.products);
      }
    } catch {
      // ignore offline
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(products, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ar-collection-catalog.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Stock & Drop Manager"
    >
      <div className="relative w-full max-w-2xl rounded-xl bg-[#3e1e47] border border-[#f5f1e8]/20 text-[#f5f1e8] shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#d4af37]" />
            <h3 className="font-display text-base font-bold">
              Owner Stock &amp; Drop Manager
            </h3>
            {unlocked && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold ${
                  sqliteConnected
                    ? 'bg-[#25d366]/15 text-[#25d366]'
                    : 'bg-white/10 text-[#f3f3f5]/60'
                }`}
              >
                <Database className="w-3 h-3" />
                {sqliteConnected ? 'SQLite Live' : 'Local Cache'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#f3f3f5]/60 hover:text-[#f3f3f5] hover:bg-white/10 cursor-pointer"
            aria-label="Close admin"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="p-6 space-y-4 max-w-sm mx-auto w-full">
            <p className="text-xs text-[#f3f3f5]/70 text-center">
              Enter your Parihara store PIN to manage SQLite stock, upload drop
              photos, and track customer orders.
            </p>
            <input
              type="password"
              inputMode="numeric"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Store PIN (e.g. 331505)"
              className="w-full px-3.5 py-2.5 rounded-md bg-[#0b0b0d] border border-white/15 focus:border-[#d4af37] focus:outline-none text-sm text-center tracking-widest tabular-nums"
            />
            {pinError && (
              <p className="text-xs text-red-400 text-center">
                Incorrect PIN. Default is 331505.
              </p>
            )}
            <button
              type="submit"
              disabled={verifyingPin}
              className="w-full py-2.5 rounded-md bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs cursor-pointer"
            >
              {verifyingPin ? 'Verifying...' : 'Unlock Stock Manager'}
            </button>
          </form>
        ) : (
          <>
            {/* Admin Tabs */}
            <div className="px-5 pt-3 flex gap-2 border-b border-white/10">
              <button
                type="button"
                onClick={() => setActiveTab('stock')}
                className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'stock'
                    ? 'border-[#d4af37] text-[#d4af37]'
                    : 'border-transparent text-[#f3f3f5]/60 hover:text-[#f3f3f5]'
                }`}
              >
                Stock &amp; Drops ({products.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === 'inquiries'
                    ? 'border-[#d4af37] text-[#d4af37]'
                    : 'border-transparent text-[#f3f3f5]/60 hover:text-[#f3f3f5]'
                }`}
              >
                Orders &amp; Video Requests ({orders.length + videoRequests.length})
              </button>
            </div>

            {activeTab === 'stock' ? (
              <div className="p-5 overflow-y-auto space-y-6">
                {/* Add New Drop */}
                <form
                  onSubmit={handleAddDrop}
                  className="p-4 rounded-lg bg-[#0b0b0d] border border-white/10 space-y-3"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#d4af37]">
                    Add Quick Weekly Drop
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Shoe / Watch Name"
                      className="px-3 py-2 rounded bg-[#141417] border border-white/10 text-xs text-[#f3f3f5]"
                    />
                    <input
                      type="text"
                      value={newSubtitle}
                      onChange={(e) => setNewSubtitle(e.target.value)}
                      placeholder="Short material note"
                      className="px-3 py-2 rounded bg-[#141417] border border-white/10 text-xs text-[#f3f3f5]"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as CatalogCategory)
                      }
                      className="px-3 py-2 rounded bg-[#141417] border border-white/10 text-xs text-[#f3f3f5]"
                    >
                      <option value="Sneakers">Sneakers</option>
                      <option value="Sports/Runners">Sports/Runners</option>
                      <option value="Formals">Formals</option>
                      <option value="Watches">Watches</option>
                    </select>
                    <input
                      type="number"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="Price (INR)"
                      className="px-3 py-2 rounded bg-[#141417] border border-white/10 text-xs text-[#f3f3f5] tabular-nums"
                    />
                  </div>

                  {/* Photo Upload */}
                  <div className="flex flex-wrap items-center gap-3">
                    <img
                      src={newImageUrl}
                      alt="Drop preview"
                      className="w-12 h-12 rounded bg-white object-contain p-1 shrink-0"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#141417] border border-white/15 hover:border-[#d4af37] text-xs cursor-pointer">
                      <ImagePlus className="w-3.5 h-3.5 text-[#d4af37]" />
                      <span>
                        {uploadingPhoto ? 'Uploading...' : 'Upload Shoe Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
                      />
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-[11px] text-[#f3f3f5]/75 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoRemoveBg}
                        onChange={(e) => setAutoRemoveBg(e.target.checked)}
                      />
                      <span>Auto-Remove White BG</span>
                    </label>
                    <button
                      type="submit"
                      className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#25d366] text-[#0b0b0d] font-semibold text-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to SQLite Catalog</span>
                    </button>
                  </div>
                </form>

                {/* Existing Products */}
                <div className="space-y-3">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="p-3.5 rounded-lg bg-[#0b0b0d] border border-white/10 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#f3f3f5]/50">
                            {product.category}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleProductInStock(product.id)}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold transition-colors cursor-pointer ${
                              product.inStock !== false
                                ? 'bg-[#c7e84b] text-[#26132c]'
                                : 'bg-red-500/20 text-red-300 border border-red-400/40'
                            }`}
                          >
                            {product.inStock !== false ? 'In Stock' : 'Out of Stock'}
                          </button>

                          <button
                            type="button"
                            onClick={() => downloadStoryPoster(product)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#542c5f] hover:bg-[#c7e84b] text-[#c7e84b] hover:text-[#26132c] text-[11px] font-semibold transition-colors cursor-pointer"
                            title="Download 1080x1920 IG Story Poster"
                          >
                            <Sparkles className="w-3 h-3" />
                            <span>Story Poster</span>
                          </button>

                          <label className="text-[11px] text-[#f3f3f5]/70 flex items-center gap-1.5">
                            <span>₹</span>
                            <input
                              type="number"
                              value={product.price}
                              onChange={(e) =>
                                updateProductPrice(product.id, e.target.value)
                              }
                              className="w-20 px-2 py-1 rounded bg-[#141417] border border-white/15 text-xs tabular-nums text-[#f3f3f5]"
                            />
                          </label>
                        </div>
                      </div>

                      {product.category !== 'Watches' && (
                        <div className="flex flex-wrap gap-1.5">
                          {UK_SIZES.map((sz) => {
                            const inStock = product.sizes.includes(sz);
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => toggleProductSize(product.id, sz)}
                                className={`px-2 py-1 rounded text-[11px] font-medium tabular-nums border cursor-pointer ${
                                  inStock
                                    ? 'bg-[#d4af37] text-[#0b0b0d] border-[#d4af37] font-semibold'
                                    : 'bg-[#141417] text-[#f3f3f5]/40 border-white/10 line-through'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Export / Reset */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-white/20 hover:border-[#d4af37] text-xs font-medium cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>Export Catalog JSON</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium text-red-400 hover:bg-white/5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset to Default Stock</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 overflow-y-auto space-y-5">
                {!sqliteConnected && (
                  <p className="text-xs text-[#d4af37] bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-md p-3">
                    Start the server with <code>npm start</code> or{' '}
                    <code>npm run server</code> to manage live SQLite orders.
                  </p>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2">
                    Recent Orders ({orders.length})
                  </h4>
                  {orders.length === 0 ? (
                    <p className="text-xs text-[#f3f3f5]/50">
                      No orders logged yet.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="p-3 rounded-lg bg-[#0b0b0d] border border-white/10 text-xs space-y-2"
                        >
                          <div className="flex justify-between font-semibold">
                            <span>
                              Order #{ord.id} • {ord.fulfillment}
                            </span>
                            <span className="text-[#d4af37] tabular-nums">
                              ₹{ord.totalPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <p className="text-[#f3f3f5]/70">
                            {ord.items
                              .map((i) => `${i.name} (${i.selectedSize} x${i.quantity})`)
                              .join(', ')}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {STATUS_OPTIONS.map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() =>
                                  handleUpdateStatus('orders', ord.id, st)
                                }
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold border cursor-pointer ${
                                  (ord.status || 'Pending') === st
                                    ? 'bg-[#25d366] text-[#0b0b0d] border-[#25d366]'
                                    : 'bg-[#141417] text-[#f3f3f5]/60 border-white/10 hover:border-white/30'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#d4af37] mb-2">
                    Live Video Check Requests ({videoRequests.length})
                  </h4>
                  {videoRequests.length === 0 ? (
                    <p className="text-xs text-[#f3f3f5]/50">
                      No video requests logged yet.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {videoRequests.map((vr) => (
                        <div
                          key={vr.id}
                          className="p-3 rounded-lg bg-[#0b0b0d] border border-white/10 text-xs space-y-2"
                        >
                          <div className="flex justify-between gap-2">
                            <div>
                              <p className="font-semibold">
                                {vr.customer_name} ({vr.whatsapp_number})
                              </p>
                              <p className="text-[#f3f3f5]/70">
                                {vr.product_name} — {vr.selected_size}
                              </p>
                            </div>
                            <span className="text-[10px] text-[#f3f3f5]/45 tabular-nums shrink-0">
                              {vr.created_at}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {STATUS_OPTIONS.map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() =>
                                  handleUpdateStatus('video-requests', vr.id, st)
                                }
                                className={`px-2 py-0.5 rounded text-[10px] font-semibold border cursor-pointer ${
                                  (vr.status || 'Pending') === st
                                    ? 'bg-[#25d366] text-[#0b0b0d] border-[#25d366]'
                                    : 'bg-[#141417] text-[#f3f3f5]/60 border-white/10 hover:border-white/30'
                                }`}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
