const PILLARS = [
  {
    title: 'Real In-Hand Videos',
    description:
      'Every out-of-station buyer gets a 10-second live clip of the exact pair, sole, and box before dispatch.',
  },
  {
    title: 'Try On in Parihara',
    description:
      'Walk into our Parihara store to check comfort, sizing, and finish in person before you buy.',
  },
  {
    title: 'Box-in-Box Pan-India Shipping',
    description:
      'Double-boxed protective packaging with courier tracking shared directly on WhatsApp.',
  },
  {
    title: 'Weekly Fresh Restocks',
    description:
      'Curated sneakers, daily runners, formal loafers, and watches restocked every week.',
  },
];

const DISPATCH_NOTES = [
  {
    location: 'Parihara • In-Store',
    note: 'UK 9 Retro Gum-Sole tried & picked up same day.',
  },
  {
    location: 'Jaipur, RJ • Courier',
    note: '10-sec video verified on WhatsApp, delivered in 3 days.',
  },
  {
    location: 'Churu, RJ • Courier',
    note: 'Box-in-box parcel arrived intact, exact @arcollection_hub pair.',
  },
];

export function TrustPillars() {
  return (
    <section className="bg-[#542c5f] text-[#f5f1e8] py-14 sm:py-16 border-y border-[#f5f1e8]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#c7e84b]">
            Why AR Collection
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
            Built on Real-Hand Trust
          </h2>
        </div>

        {/* Clean 4-column editorial strip with hairline dividers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#f5f1e8]/15">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="py-6 sm:pr-6 lg:px-6 first:lg:pl-0 border-b lg:border-b-0 lg:border-r last:lg:border-r-0 border-[#f5f1e8]/15"
            >
              <h3 className="font-display text-base font-bold text-[#f5f1e8]">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#f5f1e8]/75 mt-2 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Dispatch Log */}
        <div className="mt-8 pt-6 border-t border-[#f5f1e8]/15 grid grid-cols-1 md:grid-cols-3 gap-4">
          {DISPATCH_NOTES.map((item) => (
            <div key={item.location} className="text-xs">
              <span className="font-bold text-[#c7e84b] block">
                {item.location}
              </span>
              <span className="text-[#f5f1e8]/80 mt-0.5 block">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
