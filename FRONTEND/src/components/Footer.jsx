import React from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  CheckCircle2,
  MessageCircle,
  FileText,
  Users,
  ShoppingBag,
  Waves,
  Snowflake,
  Volume2,
  Wind,
  ChevronRight,
  ChevronUp
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white/70 backdrop-blur-2xl text-[#64748B] border-t border-white/90">
      
      {/* 1. Need Help / Customer Support Reassurance Strip */}
      <div className="border-b border-slate-200/60 bg-[#E8F0FF]/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* WhatsApp Support */}
            <a
              href="https://wa.me/918544840022?text=Hello%20DT%20Dynamic%20Televisions%20Support"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-white/90 hover:border-[#176BFF]/40 shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 group-hover:scale-105 transition-transform">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#64748B] font-semibold block">Instant Chat</span>
                <span className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors">+91 85448 40022</span>
                <span className="text-[11px] text-[#64748B] block">Available 24/7 on WhatsApp</span>
              </div>
            </a>

            {/* Toll-Free Helpdesk */}
            <a
              href="tel:+918544840022"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-white/90 hover:border-[#176BFF]/40 shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] group-hover:scale-105 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#64748B] font-semibold block">Customer Care</span>
                <span className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors">1800-200-AURA / 85448 40022</span>
                <span className="text-[11px] text-[#64748B] block">Mon – Sat, 9:00 AM – 7:00 PM</span>
              </div>
            </a>

            {/* Email Support */}
            <a
              href="mailto:support@dtelectronics.in"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-white/90 hover:border-[#176BFF]/40 shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] group-hover:scale-105 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#64748B] font-semibold block">Email Support</span>
                <span className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors">care@dtelectronics.in</span>
                <span className="text-[11px] text-[#64748B] block">Guaranteed 4-hour response</span>
              </div>
            </a>

          </div>
        </div>
      </div>

      {/* 2. TOP SECTION: Logo, Newsletter & Core Directory */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 border-b border-slate-200/60">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Logo & Email Alerts */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E5C175] via-[#D6AD55] to-[#B8903B] flex items-center justify-center shadow-xs">
                <Tv className="w-4.5 h-4.5 text-white font-bold" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-wider text-[#101B35] uppercase font-display">
                  DT <span className="font-light text-[#101B35]">DYNAMIC</span>
                </span>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#D6AD55] font-bold">
                  AURA SERIES
                </span>
              </div>
            </Link>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#101B35] tracking-wide">
                Subscribe to our email alerts!
              </h4>
              <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed to DT Dynamic alerts!"); }} className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="bg-white border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-l-xl focus:outline-none focus:border-[#176BFF] w-full placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="btn-primary-blue px-4 py-2.5 font-bold text-xs uppercase tracking-wider rounded-r-xl transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Social Icons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] text-[#64748B] block font-semibold uppercase tracking-wider">Follow us on</span>
              <div className="flex items-center gap-2 text-xs">
                {['f', '📷', '▶', 'in'].map((s, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-[#176BFF] hover:text-[#176BFF] text-[#64748B] flex items-center justify-center cursor-pointer transition-colors shadow-xs"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Important Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Important Links</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-[#64748B]">
              {[
                { label: 'Warranty Information', to: '/warranty' },
                { label: 'Shipping Policy', to: '/shipping' },
                { label: 'Installation Policy', to: '/installation' },
                { label: 'Cancellation Policy', to: '/refunds' },
                { label: 'Pricing Policy', to: '/terms' },
                { label: 'Replacement & Exchange Policy', to: '/refunds' },
                { label: 'Terms and Conditions', to: '/terms' },
                { label: 'Privacy Policy', to: '/privacy' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: About Us */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>About Us</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-[#64748B]">
              {[
                { label: 'Who we are', to: '/about' },
                { label: 'Go Green', to: '/about' },
                { label: 'Our Story', to: '/about' },
                { label: 'Newsroom', to: '/about' },
                { label: 'Blog', to: '/about' },
                { label: 'Contact Us', to: '/about' },
                { label: 'Offers', to: '/shop' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Products */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <ShoppingBag className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Products</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-[#64748B]">
              {[
                { label: 'Audio', to: '/shop?category=Audio' },
                { label: 'Air-Conditioners', to: '/shop?category=AC' },
                { label: 'Washing Machines', to: '/shop?category=Washing' },
                { label: 'Refrigerators', to: '/shop?category=Refrigerator' },
                { label: 'LED TV', to: '/shop' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* 3. MIDDLE SECTION: Full Product Categories & Size Directory Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-200/60">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* TV Shop by Size */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Tv className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>TV Shop by Size</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: '24 Inch - TV', to: '/shop?category=TV&size=24' },
                { label: '32 Inch - TV', to: '/shop?category=TV&size=32' },
                { label: '43 Inch - TV', to: '/shop?category=TV&size=43' },
                { label: '50 Inch - TV', to: '/shop?category=TV&size=50' },
                { label: '55 Inch - TV', to: '/shop?category=TV&size=55' },
                { label: '65 Inch - TV', to: '/shop?category=TV&size=65' },
                { label: '75 Inch - TV', to: '/shop?category=TV&size=75' },
                { label: '86 Inch - TV', to: '/shop?category=TV&size=86' },
                { label: '100 Inch - TV', to: '/shop?category=TV&size=100' },
                { label: 'TV Under 15000', to: '/shop?category=TV&maxPrice=15000' },
                { label: 'TV Under 20000', to: '/shop?category=TV&maxPrice=20000' },
                { label: 'TV Under 25000', to: '/shop?category=TV&maxPrice=25000' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Fully Automatic Washing Machines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Waves className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Fully Automatic</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: '7.5 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=7.5' },
                { label: '8 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=8' },
                { label: '8.5 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=8.5' },
                { label: '9 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=9' },
                { label: '10 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=10' },
                { label: '10.5 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=10.5' },
                { label: '12 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=12' },
                { label: '12.5 KG - Washing Machine', to: '/shop?category=Washing&type=fully-automatic&capacity=12.5' },
                { label: 'Washing Machine Under 15000', to: '/shop?category=Washing&maxPrice=15000' },
                { label: 'Washing Machine Under 20000', to: '/shop?category=Washing&maxPrice=20000' },
                { label: 'Washing Machine Under 25000', to: '/shop?category=Washing&maxPrice=25000' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Semi Automatic Washing Machines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Waves className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Semi Automatic</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: '7.5 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=7.5' },
                { label: '8 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=8' },
                { label: '8.5 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=8.5' },
                { label: '9 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=9' },
                { label: '10 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=10' },
                { label: '10.5 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=10.5' },
                { label: '12 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=12' },
                { label: '12.5 KG - Washing Machine', to: '/shop?category=Washing&type=semi-automatic&capacity=12.5' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Refrigerator */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Snowflake className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Refrigerator</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: '48 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=48' },
                { label: '50 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=50' },
                { label: '92 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=92' },
                { label: '100 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=100' },
                { label: '165 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=165' },
                { label: '170 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=170' },
                { label: '180 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=180' },
                { label: '188 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=188' },
                { label: '190 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=190' },
                { label: '215 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=215' },
                { label: '230 (L) Refrigerators', to: '/shop?category=Refrigerator&capacity=230' },
                { label: 'Refrigerators Under 15000', to: '/shop?category=Refrigerator&maxPrice=15000' },
                { label: 'Refrigerators Under 20000', to: '/shop?category=Refrigerator&maxPrice=20000' },
                { label: 'Refrigerators Under 25000', to: '/shop?category=Refrigerator&maxPrice=25000' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* 4. BOTTOM DIRECTORY: Audio Categories & AC Shop by Size */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-200/60">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Shop by category (Audio) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Volume2 className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Shop by category</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: 'Party Speaker', to: '/shop?category=Audio&type=party-speaker' },
                { label: 'Soundbar', to: '/shop?category=Audio&type=soundbar' },
                { label: 'Tower Speaker', to: '/shop?category=Audio&type=tower-speaker' },
                { label: 'Speaker Under 5000', to: '/shop?category=Audio&maxPrice=5000' },
                { label: 'Speaker Under 10000', to: '/shop?category=Audio&maxPrice=10000' },
                { label: 'Speaker Under 15000', to: '/shop?category=Audio&maxPrice=15000' },
                { label: 'Speaker Under 20000', to: '/shop?category=Audio&maxPrice=20000' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* AC Shop by Size */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#176BFF] flex items-center gap-2">
              <Wind className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>AC Shop by Size</span>
            </h4>
            <ul className="space-y-1 text-xs text-[#64748B]">
              {[
                { label: '1 Ton Air Conditioners', to: '/shop?category=AC&capacity=1' },
                { label: '1.5 Ton Air Conditioners', to: '/shop?category=AC&capacity=1.5' },
                { label: '2 Ton Air Conditioners', to: '/shop?category=AC&capacity=2' },
                { label: '3-Star Air Conditioners', to: '/shop?category=AC&star=3' },
                { label: '5-Star Air Conditioners', to: '/shop?category=AC&star=5' }
              ].map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.to}
                    className="flex items-center justify-between py-0.5 hover:text-[#176BFF] hover:translate-x-1 transition-all group"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#176BFF] transition-colors" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Aura Heritage Reassurance Strip */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-white/80 border border-white/95 shadow-xs space-y-3">
            <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
              DT Dynamic Brand Heritage
            </span>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Every DT Dynamic appliance and television is manufactured under stringent ISO-certified quality benchmarks. Enjoy pan-India on-site customer service and 100% genuine guaranteed spare parts.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#101B35] font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176BFF]" /> 2-Year Home Service
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176BFF]" /> Free Insured Transit
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#176BFF]" /> 1,200+ Service Centers
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 5. Bottom Legal & Payment Badges */}
      <div className="bg-white/90 py-8 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-xs text-[#64748B]">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#176BFF]" />
              100% Genuine DT Aura Panels & Appliances
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#176BFF]" />
              2-Year Pan-India Home Service
            </span>
            <span className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#176BFF]" />
              Free Insured Delivery
            </span>
          </div>

          {/* Secure Payment Badges */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#64748B] uppercase font-semibold tracking-wider mr-2">Secure Payments:</span>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#101B35]">
              <span className="px-2 py-1 rounded bg-[#F8FAFF] border border-slate-200">Razorpay</span>
              <span className="px-2 py-1 rounded bg-[#F8FAFF] border border-slate-200">UPI</span>
              <span className="px-2 py-1 rounded bg-[#F8FAFF] border border-slate-200">Visa</span>
              <span className="px-2 py-1 rounded bg-[#F8FAFF] border border-slate-200">Mastercard</span>
              <span className="px-2 py-1 rounded bg-[#F8FAFF] border border-slate-200">No Cost EMI</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-6 border-t border-slate-100 text-center text-xs text-[#64748B]">
          &copy; {new Date().getFullYear()} DT Dynamic Televisions – Aura Series. All Rights Reserved. Engineered with Pride.
        </div>
      </div>
    </footer>
  );
}
