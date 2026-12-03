import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  ShoppingBag,
  Heart,
  Scale,
  MapPin,
  Sparkles,
  Volume2,
  Cpu,
  Layers,
  ChevronDown,
  ChevronUp,
  Share2,
  Tv,
  Plus,
  Minus,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X
} from 'lucide-react';
import { api } from '../services/api';
import { useStore } from '../store/useStore';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('primary');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('general');

  // Zoom & Lightbox State
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const imageContainerRef = useRef(null);

  // Pincode State
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeResult, setPincodeResult] = useState(null);
  const [pincodeLoading, setPincodeLoading] = useState(false);

  const { user, addToCart, setCartDrawerOpen, wishlist, toggleWishlist, compareList, addToCompare, removeFromCompare } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setActiveImage('primary');
      window.scrollTo(0, 0);
      try {
        const res = await api.getProduct(slug);
        setProduct(res.product);
        setRelated(res.related || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  const handleMouseMove = (e) => {
    if (!imageContainerRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y))
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-12 h-12 rounded-full border-2 border-[#176BFF] border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-xs text-[#64748B]">Loading Aura specifications & high-definition gallery...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-[#101B35]">Product Not Found</h2>
        <Link to="/shop" className="text-xs text-[#176BFF] hover:underline">
          Return to Catalogue &rarr;
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some(i => i._id === product._id);
  const isCompared = compareList.some(i => i._id === product._id);

  // Amazon & Flipkart Standard Product Inspection Views
  // Structured specifically per electronics/appliance category with zero duplicates
  const getCategoryViews = () => {
    const cat = (product.category || '').toLowerCase();
    const imgs = product.images || {};
    const primaryUrl = imgs.primary || product.image || '/images/televisions/dt-65qgt4k.webp';

    if (cat.includes('ac') || cat.includes('air')) {
      return [
        { key: 'primary', label: 'Indoor Unit', url: primaryUrl },
        { key: 'side', label: 'Airflow Angle', url: imgs.side && imgs.side !== primaryUrl ? imgs.side : '/images/air-conditioners/dt-ac-gold-luxury.jpg' },
        { key: 'outdoor', label: 'Outdoor Unit', url: imgs.outdoor || '/images/air-conditioners/dt-ac-outdoor-unit.webp' },
        { key: 'lifestyle', label: 'Room Setup', url: imgs.lifestyle && imgs.lifestyle !== primaryUrl ? imgs.lifestyle : '/images/carousel-ac.jpg' }
      ];
    }
    if (cat.includes('wash')) {
      return [
        { key: 'primary', label: 'Front View', url: primaryUrl },
        { key: 'drum', label: 'Drum & Steam', url: imgs.drum || '/images/washing-machines/dt-wm-drum-steam.webp' },
        { key: 'panel', label: 'Control Dial', url: imgs.panel || '/images/washing-machines/dt-wm-control-panel.webp' },
        { key: 'lifestyle', label: 'Laundry Room', url: imgs.lifestyle && imgs.lifestyle !== primaryUrl ? imgs.lifestyle : '/images/carousel-washing-machine.jpg' }
      ];
    }
    if (cat.includes('refrig') || cat.includes('fridge')) {
      return [
        { key: 'primary', label: 'Front View', url: primaryUrl },
        { key: 'interior', label: 'Open Interior', url: imgs.interior || '/images/refrigerators/dt-rf-interior-open.webp' },
        { key: 'lifestyle', label: 'Kitchen Setup', url: imgs.lifestyle && imgs.lifestyle !== primaryUrl ? imgs.lifestyle : '/images/carousel-refrigerator.jpg' }
      ];
    }
    if (cat.includes('audio') || cat.includes('sound')) {
      return [
        { key: 'primary', label: 'Soundstage', url: primaryUrl },
        { key: 'side', label: 'Side & Subwoofer', url: imgs.side && imgs.side !== primaryUrl ? imgs.side : '/images/audio-soundbar.jpg' },
        { key: 'lifestyle', label: 'Cinema Setup', url: imgs.lifestyle && imgs.lifestyle !== primaryUrl ? imgs.lifestyle : '/images/carousel-soundbar.jpg' }
      ];
    }
    // Televisions (Default)
    const tvViews = [
      { key: 'primary', label: 'Main Display', url: primaryUrl },
      { key: 'side', label: 'Slim Profile', url: imgs.side && imgs.side !== primaryUrl && !imgs.side.includes('hero-banner') ? imgs.side : '/images/televisions/dt-tv-side-profile.webp' },
      { key: 'ports', label: 'Ports & Rear', url: imgs.ports || '/images/televisions/dt-tv-ports-panel.webp' },
      { key: 'remote', label: 'Voice Remote', url: imgs.remote || '/images/televisions/dt-tv-magic-remote.webp' },
      { key: 'lifestyle', label: 'Living Room', url: imgs.lifestyle && imgs.lifestyle !== primaryUrl ? imgs.lifestyle : '/images/televisions/dt-65qgt4k-lifestyle.webp' }
    ];
    if (imgs.brochure) {
      tvViews.push({ key: 'brochure', label: 'Official Spec Sheet', url: imgs.brochure });
    }
    return tvViews;
  };

  const rawImagesList = getCategoryViews();
  // Strictly deduplicate URLs so every view is 100% distinct and authentic
  const seenUrls = new Set();
  const imagesList = rawImagesList.filter(img => {
    if (!img.url || seenUrls.has(img.url)) return false;
    seenUrls.add(img.url);
    return true;
  });

  const activeImageData = imagesList.find(img => img.key === activeImage) || imagesList[0];
  const currentImageUrl = activeImageData?.url || product.images?.primary;

  const getCategoryInfo = () => {
    const cat = product.category?.toLowerCase() || '';
    if (cat.includes('ac')) return { label: 'Air Conditioners', path: '/shop?category=AC' };
    if (cat.includes('wash')) return { label: 'Washing Machines', path: '/shop?category=Washing' };
    if (cat.includes('refrig') || cat.includes('fridge')) return { label: 'Refrigerators', path: '/shop?category=Refrigerator' };
    if (cat.includes('audio') || cat.includes('sound')) return { label: 'Audio & Sound', path: '/shop?category=Audio' };
    return { label: 'Televisions', path: '/shop?category=TV' };
  };

  const catInfo = getCategoryInfo();

  const handleCheckPincode = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincodeInput)) {
      alert("Please enter a valid 6-digit Indian PIN code");
      return;
    }
    setPincodeLoading(true);
    const res = await api.checkPincode(pincodeInput);
    setPincodeResult(res);
    setPincodeLoading(false);
  };

  const isOutOfStock = product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    if (user?.role === 'admin') return;
    if (!user) {
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in to add this item to your bag.',
          pendingCartItem: { product, quantity }
        }
      });
      return;
    }
    addToCart(product, quantity);
    setCartDrawerOpen(true);
  };

  const handleBuyNow = () => {
    if (isOutOfStock) return;
    if (user?.role === 'admin') return;
    if (!user) {
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in to complete your purchase.',
          pendingCartItem: { product, quantity, goToCheckout: true }
        }
      });
      return;
    }
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const specTabs = [
    { id: 'general', label: 'General' },
    { id: 'display', label: 'Display & Panel' },
    { id: 'sound', label: 'Audio & Sound' },
    { id: 'connectivity', label: 'Connectivity & Ports' },
    { id: 'technical', label: 'Hardware & OS' },
    { id: 'convenience', label: 'Smart Features' },
    { id: 'dimensions', label: 'Dimensions & Mounting' },
    { id: 'warranty', label: 'Warranty & Care' },
    { id: 'inTheBox', label: 'In The Box' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-14">
      
      {/* 1. Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-[#64748B]">
        <Link to="/" className="hover:text-[#176BFF] transition-colors">Home</Link>
        <span>/</span>
        <Link to={catInfo.path} className="hover:text-[#176BFF] transition-colors">{catInfo.label}</Link>
        <span>/</span>
        <span className="text-[#101B35] font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* 2. Primary Buybox & Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Multi-Angle Gallery with Zoom Lens */}
        <div className="lg:col-span-7 space-y-4">
          <div
            ref={imageContainerRef}
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
            className="relative aspect-square sm:aspect-[16/11] bg-white rounded-3xl overflow-hidden border border-white/95 shadow-[0_15px_40px_rgba(23,107,255,0.08)] flex items-center justify-center p-6 cursor-crosshair group"
          >
            {/* Standard Image */}
            <img
              src={currentImageUrl}
              alt={product.name}
              className={`max-h-full max-w-full object-contain transition-transform duration-200 drop-shadow-xl ${
                isZoomed ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* High-Definition Zoom View Overlay (2000x2000 inspection) */}
            {isZoomed && (
              <div
                className="absolute inset-0 bg-no-repeat bg-white pointer-events-none"
                style={{
                  backgroundImage: `url(${currentImageUrl})`,
                  backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                  backgroundSize: '240%'
                }}
              />
            )}

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-[#D6AD55]/20 text-[#B8903B] border border-[#D6AD55]/40 backdrop-blur-md">
                {product.series || 'AURA SERIES 2026'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-500/10 text-red-600 border border-red-500/20">
                Save {product.discountPercent}%
              </span>
            </div>

            {/* Zoom / Lightbox Trigger Button */}
            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setLightboxOpen(true); }}
                className="p-2.5 rounded-full bg-white/90 hover:bg-white text-[#101B35] hover:text-[#176BFF] border border-slate-200 shadow-sm transition-all"
                title="Open 2000x2000 HD Lightbox"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Zoom Prompt Pill */}
            <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-md border border-slate-200 text-[#64748B] text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 pointer-events-none shadow-xs">
              <ZoomIn className="w-3 h-3 text-[#176BFF]" />
              <span>Hover to Zoom (2000×2000 HD)</span>
            </div>
          </div>

          {/* Thumbnails Row */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] text-[#64748B] font-medium px-1">
              <span className="flex items-center gap-1.5 font-bold text-[#101B35]">
                <Sparkles className="w-3.5 h-3.5 text-[#176BFF]" />
                Multi-Angle Inspection ({imagesList.length} Views)
              </span>
              <span className="text-[10px] text-slate-400">Click angle to inspect</span>
            </div>

            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none pt-0.5">
              {imagesList.map((img, i) => {
                const isSelected = activeImage === img.key || (!imagesList.some(item => item.key === activeImage) && i === 0);
                return (
                  <button
                    key={img.key + i}
                    onClick={() => setActiveImage(img.key)}
                    className={`relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden transition-all shrink-0 bg-white p-1.5 border-2 ${
                      isSelected
                        ? 'border-[#176BFF] ring-2 ring-[#176BFF]/20 shadow-[0_6px_18px_rgba(23,107,255,0.22)] scale-95'
                        : 'border-slate-200/80 hover:border-slate-300 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt={img.label} className="w-full h-full object-contain" />
                    <span className={`absolute bottom-0 inset-x-0 backdrop-blur-md text-[8px] font-bold text-center py-0.5 truncate border-t ${
                      isSelected ? 'bg-[#176BFF] text-white border-[#176BFF]' : 'bg-white/95 text-[#101B35] border-slate-100'
                    }`}>
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Purchase Actions */}
        <div className="lg:col-span-5 space-y-5">
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest">
                DT Dynamic Aura Series
              </span>
              <span className="text-xs font-mono text-[#64748B] bg-white/80 px-2.5 py-0.5 rounded-full border border-slate-200 font-semibold">{product.modelNumber}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#101B35] leading-tight">
              {product.name}
            </h1>

            {/* Star Rating & Review Count */}
            <div className="flex items-center gap-3 text-xs pt-1">
              <div className="flex items-center text-[#D6AD55]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#101B35]">{product.rating || 5.0}</span>
              <span className="text-[#64748B]">• {product.reviewCount || 28} Verified Buyer Reviews</span>
            </div>
          </div>

          {/* Price & EMI Box */}
          <div className="p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.06)] space-y-3">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-black text-[#101B35]">
                ₹{product.sellingPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-[#64748B] line-through">
                M.R.P: ₹{product.mrp.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                {product.discountPercent}% OFF
              </span>
            </div>

            <span className="text-[11px] text-[#64748B] block">
              Inclusive of all taxes & standard 18% GST invoice.
            </span>
          </div>

          {/* PIN Code Delivery Availability Checker */}
          <div className="p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.06)] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#101B35]">
              <MapPin className="w-4 h-4 text-[#176BFF]" />
              <span>Check Delivery & Installation Date</span>
            </div>

            <form onSubmit={handleCheckPincode} className="flex">
              <input
                type="text"
                placeholder="Enter 6-digit PIN code (e.g. 400050)"
                maxLength={6}
                value={pincodeInput}
                onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                className="bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-4 py-2.5 rounded-l-full focus:outline-none focus:border-[#176BFF] w-full"
              />
              <button
                type="submit"
                disabled={pincodeLoading}
                className="btn-primary-blue px-5 py-2.5 font-bold text-xs uppercase tracking-wider rounded-r-full shrink-0"
              >
                {pincodeLoading ? 'Checking...' : 'Check'}
              </button>
            </form>

            {pincodeResult && (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Serviceable at PIN {pincodeResult.pincode}</span>
                </div>
                <p className="text-[11px] text-[#64748B]">
                  Estimated Delivery: <strong className="text-[#101B35]">{pincodeResult.estimatedDelivery}</strong>
                </p>
                <p className="text-[11px] text-[#176BFF]">
                  ✓ Complimentary Doorstep Delivery & 48-Hour Brand Demo/Installation.
                </p>
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="space-y-4">
            
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase text-[#64748B]">Quantity:</span>
              <div className="flex items-center border border-slate-200 rounded-full bg-white/90 shadow-xs">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 text-[#64748B] hover:text-[#176BFF]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-[#101B35]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 text-[#64748B] hover:text-[#176BFF]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Wishlist Quick Button */}
              <div className="flex items-center gap-2 ml-auto">
                <button
                  onClick={() => {
                    if (user?.role === 'admin') return;
                    toggleWishlist(product);
                  }}
                  className={`p-3 rounded-full border transition-all ${
                    isWishlisted ? 'bg-red-500/15 text-red-500 border-red-500/30 shadow-xs' : 'bg-white/80 border-white/95 text-[#64748B] hover:text-red-500 shadow-xs'
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Main Action CTAs */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`py-3.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 ${
                  isOutOfStock
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'btn-glass-secondary border border-[#176BFF]/30 text-[#176BFF] hover:bg-[#176BFF]/10'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
              </button>
              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className={`py-3.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 ${
                  isOutOfStock
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'btn-primary-blue shadow-[0_8px_24px_rgba(23,107,255,0.25)]'
                }`}
              >
                {isOutOfStock ? 'Currently Unavailable' : 'Buy Now'}
              </button>
            </div>

          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-[10px] text-[#64748B]">
            <div className="p-3 rounded-2xl bg-white/80 border border-white/90 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#176BFF] mx-auto mb-1" />
              <span className="font-semibold text-[#101B35] block">2-Yr Warranty</span>
              <span>Pan-India Onsite</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/80 border border-white/90 shadow-xs">
              <Truck className="w-4 h-4 text-[#176BFF] mx-auto mb-1" />
              <span className="font-semibold text-[#101B35] block">Free Delivery</span>
              <span>Insured Transit</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/80 border border-white/90 shadow-xs">
              <RotateCcw className="w-4 h-4 text-[#176BFF] mx-auto mb-1" />
              <span className="font-semibold text-[#101B35] block">7-Day Exchange</span>
              <span>Brand Replacement</span>
            </div>
          </div>

        </div>

      </div>

      {/* 3. Key Highlights 6-Tile Grid */}
      <div className="space-y-5">
        <h3 className="text-xl font-bold text-[#101B35]">Engineered Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {product.keyHighlights?.map((hl, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_8px_24px_rgba(23,107,255,0.04)] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#176BFF] shrink-0 mt-0.5" />
              <span className="text-xs text-[#101B35] leading-relaxed font-medium">{hl}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Complete Specifications Table */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-10 space-y-7 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Technical Architecture
          </span>
          <h3 className="text-2xl font-black text-[#101B35] mt-1">
            Complete Product Specifications
          </h3>
        </div>

        {/* Tab Headers */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-100 scrollbar-none">
          {specTabs.map((tab) => {
            const hasData = Boolean(product.specifications?.[tab.id]);
            if (!hasData) return null;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
                  active
                    ? 'btn-primary-blue shadow-md'
                    : 'bg-white/70 text-[#64748B] hover:text-[#101B35] border border-slate-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Table */}
        <div className="overflow-x-auto">
          {product.specifications?.[activeTab] ? (
            <table className="w-full text-left text-xs">
              <tbody className="divide-y divide-slate-100">
                {typeof product.specifications[activeTab] === 'object' &&
                  !Array.isArray(product.specifications[activeTab]) &&
                  Object.entries(product.specifications[activeTab]).map(([key, val]) => (
                    <tr key={key} className="hover:bg-[#F0F6FF]/40 transition-colors">
                      <td className="py-3.5 pr-6 font-bold text-[#64748B] w-1/3 sm:w-1/4">
                        {key}
                      </td>
                      <td className="py-3.5 text-[#101B35] font-semibold">
                        {val}
                      </td>
                    </tr>
                  ))}

                {Array.isArray(product.specifications[activeTab]?.['Package Contents']) &&
                  product.specifications[activeTab]['Package Contents'].map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#F0F6FF]/40 transition-colors">
                      <td className="py-3 pr-6 font-bold text-[#176BFF] w-16">
                        Item {idx + 1}
                      </td>
                      <td className="py-3 text-[#101B35] font-semibold">
                        {item}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          ) : (
            <p className="text-xs text-[#64748B] py-6">Specification details available upon request.</p>
          )}
        </div>
      </div>

      {/* 5. Related Products with Unique Images */}
      {related.length > 0 && (
        <div className="space-y-6 pt-6 border-t border-slate-200/60">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-[#101B35]">Explore Related {catInfo.label}</h3>
            <Link to={catInfo.path} className="text-xs font-bold text-[#176BFF] hover:underline">
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map(p => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* FULL-RESOLUTION LIGHTBOX MODAL (2000x2000 Inspection) */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101B35]/80 backdrop-blur-xl flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl p-6 shadow-2xl overflow-hidden space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-wider block">Ultra-HD Master Photography (2000×2000)</span>
                <h4 className="text-sm font-black text-[#101B35]">{product.name} ({product.modelNumber})</h4>
              </div>
              <button
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-full hover:bg-slate-100 text-[#64748B] hover:text-[#101B35] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-square max-h-[70vh] flex items-center justify-center bg-[#F8FAFF] rounded-2xl overflow-hidden p-4">
              <img
                src={currentImageUrl}
                alt={product.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-[#64748B] pt-1">
              <span>Authentic 1:1 Studio Product Asset</span>
              <span className="font-mono text-[#176BFF] font-semibold">{currentImageUrl}</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
