import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function WishlistPage() {
  const { user, wishlist, toggleWishlist, addToCart, setCartDrawerOpen } = useStore();
  const navigate = useNavigate();

  const handleMoveToCart = (product) => {
    if (!user) {
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in to move this item to your bag.',
          pendingCartItem: { product, quantity: 1 }
        }
      });
      return;
    }
    addToCart(product, 1);
    toggleWishlist(product);
    setCartDrawerOpen(true);
  };

  if (wishlist.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-white/85 border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.08)] flex items-center justify-center mx-auto text-[#176BFF]">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-[#101B35]">Your Wishlist is Empty</h2>
        <p className="text-sm text-[#64748B] max-w-md mx-auto">
          Save your favourite Aura Series televisions while you compare screen sizes and specifications.
        </p>
        <Link
          to="/shop"
          className="btn-primary-blue inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
        >
          <span>Explore Televisions</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      <div className="flex items-center justify-between bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Saved Products
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight mt-1">
            My Wishlist ({wishlist.length} Items)
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((product) => (
          <div
            key={product._id}
            className="bg-white/85 backdrop-blur-xl border border-white/95 rounded-3xl p-5 flex flex-col justify-between space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.1)] hover:-translate-y-1 transition-all"
          >
            <div className="space-y-3">
              <div className="relative aspect-[16/10] bg-[#F8FAFF] rounded-2xl overflow-hidden p-3 flex items-center justify-center border border-slate-100">
                <img
                  src={product.images?.primary || product.images?.front}
                  alt={product.name}
                  className="max-h-full object-contain"
                />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 border border-slate-200 text-[#64748B] hover:text-red-500 shadow-xs transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-wider">
                  {product.modelNumber}
                </span>
                <h3 className="text-sm font-bold text-[#101B35] line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-base font-bold text-[#101B35]">
                    ₹{product.sellingPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-[#64748B] line-through">
                    ₹{product.mrp.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleMoveToCart(product)}
              className="btn-primary-blue w-full py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Move to Bag</span>
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
