import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ChevronUp, MessageCircle, ArrowLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import SearchModal from './components/SearchModal';
import QuickViewModal from './components/QuickViewModal';
import FloatingCompareBar from './components/FloatingCompareBar';

// Storefront Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import ComparePage from './pages/ComparePage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import TrackOrderPage from './pages/TrackOrderPage';
import LoginPage from './pages/LoginPage';
import AccountPage from './pages/AccountPage';
import { AboutPage, WarrantyPage, InstallationPage, ShippingRefundPage } from './pages/PolicyPages';

// Admin Pages
import AdminLayout from './admin/AdminLayout';
import DashboardOverview from './admin/DashboardOverview';
import ProductManagement from './admin/ProductManagement';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const cursorSpotlightRef = useRef(null);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  // Scroll to top on every route change so clicking footer links directly goes to the item
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 150);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dual-Layer Luxury System: Global Cursor Spotlight + Card-Level Specular Illumination
  useEffect(() => {
    let rafId = null;

    const handleMouseMove = (e) => {
      const clientX = e.clientX;
      const clientY = e.clientY;

      // 1. Smooth Global VisionOS Circular Spotlight Follower
      const spotlight = cursorSpotlightRef.current;
      if (spotlight) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          spotlight.style.transform = `translate3d(${clientX - 160}px, ${clientY - 160}px, 0)`;
          spotlight.style.opacity = '1';
        });
      }

      // 2. High-Definition Specular Surface & Border Refraction on Glass Cards
      const card = e.target.closest('.glass-card, [data-interactive-card], .interactive-glass');
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        // Subtle realistic 3D perspective tilt
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -3;
        const rotateY = ((x - centerX) / centerX) * 3;
        card.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      }
    };

    const handleMouseLeaveWindow = (e) => {
      const spotlight = cursorSpotlightRef.current;
      if (!e.relatedTarget && spotlight) {
        spotlight.style.opacity = '0';
      }
      const card = e.target.closest('.glass-card, [data-interactive-card], .interactive-glass');
      if (card) {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      }
    };

    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseout', handleMouseLeaveWindow, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseout', handleMouseLeaveWindow);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col text-[#101B35] selection:bg-[#176BFF] selection:text-white font-sans relative overflow-x-clip bg-[#F3F7FF]">
      
      {/* Ultra-Premium 3D Liquid Glassmorphism Ambient Wallpaper Layer (Softly Faded & Ethereal) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Softly Faded 3D Liquid Glass Render with Fluid Ribbons and Floating Spheres */}
        <div 
          className="absolute inset-0 bg-cover bg-top sm:bg-center opacity-30 scale-100"
          style={{ backgroundImage: 'url(/images/liquid-glassmorphism-bg.jpg)' }}
        />
        {/* Ethereal Ice-Blue & White Softening Veil for Maximum Reading Comfort */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-[#F3F7FF]/60 to-[#F3F7FF]/80 pointer-events-none" />
        
        {/* Subtle, Gently Faded Ambient Glow Spheres */}
        <div className="absolute top-[8%] right-[12%] w-[280px] h-[280px] rounded-full bg-gradient-to-br from-[#8BC5FF]/12 to-[#176BFF]/5 blur-[70px] animate-pulse duration-[8000ms]" />
        <div className="absolute top-[40%] -left-[60px] w-[340px] h-[340px] rounded-full bg-gradient-to-tr from-[#8BC5FF]/12 to-white/20 blur-[80px] animate-pulse duration-[10000ms]" />
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full bg-gradient-to-tl from-[#8BC5FF]/15 to-transparent blur-[90px]" />
      </div>

      {/* Soft Ambient Depth Caustics */}
      <div className="fixed top-[-140px] left-1/2 -translate-x-1/2 w-[1200px] h-[650px] bg-gradient-to-b from-[#8BC5FF]/10 via-[#176BFF]/4 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Global VisionOS Interactive Circular Cursor Spotlight (Option 3 Layer 1) */}
      <div
        ref={cursorSpotlightRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[320px] h-[320px] pointer-events-none rounded-full opacity-0 transition-opacity duration-200 z-40"
        style={{
          background: 'radial-gradient(circle, rgba(23,107,255,0.22) 0%, rgba(139,197,255,0.14) 35%, rgba(214,173,85,0.06) 55%, transparent 72%)',
          willChange: 'transform, opacity'
        }}
      />

      {/* Foreground Content Stack */}
      <div className="relative z-10 flex-1 flex flex-col">
        {/* Customer Unified Floating Header (Shown ONLY on Landing Page) */}
        {isHomePage && (
          <Navbar />
        )}

        {/* Back Navigation Option (Shown on all non-landing storefront pages) */}
        {!isHomePage && !isAdminRoute && (
          <div className="max-w-[1440px] w-full mx-auto px-3 sm:px-6 xl:px-8 pt-4 sm:pt-5">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 hover:bg-white backdrop-blur-xl border border-slate-200/80 text-xs sm:text-sm font-semibold text-[#101B35] hover:text-[#176BFF] shadow-[0_4px_14px_rgba(16,27,53,0.06)] hover:shadow-[0_6px_20px_rgba(23,107,255,0.12)] transition-all group"
              aria-label="Go back"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Back</span>
            </button>
          </div>
        )}

        {/* Main Routed Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/account" element={<AccountPage />} />

            {/* Policy & Info Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/warranty" element={<WarrantyPage />} />
            <Route path="/installation" element={<InstallationPage />} />
            <Route path="/shipping" element={<ShippingRefundPage />} />
            <Route path="/refunds" element={<ShippingRefundPage />} />
            <Route path="/privacy" element={<ShippingRefundPage />} />
            <Route path="/terms" element={<ShippingRefundPage />} />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardOverview activeSection="overview" />} />
              <Route path="revenue" element={<DashboardOverview activeSection="revenue" />} />
              <Route path="orders" element={<DashboardOverview activeSection="orders" />} />
              <Route path="customers" element={<DashboardOverview activeSection="customers" />} />
              <Route path="products" element={<ProductManagement />} />
              <Route path="coupons" element={<DashboardOverview activeSection="overview" />} />
            </Route>
          </Routes>
        </main>

        {/* Customer Overlays & Footer (Footer Shown ONLY on Landing Page) */}
        {!isAdminRoute && (
          <>
            {isHomePage && <Footer />}
            <FloatingCompareBar />

            {/* Floating Back-to-Top Button (Fixed to Viewport, Bottom-Left) */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 backdrop-blur-xl border border-white/95 text-[#101B35] hover:text-[#176BFF] shadow-[0_8px_24px_rgba(23,107,255,0.16)] hover:scale-105 transition-all flex items-center justify-center group ${
                showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
              title="Back to top"
              aria-label="Back to top"
            >
              <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Floating Blue Aura Quick Chat Bubble (Fixed to Viewport, Bottom-Right) */}
            <a
              href="https://wa.me/918544840022?text=Hi%2C%20I%20am%20interested%20in%20DT%20Dynamic%20Aura%20Series%20Televisions"
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-[#176BFF] to-[#0052E0] text-white shadow-[0_10px_30px_rgba(23,107,255,0.4)] hover:scale-105 transition-all flex items-center justify-center group"
              title="Chat with Aura Concierge"
              aria-label="Chat with Aura Concierge"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </>
        )}
      </div>

      {/* Global Interactive Drawers & Modals */}
      <CartDrawer />
      <SearchModal />
      <QuickViewModal />

    </div>
  );
}
