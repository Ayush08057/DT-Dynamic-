import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Scale,
  Star,
  Eye,
  ShoppingBag
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function ProductCard({ product }) {
  const { user, wishlist, toggleWishlist, compareList, addToCompare, removeFromCompare, addToCart, setCartDrawerOpen, setQuickViewProduct } = useStore();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some(item => item._id === product._id);
  const isCompared = compareList.some(item => item._id === product._id);
  const isOutOfStock = product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0);

  const handleCompareToggle = (e) => {
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(product._id);
    } else {
      addToCompare(product);
    }
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    if (user?.role === 'admin') return;
    if (!user) {
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in to add this item to your bag.',
          pendingCartItem: { product, quantity: 1 }
        }
      });
      return;
    }
    addToCart(product, 1);
    setCartDrawerOpen(true);
  };

  return (
    <div className="glass-card group relative rounded-[20px] overflow-hidden flex flex-col justify-between">
      
      {/* Top Media & Badges */}
      <div className="relative aspect-[16/10] bg-gradient-to-b from-[#EDF2FA] to-[#E1E9F6] border-b border-slate-200/80 overflow-hidden cursor-pointer flex items-center justify-center p-3" onClick={() => navigate(`/product/${product.slug}`)}>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {isOutOfStock && (
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-slate-800 text-white shadow-sm">
              Out of Stock
            </span>
          )}
          {!isOutOfStock && product.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-[#101B35] text-white shadow-sm">
              {product.badge}
            </span>
          )}
          {product.discountPercent && (
            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-rose-600 text-white shadow-sm">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Top Right Quick Actions (Wishlist) */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {/* Wishlist Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (user?.role === 'admin') return;
              toggleWishlist(product);
            }}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
              isWishlisted
                ? 'bg-rose-50 text-rose-500 border border-rose-200 shadow-xs'
                : 'bg-white/85 text-[#101B35] hover:text-rose-500 hover:bg-white shadow-xs border border-white'
            }`}
            title="Wishlist"
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Product Image */}
        <img
          src={product.images?.primary || product.images?.front}
          alt={product.name}
          className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Quick View Button Hover Overlay */}
        <div className="absolute inset-0 bg-[#101B35]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={(e) => { e.stopPropagation(); setQuickViewProduct(product); }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-[#176BFF] text-xs font-bold backdrop-blur-md border border-white shadow-lg hover:scale-105 transition-transform"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick Specs</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        
        <div className="space-y-2">
          {/* Category & Model Number */}
          <div className="flex items-center justify-between text-[11px]">
            <span className="px-2 py-0.5 rounded-md font-extrabold text-[#176BFF] bg-[#EBF2FF] tracking-wider uppercase text-[10px]">
              {product.category}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#334155] font-mono font-semibold text-[10px]">
              {product.modelNumber}
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => navigate(`/product/${product.slug}`)}
            className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {(() => {
              const modelKey = (product.modelNumber || '').toUpperCase().replace(/\s+/g, '');
              const auraTitles = {
                DT32512: 'DT 32-inch HD Ready Android 14 Smart TV',
                DT43512: 'DT 43-inch Full HD Android 14 Smart TV',
                DT43GTVQFHD: 'DT 43-inch 4K UHD QLED Google TV',
                DT43WB4K: 'DT 43-inch 4K UHD QLED WebOS TV',
                DT55QGT4K: 'DT 55-inch 4K UHD QLED Google TV',
                DT65QGT4K: 'DT 65-inch Flagship 4K UHD QLED Google TV',
              };
              return auraTitles[modelKey] || product.name;
            })()}
          </h3>

          {/* Spec Pills */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {(() => {
              const modelKey = (product.modelNumber || '').toUpperCase().replace(/\s+/g, '');
              const nameUpper = (product.name || '').toUpperCase();
              const auraSpecs = {
                DT32512: { screen: '32"', tech: 'HD Ready', os: 'Android 14', audio: '16W Sound' },
                DT43512: { screen: '43"', tech: 'FHD', os: 'Android 14', audio: '24W Sound' },
                DT43GTVQFHD: { screen: '43"', tech: '4K QLED', os: 'Google TV', audio: 'Dolby Audio' },
                DT43WB4K: { screen: '43"', tech: '4K QLED', os: 'WebOS', audio: '20W Sound' },
                DT55QGT4K: { screen: '55"', tech: '4K QLED', os: 'Google TV', audio: '20W Dolby' },
                DT65QGT4K: { screen: '65"', tech: 'UHD QLED', os: 'Google TV', audio: '20W Dolby' },
              };
              const matched = auraSpecs[modelKey];
              const isStaleDefault =
                String(product.screenSize) === '55' &&
                (product.displayTech || '').startsWith('Quantum') &&
                (product.operatingSystem || '').startsWith('Google') &&
                (product.audioOutput || '').startsWith('60W');

              const inferredSize =
                matched?.screen ||
                (product.screenSize && !isStaleDefault
                  ? `${product.screenSize}"`
                  : nameUpper.match(/\b(32|43|50|55|65|75)\s*(?:INCH|"|'')/)?.[1]
                  ? `${nameUpper.match(/\b(32|43|50|55|65|75)\s*(?:INCH|"|'')/)[1]}"`
                  : product.screenSize
                  ? `${product.screenSize}"`
                  : null);

              const displayTech = matched?.tech || (product.displayTech ? product.displayTech.split(' ')[0] : null);
              const osLabel = matched?.os || (product.operatingSystem ? product.operatingSystem.split(' ')[0] : null);
              const audioLabel = matched?.audio || (product.audioOutput ? `${product.audioOutput.split(' ')[0]} Sound` : null);

              return (
                <>
                  {inferredSize && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                      {inferredSize} Screen
                    </span>
                  )}
                  {product.capacity && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                      {product.capacity} {product.category === 'Washing' ? 'KG' : product.category === 'Refrigerator' ? 'L' : product.category === 'AC' ? 'Ton' : ''}
                    </span>
                  )}
                  {product.star && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      {product.star}-Star
                    </span>
                  )}
                  {product.type && !inferredSize && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15 capitalize">
                      {product.type.replace('-', ' ')}
                    </span>
                  )}
                  {displayTech && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                      {displayTech}
                    </span>
                  )}
                  {osLabel && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#176BFF]/10 text-[#176BFF]">
                      {osLabel}
                    </span>
                  )}
                  {audioLabel && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                      {audioLabel}
                    </span>
                  )}
                </>
              );
            })()}
          </div>

          {/* Star Rating & Review count */}
          <div className="flex items-center gap-1.5 pt-0.5 text-xs">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-[#101B35] text-xs">{product.rating}</span>
            <span className="text-[#64748B] text-[11px]">({product.reviewCount} reviews)</span>
          </div>
        </div>

        {/* Pricing & CTA Section */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-lg font-black text-[#101B35]">
                ₹{(Number(product.sellingPrice) || 0).toLocaleString('en-IN')}
              </span>
              <span className="ml-2 text-xs text-[#64748B] line-through">
                ₹{(Number(product.mrp) || 0).toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`py-2 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 ${
                isOutOfStock
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'btn-primary-blue'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
            </button>
            <Link
              to={`/product/${product.slug}`}
              className="btn-glass-secondary py-2 px-3 rounded-full font-semibold text-xs text-center flex items-center justify-center"
            >
              Details &rarr;
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
