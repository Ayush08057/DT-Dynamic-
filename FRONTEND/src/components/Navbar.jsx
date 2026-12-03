import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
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
  Info,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  
  const dropdownTimeoutRef = useRef(null);
  const navRef = useRef(null);

  const { cart, wishlist, compareList, user, setSearchOpen, setCartDrawerOpen } = useStore();
  const location = useLocation();

  // Count of distinct products added to cart
  const totalCartCount = cart.length;

  // Exact URL search param category matching
  const searchParams = new URLSearchParams(location.search);
  const currentCategory = searchParams.get('category');

  const isHomeActive = location.pathname === '/' && !location.search;
  const isTVActive = location.pathname === '/shop' && (currentCategory === 'TV' || currentCategory === 'Televisions');
  const isAppliancesActive = location.pathname === '/shop' && (currentCategory === 'Washing' || currentCategory === 'Refrigerator');
  const isACActive = location.pathname === '/shop' && (currentCategory === 'AC' || currentCategory === 'Air Conditioners');
  const isAudioActive = location.pathname === '/shop' && (currentCategory === 'Audio' || currentCategory === 'Audio & Sound');
  const isCompareActive = location.pathname === '/compare';
  const isSupportActive = ['/track-order', '/about', '/warranty', '/installation'].includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close dropdowns and mobile menu on route changes
  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setMobileAccordion(null);
  }, [location.pathname, location.search]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMouseEnter = (menuName) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 160);
  };

  const toggleDropdown = (menuName, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(prev => (prev === menuName ? null : menuName));
  };

  const toggleMobileAccordion = (name) => {
    setMobileAccordion(prev => (prev === name ? null : name));
  };

  return (
    <header className="sticky top-0 sm:top-2 z-50 px-2 sm:px-4 xl:px-6 w-full select-none transition-all duration-300">
      <div
        ref={navRef}
        className={`relative max-w-[1440px] mx-auto bg-white/95 backdrop-blur-2xl border transition-all duration-300 ${
          isScrolled
            ? 'border-slate-300/80 shadow-[0_16px_40px_-8px_rgba(16,27,53,0.16),0_2px_6px_rgba(16,27,53,0.04)]'
            : 'border-slate-200/90 shadow-[0_12px_36px_rgba(16,27,53,0.1),0_2px_6px_rgba(16,27,53,0.03)]'
        } rounded-2xl sm:rounded-3xl`}
      >

        {/* ================================================================= */}
        {/* Main Primary Navigation Row                                       */}
        {/* ================================================================= */}
        <div className="px-3 sm:px-5 lg:px-6 xl:px-8 py-2 sm:py-2.5 flex items-center justify-between gap-2 xl:gap-3">
        
          {/* LEFT: Brand Identity (Enhanced Original DT Dynamic Televisions Logo) */}
          <div className="flex items-center shrink-0">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group" aria-label="DT Dynamic Televisions Home">
              {/* Luxury Brushed-Gold & Obsidian Crest with Original D-Play + TV-Remote-T Mark */}
              <div
                className="relative w-16 h-10 sm:w-[74px] sm:h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-[0_6px_18px_rgba(10,19,40,0.28),inset_0_1px_1px_rgba(255,248,214,0.65)] border border-[#B88C32] p-[2px]"
                style={{
                  background: 'conic-gradient(from 135deg at 50% 50%, #C89B3C 0deg, #F6DE97 65deg, #B5872B 140deg, #F2D37D 220deg, #9A6E1C 295deg, #C89B3C 360deg)'
                }}
              >
                <div className="w-full h-full rounded-[9px] bg-gradient-to-br from-[#0F1B36] via-[#132244] to-[#091224] flex items-center justify-center px-1.5 py-1 shadow-inner">
                  <svg viewBox="0 0 120 72" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Original "D" with Play Triangle */}
                    <path d="M6 14 L29 33 L6 52 Z" fill="#FFFFFF" />
                    <path d="M17 10 H34 C50 10 59 19 59 33 C59 47 50 56 34 56 H17 V44 H33 C42 44 47 40 47 33 C47 26 42 22 33 22 H17 Z" fill="#FFFFFF" />
                    {/* Original "T" formed by Widescreen TV + Signal Waves + Remote */}
                    <rect x="66" y="10" width="48" height="23" rx="1.5" stroke="#FFFFFF" strokeWidth="3.5" fill="none" />
                    <line x1="81" y1="36.5" x2="99" y2="36.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
                    <path d="M83 42 Q89.5 37.5 96 42" stroke="#F6DE97" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    <path d="M85 46.5 Q89.5 43 94 46.5" stroke="#F6DE97" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    <rect x="84" y="49.5" width="11" height="14" rx="2" fill="#FFFFFF" />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-black tracking-[0.12em] text-[#0A1328] uppercase leading-none group-hover:text-[#176BFF] transition-colors">
                  DYNAMIC
                </span>
                <span className="text-[8px] sm:text-[9px] font-extrabold tracking-[0.26em] text-[#A87F2A] uppercase leading-tight mt-0.5">
                  TELEVISIONS
                </span>
              </div>
            </Link>
          </div>

          {/* CENTER: Floating Nav Links & Mega Menus */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-[11.5px] xl:text-[12.5px] 2xl:text-[13px] font-medium whitespace-nowrap">
            
            {/* 1. Home */}
            <Link
              to="/"
              className={`transition-all duration-200 px-2.5 xl:px-3 py-1.5 rounded-full whitespace-nowrap ${
                isHomeActive
                  ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
              }`}
            >
              Home
            </Link>

            {/* 2. Televisions Mega Dropdown */}
            <div
              className="relative py-1"
              onMouseEnter={() => handleMouseEnter('tv')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdown('tv', e)}
                aria-expanded={activeDropdown === 'tv'}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap focus:outline-none ${
                  isTVActive || activeDropdown === 'tv'
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                    : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
                }`}
              >
                <span>Televisions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    activeDropdown === 'tv' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400 group-hover:text-[#176BFF]'
                  }`}
                />
              </button>

              {/* Televisions Dropdown Card */}
              {activeDropdown === 'tv' && (
                <div className="absolute top-[calc(100%+8px)] -left-12 xl:left-0 w-[580px] max-w-[calc(100vw-2rem)] whitespace-normal bg-white/[0.98] backdrop-blur-3xl border border-slate-200/80 rounded-3xl shadow-[0_24px_70px_rgba(16,27,53,0.18),0_8px_24px_rgba(23,107,255,0.08)] p-6 animate-in fade-in-0 zoom-in-95 duration-200 z-50 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
                  <div className="grid grid-cols-2 gap-5 pb-4 border-b border-slate-100">
                    
                    {/* By Display Technology */}
                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#176BFF] mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        Display Technology
                      </p>
                      <div className="space-y-1.5">
                        <Link
                          to="/shop?category=TV&tech=QLED"
                          onClick={() => setActiveDropdown(null)}
                          className="group flex flex-col p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] flex items-center justify-between">
                            Flagship 4K Quantum QLED
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#176BFF]/10 text-[#176BFF] font-mono font-bold">120Hz</span>
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5">55", 65", 75", 86", 100" Cinema</span>
                        </Link>

                        <Link
                          to="/shop?category=TV&os=Google+TV"
                          onClick={() => setActiveDropdown(null)}
                          className="group flex flex-col p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF]">
                            Google TV 5.0 Series
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5">32", 43", 50", 55", 65" Voice Remote</span>
                        </Link>

                        <Link
                          to="/shop?category=TV&os=webOS"
                          onClick={() => setActiveDropdown(null)}
                          className="group flex flex-col p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF]">
                            WebOS Smart Cinema Series
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5">32", 43", 55" with Magic Remote</span>
                        </Link>
                      </div>
                    </div>

                    {/* By Screen Size */}
                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#176BFF] mb-2.5 flex items-center gap-1.5">
                        <Tv className="w-3 h-3" />
                        Shop by Screen Size
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <Link
                          to="/shop?category=TV&size=24"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          24" Compact
                        </Link>
                        <Link
                          to="/shop?category=TV&size=32"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          32" HD Smart
                        </Link>
                        <Link
                          to="/shop?category=TV&size=43"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          43" 4K UHD
                        </Link>
                        <Link
                          to="/shop?category=TV&size=50"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          50" 4K QLED
                        </Link>
                        <Link
                          to="/shop?category=TV&size=55"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          55" Flagship
                        </Link>
                        <Link
                          to="/shop?category=TV&size=65"
                          onClick={() => setActiveDropdown(null)}
                          className="p-2 rounded-xl bg-[#F8FAFF] hover:bg-[#EBF2FF] text-center text-xs text-[#101B35] hover:text-[#176BFF] border border-slate-100 hover:border-[#176BFF]/20 transition-all font-medium"
                        >
                          65" Cinematic
                        </Link>
                        <Link
                          to="/shop?category=TV&size=75"
                          onClick={() => setActiveDropdown(null)}
                          className="col-span-2 p-2 rounded-xl bg-gradient-to-r from-[#F0F6FF] to-[#E5EFFF] hover:from-[#E0EDFF] hover:to-[#D5E6FF] text-center text-xs text-[#176BFF] border border-[#176BFF]/25 transition-all font-bold shadow-2xs"
                        >
                          75", 86" & 100" Ultra Giant Displays &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3.5 flex items-center justify-between text-xs">
                    <span className="text-[#64748B] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      11 Aura TV Models with 2-Year Home Warranty
                    </span>
                    <Link
                      to="/shop?category=TV"
                      onClick={() => setActiveDropdown(null)}
                      className="text-[#176BFF] hover:text-[#0052E0] font-bold inline-flex items-center gap-1.5 group px-3 py-1 rounded-full bg-[#176BFF]/10 hover:bg-[#176BFF]/20 transition-colors"
                    >
                      <span>Explore All Televisions</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Appliances Mega Dropdown */}
            <div
              className="relative py-1"
              onMouseEnter={() => handleMouseEnter('appliances')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdown('appliances', e)}
                aria-expanded={activeDropdown === 'appliances'}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap focus:outline-none ${
                  isAppliancesActive || activeDropdown === 'appliances'
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                    : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
                }`}
              >
                <span>Appliances</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    activeDropdown === 'appliances' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400 group-hover:text-[#176BFF]'
                  }`}
                />
              </button>

              {activeDropdown === 'appliances' && (
                <div className="absolute top-[calc(100%+8px)] -left-20 xl:left-0 w-[540px] max-w-[calc(100vw-2rem)] whitespace-normal bg-white/[0.98] backdrop-blur-3xl border border-slate-200/80 rounded-3xl shadow-[0_24px_70px_rgba(16,27,53,0.18),0_8px_24px_rgba(23,107,255,0.08)] p-6 animate-in fade-in-0 zoom-in-95 duration-200 z-50 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
                  <div className="grid grid-cols-2 gap-5 pb-4 border-b border-slate-100">
                    
                    {/* Washing Machines */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[#176BFF]">
                        <Waves className="w-4 h-4" />
                        <span className="text-[11px] uppercase tracking-wider font-extrabold">
                          Washing Machines
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <Link
                          to="/shop?category=Washing&type=fully-automatic"
                          onClick={() => setActiveDropdown(null)}
                          className="group block p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                            Fully Automatic Top Load
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5 block">7.5 KG to 12.5 KG Digital Inverter</span>
                        </Link>
                        <Link
                          to="/shop?category=Washing&type=semi-automatic"
                          onClick={() => setActiveDropdown(null)}
                          className="group block p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                            Semi Automatic Twin Tub
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5 block">High-Spin Dryer & Rust Proof Body</span>
                        </Link>
                      </div>
                    </div>

                    {/* Refrigerators */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-[#176BFF]">
                        <Snowflake className="w-4 h-4" />
                        <span className="text-[11px] uppercase tracking-wider font-extrabold">
                          Refrigerators
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <Link
                          to="/shop?category=Refrigerator"
                          onClick={() => setActiveDropdown(null)}
                          className="group block p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                            Frost-Free 10-in-1
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5 block">165L to 230L Digital Inverter</span>
                        </Link>
                        <Link
                          to="/shop?category=Refrigerator"
                          onClick={() => setActiveDropdown(null)}
                          className="group block p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 transition-all"
                        >
                          <span className="text-xs font-semibold text-[#101B35] group-hover:text-[#176BFF] block">
                            Direct Cool & Minibars
                          </span>
                          <span className="text-[11px] text-[#64748B] mt-0.5 block">48L to 100L Compact Luxury</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3.5 flex items-center justify-between text-xs">
                    <span className="text-[#64748B] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      10-Year Compressor Warranty
                    </span>
                    <Link
                      to="/shop?category=Washing"
                      onClick={() => setActiveDropdown(null)}
                      className="text-[#176BFF] hover:text-[#0052E0] font-bold inline-flex items-center gap-1.5 group px-3 py-1 rounded-full bg-[#176BFF]/10 hover:bg-[#176BFF]/20 transition-colors"
                    >
                      <span>Explore Appliances</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Air Conditioners */}
            <Link
              to="/shop?category=AC"
              className={`px-2 xl:px-2.5 2xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                isACActive
                  ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
              }`}
            >
              <span className="hidden xl:inline">Air Conditioners</span>
              <span className="xl:hidden">Air Conditioners</span>
            </Link>

            {/* 5. Audio & Sound */}
            <Link
              to="/shop?category=Audio"
              className={`px-2 xl:px-2.5 2xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                isAudioActive
                  ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                  : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
              }`}
            >
              Audio<span className="hidden xl:inline"> & Sound</span>
            </Link>

            {/* 6. Support & Heritage Dropdown */}
            <div
              className="relative py-1"
              onMouseEnter={() => handleMouseEnter('support')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={(e) => toggleDropdown('support', e)}
                aria-expanded={activeDropdown === 'support'}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-2 xl:px-2.5 2xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap focus:outline-none ${
                  isSupportActive || activeDropdown === 'support'
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25 shadow-2xs'
                    : 'text-[#101B35] hover:text-[#176BFF] hover:bg-slate-100/60'
                }`}
              >
                <span>Support<span className="hidden xl:inline"> & Heritage</span></span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    activeDropdown === 'support' ? 'rotate-180 text-[#176BFF]' : 'text-slate-400 group-hover:text-[#176BFF]'
                  }`}
                />
              </button>

              {activeDropdown === 'support' && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-72 max-w-[calc(100vw-2rem)] whitespace-normal bg-white/[0.98] backdrop-blur-3xl border border-slate-200/80 rounded-3xl shadow-[0_24px_70px_rgba(16,27,53,0.18),0_8px_24px_rgba(23,107,255,0.08)] p-3.5 animate-in fade-in-0 zoom-in-95 duration-200 z-50 space-y-1 before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3">
                  <Link
                    to="/track-order"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 text-xs text-[#101B35] hover:text-[#176BFF] transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#176BFF]/10 flex items-center justify-center shrink-0">
                      <PackageCheck className="w-4 h-4 text-[#176BFF]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#101B35]">Track Live Order</p>
                      <p className="text-[10px] text-[#64748B]">Real-time courier & installation status</p>
                    </div>
                  </Link>

                  <Link
                    to="/about"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 text-xs text-[#101B35] hover:text-[#176BFF] transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#D6AD55]/15 flex items-center justify-center shrink-0">
                      <Info className="w-4 h-4 text-[#B8903B]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#101B35]">Our Heritage</p>
                      <p className="text-[10px] text-[#64748B]">The DT Dynamic craftsmanship story</p>
                    </div>
                  </Link>

                  <Link
                    to="/warranty"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 text-xs text-[#101B35] hover:text-[#176BFF] transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#101B35]">Warranty & Protection</p>
                      <p className="text-[10px] text-[#64748B]">2-Year Pan-India home coverage</p>
                    </div>
                  </Link>

                  <Link
                    to="/installation"
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-gradient-to-r hover:from-[#F3F7FF] hover:to-white border border-transparent hover:border-[#176BFF]/15 text-xs text-[#101B35] hover:text-[#176BFF] transition-all"
                  >
                    <div className="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#101B35]">White-Glove Installation</p>
                      <p className="text-[10px] text-[#64748B]">Free standard wall-mount included</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

          </nav>

          {/* RIGHT: Circular Glass Controls & User Action Capsule */}
          <div className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 text-[#101B35] shrink-0">
            
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(16,27,53,0.04)] hover:shadow-[0_4px_14px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center transition-all group"
              title="Search Aura catalog (Ctrl+K)"
              aria-label="Search products"
            >
              <Search className="w-3.5 h-3.5 xl:w-4 xl:h-4 group-hover:scale-110 transition-transform" />
            </button>

            {/* Wishlist Button with Badge (Only when count > 0) */}
            <Link
              to="/wishlist"
              className="hidden sm:flex relative w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(16,27,53,0.04)] hover:shadow-[0_4px_14px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] items-center justify-center transition-all group"
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart className="w-3.5 h-3.5 xl:w-4 xl:h-4 group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-[10px] text-white font-extrabold flex items-center justify-center shadow-xs animate-in zoom-in-75 duration-200">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag Button (FIXED: Badge ONLY visible when totalCartCount > 0) */}
            <button
              onClick={() => setCartDrawerOpen(true)}
              className="relative w-8 h-8 xl:w-9 xl:h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(16,27,53,0.04)] hover:shadow-[0_4px_14px_rgba(23,107,255,0.12)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center transition-all group"
              title="View Shopping Bag"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5 xl:w-4 xl:h-4 group-hover:scale-110 transition-transform" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-4 px-1 rounded-full bg-[#176BFF] text-[10px] text-white font-black flex items-center justify-center shadow-xs animate-in zoom-in-75 duration-200 ring-1 ring-white">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* VIP User Profile or Sign In Capsule (FIXED: Guest sees 'Sign In', Authenticated sees Profile) */}
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/account'}
                className="hidden sm:flex items-center gap-1.5 px-2.5 xl:px-3 py-1 sm:py-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(16,27,53,0.04)] hover:shadow-[0_4px_14px_rgba(23,107,255,0.12)] text-xs font-semibold text-[#101B35] transition-all group shrink-0"
                title={user.role === 'admin' ? 'Open Admin Dashboard' : 'Open My Account'}
              >
                <div className="w-5 h-5 rounded-full bg-[#176BFF]/10 flex items-center justify-center text-[#176BFF] group-hover:bg-[#176BFF] group-hover:text-white transition-colors">
                  <User className="w-3 h-3" />
                </div>
                <span className="font-bold text-xs text-[#101B35] tracking-wide max-w-[85px] truncate">
                  {user.name?.split(' ')[0] || 'Account'}
                </span>
                {user.role === 'admin' && (
                  <span className="px-1.5 py-0.5 rounded text-[8px] font-black uppercase bg-gradient-to-r from-[#D6AD55] to-[#B8903B] text-white shadow-2xs tracking-wider">
                    ADMIN
                  </span>
                )}
              </Link>
            ) : (
              <Link
                to="/login"
                className="hidden sm:flex items-center gap-1.5 px-2.5 xl:px-3 py-1 sm:py-1.5 rounded-full bg-white/90 hover:bg-white border border-slate-200/80 shadow-[0_2px_8px_rgba(16,27,53,0.04)] hover:shadow-[0_4px_14px_rgba(23,107,255,0.12)] text-xs font-semibold text-[#101B35] hover:text-[#176BFF] transition-all group shrink-0"
                title="Sign In or Register"
              >
                <div className="w-5 h-5 rounded-full bg-slate-100 group-hover:bg-[#176BFF]/10 flex items-center justify-center text-slate-500 group-hover:text-[#176BFF] transition-colors">
                  <User className="w-3 h-3" />
                </div>
                <span className="font-bold text-xs tracking-wide">Sign In</span>
              </Link>
            )}

            {/* Mobile Menu Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-full lg:hidden bg-white/90 hover:bg-white border border-slate-200/80 text-[#101B35] hover:text-[#176BFF] flex items-center justify-center shadow-xs transition-colors"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
          {/* End Tier 2 Row */}
        </div>

      </div>

      {/* =================================================================== */}
      {/* MOBILE LUXURY GLASS NAVIGATION DRAWER                                */}
      {/* =================================================================== */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-[1440px] mx-auto mt-2 bg-white/96 backdrop-blur-3xl border border-slate-200/80 rounded-3xl p-4 sm:p-5 shadow-[0_24px_60px_rgba(16,27,53,0.18)] space-y-4 animate-in slide-in-from-top-3 duration-250 max-h-[82vh] overflow-y-auto">
          
          {/* Top Quick Actions Bar (Wishlist, Account) */}
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-[#F8FAFF] border border-slate-100 hover:border-[#176BFF]/30 text-[#101B35] transition-all"
            >
              <Heart className="w-4 h-4 text-rose-500 mb-1" />
              <span className="text-[11px] font-semibold">Wishlist ({wishlist.length})</span>
            </Link>

            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-[#F8FAFF] border border-slate-100 hover:border-[#176BFF]/30 text-[#101B35] transition-all"
            >
              <User className="w-4 h-4 text-[#176BFF] mb-1" />
              <span className="text-[11px] font-semibold truncate max-w-full px-1">
                {user ? (user.role === 'admin' ? 'Admin' : user.name?.split(' ')[0] || 'Account') : 'Sign In'}
              </span>
            </Link>
          </div>

          {/* Primary Mobile Navigation Links & Accordions */}
          <div className="space-y-1 text-sm font-semibold">
            
            {/* Home */}
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF] transition-colors"
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* Televisions Accordion */}
            <div className="rounded-xl border border-slate-100/80 bg-slate-50/50 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleMobileAccordion('tv')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-left text-[#101B35] hover:text-[#176BFF] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#176BFF]" />
                  <span>Televisions (11 Models)</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordion === 'tv' ? 'rotate-180' : ''}`} />
              </button>

              {mobileAccordion === 'tv' && (
                <div className="px-3.5 pb-3 pt-1 space-y-2 text-xs border-t border-slate-100 bg-white">
                  <Link
                    to="/shop?category=TV&tech=QLED"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">Flagship 4K Quantum QLED</span>
                    <span className="text-[10px] text-[#64748B]">55", 65", 75", 86", 100" Cinema Displays</span>
                  </Link>
                  <Link
                    to="/shop?category=TV&os=Google+TV"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">Google TV 5.0 (Android 14)</span>
                    <span className="text-[10px] text-[#64748B]">32", 43", 50", 55", 65" Voice Remote</span>
                  </Link>
                  <Link
                    to="/shop?category=TV&os=webOS"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">WebOS Smart Cinema Series</span>
                    <span className="text-[10px] text-[#64748B]">32", 43", 55" with Magic Remote</span>
                  </Link>
                  <Link
                    to="/shop?category=TV"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg bg-[#176BFF]/10 text-[#176BFF] font-bold text-center mt-1"
                  >
                    View All 11 Television Models &rarr;
                  </Link>
                </div>
              )}
            </div>

            {/* Appliances Accordion */}
            <div className="rounded-xl border border-slate-100/80 bg-slate-50/50 overflow-hidden">
              <button
                type="button"
                onClick={() => toggleMobileAccordion('appliances')}
                className="w-full flex items-center justify-between px-3.5 py-2.5 text-left text-[#101B35] hover:text-[#176BFF] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Waves className="w-4 h-4 text-[#176BFF]" />
                  <span>Appliances (Washers & Fridges)</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${mobileAccordion === 'appliances' ? 'rotate-180' : ''}`} />
              </button>

              {mobileAccordion === 'appliances' && (
                <div className="px-3.5 pb-3 pt-1 space-y-2 text-xs border-t border-slate-100 bg-white">
                  <Link
                    to="/shop?category=Washing&type=fully-automatic"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">Fully Automatic Washing Machines</span>
                    <span className="text-[10px] text-[#64748B]">7.5 KG to 12.5 KG Digital Inverter</span>
                  </Link>
                  <Link
                    to="/shop?category=Washing&type=semi-automatic"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">Semi Automatic Twin Tub</span>
                    <span className="text-[10px] text-[#64748B]">High-Spin Dryer & Rust Proof</span>
                  </Link>
                  <Link
                    to="/shop?category=Refrigerator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block p-2 rounded-lg hover:bg-[#F3F7FF] text-[#101B35] hover:text-[#176BFF]"
                  >
                    <span className="font-bold block">Refrigerators (11 Models)</span>
                    <span className="text-[10px] text-[#64748B]">Frost-Free 10-in-1 & Direct Cool Minibars</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Air Conditioners Direct Link */}
            <Link
              to="/shop?category=AC"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Wind className="w-4 h-4 text-[#176BFF]" />
                <span>Air Conditioners (Inverter Split)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* Audio & Sound Direct Link */}
            <Link
              to="/shop?category=Audio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[#101B35] hover:bg-[#F3F7FF] hover:text-[#176BFF] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-[#176BFF]" />
                <span>Audio & Sound (240W Dolby Atmos)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Link>

            {/* Complete Catalog CTA */}
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between px-4 py-3 rounded-2xl text-[#176BFF] font-bold bg-[#176BFF]/10 border border-[#176BFF]/25 shadow-2xs mt-2"
            >
              <span>Explore Complete 51-Model Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Bottom Service & Protection Grid */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-[#64748B]">
            <Link
              to="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-[#F8FAFF] hover:text-[#176BFF] flex items-center gap-2 border border-slate-100"
            >
              <PackageCheck className="w-3.5 h-3.5 text-[#176BFF]" />
              <span className="font-medium">Track Order</span>
            </Link>
            <Link
              to="/warranty"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-[#F8FAFF] hover:text-[#176BFF] flex items-center gap-2 border border-slate-100"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-medium">2-Yr Warranty</span>
            </Link>
            <Link
              to="/installation"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-[#F8FAFF] hover:text-[#176BFF] flex items-center gap-2 border border-slate-100"
            >
              <Truck className="w-3.5 h-3.5 text-purple-600" />
              <span className="font-medium">Installation</span>
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-[#F8FAFF] hover:text-[#176BFF] flex items-center gap-2 border border-slate-100"
            >
              <Info className="w-3.5 h-3.5 text-[#B8903B]" />
              <span className="font-medium">Heritage</span>
            </Link>
          </div>

          {/* Hotline Footer */}
          <div className="pt-2 text-center text-[11px] text-[#64748B] flex items-center justify-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 text-[#176BFF]" />
            <span>Toll-Free Concierge: </span>
            <a href="tel:18002002872" className="text-[#101B35] font-bold hover:text-[#176BFF]">
              1800-200-AURA (2872)
            </a>
          </div>

        </div>
      )}

    </header>
  );
}
