import { ArrowRight, MapPin } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-[#0b0b0d] text-[#f3f3f5] overflow-hidden border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Editorial Copy */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d4af37]">
            Parihara, Rajasthan &nbsp;•&nbsp; @arcollection_hub
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.06] text-[#f3f3f5]">
            Streetwear Kicks, Formals &amp; Luxury Watches.
          </h1>

          <p className="text-sm sm:text-base text-[#f3f3f5]/70 max-w-lg leading-relaxed">
            Handpicked pairs stocked weekly at our Parihara boutique and shipped
            across India. Filter by your UK size, request a 10-second real-hand
            video, and book directly on WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 bg-[#d4af37] hover:bg-[#e5c354] text-[#0b0b0d] font-semibold text-sm px-6 py-3 rounded-md transition-colors"
            >
              <span>Browse Latest Drops</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#visit-store"
              className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-[#d4af37] text-[#f3f3f5] hover:text-[#d4af37] font-medium text-sm px-5 py-3 rounded-md transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>Visit Parihara Store</span>
            </a>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#f3f3f5]/60">
            <span>
              <strong className="text-[#f3f3f5] font-semibold tabular-nums">UK 6–11</strong>{' '}
              In Stock
            </span>
            <span>
              <strong className="text-[#f3f3f5] font-semibold">Live Video</strong>{' '}
              Before Dispatch
            </span>
            <span>
              <strong className="text-[#f3f3f5] font-semibold">Box-in-Box</strong>{' '}
              Pan-India Courier
            </span>
          </div>
        </div>

        {/* Right Clean Editorial Lookbook Image */}
        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden bg-[#141417] border border-white/10">
            <img
              src="/images/ig-wall-1.jpg"
              alt="In-hand sneaker showcase at AR Collection Parihara"
              className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-[#0b0b0d]/95 via-[#0b0b0d]/60 to-transparent flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#d4af37]">
                  In-Hand Guarantee
                </p>
                <p className="text-xs sm:text-sm text-[#f3f3f5]/90 mt-0.5">
                  Exact pair &amp; box shown on video before we ship
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-medium text-[#f3f3f5]/80 border border-white/20 px-2.5 py-1 rounded bg-[#0b0b0d]/70">
                10:00 AM – 8:30 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
