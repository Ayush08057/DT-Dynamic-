import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Tag, ShieldCheck, CreditCard, Gift, Zap, ArrowRight } from 'lucide-react';

export default function OffersTicker() {
  const offers = [
    {
      id: 'offer-1',
      badge: 'EXTRA 10% OFF',
      badgeColor: 'bg-[#176BFF]/10 text-[#176BFF] border-[#176BFF]/25',
      icon: Sparkles,
      title: 'AURA LAUNCH SPECIAL',
      text: 'Use code AURA10 at checkout for instant 10% savings on all Aura Series',
      highlight: 'AURA10',
      link: '/shop'
    },
    {
      id: 'offer-2',
      badge: 'NO-COST EMI',
      badgeColor: 'bg-[#D6AD55]/20 text-[#854D0E] border-[#D6AD55]/40',
      icon: CreditCard,
      title: 'EASY FINANCING',
      text: 'Zero down payment & No-Cost EMI starting from ₹960/month on major bank cards',
      highlight: '₹960/mo',
      link: '/shop'
    },
    {
      id: 'offer-3',
      badge: 'FREE SOUNDBAR',
      badgeColor: 'bg-[#176BFF]/10 text-[#176BFF] border-[#176BFF]/25',
      icon: Gift,
      title: 'FLAGSHIP 65" 4K QLED',
      text: 'Pre-order 65QGT4K today & receive a complimentary 60W Dolby Atmos Soundbar (Worth ₹4,990)',
      highlight: 'Worth ₹4,990',
      link: '/product/dt-65-inch-uhd-qled-google-tv-65qgt4k'
    },
    {
      id: 'offer-4',
      badge: 'FREE INSTALLATION',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      icon: Zap,
      title: 'ARCTIC DUAL INVERTER AC',
      text: 'Complimentary high-grade copper piping kit & free on-site demo within 48 hours',
      highlight: '48h Demo',
      link: '/shop?category=AC'
    },
    {
      id: 'offer-5',
      badge: 'COMBO SAVINGS',
      badgeColor: 'bg-[#D6AD55]/20 text-[#854D0E] border-[#D6AD55]/40',
      icon: Tag,
      title: 'AUDIO UPGRADE',
      text: 'Purchase any Aura Smart LED/QLED TV and get flat 50% OFF on Soundbars & Subwoofers',
      highlight: 'Flat 50% OFF',
      link: '/shop?category=Audio'
    },
    {
      id: 'offer-6',
      badge: 'PEACE OF MIND',
      badgeColor: 'bg-[#176BFF]/10 text-[#176BFF] border-[#176BFF]/25',
      icon: ShieldCheck,
      title: '2-YEAR HOME WARRANTY',
      text: '100% on-site technician support with 10-Year compressor and motor protection',
      highlight: '10-Yr Motor',
      link: '/warranty'
    }
  ];

  return (
    <section className="relative max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 select-none z-20">
      <div className="interactive-glass relative rounded-2xl bg-white/80 backdrop-blur-2xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] overflow-hidden flex items-center p-1 sm:p-1.5 group">
        
        {/* Stationary Lead Pill (Responsive: compact on mobile, full on desktop) */}
        <div className="shrink-0 flex items-center gap-1.5 px-2 sm:pl-3.5 sm:pr-4 py-1.5 sm:py-2 mr-1 sm:mr-2 rounded-xl bg-gradient-to-r from-[#176BFF] to-[#0052E0] text-white shadow-[0_4px_14px_rgba(23,107,255,0.25)] z-20">
          <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-white" />
          </span>
          <span className="text-[9.5px] sm:text-[11px] font-black uppercase tracking-wider whitespace-nowrap">
            <span className="inline sm:hidden">OFFERS</span>
            <span className="hidden sm:inline">EXCLUSIVE OFFERS</span>
          </span>
        </div>

        {/* Sliding Ticker Track with Feathered Fade Edges */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_30px,black_calc(100%-30px),transparent_100%)]">
          <div className="animate-ticker flex items-center gap-6 py-1">
            
            {/* Repeated List (Set 1 and Set 2 for 100% Seamless Infinite Loop) */}
            {[...offers, ...offers].map((offer, index) => {
              const Icon = offer.icon;
              return (
                <Link
                  key={`${offer.id}-${index}`}
                  to={offer.link}
                  className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/95 transition-all group/item shrink-0"
                >
                  {/* Badge */}
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9.5px] font-extrabold uppercase tracking-wider border shadow-2xs ${offer.badgeColor}`}>
                    <Icon className="w-3 h-3 shrink-0" />
                    <span>{offer.badge}</span>
                  </span>

                  {/* Title & Offer Description */}
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#101B35]">
                    <span className="font-extrabold text-[#101B35] tracking-tight group-hover/item:text-[#176BFF] transition-colors">
                      {offer.title}:
                    </span>
                    <span className="text-[#475569] font-medium">
                      {offer.text}
                    </span>
                  </div>

                  {/* Highlight Chip */}
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-black uppercase text-[#176BFF] bg-[#176BFF]/10 px-2 py-0.5 rounded-full">
                    <span>{offer.highlight}</span>
                    <ArrowRight className="w-2.5 h-2.5 group-hover/item:translate-x-0.5 transition-transform" />
                  </span>

                  {/* Luxury Gold Divider Separator */}
                  <span className="text-[#D6AD55] font-black pl-3 select-none text-xs">
                    ✦
                  </span>
                </Link>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}
