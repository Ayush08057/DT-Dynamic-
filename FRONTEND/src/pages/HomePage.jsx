import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  CreditCard,
  Wrench,
  Tv,
  ArrowRight,
  Star,
  CheckCircle2,
  Volume2,
  Cpu,
  Layers,
  ChevronRight,
  ChevronLeft,
  Wind,
  Waves,
  Snowflake,
  Maximize2
} from 'lucide-react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import OffersTicker from '../components/OffersTicker';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [flagshipSlide, setFlagshipSlide] = useState(0);
  const navigate = useNavigate();

  // 5 Distinct Luxury Perspectives for Flagship 65" QLED Showcase
  const flagshipSlides = [
    {
      id: 'living-room',
      title: 'Architectural Living Room Setup',
      subtitle: 'Seamless Wall-Mounted Cinema',
      badge: 'Living Room Architecture',
      image: '/images/televisions/dt-65qgt4k-lifestyle.webp'
    },
    {
      id: 'front-display',
      title: 'Flagship 4K Quantum Dot Display',
      subtitle: '1.07 Billion Colors at 120Hz',
      badge: 'Front 4K QLED Display',
      image: '/images/televisions/dt-65qgt4k.webp'
    },
    {
      id: 'slim-profile',
      title: '2.5mm Aviation Unibody Chassis',
      subtitle: 'Ultra-Slim Bezel Profile',
      badge: 'Slim Profile & Metal Stand',
      image: '/images/televisions/dt-tv-side-profile.webp'
    },
    {
      id: 'ports-panel',
      title: 'High-Speed HDMI 2.1 & eARC Hub',
      subtitle: 'Full Connectivity Suite',
      badge: 'Rear I/O Connectivity',
      image: '/images/televisions/dt-tv-ports-panel.webp'
    },
    {
      id: 'magic-remote',
      title: 'Air Mouse Magic Voice Remote',
      subtitle: 'Point, Click & One-Touch Hotkeys',
      badge: 'Smart Remote Control',
      image: '/images/televisions/dt-tv-magic-remote.webp'
    }
  ];

  const nextFlagshipSlide = () => setFlagshipSlide(prev => (prev + 1) % flagshipSlides.length);
  const prevFlagshipSlide = () => setFlagshipSlide(prev => (prev - 1 + flagshipSlides.length) % flagshipSlides.length);

  // Auto-advance timer for flagship perspective showcase
  useEffect(() => {
    const timer = setInterval(() => {
      setFlagshipSlide(prev => (prev + 1) % flagshipSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [flagshipSlides.length]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        setProducts(prodRes.products || []);
        setCategories(catRes.categories || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const flagshipProduct = products.find(p => p.modelNumber === 'DT 65QGT4K') || products[0];

  // 6 Luxury Hero Slides with Light Glassmorphism Staging
  const heroSlides = [
    {
      id: 'slide-audio',
      badgeIcon: Volume2,
      badgeText: 'ACOUSTIC THUNDER • PREMIUM SOUND',
      titleLine1: 'Earth-Shaking Power.',
      highlightPart: '240W ',
      titleLine2: 'Studio Sound.',
      description: 'Immerse yourself in a cinematic sound experience with wireless down-firing subwoofers, spatial Dolby Audio, and bi-directional Bluetooth streaming.',
      primaryBtnText: 'Explore Soundbars & Audio',
      primaryBtnLink: '/shop?category=Audio',
      secondaryBtnText: 'Shop Soundbars',
      secondaryBtnLink: '/shop?category=Audio',
      image: '/images/hero-slide-soundbar-panoramic.webp',
      mobileImage: '/images/hero-slide-soundbar-mobile.webp',
      tagIcon: Volume2,
      tagSubtitle: 'AURA SOUNDMAX 240W',
      tagTitle: '2.1 Ch Wireless Subwoofer',
      tagPrice: 'Starting at ₹4,990',
      specs: ['240W RMS Peak', 'Dolby Digital Plus', 'Wireless Subwoofer']
    },
    {
      id: 'slide-tv-flagship',
      badgeIcon: Sparkles,
      badgeText: 'FLAGSHIP AURA QLED 2026',
      titleLine1: 'Cinematic Brilliance.',
      highlightPart: 'Pure ',
      titleLine2: 'Acoustics.',
      description: 'Experience unparalleled 4K Quantum Dot visuals with integrated 60W Dolby Atmos studio acoustics and Google TV 5.0 intelligence. Luxury redefined.',
      primaryBtnText: 'Explore Aura Range',
      primaryBtnLink: '/shop',
      secondaryBtnText: 'View 65" Flagship',
      secondaryBtnLink: '/product/dt-65-inch-uhd-qled-google-tv-65qgt4k',
      image: '/images/hero-slide-tv-flagship-panoramic.webp',
      mobileImage: '/images/hero-slide-tv-flagship-mobile.webp',
      tagIcon: Tv,
      tagSubtitle: 'FLAGSHIP 65" QLED',
      tagTitle: 'DT 65QGT4K • 60W Sound',
      tagPrice: 'Starting at ₹54,990',
      specs: ['1.07 Billion Colors', 'Dolby Vision & Atmos', '120Hz MEMC Smooth']
    },
    {
      id: 'slide-ac',
      badgeIcon: Wind,
      badgeText: 'ARCTIC DUAL INVERTER CLIMATE',
      titleLine1: 'Arctic Rapid Chill.',
      titleLine2: '5-Star Energy Master.',
      description: 'Defeat extreme 52°C heat with dual-rotary inverter compression, 100% grooved copper coils, and 4-way aerodynamic airflow for instant room cooling.',
      primaryBtnText: 'Explore Air Conditioners',
      primaryBtnLink: '/shop?category=AC',
      secondaryBtnText: 'View 1.5 Ton AC',
      secondaryBtnLink: '/shop?category=AC',
      image: '/images/hero-slide-ac-panoramic.webp',
      mobileImage: '/images/hero-slide-ac-mobile.webp',
      tagIcon: Wind,
      tagSubtitle: '5-STAR DUAL INVERTER',
      tagTitle: 'Aura Arctic 1.5 Ton',
      tagPrice: 'Starting at ₹24,990',
      specs: ['100% Grooved Copper', 'Drop to 16°C in 30s', 'Silent 21dB Sleep']
    },
    {
      id: 'slide-washing',
      badgeIcon: Waves,
      badgeText: 'STEAM HYGIENE & SMART FABRIC CARE',
      titleLine1: 'Deep Steam Hygiene.',
      titleLine2: 'Gentle Fabric Care.',
      description: 'Direct-Drive inverter motor delivering 6-motion gentle tumbling, 99.9% allergy steam sanitation, and whisper-quiet operation in 7.5 to 12.5 KG capacities.',
      primaryBtnText: 'Explore Washing Machines',
      primaryBtnLink: '/shop?category=Washing',
      secondaryBtnText: 'Shop Fully Automatic',
      secondaryBtnLink: '/shop?category=Washing',
      image: '/images/hero-slide-washing-panoramic.webp',
      mobileImage: '/images/hero-slide-washing-mobile.webp',
      tagIcon: Waves,
      tagSubtitle: 'AI STEAM CARE 10.5 KG',
      tagTitle: 'TurboWash Inverter Drive',
      tagPrice: 'Starting at ₹13,990',
      specs: ['Direct Drive Inverter', '99.9% Steam Sanitation', '10-Yr Motor Warranty']
    },
    {
      id: 'slide-refrigerator',
      badgeIcon: Snowflake,
      badgeText: 'FROSTGUARD INVERTER LUXURY',
      titleLine1: 'Convertible Freshness.',
      titleLine2: 'Twin Cooling Luxury.',
      description: '10-in-1 convertible cooling zones with multi-air flow circulation and antibacterial deodorizers enclosed in fingerprint-proof dark brushed steel.',
      primaryBtnText: 'Explore Refrigerators',
      primaryBtnLink: '/shop?category=Refrigerator',
      secondaryBtnText: 'Shop Frost-Free Models',
      secondaryBtnLink: '/shop?category=Refrigerator',
      image: '/images/hero-slide-refrigerator-panoramic.webp',
      mobileImage: '/images/hero-slide-refrigerator-mobile.webp',
      tagIcon: Snowflake,
      tagSubtitle: 'CONVERTIBLE 10-IN-1',
      tagTitle: 'FrostGuard 230L Inverter',
      tagPrice: 'Starting at ₹10,990',
      specs: ['Digital Inverter', 'Twin Cooling Plus', 'Deodorizing Carbon Filter']
    },
    {
      id: 'slide-webos',
      badgeIcon: Tv,
      badgeText: 'WEBOS MAGIC SERIES 2026',
      titleLine1: 'Magic Navigation.',
      titleLine2: 'Brilliant 4K QLED.',
      description: 'Point-and-click with the Air Mouse Magic Remote. Stream effortlessly with Apple AirPlay 2, HomeKit, and breathtaking Quantum Dot color saturation.',
      primaryBtnText: 'Shop WebOS Televisions',
      primaryBtnLink: '/shop?category=WebOS',
      secondaryBtnText: 'View 43" WebOS',
      secondaryBtnLink: '/product/dt-43-inch-qled-webos-tv-43wb4k',
      image: '/images/hero-slide-webos-panoramic.webp',
      mobileImage: '/images/hero-slide-webos-mobile.webp',
      tagIcon: Tv,
      tagSubtitle: 'MAGIC REMOTE READY',
      tagTitle: 'DT 43WB4K • WebOS 4K',
      tagPrice: 'Starting at ₹28,990',
      specs: ['Point & Click Remote', 'Apple AirPlay 2', 'True 4K QLED Matrix']
    }
  ];

  // Strict auto-play timer: slides automatically every 2 seconds without pause
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [currentSlide, heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const activeSlide = heroSlides[currentSlide];
  const BadgeIcon = activeSlide.badgeIcon;
  const TagIcon = activeSlide.tagIcon;

  return (
    <div className="space-y-8 sm:space-y-12 pb-16 pt-3.5 sm:pt-4 md:pt-5">
      
      {/* COHESIVE SHOWROOM STACK: HERO SHOWCASE + OFFERS TICKER + BENEFITS BAR */}
      <div className="space-y-2.5 sm:space-y-3">
        {/* SECTION 1: VISIONOS LIGHT GLASSMORPHISM HERO SHOWROOM (CINEMATIC FULL-STAGE OVERLAPPING) */}
        <section
          className="relative max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 pt-1 sm:pt-1.5 pb-0 select-none"
        >
        {/* Soft Ambient Light Glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-[#8BC5FF]/30 via-[#176BFF]/15 to-[#8BC5FF]/30 rounded-full blur-[140px] pointer-events-none -z-10" />

        {/* Cinematic Light Glassmorphism Hero Canvas - Full Stage Panoramic Showroom */}
        <div className="relative w-full h-[510px] sm:h-[500px] md:h-[530px] lg:h-[550px] rounded-3xl overflow-hidden border border-white/95 shadow-[0_20px_50px_rgba(23,107,255,0.08)] bg-gradient-to-r from-[#F0F5FF] via-[#E8F1FF] to-[#F5F8FF] group flex items-center justify-center">
          
          {/* Panoramic Daylight Luxury Showroom Canvas - Full Bleed Seamless Coverage */}
          <div className="absolute inset-0 z-10 w-full h-full overflow-hidden">
            <picture key={activeSlide.id} className="w-full h-full block">
              <source media="(max-width: 639px)" srcSet={activeSlide.mobileImage} />
              <img
                src={activeSlide.image}
                alt={activeSlide.titleLine1}
                className="w-full h-full object-cover object-top sm:object-center scale-100 group-hover:scale-[1.02] transition-transform duration-1000 ease-out animate-in fade-in duration-700"
              />
            </picture>
            {/* Luminous Architectural Glassmorphic Vignette - Soft Daylight Gradient on Left & Bottom for Flawless Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-white/95 via-white/50 sm:via-white/35 via-55% sm:via-45% to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* COMPACT SLEEK TEXT CLUSTER (Responsive: Bottom-pinned on mobile for clear product view, centered floating glass HUD on desktop) */}
          <div className="absolute inset-x-2.5 bottom-7 sm:bottom-0 sm:top-0 sm:left-0 sm:right-auto z-20 flex items-end sm:items-center p-0 sm:pl-12 lg:pl-14 sm:max-w-md lg:max-w-[420px]">
            <div className="w-full sm:w-auto interactive-glass space-y-1.5 sm:space-y-3 bg-white/90 sm:bg-white/85 backdrop-blur-2xl p-3 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/95 shadow-[0_15px_40px_rgba(23,107,255,0.12)] animate-in fade-in slide-in-from-bottom-2 sm:slide-in-from-left-4 duration-300">
              
              {/* Compact Badge */}
              <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-white/95 border border-white shadow-xs text-[#176BFF] text-[8.5px] sm:text-[10px] font-bold tracking-wider uppercase">
                <BadgeIcon className="w-3 h-3 text-[#176BFF]" />
                <span>{activeSlide.badgeText}</span>
              </div>

              {/* Refined Headline - Compact & Luxury */}
              <h1 className="text-sm sm:text-2xl lg:text-[25px] font-black text-[#101B35] tracking-tight leading-snug">
                {activeSlide.titleLine1} <br className="hidden xs:inline sm:inline" />
                {activeSlide.highlightPart && (
                  <span className="text-[#176BFF] font-sans">
                    {activeSlide.highlightPart}
                  </span>
                )}
                <span>{activeSlide.titleLine2}</span>
              </h1>

              {/* Concise Description (1 line on mobile, full on desktop) */}
              <p className="text-[10px] sm:text-xs text-[#475569] leading-relaxed line-clamp-1 sm:line-clamp-3 font-normal">
                {activeSlide.description}
              </p>

              {/* Sleek Action Buttons (Guaranteed inside card without protrusion) */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 pt-0.5">
                <Link
                  to={activeSlide.primaryBtnLink}
                  className="btn-primary-blue flex-1 sm:flex-initial px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-1.5 whitespace-nowrap shadow-md hover:scale-105 transition-transform"
                >
                  <span className="truncate">{activeSlide.primaryBtnText}</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                </Link>

                <Link
                  to={activeSlide.secondaryBtnLink}
                  className="btn-glass-secondary px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[9.5px] sm:text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap bg-white/90 backdrop-blur-md hover:bg-white shadow-xs shrink-0"
                >
                  <span>{activeSlide.secondaryBtnText}</span>
                </Link>
              </div>

              {/* Compact Quick Specs Badges (Visible on tablet/desktop, sleek on mobile) */}
              <div className="hidden xs:flex pt-1 sm:pt-2 border-t border-slate-200/60 flex-wrap items-center gap-1 sm:gap-1.5 text-[8.5px] sm:text-[10px] text-[#64748B]">
                {activeSlide.specs.map((spec, sIdx) => (
                  <span key={sIdx} className="flex items-center gap-1 bg-white/95 px-1.5 sm:px-2 py-0.5 rounded-full border border-white/90 shadow-xs">
                    <CheckCircle2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#176BFF] shrink-0" />
                    <span className="font-semibold text-[#101B35]">{spec}</span>
                  </span>
                ))}
              </div>

            </div>
          </div>

          {/* Floating Tech Badges Stack on TV slide */}
          {activeSlide.id === 'slide-tv-flagship' && (
            <div className="hidden sm:flex flex-col gap-1.5 absolute top-5 right-5 z-20">
              <div className="px-3 py-1 rounded-xl bg-white/90 border border-white shadow-md text-[10px] font-bold text-[#176BFF] flex items-center gap-1.5 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF] animate-pulse" />
                4K UHD 120Hz
              </div>
              <div className="px-3 py-1 rounded-xl bg-white/85 border border-white shadow-md text-[10px] font-semibold text-[#101B35] backdrop-blur-md">
                Dolby Vision
              </div>
              <div className="px-3 py-1 rounded-xl bg-white/85 border border-white shadow-md text-[10px] font-semibold text-[#101B35] backdrop-blur-md">
                Dolby Atmos
              </div>
              <div className="px-3 py-1 rounded-xl bg-white/85 border border-white shadow-md text-[10px] font-semibold text-[#101B35] backdrop-blur-md">
                Google TV 5.0
              </div>
            </div>
          )}

          {/* Circular Prev / Next Navigation Arrows on Desktop (Hidden on mobile to avoid overlapping card) */}
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-white/95 text-[#101B35] hover:text-[#176BFF] items-center justify-center backdrop-blur-xl transition-all shadow-[0_8px_20px_rgba(23,107,255,0.16)] hover:scale-110"
            title="Previous Showcase"
            aria-label="Previous Showcase"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute right-2 sm:right-3.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-white/90 hover:bg-white border border-white/95 text-[#101B35] hover:text-[#176BFF] items-center justify-center backdrop-blur-xl transition-all shadow-[0_8px_20px_rgba(23,107,255,0.16)] hover:scale-110"
            title="Next Showcase"
            aria-label="Next Showcase"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Interactive Slide Progress Indicators (Centered at Bottom) */}
          <div className="absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2 bg-white/85 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full border border-white/90 shadow-sm">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'w-7 bg-[#176BFF] shadow-[0_2px_8px_rgba(23,107,255,0.5)]'
                    : 'w-1.5 bg-slate-300 hover:bg-[#8BC5FF]'
                }`}
                title={`Go to slide ${idx + 1}: ${slide.titleLine1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 1.5: DYNAMIC SLIDING OFFERS TICKER (PROMOTIONS & DEALS MARQUEE) */}
      <OffersTicker />

      {/* SECTION 2: SINGLE CONTINUOUS FLOATING GLASS BENEFITS CONTAINER */}
      <section className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 relative z-20">
        <div className="interactive-glass bg-white/80 backdrop-blur-2xl border border-white/95 rounded-2xl lg:rounded-full p-3 sm:p-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)] grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          
          <div className="flex items-center gap-3.5 p-2 sm:p-2.5">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] shrink-0 shadow-xs">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#101B35]">Free Delivery</h4>
              <p className="text-[11px] text-[#64748B]">Insured Express</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-2 sm:p-2.5 pt-2.5 sm:pt-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] shrink-0 shadow-xs">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#101B35]">No-Cost EMI</h4>
              <p className="text-[11px] text-[#64748B]">From ₹960/mo</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-2 sm:p-2.5 pt-2.5 sm:pt-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] shrink-0 shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#101B35]">2 Year Warranty</h4>
              <p className="text-[11px] text-[#64748B]">On-site support</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-2 sm:p-2.5 pt-2.5 sm:pt-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] shrink-0 shadow-xs">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#101B35]">Installation</h4>
              <p className="text-[11px] text-[#64748B]">Demo in 48h</p>
            </div>
          </div>

        </div>
      </section>
      </div>

      {/* SECTION 3: CURATED DISPLAYS - DISCOVER THE AURA RANGE */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-1.5">
              <span className="w-6 h-0.5 bg-[#D6AD55]" />
              <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                CURATED DISPLAYS
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
              Discover the <span className="blue-gradient-text">Aura Range</span>
            </h2>
          </div>
          <Link
            to="/shop"
            className="btn-glass-secondary px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 uppercase tracking-wider shadow-xs"
          >
            <span>View All Models</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 5-Card Product Range Showcase */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            {
              id: 'tvs',
              title: 'Smart LED & QLED TVs',
              tagline: '24" to 100" Screens',
              price: 'From ₹11,490',
              img: '/images/televisions/dt-65qgt4k.webp',
              link: '/shop?category=TV',
              badge: 'AURA FLAGSHIP',
              badgeColor: 'bg-[#FDE68A]/75 text-[#854D0E] border-[#FCD34D]/60'
            },
            {
              id: 'audio',
              title: 'Soundbars & Party Speakers',
              tagline: 'Dolby Atmos Audio',
              price: 'From ₹4,990',
              img: '/images/soundbars/dt-sb-240w.webp',
              link: '/shop?category=Audio',
              badge: 'ACOUSTIC MASTER',
              badgeColor: 'bg-[#FDE68A]/75 text-[#854D0E] border-[#FCD34D]/60'
            },
            {
              id: 'ac',
              title: 'Inverter Air Conditioners',
              tagline: '1 to 2 Ton 5-Star',
              price: 'From ₹24,990',
              img: '/images/air-conditioners/dt-ac-155s.webp',
              link: '/shop?category=AC',
              badge: 'DUAL INVERTER',
              badgeColor: 'bg-[#FDE68A]/75 text-[#854D0E] border-[#FCD34D]/60'
            },
            {
              id: 'washing',
              title: 'Automatic Washing Machines',
              tagline: '7.5 to 12.5 KG',
              price: 'From ₹13,990',
              img: '/images/washing-machines/dt-wm-fa105.webp',
              link: '/shop?category=Washing',
              badge: 'SMART CLEAN',
              badgeColor: 'bg-[#FDE68A]/75 text-[#854D0E] border-[#FCD34D]/60'
            },
            {
              id: 'refrigerator',
              title: 'Inverter Refrigerators',
              tagline: '48L to 230L Capacity',
              price: 'From ₹10,990',
              img: '/images/refrigerators/dt-rf-ff230.webp',
              link: '/shop?category=Refrigerator',
              badge: 'FROST FREE',
              badgeColor: 'bg-[#FDE68A]/75 text-[#854D0E] border-[#FCD34D]/60'
            }
          ].map((item) => (
            <Link
              key={item.id}
              to={item.link}
              className="glass-card rounded-[22px] overflow-hidden p-3 flex flex-col justify-between group"
            >
              {/* Media Container with Image */}
              <div className="relative aspect-[16/10] bg-[#F8FAFF] rounded-2xl overflow-hidden flex items-center justify-center mb-3 p-2">
                <span className={`absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider border backdrop-blur-md ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Information */}
              <div className="space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xs font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <span className="text-[11px] text-[#64748B] block">
                    {item.tagline}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#101B35]">
                    {item.price}
                  </span>
                  <span className="text-[11px] text-[#176BFF] font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-0.5">
                    Explore &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: FLAGSHIP 65" QLED PROMOTIONAL SHOWCASE */}
      {flagshipProduct && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-white/95 via-white/85 to-[#F0F6FF]/90 backdrop-blur-2xl border border-white/95 overflow-hidden shadow-[0_24px_60px_rgba(23,107,255,0.12),0_4px_20px_rgba(16,27,53,0.04)] p-6 sm:p-10 lg:p-12">
            
            {/* Subtle Ambient Radial Lighting Background */}
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[350px] bg-gradient-to-r from-[#D6AD55]/10 via-[#176BFF]/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Flagship Highlights & Spec Callouts */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#D6AD55]/15 via-[#176BFF]/10 to-[#D6AD55]/15 text-[#B8903B] text-[11px] font-extrabold uppercase tracking-wider border border-[#D6AD55]/30 shadow-xs">
                  <Star className="w-3.5 h-3.5 fill-current text-[#D6AD55]" />
                  <span>The Pinnacle of DT Aura Engineering</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-[#101B35] leading-tight tracking-tight">
                  {flagshipProduct.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                  {flagshipProduct.heroHighlight}
                </p>

                {/* 4 Interactive Feature Spec Callouts Grid */}
                <div className="grid grid-cols-2 gap-3 py-1">
                  <div className="p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-white shadow-[0_4px_14px_rgba(23,107,255,0.06)] hover:shadow-[0_8px_20px_rgba(23,107,255,0.12)] hover:scale-102 transition-all group">
                    <span className="text-[#176BFF] font-black text-base block group-hover:translate-x-0.5 transition-transform">65" 4K UHD</span>
                    <span className="text-[11px] text-[#64748B] mt-0.5 block">Quantum Dot QLED Panel</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-white shadow-[0_4px_14px_rgba(23,107,255,0.06)] hover:shadow-[0_8px_20px_rgba(23,107,255,0.12)] hover:scale-102 transition-all group">
                    <span className="text-[#176BFF] font-black text-base block group-hover:translate-x-0.5 transition-transform">60W RMS</span>
                    <span className="text-[11px] text-[#64748B] mt-0.5 block">Integrated Dolby Atmos Soundbar</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-white shadow-[0_4px_14px_rgba(23,107,255,0.06)] hover:shadow-[0_8px_20px_rgba(23,107,255,0.12)] hover:scale-102 transition-all group">
                    <span className="text-[#176BFF] font-black text-base block group-hover:translate-x-0.5 transition-transform">Google TV 5.0</span>
                    <span className="text-[11px] text-[#64748B] mt-0.5 block">Android 14 with Hands-Free Mic</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/90 hover:bg-white border border-white shadow-[0_4px_14px_rgba(23,107,255,0.06)] hover:shadow-[0_8px_20px_rgba(23,107,255,0.12)] hover:scale-102 transition-all group">
                    <span className="text-[#176BFF] font-black text-base block group-hover:translate-x-0.5 transition-transform">120Hz MEMC</span>
                    <span className="text-[11px] text-[#64748B] mt-0.5 block">Auto Low Latency Gaming Mode</span>
                  </div>
                </div>

                {/* Pricing & Call To Action */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
                  <div>
                    <span className="text-2xl sm:text-3xl font-black text-[#101B35] block">
                      ₹{flagshipProduct.sellingPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#64748B] line-through">
                      ₹{flagshipProduct.mrp.toLocaleString('en-IN')} (Save {flagshipProduct.discountPercent}%)
                    </span>
                  </div>
                  <Link
                    to={`/product/${flagshipProduct.slug}`}
                    className="btn-primary-blue px-6 sm:px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-md hover:scale-105 transition-transform"
                  >
                    <span>Order Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to={`/product/${flagshipProduct.slug}`}
                    className="text-xs font-bold text-[#176BFF] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Full Specifications &rarr;</span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Multi-Image Perspective Showcase */}
              <div className="lg:col-span-6 space-y-3.5">
                <div className="relative aspect-[16/11] rounded-3xl overflow-hidden border-2 border-white/95 shadow-[0_20px_50px_rgba(23,107,255,0.14)] bg-white group flex items-center justify-center p-3 sm:p-5">
                  {/* Subtle Background Lighting Accent */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#F0F6FF] via-white to-[#F8FAFF] -z-10" />

                  {/* Active Slide Image */}
                  <img
                    key={flagshipSlides[flagshipSlide].id}
                    src={flagshipSlides[flagshipSlide].image}
                    alt={flagshipSlides[flagshipSlide].title}
                    className="w-full h-full object-contain rounded-2xl animate-in fade-in zoom-in-95 duration-500 select-none drop-shadow-md"
                  />

                  {/* Floating Perspective Badge (Top-Left) */}
                  <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md border border-white/95 shadow-sm text-[10px] font-bold text-[#101B35]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF] animate-pulse" />
                    <span>{flagshipSlides[flagshipSlide].badge}</span>
                  </div>

                  {/* Page Indicator Badge (Top-Right) */}
                  <div className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-white/95 shadow-sm text-[9.5px] font-mono font-bold text-[#64748B]">
                    0{flagshipSlide + 1} / 0{flagshipSlides.length}
                  </div>

                  {/* Prev / Next Floating Navigation Buttons */}
                  <button
                    onClick={prevFlagshipSlide}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-white shadow-[0_6px_16px_rgba(23,107,255,0.16)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95"
                    aria-label="Previous Perspective"
                    title="Previous View"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={nextFlagshipSlide}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-white shadow-[0_6px_16px_rgba(23,107,255,0.16)] text-[#101B35] hover:text-[#176BFF] flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 active:scale-95"
                    aria-label="Next Perspective"
                    title="Next View"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Progress Indicator Bar at Bottom of Stage */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/90 shadow-xs">
                    {flagshipSlides.map((slide, idx) => (
                      <button
                        key={slide.id}
                        onClick={() => setFlagshipSlide(idx)}
                        aria-label={`View ${slide.badge}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          flagshipSlide === idx
                            ? 'w-6 bg-[#176BFF]'
                            : 'w-1.5 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Interactive Multi-View Thumbnails Strip ("like the pages are moved") */}
                <div className="grid grid-cols-5 gap-2">
                  {flagshipSlides.map((slide, idx) => {
                    const isSelected = flagshipSlide === idx;
                    return (
                      <button
                        key={slide.id}
                        onClick={() => setFlagshipSlide(idx)}
                        className={`relative aspect-square rounded-2xl overflow-hidden p-1 bg-white transition-all border-2 ${
                          isSelected
                            ? 'border-[#176BFF] ring-2 ring-[#176BFF]/20 shadow-[0_4px_14px_rgba(23,107,255,0.2)] scale-95'
                            : 'border-slate-200/80 hover:border-slate-300 opacity-70 hover:opacity-100 hover:scale-102'
                        }`}
                        title={slide.title}
                      >
                        <img
                          src={slide.image}
                          alt={slide.badge}
                          className="w-full h-full object-contain"
                        />
                        <span className={`absolute bottom-0 inset-x-0 text-[7px] sm:text-[7.5px] font-bold py-0.5 text-center truncate ${
                          isSelected ? 'bg-[#176BFF] text-white' : 'bg-white/90 text-[#64748B]'
                        }`}>
                          {slide.badge.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* SECTION 5: FEATURED PRODUCTS GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block mb-1">
              FLAGSHIP COLLECTION
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
              Featured Aura Televisions
            </h2>
          </div>
          <Link
            to="/shop"
            className="btn-glass-secondary px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Explore All 6 Models</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 6: ASYMMETRIC LIFESTYLE BENTO GRID */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
            ARCHITECTURAL AESTHETICS
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
            Crafted for Extraordinary Living Spaces
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            From expansive family living rooms to private cinema suites, DT Aura Series merges zero-bezel metal craftsmanship with cutting-edge visual technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="relative rounded-3xl overflow-hidden border border-white/95 bg-white/80 shadow-[0_12px_36px_rgba(23,107,255,0.06)] group min-h-[300px] flex flex-col justify-end p-6 sm:p-8">
            <img
              src="/images/televisions/dt-55qgt4k-lifestyle.webp"
              alt="Living Room QLED Showcase"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
            <div className="relative z-10 space-y-2">
              <span className="text-[#176BFF] text-xs font-bold uppercase tracking-wider">Grand Living Rooms</span>
              <h4 className="text-lg font-bold text-[#101B35]">65" & 55" Quantum QLED</h4>
              <p className="text-xs text-[#64748B]">Immense scale, Dolby Vision clarity and 60W room-filling acoustic mastery.</p>
              <Link to="/shop?size=65" className="inline-flex items-center gap-1 text-[#176BFF] text-xs font-bold pt-1">
                Explore Large Screens &rarr;
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative rounded-3xl overflow-hidden border border-white/95 bg-white/80 shadow-[0_12px_36px_rgba(23,107,255,0.06)] group min-h-[300px] flex flex-col justify-end p-6 sm:p-8">
            <img
              src="/images/televisions/dt-43wb4k-lifestyle.webp"
              alt="Bedroom Smart TV"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
            <div className="relative z-10 space-y-2">
              <span className="text-[#176BFF] text-xs font-bold uppercase tracking-wider">Bedrooms & Suites</span>
              <h4 className="text-lg font-bold text-[#101B35]">43" Google TV & WebOS</h4>
              <p className="text-xs text-[#64748B]">Point-and-click Magic Remote navigation with crisp 4K Ultra HD resolution.</p>
              <Link to="/shop?size=43" className="inline-flex items-center gap-1 text-[#176BFF] text-xs font-bold pt-1">
                Explore 43" Range &rarr;
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="relative rounded-3xl overflow-hidden border border-white/95 bg-white/80 shadow-[0_12px_36px_rgba(23,107,255,0.06)] group min-h-[300px] flex flex-col justify-end p-6 sm:p-8">
            <img
              src="/images/televisions/dt-32512-lifestyle.webp"
              alt="Compact Value TV"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
            <div className="relative z-10 space-y-2">
              <span className="text-[#176BFF] text-xs font-bold uppercase tracking-wider">Compact Spaces</span>
              <h4 className="text-lg font-bold text-[#101B35]">32" Smart HD Series</h4>
              <p className="text-xs text-[#64748B]">Crystal IPS glass, YouTube, Hotstar and mobile screen casting built-in.</p>
              <Link to="/shop?size=32" className="inline-flex items-center gap-1 text-[#176BFF] text-xs font-bold pt-1">
                Explore 32" Compact &rarr;
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 7: BRAND HERITAGE & CREDIBILITY */}
      <section className="bg-white/70 backdrop-blur-xl border-y border-white/90 py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            
            <div className="space-y-1.5">
              <span className="text-3xl sm:text-4xl font-black text-[#176BFF]">20+</span>
              <h5 className="text-sm font-bold text-[#101B35]">Years of Audio-Visual Excellence</h5>
              <p className="text-xs text-[#64748B]">Precision manufacturing & engineering</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-3xl sm:text-4xl font-black text-[#176BFF]">1.5L+</span>
              <h5 className="text-sm font-bold text-[#101B35]">Indian Homes Illuminated</h5>
              <p className="text-xs text-[#64748B]">Pan-India customer satisfaction</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-3xl sm:text-4xl font-black text-[#176BFF]">99.4%</span>
              <h5 className="text-sm font-bold text-[#101B35]">First-Time Fix Ratio</h5>
              <p className="text-xs text-[#64748B]">Dedicated authorized engineers</p>
            </div>

            <div className="space-y-1.5">
              <span className="text-3xl sm:text-4xl font-black text-[#176BFF]">100%</span>
              <h5 className="text-sm font-bold text-[#101B35]">A-Grade Zero-Dot Displays</h5>
              <p className="text-xs text-[#64748B]">Defect-free panel guarantee</p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
