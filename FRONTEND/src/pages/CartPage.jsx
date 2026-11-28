import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, Check } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, appliedCoupon, applyCoupon, removeCoupon, getCartTotals } = useStore();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const totals = getCartTotals();

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setLoading(true);
    setCouponError('');
    try {
      const res = await api.verifyCoupon(couponInput, totals.subtotal);
      applyCoupon(res);
      setCouponInput('');
    } catch (err) {
      setCouponError(err.message || 'Invalid coupon');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-white/85 border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.08)] flex items-center justify-center mx-auto text-[#176BFF]">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-[#101B35]">Your Shopping Bag is Empty</h2>
        <p className="text-sm text-[#64748B] max-w-md mx-auto">
          Explore our premier 4K QLED and Google TV models with nationwide insured delivery.
        </p>
        <Link
          to="/shop"
          className="btn-primary-blue inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
        >
          <span>Shop Aura Series</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Review Order
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight mt-1">
          Shopping Bag ({cart.length} {cart.length === 1 ? 'Product' : 'Products'}{totals.totalUnits > cart.length ? ` • ${totals.totalUnits} Units` : ''})
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_8px_24px_rgba(23,107,255,0.04)]"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.images?.primary || item.images?.front}
                  alt={item.name}
                  className="w-20 h-20 object-contain rounded-2xl bg-[#F8FAFF] p-2 border border-slate-100"
                />
                <div>
                  <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                    {item.modelNumber}
                  </span>
                  <h3 className="text-sm font-bold text-[#101B35] max-w-sm">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm font-black text-[#101B35]">
                      ₹{item.sellingPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#64748B] line-through">
                      ₹{item.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-5">
                <div className="flex items-center border border-slate-200 rounded-full bg-white/90 shadow-xs">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="p-2 text-[#64748B] hover:text-[#176BFF]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-[#101B35]">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="p-2 text-[#64748B] hover:text-[#176BFF]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-[#64748B] hover:text-red-500 p-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white/85 backdrop-blur-xl border border-white/95 rounded-3xl p-6 space-y-4 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider">
              Order Summary
            </h3>

            {/* Coupon */}
            {appliedCoupon ? (
              <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Coupon {appliedCoupon.code} applied (-₹{appliedCoupon.discount.toLocaleString('en-IN')})</span>
                </div>
                <button onClick={removeCoupon} className="text-[#64748B] hover:text-red-500 underline text-xs">
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex">
                <input
                  type="text"
                  placeholder="Coupon code (e.g. AURA10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-l-full focus:outline-none focus:border-[#176BFF]"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary-blue text-xs font-bold px-4 py-2.5 rounded-r-full shrink-0"
                >
                  {loading ? '...' : 'Apply'}
                </button>
              </form>
            )}

            {/* Calculations */}
            <div className="space-y-2 text-xs text-[#64748B] pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#101B35] font-semibold">₹{totals.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Savings & Discounts</span>
                  <span>-₹{totals.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Doorstep Insured Delivery</span>
                <span className="text-emerald-600 font-bold uppercase">FREE</span>
              </div>
              <div className="flex justify-between">
                <span>Standard Wall Installation</span>
                <span className="text-emerald-600 font-bold uppercase">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18% Included)</span>
                <span>₹{totals.gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#101B35] pt-3 border-t border-slate-100">
                <span>Final Payable</span>
                <span className="text-[#176BFF]">₹{totals.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary-blue w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-[0_8px_24px_rgba(23,107,255,0.25)] flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
