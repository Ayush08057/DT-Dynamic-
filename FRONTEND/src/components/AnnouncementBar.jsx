import React from 'react';
import { Sparkles, ShieldCheck, Truck, Headphones } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <aside aria-label="Announcements and special offers" className="w-full px-3 sm:px-6 pt-2 z-40 select-none">
      <div className="max-w-[1440px] mx-auto bg-white/70 backdrop-blur-2xl border border-white/90 shadow-[0_4px_16px_rgba(23,107,255,0.04)] rounded-full px-4 sm:px-6 py-1.5 sm:py-2 flex items-center justify-between transition-all">
        
        {/* Mobile View */}
        <div className="flex sm:hidden items-center justify-center w-full gap-2 text-center">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase bg-[#176BFF]/10 text-[#176BFF] border border-[#176BFF]/20">
            <Sparkles className="w-2.5 h-2.5 text-[#176BFF]" />
            AURA LAUNCH
          </span>
          <span className="text-[11px] text-[#101B35] font-medium truncate">
            Code <strong className="text-[#176BFF]">AURA10</strong> • Extra 10% Off
          </span>
        </div>

        {/* Tablet & Desktop View */}
        <div className="hidden sm:flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#176BFF]/10 text-[#176BFF] border border-[#176BFF]/20 shadow-xs">
            <Sparkles className="w-3 h-3 text-[#176BFF]" />
            AURA LAUNCH EVENT
          </span>
          <span className="text-[#64748B] text-xs font-medium">
            Use code <strong className="text-[#176BFF] font-bold tracking-wider">AURA10</strong> for extra 10% savings on all Aura Series
          </span>
        </div>

        <div className="hidden sm:flex items-center divide-x divide-slate-300/60 text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5 px-3 hover:text-[#176BFF] transition-colors">
            <ShieldCheck className="w-3.5 h-3.5 text-[#176BFF]" />
            2-Year Home Service Warranty
          </span>
          <span className="hidden md:flex items-center gap-1.5 px-3 hover:text-[#176BFF] transition-colors">
            <Truck className="w-3.5 h-3.5 text-[#176BFF]" />
            Free White-Glove Installation
          </span>
          <a href="tel:18002002872" className="hidden lg:flex items-center gap-1.5 pl-3 hover:text-[#176BFF] transition-colors font-medium">
            <Headphones className="w-3.5 h-3.5 text-[#176BFF]" />
            Support: 1800-200-AURA
          </a>
        </div>
      </div>
    </aside>
  );
}
