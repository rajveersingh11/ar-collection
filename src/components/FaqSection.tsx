import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/store';
import { WhatsAppIcon } from './BrandCrest';

const FAQS = [
  {
    q: 'How does the 10-second Live Video Check work?',
    a: 'Tap "Live Video" on any pair, enter your name and WhatsApp number, and our Parihara store team will send a real-hand 10-second video showing the stitching, sole grip, and box before you pay or dispatch.',
  },
  {
    q: 'What payment options are available for Pan-India orders?',
    a: 'We accept UPI (Google Pay, PhonePe, Paytm) via our Bag Drawer or WhatsApp confirmation. All out-of-station orders ship in double-layer box-in-box packaging with live courier tracking.',
  },
  {
    q: 'Can I reserve a pair online and try it on in Parihara?',
    a: 'Yes. Open Quick View on any pair and tap "Reserve for Parihara Try-On" (or choose Parihara Pickup in your Bag) to hold your UK size at WHH5+38M, Parihara (10:00 AM – 8:30 PM).',
  },
  {
    q: 'What if my UK size does not fit properly?',
    a: 'Unused pairs with intact tags and original box can be exchanged within 3 days of delivery, subject to UK size availability in our weekly restock.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f5f1e8] text-[#26132c] py-14 sm:py-16 border-t border-[#542c5f]/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#542c5f]">
              Quick Answers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              Before You Order
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              'Hi AR Collection! I have a quick question before placing my order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#c7e84b] hover:bg-[#d6f26b] text-[#26132c] font-bold text-xs px-4 py-2.5 rounded-md transition-colors self-start sm:self-auto"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl bg-white border border-[#542c5f]/15 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#26132c]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#542c5f] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-[#542c5f]/85 leading-relaxed border-t border-[#542c5f]/10 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
