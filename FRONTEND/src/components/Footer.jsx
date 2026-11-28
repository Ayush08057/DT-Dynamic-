import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  CheckCircle2,
  MessageCircle,
  Headphones,
  PackageCheck,
  Sparkles,
  ChevronRight,
  ArrowUp,
  Award
} from 'lucide-react';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-b from-white/70 via-[#F3F7FF]/90 to-white/95 text-[#64748B] border-t border-white/90 backdrop-blur-2xl shadow-[0_-12px_40px_rgba(23,107,255,0.04)] font-sans overflow-hidden">
      
      {/* 0. Ethereal Light Glassmorphism Background Glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-[#8BC5FF]/20 via-[#176BFF]/8 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[350px] bg-gradient-to-l from-[#D6AD55]/15 via-transparent to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[250px] bg-gradient-to-t from-[#8BC5FF]/15 to-transparent rounded-full blur-[120px] pointer-events-none" />

      {/* 1. TOP SECTION: 4 Pillars of DT Aura Ownership (Luminous Glass Bento Grid) */}
      <div className="relative border-b border-slate-200/60 bg-[#E8F0FF]/35 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* Pillar 1: Insured Transit */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] hover:shadow-[0_16px_40px_rgba(23,107,255,0.12)] hover:border-[#176BFF]/40 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] group-hover:scale-110 group-hover:bg-[#176BFF] group-hover:text-white transition-all shrink-0 shadow-xs">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#101B35] tracking-wide uppercase group-hover:text-[#176BFF] transition-colors">
                    Free Insured Transit
                  </h4>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                    100% damage-insured delivery across 19,000+ pin codes in India.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 2: Demo & Installation */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] hover:shadow-[0_16px_40px_rgba(214,173,85,0.14)] hover:border-[#D6AD55]/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D6AD55]/15 border border-[#D6AD55]/30 flex items-center justify-center text-[#B8903B] group-hover:scale-110 group-hover:bg-[#D6AD55] group-hover:text-white transition-all shrink-0 shadow-xs">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#101B35] tracking-wide uppercase group-hover:text-[#B8903B] transition-colors">
                    Complimentary Demo
                  </h4>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                    Brand-certified installation within 24 hours of doorstep arrival.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 3: Warranty */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] hover:shadow-[0_16px_40px_rgba(23,107,255,0.12)] hover:border-[#176BFF]/40 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] group-hover:scale-110 group-hover:bg-[#176BFF] group-hover:text-white transition-all shrink-0 shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#101B35] tracking-wide uppercase group-hover:text-[#176BFF] transition-colors">
                    2-Year Pan-India Warranty
                  </h4>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                    Comprehensive home service with genuine guaranteed panels & parts.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 4: VIP Concierge */}
            <div className="p-5 sm:p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] hover:shadow-[0_16px_40px_rgba(16,185,129,0.12)] hover:border-emerald-500/40 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white transition-all shrink-0 shadow-xs">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#101B35] tracking-wide uppercase group-hover:text-emerald-700 transition-colors">
                    24/7 VIP Concierge
                  </h4>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-relaxed">
                    Priority WhatsApp & toll-free assistance in 6 Indian languages.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. LIVE CONCIERGE HOTLINE STRIP */}
      <div className="border-b border-slate-200/60 bg-[#E8F0FF]/60 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left: Instant Status Indicator */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 relative z-10" />
              </div>
              <span className="text-xs font-bold text-[#101B35] tracking-wide">
                Live Support Desk Active <span className="text-[#64748B] font-medium">• Pan-India On-Site Network</span>
              </span>
            </div>

            {/* Right: Direct Clickable Channels */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs">
              
              {/* WhatsApp */}
              <a
                href="https://wa.me/918544840022?text=Hello%20DT%20Dynamic%20Televisions%20Support"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-emerald-500/30 text-emerald-700 hover:bg-white hover:text-emerald-800 hover:shadow-md transition-all font-semibold shadow-xs"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>+91 85448 40022 (WhatsApp)</span>
              </a>

              {/* Toll-Free */}
              <a
                href="tel:18002002872"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#176BFF]/30 text-[#176BFF] hover:bg-white hover:text-[#0052E0] hover:shadow-md transition-all font-semibold shadow-xs"
              >
                <Phone className="w-4 h-4 text-[#176BFF]" />
                <span>1800-200-AURA (Toll-Free)</span>
              </a>

              {/* Email */}
              <a
                href="mailto:support@dtelectronics.in"
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-slate-200/90 text-[#101B35] hover:border-[#176BFF]/40 hover:text-[#176BFF] hover:shadow-md transition-all font-semibold shadow-xs"
              >
                <Mail className="w-4 h-4 text-[#176BFF]" />
                <span>care@dtelectronics.in</span>
              </a>

            </div>

          </div>
        </div>
      </div>

      {/* 3. MAIN DIRECTORY & BRAND STATEMENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* Brand & VIP Newsletter Column (4 Cols on LG) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Brand Logo & Aura Series Crest */}
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#E5C175] via-[#D6AD55] to-[#B8903B] p-0.5 shadow-md group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <Tv className="w-5 h-5 text-[#B8903B]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-wider text-[#101B35] uppercase font-display flex items-center gap-1.5">
                  DT <span className="font-light text-[#176BFF]">DYNAMIC</span>
                </span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#D6AD55] font-extrabold">
                  AURA SERIES 2026 • LUXURY APPLIANCES
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#64748B] leading-relaxed">
              India's premier luxury consumer electronics brand. Precision engineering with 4K Quantum QLED displays, Dolby Atmos acoustic architectures, and digital inverter appliances manufactured under stringent ISO benchmarks.
            </p>

            {/* VIP Newsletter Subscription Card */}
            <div className="p-5 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_30px_rgba(23,107,255,0.06)] space-y-3 relative overflow-hidden">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D6AD55]" />
                <h4 className="text-xs font-bold text-[#101B35] tracking-wide uppercase">
                  Join the Aura VIP Club
                </h4>
              </div>
              <p className="text-[11px] text-[#64748B] leading-snug">
                Receive secret concierge discounts, early product drops, and complimentary warranty upgrades.
              </p>

              {subscribed ? (
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 text-xs flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Welcome to the Aura VIP Club! Privilege credentials sent.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/90 text-[#101B35] text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#176BFF] focus:ring-2 focus:ring-[#176BFF]/15 transition-all"
                  />
                  <button
                    type="submit"
                    className="btn-primary-blue px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shrink-0 shadow-md"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* Official Verified Social Channels */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] text-[#64748B] block font-bold uppercase tracking-widest">
                Official DT Social Channels
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  {
                    name: 'Instagram',
                    href: 'https://instagram.com',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    )
                  },
                  {
                    name: 'YouTube',
                    href: 'https://youtube.com',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    )
                  },
                  {
                    name: 'Facebook',
                    href: 'https://facebook.com',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    )
                  },
                  {
                    name: 'LinkedIn',
                    href: 'https://linkedin.com',
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    )
                  }
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-xl bg-white border border-slate-200/80 hover:border-[#176BFF] text-[#64748B] hover:text-[#176BFF] hover:bg-[#F0F6FF] flex items-center justify-center transition-all duration-200 shadow-2xs"
                    title={s.name}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Directory Columns (8 Cols on LG: 4 distinct columns) */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Column 1: Flagship Portfolios */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#101B35] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF]" />
                <span>Portfolios</span>
              </h4>
              <ul className="space-y-2.5 text-xs">
                {[
                  { label: 'Quantum QLED TVs', to: '/shop?category=TV', badge: 'Flagship' },
                  { label: 'Google TV 4K Series', to: '/shop?category=TV' },
                  { label: 'Inverter Washers', to: '/shop?category=Washing' },
                  { label: 'Frost-Free Fridges', to: '/shop?category=Refrigerator' },
                  { label: 'Dolby Atmos Audio', to: '/shop?category=Audio' },
                  { label: 'Arctic 5-Star ACs', to: '/shop?category=AC' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between text-[#64748B] hover:text-[#176BFF] transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      {item.badge && (
                        <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-[#D6AD55]/15 text-[#B8903B] border border-[#D6AD55]/30">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Owner Concierge */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#101B35] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D6AD55]" />
                <span>Concierge</span>
              </h4>
              <ul className="space-y-2.5 text-xs">
                {[
                  { label: 'Track Live Order', to: '/track-order', highlight: true },
                  { label: 'Schedule Installation', to: '/installation' },
                  { label: '2-Year Warranty Portal', to: '/warranty' },
                  { label: 'Compare Specs', to: '/compare' },
                  { label: 'VIP Launch Offers', to: '/shop' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.to}
                      className={`group flex items-center justify-between transition-colors ${
                        item.highlight ? 'text-[#176BFF] font-bold hover:text-[#0052E0]' : 'text-[#64748B] hover:text-[#176BFF]'
                      }`}
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#176BFF] transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Brand & Craftsmanship */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#101B35] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Brand</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#64748B]">
                {[
                  { label: 'Brand Heritage', to: '/about' },
                  { label: 'Cleanroom Standards', to: '/about' },
                  { label: 'ISO 9001 Benchmarks', to: '/about' },
                  { label: 'Green Earth Initiative', to: '/about' },
                  { label: 'Press & Media', to: '/about' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between hover:text-[#176BFF] transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#176BFF] transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Compliance & Care */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#101B35] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span>Policies</span>
              </h4>
              <ul className="space-y-2.5 text-xs text-[#64748B]">
                {[
                  { label: 'Warranty Terms', to: '/warranty' },
                  { label: 'Insured Shipping', to: '/shipping' },
                  { label: 'Replacement Policy', to: '/refunds' },
                  { label: 'Terms of Service', to: '/terms' },
                  { label: 'Privacy Shield', to: '/privacy' }
                ].map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.to}
                      className="group flex items-center justify-between hover:text-[#176BFF] transition-colors"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{item.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#176BFF] transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </div>

      {/* 4. CERTIFICATIONS & QUALITY ACCREDITATION STRIP */}
      <div className="border-t border-slate-200/60 bg-[#E8F0FF]/40 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            
            <div className="flex flex-wrap items-center gap-6 text-[#64748B]">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D6AD55]" />
                <span className="text-[#101B35] font-bold">ISO 9001:2015</span>
                <span className="text-[11px] text-[#64748B]">Certified Manufacturing</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#176BFF]" />
                <span className="text-[#101B35] font-bold">BIS Certified</span>
                <span className="text-[11px] text-[#64748B]">Bureau of Indian Standards</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-[#101B35] font-bold">100% Genuine Aura Panels</span>
              </div>
            </div>

            {/* Back to top smooth button */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 hover:border-[#176BFF] text-[#101B35] hover:text-[#176BFF] transition-all text-xs font-semibold shadow-xs group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-[#176BFF]" />
            </button>

          </div>
        </div>
      </div>

      {/* 5. SECURE PAYMENTS & BANKING BADGES */}
      <div className="border-t border-slate-200/60 bg-white/95 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Payment Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-[11px]">
            <span className="text-[#64748B] uppercase tracking-wider font-bold mr-1">
              Protected Checkout:
            </span>
            {['Razorpay Verified', 'UPI / GPay / PhonePe', 'Visa Secure', 'Mastercard ID Check', 'RuPay', '0% No-Cost EMI'].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 rounded-lg bg-[#F8FAFF] border border-slate-200/90 text-[#101B35] font-semibold shadow-2xs"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Copyright Notice */}
          <div className="text-[11px] text-[#64748B] text-center md:text-right">
            &copy; {new Date().getFullYear()} DT Dynamic Televisions – Aura Series. Precision Engineered in India. All Rights Reserved.
          </div>

        </div>
      </div>

    </footer>
  );
}
