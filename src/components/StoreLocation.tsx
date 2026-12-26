import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { buildWhatsAppUrl, STORE_CONFIG } from '../config/store';
import { WhatsAppIcon } from './BrandCrest';

export function StoreLocation() {
  const visitWhatsAppUrl = buildWhatsAppUrl(
    'Hi AR Collection! I would like to book an in-store visit at your Parihara store today.'
  );

  return (
    <section
      id="visit-store"
      className="bg-[#f5f1e8] text-[#26132c] py-14 sm:py-16 border-t border-[#542c5f]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#542c5f]">
            Parihara Store
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
            Visit Us in Person
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 rounded-xl overflow-hidden bg-[#542c5f] text-[#f5f1e8] border border-[#542c5f]/20 shadow-lg">
          {/* Left: Details */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#f5f1e8]">
                  AR Collection — Parihara
                </h3>
                <p className="text-xs text-[#f5f1e8]/75 mt-1">
                  Try on your UK size in-store or pick up your WhatsApp booking.
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#f5f1e8]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c7e84b] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#f5f1e8]">Address</p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#f5f1e8]/80">
                      {STORE_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#c7e84b] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#f5f1e8]">Store Hours</p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#f5f1e8]/80 tabular-nums">
                      {STORE_CONFIG.storeHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <a
                href={STORE_CONFIG.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#f5f1e8] hover:bg-white text-[#26132c] font-bold text-xs sm:text-sm py-3 px-4 rounded-md transition-colors"
              >
                <Navigation className="w-4 h-4 text-[#542c5f]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={visitWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs sm:text-sm py-3 px-4 rounded-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Book Store Visit on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[360px] bg-[#3e1e47] border-t lg:border-t-0 lg:border-l border-[#f5f1e8]/15">
            <iframe
              title="AR Collection Parihara Store Location Map"
              src={STORE_CONFIG.googleMapsEmbedUrl}
              className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
