import { useState, type FormEvent } from 'react';
import { PackageSearch, Search, X } from 'lucide-react';

interface TrackedOrder {
  id: number;
  items: Array<{ name: string; selectedSize: string; quantity: number }>;
  fulfillment: string;
  totalPrice: number;
  status: string;
  createdAt: string;
}

interface TrackedVideo {
  id: number;
  product_name: string;
  selected_size: string;
  customer_name: string;
  status: string;
  created_at: string;
}

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TrackOrderModal({ isOpen, onClose }: TrackOrderModalProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [videoRequests, setVideoRequests] = useState<TrackedVideo[]>([]);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/track?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Server offline');
      const data = await res.json();
      setOrders(data.orders || []);
      setVideoRequests(data.videoRequests || []);
      setSearched(true);
    } catch {
      setError('Live tracking requires the store SQLite server (`npm start`).');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Track Order or Video Request"
    >
      <div className="relative w-full max-w-md rounded-xl bg-[#3e1e47] border border-[#c7e84b]/40 text-[#f5f1e8] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#f5f1e8]/15">
          <div className="flex items-center gap-2">
            <PackageSearch className="w-5 h-5 text-[#c7e84b]" />
            <h3 className="font-display text-base font-bold">
              Track Order / Live Video
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md text-[#f5f1e8]/60 hover:text-[#f5f1e8] hover:bg-[#f5f1e8]/10 cursor-pointer"
            aria-label="Close tracker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Order #ID (e.g. 1) or WhatsApp number"
              className="flex-1 px-3 py-2 rounded-md bg-[#542c5f] border border-[#f5f1e8]/20 focus:border-[#c7e84b] focus:outline-none text-xs sm:text-sm text-[#f5f1e8] placeholder:text-[#f5f1e8]/45 tabular-nums"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs cursor-pointer shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{loading ? '...' : 'Track'}</span>
            </button>
          </form>

          {error && (
            <p className="text-xs text-[#c7e84b] bg-[#542c5f] p-3 rounded-md border border-[#c7e84b]/30">
              {error}
            </p>
          )}

          {searched && !error && orders.length === 0 && videoRequests.length === 0 && (
            <p className="text-xs text-[#f5f1e8]/70 text-center py-4">
              No matching orders or video requests found for &ldquo;{query}&rdquo;.
            </p>
          )}

          {orders.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#c7e84b]">
                Orders
              </p>
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="p-3 rounded-lg bg-[#542c5f] border border-[#f5f1e8]/15 text-xs space-y-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Order #{ord.id}</span>
                    <span className="px-2 py-0.5 rounded bg-[#c7e84b] text-[#26132c] font-bold text-[10px] uppercase">
                      {ord.status}
                    </span>
                  </div>
                  <p className="text-[#f5f1e8]/80">
                    {ord.items
                      .map((i) => `${i.name} (${i.selectedSize} x${i.quantity})`)
                      .join(', ')}
                  </p>
                  <p className="text-[11px] text-[#f5f1e8]/60">{ord.fulfillment}</p>
                </div>
              ))}
            </div>
          )}

          {videoRequests.length > 0 && (
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#c7e84b]">
                Live Video Requests
              </p>
              {videoRequests.map((vr) => (
                <div
                  key={vr.id}
                  className="p-3 rounded-lg bg-[#542c5f] border border-[#f5f1e8]/15 text-xs space-y-1"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold">{vr.product_name}</span>
                    <span className="px-2 py-0.5 rounded bg-[#c7e84b] text-[#26132c] font-bold text-[10px] uppercase">
                      {vr.status}
                    </span>
                  </div>
                  <p className="text-[#f5f1e8]/80">
                    Size: {vr.selected_size} • {vr.customer_name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
