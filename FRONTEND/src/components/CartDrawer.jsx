import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartDrawerOpen,
    setCartDrawerOpen,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    getCartTotals
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const navigate = useNavigate();
  const totals = getCartTotals();

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponLoading(true);
    setCouponError('');
    try {
      const res = await api.verifyCoupon(couponInput, totals.subtotal);
      applyCoupon(res);
      setCouponInput('');
    } catch (err) {
      setCouponError(err.message || 'Failed to apply coupon');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleProceedToCheckout = () => {
    setCartDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#101B35]/30 backdrop-blur-sm transition-opacity"
        onClick={() => setCartDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white/95 backdrop-blur-3xl border-l border-white/90 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#176BFF]/10 flex items-center justify-center text-[#176BFF]">
                <ShoppingBag className="w-4.5 h-4.5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#101B35] tracking-wide">
                  Your Shopping Bag ({cart.length})
                </h2>
                {totals.totalUnits > cart.length && (
                  <span className="text-[11px] text-[#64748B] font-medium block">
                    {cart.length} {cart.length === 1 ? 'product' : 'products'} • {totals.totalUnits} total units
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => setCartDrawerOpen(false)}
              className="text-[#64748B] hover:text-[#101B35] p-2 rounded-full hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Complimentary Delivery Qualification Bar */}
          <div className="bg-[#F0F6FF] px-6 py-2.5 border-b border-[#176BFF]/10 flex items-center gap-2 text-xs text-[#176BFF]">
            <ShieldCheck className="w-4 h-4 text-[#176BFF] shrink-0" />
            <span className="font-medium">Free White-Glove Installation & Insured Delivery</span>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F3F7FF] flex items-center justify-center mx-auto text-[#8BC5FF]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-[#64748B] text-sm">Your shopping bag is empty.</p>
                <button
                  onClick={() => { setCartDrawerOpen(false); navigate('/shop'); }}
                  className="btn-primary-blue inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
                >
                  Explore Aura Products
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-xs hover:border-[#176BFF]/30 transition-colors"
                >
                  <img
                    src={item.images?.primary || item.images?.front}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded-xl bg-[#F8FAFF] p-1 shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                        {item.modelNumber}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-[#101B35] line-clamp-1">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-black text-[#101B35]">
                          ₹{(Number(item.sellingPrice) || 0).toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-[#64748B] line-through">
                          ₹{(Number(item.mrp) || 0).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Stepper & Remove */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-slate-200 rounded-full bg-[#F8FAFF]">
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="p-1.5 text-[#64748B] hover:text-[#101B35]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#101B35]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="p-1.5 text-[#64748B] hover:text-[#101B35]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-[#64748B] hover:text-rose-500 p-1.5 transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Totals */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-[#F8FAFF] space-y-4">
              
              {/* Coupon Form */}
              {appliedCoupon ? (
                <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{appliedCoupon.code}</strong> applied (-₹{appliedCoupon.discount.toLocaleString('en-IN')})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-[#64748B] hover:text-rose-500 underline text-[11px]">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-1.5">
                  <div className="flex">
                    <div className="relative flex-1">
                      <Tag className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Coupon (e.g. AURA10)"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        className="w-full bg-white border border-slate-200 text-[#101B35] text-xs pl-9 pr-3 py-2.5 rounded-l-full focus:outline-none focus:border-[#176BFF]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={couponLoading}
                      className="btn-primary-blue text-xs font-bold px-5 py-2.5 rounded-r-full transition-colors"
                    >
                      {couponLoading ? 'Checking...' : 'Apply'}
                    </button>
                  </div>
                  {couponError && <p className="text-[11px] text-rose-500">{couponError}</p>}
                </form>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-[#64748B]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-[#101B35] font-semibold">₹{totals.subtotal.toLocaleString('en-IN')}</span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>-₹{totals.discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping & Demo</span>
                  <span className="text-[#176BFF] font-bold uppercase">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span>GST Breakdown (18% Included)</span>
                  <span>₹{totals.gstAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-base font-black text-[#101B35] pt-2 border-t border-slate-200">
                  <span>Final Payable</span>
                  <span className="text-[#176BFF]">₹{totals.total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleProceedToCheckout}
                className="btn-primary-blue w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
