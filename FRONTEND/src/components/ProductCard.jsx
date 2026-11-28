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
  const { wishlist, toggleWishlist, compareList, addToCompare, removeFromCompare, addToCart, setCartDrawerOpen, setQuickViewProduct } = useStore();
  const navigate = useNavigate();

  const isWishlisted = wishlist.some(item => item._id === product._id);
  const isCompared = compareList.some(item => item._id === product._id);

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
    addToCart(product, 1);
    setCartDrawerOpen(true);
  };

  return (
    <div className="glass-card group relative rounded-[20px] overflow-hidden flex flex-col justify-between">
      
      {/* Top Media & Badges */}
      <div className="relative aspect-[16/10] bg-[#F8FAFF] overflow-hidden cursor-pointer flex items-center justify-center p-2.5" onClick={() => navigate(`/product/${product.slug}`)}>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider bg-white/90 text-[#176BFF] border border-[#176BFF]/25 shadow-xs backdrop-blur-md">
              {product.badge}
            </span>
          )}
          {product.discountPercent && (
            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-rose-500 text-white shadow-xs">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Top Right Quick Actions (Wishlist & Compare) */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {/* Compare Toggle */}
          <button
            onClick={handleCompareToggle}
            className={`w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
              isCompared
                ? 'bg-[#176BFF] text-white font-bold shadow-md'
                : 'bg-white/85 text-[#101B35] hover:text-[#176BFF] hover:bg-white shadow-xs border border-white'
            }`}
            title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>

          {/* Wishlist Toggle */}
          <button
            onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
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
            <span className="font-bold text-[#176BFF] tracking-wider uppercase">
              {product.category}
            </span>
            <span className="text-[#64748B] font-mono">
              {product.modelNumber}
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => navigate(`/product/${product.slug}`)}
            className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>

          {/* Spec Pills */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {product.screenSize && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                {product.screenSize}" Screen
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
            {product.type && !product.screenSize && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15 capitalize">
                {product.type.replace('-', ' ')}
              </span>
            )}
            {product.displayTech && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                {product.displayTech.split(' ')[0]}
              </span>
            )}
            {product.operatingSystem && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#176BFF]/10 text-[#176BFF]">
                {product.operatingSystem.split(' ')[0]}
              </span>
            )}
            {product.audioOutput && (
              <span className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[#F0F6FF] text-[#101B35] border border-[#176BFF]/15">
                {product.audioOutput.split(' ')[0]} Sound
              </span>
            )}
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
                ₹{product.sellingPrice.toLocaleString('en-IN')}
              </span>
              <span className="ml-2 text-xs text-[#64748B] line-through">
                ₹{product.mrp.toLocaleString('en-IN')}
              </span>
            </div>
            <span className="text-[11px] text-[#64748B]">
              EMI from ₹{product.emiStarting?.toLocaleString('en-IN')}/mo
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleAddToCart}
              className="btn-primary-blue py-2 px-3 rounded-full text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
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
