import { useState } from 'react';
import { ExternalLink, Instagram, X } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config/store';
import { INSTAGRAM_FEED } from '../data/catalog';
import { WhatsAppIcon } from './BrandCrest';

export function InstagramShowcase() {
  const [activePost, setActivePost] = useState<
    (typeof INSTAGRAM_FEED)[number] | null
  >(null);

  return (
    <section className="bg-[#3e1e47] text-[#f5f1e8] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c7e84b]">
              Sneaker Wall
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              Straight From {STORE_CONFIG.instagramHandle}
            </h2>
          </div>

          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs px-4 py-2.5 rounded-md transition-colors self-start sm:self-auto"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {STORE_CONFIG.instagramHandle}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Clean 3x2 IG Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {INSTAGRAM_FEED.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className={`group relative aspect-square rounded-xl overflow-hidden border border-[#f5f1e8]/15 hover:border-[#c7e84b] transition-colors text-left cursor-pointer ${
                post.isStudio ? 'bg-[#f5f1e8]' : 'bg-[#542c5f]'
              }`}
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                  post.isStudio ? 'object-contain p-5' : 'object-cover'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#26132c]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-xs font-medium text-[#f5f1e8] line-clamp-2">
                  {post.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#26132c]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-md rounded-xl bg-[#542c5f] border border-[#f5f1e8]/20 overflow-hidden shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#3e1e47]/90 text-[#f5f1e8] hover:text-[#c7e84b] cursor-pointer"
              aria-label="Close post preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className={`aspect-square ${activePost.isStudio ? 'bg-[#f5f1e8]' : 'bg-[#3e1e47]'}`}>
              <img
                src={activePost.image}
                alt={activePost.caption}
                className={`w-full h-full ${activePost.isStudio ? 'object-contain p-6' : 'object-cover'}`}
              />
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-[#f5f1e8]">{activePost.caption}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi AR Collection! I saw "${activePost.caption}" on your @arcollection_hub showcase. Is this pair available?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs py-2.5 px-4 rounded-md transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Ask About This Pair</span>
                </a>
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#f5f1e8]/25 hover:border-[#c7e84b] text-[#f5f1e8] font-medium text-xs py-2.5 px-4 rounded-md transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#c7e84b]" />
                  <span>View on Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
