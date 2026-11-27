import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Tv,
  Scale,
  Sparkles,
  ChevronDown,
  Wind,
  Volume2,
  Waves,
  Snowflake,
  ShieldCheck,
  Truck,
  Headphones,
  ArrowRight,
  PackageCheck,
  Info
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownTimeoutRef = useRef(null);

  const { cart, wishlist, compareList, user, setSearchOpen, setCartDrawerOpen } = useStore();
  const location = useLocation();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Exact URL search param category matching to prevent crossover highlights
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = searchParams.get('category');

  const isHomeActive = location.pathname === '/' && !location.search;
  const isTVActive = location.pathname === '/shop' && currentCategory === 'TV';
  const isAppliancesActive = location.pathname === '/shop' && (currentCategory === 'Washing' || currentCategory === 'Refrigerator');
  const isACActive = location.pathname === '/shop' && (currentCategory === 'AC' || currentCategory === 'Air Conditioners');
  const isAudioActive = location.pathname === '/shop' && (currentCategory === 'Audio' || currentCategory === 'Audio & Sound');
  const isCompareActive = location.pathname === '/compare';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route changes
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleMouseEnter = (menuName) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  return (
    <header className="sticky top-2 z-50 px-2 sm:px-4 xl:px-6 w-full select-none">
      <div className="max-w-[1440px] mx-auto bg-white/85 backdrop-blur-2xl border border-white/95 shadow-[0_16px_40px_rgba(23,107,255,0.08)] rounded-2xl sm:rounded-3xl transition-all duration-300 overflow-hidden">
        
        {/* TIER 1: Unified Announcement & Offers Strip */}
        <div className={`px-4 sm:px-6 transition-all duration-300 border-b border-slate-200/50 ${
          isScrolled ? 'py-1 text-[11px] bg-white/50' : 'py-1.5 sm:py-2 text-xs bg-white/40'
        } flex items-center justify-between`}>
          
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

          {/* Desktop & Tablet View */}
          <div className="hidden sm:flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#176BFF]/10 text-[#176BFF] border border-[#176BFF]/20 shadow-xs">
              <Sparkles className="w-3 h-3 text-[#176BFF]" />
              AURA LAUNCH EVENT
            </span>
            <span className="text-[#64748B] font-medium">
              Use code <strong className="text-[#176BFF] font-bold tracking-wider">AURA10</strong> for extra 10% savings on all Aura Series
            </span>
          </div>

          <div className="hidden sm:flex items-center divide-x divide-slate-300/60 text-[#64748B]">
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

        {/* TIER 2: Main Primary Navigation Row */}
        <div className="px-3 sm:px-4 xl:px-6 py-2 sm:py-2.5 flex items-center justify-between">
        
        {/* LEFT: Logo with Golden Accent Badge */}
        <div className="flex items-center shrink-0 mr-2 xl:mr-6">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#E5C175] via-[#D6AD55] to-[#B8903B] flex items-center justify-center shadow-[0_4px_12px_rgba(214,173,85,0.3)] shrink-0 group-hover:scale-105 transition-transform">
              <Tv className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-white font-bold" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-sm sm:text-base font-black tracking-wider text-[#101B35] uppercase font-display group-hover:text-[#176BFF] transition-colors">
                  DT
                </span>
                <span className="text-sm sm:text-base font-light tracking-wider text-[#101B35] uppercase font-display">
                  DYNAMIC
                </span>
              </div>
              <span className="text-[7.5px] sm:text-[8.5px] tracking-[0.26em] uppercase text-[#D6AD55] font-bold leading-tight">
                AURA SERIES
              </span>
            </div>
          </Link>
        </div>

        {/* CENTER: Floating Glass Nav Links */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 text-[11.5px] xl:text-[13px] font-medium whitespace-nowrap">
          
          {/* Home Active Pill */}
          <Link
            to="/"
            className={`transition-all duration-200 px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap ${
              isHomeActive
                ? 'bg-white/95 text-[#176BFF] shadow-[0_4px_12px_rgba(23,107,255,0.12)] font-bold'
                : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
            }`}
          >
            Home
          </Link>

          {/* Televisions Dropdown */}
          <div
            className="relative py-1"
            onMouseEnter={() => handleMouseEnter('tv')}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to="/shop?category=TV"
              className={`flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
                isTVActive || activeDropdown === 'tv'
                  ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
              }`}
            >
              <span>Televisions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'tv' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400'
                }`}
              />
            </Link>

            {/* Dropdown Card */}
            {activeDropdown === 'tv' && (
              <div className="absolute top-full left-0 w-[560px] bg-white/95 backdrop-blur-2xl border border-white/90 rounded-2xl shadow-[0_20px_50px_rgba(23,107,255,0.12)] p-5 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
                  
                  {/* By Technology */}
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-[#176BFF] mb-2.5">
                      Display Technology
                    </p>
                    <div className="space-y-1">
                      <Link
                        to="/shop?category=TV&tech=QLED"
                        className="group flex flex-col p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] flex items-center justify-between">
                          Flagship 4K Quantum QLED
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#176BFF]/10 text-[#176BFF] font-mono font-bold">120Hz</span>
                        </span>
                        <span className="text-[11px] text-[#64748B]">55", 65", 75", 86", 100" Cinema</span>
                      </Link>

                      <Link
                        to="/shop?category=TV&os=Google+TV"
                        className="group flex flex-col p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF]">
                          Google TV 5.0 Series
                        </span>
                        <span className="text-[11px] text-[#64748B]">32", 43", 50", 55", 65" Voice Remote</span>
                      </Link>

                      <Link
                        to="/shop?category=TV&os=webOS"
                        className="group flex flex-col p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF]">
                          WebOS Smart Cinema Series
                        </span>
                        <span className="text-[11px] text-[#64748B]">32", 43", 55" with Magic Remote</span>
                      </Link>
                    </div>
                  </div>

                  {/* By Screen Size */}
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-[#176BFF] mb-2.5">
                      Shop by Screen Size
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      <Link
                        to="/shop?category=TV&size=24"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        24" Compact
                      </Link>
                      <Link
                        to="/shop?category=TV&size=32"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        32" HD Smart
                      </Link>
                      <Link
                        to="/shop?category=TV&size=43"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        43" 4K UHD
                      </Link>
                      <Link
                        to="/shop?category=TV&size=50"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        50" 4K QLED
                      </Link>
                      <Link
                        to="/shop?category=TV&size=55"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        55" Flagship
                      </Link>
                      <Link
                        to="/shop?category=TV&size=65"
                        className="p-2 rounded-lg bg-[#F8FAFF] hover:bg-[#E8F0FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 transition-colors"
                      >
                        65" Cinematic
                      </Link>
                      <Link
                        to="/shop?category=TV&size=75"
                        className="col-span-2 p-2 rounded-lg bg-[#F0F6FF] hover:bg-[#E0EDFF] text-center text-xs text-[#176BFF] border border-[#176BFF]/20 transition-colors font-semibold"
                      >
                        75", 86" & 100" Ultra Giant Displays &rarr;
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">18 Models with 2-Year Home Warranty</span>
                  <Link
                    to="/shop?category=TV"
                    className="text-[#176BFF] hover:text-[#0052E0] font-bold inline-flex items-center gap-1 group"
                  >
                    <span>Explore All Televisions</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Appliances Dropdown */}
          <div
            className="relative py-1"
            onMouseEnter={() => handleMouseEnter('appliances')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => setActiveDropdown(activeDropdown === 'appliances' ? null : 'appliances')}
              className={`flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-full transition-colors focus:outline-none whitespace-nowrap ${
                isAppliancesActive || activeDropdown === 'appliances'
                  ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
              }`}
            >
              <span>Appliances</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'appliances' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400'
                }`}
              />
            </button>

            {activeDropdown === 'appliances' && (
              <div className="absolute top-full left-0 w-[500px] bg-white/95 backdrop-blur-2xl border border-white/90 rounded-2xl shadow-[0_20px_50px_rgba(23,107,255,0.12)] p-5 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100">
                  
                  {/* Washing Machines */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#176BFF]">
                      <Waves className="w-4 h-4" />
                      <span className="text-[11px] uppercase tracking-wider font-bold">
                        Washing Machines
                      </span>
                    </div>
                    <div className="space-y-1">
                      <Link
                        to="/shop?category=Washing&type=Fully+Automatic"
                        className="group block p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                          Fully Automatic Top Load
                        </span>
                        <span className="text-[11px] text-[#64748B]">7.5 KG to 12.5 KG Inverter</span>
                      </Link>
                      <Link
                        to="/shop?category=Washing&type=Semi+Automatic"
                        className="group block p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                          Semi Automatic Twin Tub
                        </span>
                        <span className="text-[11px] text-[#64748B]">High-Spin Dryer & Rust Proof</span>
                      </Link>
                    </div>
                  </div>

                  {/* Refrigerators */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#176BFF]">
                      <Snowflake className="w-4 h-4" />
                      <span className="text-[11px] uppercase tracking-wider font-bold">
                        Refrigerators
                      </span>
                    </div>
                    <div className="space-y-1">
                      <Link
                        to="/shop?category=Refrigerator"
                        className="group block p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                          Frost-Free 10-in-1
                        </span>
                        <span className="text-[11px] text-[#64748B]">165L to 230L Digital Inverter</span>
                      </Link>
                      <Link
                        to="/shop?category=Refrigerator"
                        className="group block p-2 rounded-xl hover:bg-[#F3F7FF] transition-all"
                      >
                        <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                          Direct Cool & Minibar
                        </span>
                        <span className="text-[11px] text-[#64748B]">48L to 100L Compact</span>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">10-Yr Compressor Warranty Included</span>
                  <Link
                    to="/shop?category=Washing"
                    className="text-[#176BFF] hover:text-[#0052E0] font-bold inline-flex items-center gap-1 group"
                  >
                    <span>Explore Appliances</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Air Conditioners */}
          <Link
            to="/shop?category=AC"
            className={`px-2 xl:px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
              isACActive
                ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
            }`}
          >
            Air Conditioners
          </Link>

          {/* Audio & Sound */}
          <Link
            to="/shop?category=Audio"
            className={`px-2 xl:px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
              isAudioActive
                ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
            }`}
          >
            Audio & Sound
          </Link>

          {/* Compare Link */}
          <Link
            to="/compare"
            className={`flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap ${
              isCompareActive
                ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
            }`}
          >
            <span>Compare</span>
            {compareList.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#176BFF] text-white">
                {compareList.length}
              </span>
            )}
          </Link>

          {/* Support & Heritage Dropdown */}
          <div
            className="relative py-1"
            onMouseEnter={() => handleMouseEnter('explore')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className={`flex items-center gap-1 px-2 xl:px-2.5 py-1.5 rounded-full transition-colors focus:outline-none whitespace-nowrap ${
                activeDropdown === 'explore'
                  ? 'bg-white/90 text-[#176BFF] font-bold shadow-sm'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-white/50'
              }`}
            >
              <span>Support & Heritage</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  activeDropdown === 'explore' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400'
                }`}
              />
            </button>

            {activeDropdown === 'explore' && (
              <div className="absolute top-full right-0 w-64 bg-white/95 backdrop-blur-2xl border border-white/90 rounded-2xl shadow-[0_20px_50px_rgba(23,107,255,0.12)] p-2.5 animate-in fade-in slide-in-from-top-2 duration-200 z-50 space-y-1">
                <Link
                  to="/track-order"
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F3F7FF] text-xs text-[#101B35] hover:text-[#176BFF] transition-colors"
                >
                  <PackageCheck className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#101B35]">Track Live Order</p>
                    <p className="text-[10px] text-[#64748B]">Real-time delivery status</p>
                  </div>
                </Link>

                <Link
                  to="/about"
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F3F7FF] text-xs text-[#101B35] hover:text-[#176BFF] transition-colors"
                >
                  <Info className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#101B35]">Our Heritage</p>
                    <p className="text-[10px] text-[#64748B]">The DT Dynamic story</p>
                  </div>
                </Link>

                <Link
                  to="/warranty"
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F3F7FF] text-xs text-[#101B35] hover:text-[#176BFF] transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#101B35]">Warranty & Protection</p>
                    <p className="text-[10px] text-[#64748B]">2-Year Pan-India coverage</p>
                  </div>
                </Link>

                <Link
                  to="/installation"
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F3F7FF] text-xs text-[#101B35] hover:text-[#176BFF] transition-colors"
                >
                  <Truck className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#101B35]">White-Glove Installation</p>
                    <p className="text-[10px] text-[#64748B]">Standard wall-mount included</p>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* RIGHT: Circular Glass Controls & User Capsule */}
        <div className="flex items-center gap-1.5 xl:gap-2 text-[#101B35] shrink-0">
          
          {/* Search Trigger (Circular Glass Button) */}
          <button
            onClick={() => setSearchOpen(true)}
            className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/80 hover:bg-white border border-white/90 shadow-[0_4px_12px_rgba(23,107,255,0.06)] hover:shadow-[0_6px_16px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center transition-all group"
            title="Search catalog"
            aria-label="Search products"
          >
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
          </button>

          {/* Wishlist Button (Circular Glass Button) */}
          <Link
            to="/wishlist"
            className="hidden sm:flex relative w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/80 hover:bg-white border border-white/90 shadow-[0_4px_12px_rgba(23,107,255,0.06)] hover:shadow-[0_6px_16px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] items-center justify-center transition-all group"
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] text-white font-bold flex items-center justify-center shadow-sm">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Cart Bag Button (Circular Glass Button with Red Badge) */}
          <button
            onClick={() => setCartDrawerOpen(true)}
            className="relative w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-white/80 hover:bg-white border border-white/90 shadow-[0_4px_12px_rgba(23,107,255,0.06)] hover:shadow-[0_6px_16px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center transition-all group"
            title="Shopping Cart"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-[10px] text-white font-black flex items-center justify-center shadow-sm">
              {totalCartCount > 0 ? totalCartCount : 1}
            </span>
          </button>

          {/* VIP User Capsule Pill */}
          {user ? (
            <Link
              to={user.role === 'admin' ? '/admin' : '/account'}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-white/80 hover:bg-white border border-white/90 shadow-[0_4px_12px_rgba(23,107,255,0.06)] text-xs font-semibold text-[#101B35] transition-all group shrink-0"
            >
              <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-[#176BFF]/10 flex items-center justify-center text-[#176BFF] group-hover:bg-[#176BFF] group-hover:text-white transition-colors">
                <User className="w-3 h-3" />
              </div>
              <span className="font-bold text-[11px] text-[#101B35] tracking-wide">{user.name?.split(' ')[0] || 'DT'}</span>
              {user.role === 'admin' && (
                <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-[#D6AD55] text-white shadow-xs">
                  ADMIN
                </span>
              )}
            </Link>
          ) : (
            <Link
              to="/login"
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full bg-white/80 hover:bg-white border border-white/90 shadow-[0_4px_12px_rgba(23,107,255,0.06)] text-xs font-semibold text-[#101B35] transition-all group shrink-0"
              title="Sign In / Admin"
            >
              <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-slate-100 flex items-center justify-center text-[#64748B]">
                <User className="w-3 h-3" />
              </div>
              <span className="font-bold text-[11px] text-[#101B35]">DT</span>
              <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-[#D6AD55] text-white shadow-xs">
                ADMIN
              </span>
            </Link>
          )}

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-9 h-9 rounded-full lg:hidden bg-white/80 hover:bg-white border border-white/90 text-[#101B35] flex items-center justify-center shadow-sm"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {/* End Tier 2 */}
        </div>
      </div>

      {/* MOBILE GLASS DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-[1440px] mx-auto mt-2 bg-white/95 backdrop-blur-2xl border border-white/90 rounded-3xl p-5 shadow-[0_20px_50px_rgba(23,107,255,0.12)] space-y-4 animate-in slide-in-from-top-2 duration-200">
          
          <div className="grid grid-cols-3 gap-2 pb-3 border-b border-slate-100">
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-[#F8FAFF] border border-white hover:border-[#176BFF]/30 text-[#101B35]"
            >
              <Heart className="w-4 h-4 text-rose-500 mb-1" />
              <span className="text-[11px] font-semibold">Wishlist ({wishlist.length})</span>
            </Link>

            <Link
              to="/compare"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-[#F8FAFF] border border-white hover:border-[#176BFF]/30 text-[#101B35]"
            >
              <Scale className="w-4 h-4 text-[#176BFF] mb-1" />
              <span className="text-[11px] font-semibold">Compare ({compareList.length})</span>
            </Link>

            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-[#F8FAFF] border border-white hover:border-[#176BFF]/30 text-[#101B35]"
            >
              <User className="w-4 h-4 text-blue-600 mb-1" />
              <span className="text-[11px] font-semibold">{user ? (user.role === 'admin' ? 'Admin' : 'Account') : 'Sign In'}</span>
            </Link>
          </div>

          <div className="space-y-1 text-sm font-semibold">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Home
            </Link>
            <Link
              to="/shop?category=TV"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Televisions (24" to 100" QLED & Google TV)
            </Link>
            <Link
              to="/shop?category=Washing"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Washing Machines (Fully & Semi)
            </Link>
            <Link
              to="/shop?category=Refrigerator"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Refrigerators (Frost-Free 10-in-1 & Direct Cool)
            </Link>
            <Link
              to="/shop?category=AC"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Air Conditioners (Inverter Split)
            </Link>
            <Link
              to="/shop?category=Audio"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF]"
            >
              Audio & Sound (Dolby Atmos)
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-[#176BFF] font-bold bg-[#176BFF]/10 border border-[#176BFF]/20"
            >
              Browse Complete Catalog (51 Models) &rarr;
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-[#64748B]">
            <Link to="/track-order" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-[#F8FAFF] hover:text-[#176BFF]">
              Track Order Status
            </Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-[#F8FAFF] hover:text-[#176BFF]">
              Brand Heritage
            </Link>
            <Link to="/warranty" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-[#F8FAFF] hover:text-[#176BFF]">
              2-Year Warranty
            </Link>
            <Link to="/installation" onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-lg bg-[#F8FAFF] hover:text-[#176BFF]">
              Installation Guide
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
