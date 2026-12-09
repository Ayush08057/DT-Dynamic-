import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';
import { firebaseDb } from '../services/firebaseDb';

export default function CheckoutPage() {
  const { cart, appliedCoupon, getCartTotals, clearCart, user } = useStore();
  const navigate = useNavigate();
  const totals = getCartTotals();

  // Customer & Shipping Form
  const [formData, setFormData] = useState({
    name: user?.name || 'Vikram Malhotra',
    email: user?.email || 'vikram@example.com',
    phone: user?.phone || '9820012345',
    street: user?.addresses?.[0]?.street || 'Penthouse 14B, Sky Heights, Bandra West',
    city: user?.addresses?.[0]?.city || 'Mumbai',
    state: user?.addresses?.[0]?.state || 'Maharashtra',
    pincode: user?.addresses?.[0]?.pincode || '400050'
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  const SERVICEABLE_CITIES = [
    'sangli', 'kolhapur', 'satara', 'solapur', 'ratnagiri', 'sindhudurg',
    'belgaum', 'belagavi', 'bagalkot', 'bijapur', 'vijayapura'
  ];

  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === 'phone') {
      // strictly digits only, max 10 digits
      value = value.replace(/\D/g, '').slice(0, 10);
    } else if (name === 'name') {
      // strictly letters and spaces only, no numbers or special symbols
      value = value.replace(/[^a-zA-Z\s]/g, '');
    }
    setFormData({ ...formData, [name]: value });
  };

  const handlePhonePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
    const digits = pasted.replace(/\D/g, '').slice(0, 10);
    setFormData(prev => ({ ...prev, phone: digits }));
  };

  const handleNamePaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData || window.clipboardData)?.getData('text') || '';
    const letters = pasted.replace(/[^a-zA-Z\s]/g, '');
    setFormData(prev => ({ ...prev, name: letters }));
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    const normalizedCity = (formData.city || '').trim().toLowerCase();
    const normalizedState = (formData.state || '').trim().toLowerCase();
    const mhCities = ['sangli', 'kolhapur', 'satara', 'solapur', 'ratnagiri', 'sindhudurg'];
    const kaCities = ['belgaum', 'belagavi', 'bagalkot', 'bijapur', 'vijayapura'];
    const isServiceable =
      (normalizedState === 'maharashtra' && mhCities.some(c => normalizedCity.includes(c))) ||
      (normalizedState === 'karnataka' && kaCities.some(c => normalizedCity.includes(c)));
    if (!isServiceable) {
      setErrorMsg('Free delivery and installation are available only in selected service areas: Maharashtra (Sangli, Kolhapur, Satara, Solapur, Ratnagiri, Sindhudurg) and Karnataka (Belgaum/Belagavi, Bagalkot, Bijapur/Vijayapura).');
      setLoading(false);
      return;
    }

    try {
      const orderPayload = {
        items: cart.map(i => ({ productId: i._id, name: i.name, modelNumber: i.modelNumber, price: i.sellingPrice, quantity: i.quantity })),
        couponCode: appliedCoupon?.code,
        customerInfo: { name: formData.name, email: formData.email, phone: formData.phone, userId: user?.id },
        shippingAddress: { street: formData.street, city: formData.city, state: formData.state, pincode: formData.pincode },
        totalAmount: totals.total
      };

      if (paymentMethod === 'cod') {
        const codOrderNumber = `DT-AURA-${Math.floor(10000 + Math.random() * 90000)}`;
        await firebaseDb.saveOrder({
          orderNumber: codOrderNumber,
          items: orderPayload.items,
          customerInfo: orderPayload.customerInfo,
          shippingAddress: orderPayload.shippingAddress,
          pricing: {
            subtotal: totals.subtotal,
            discount: totals.discount,
            gstAmount: totals.gstAmount,
            totalAmount: totals.total
          },
          paymentMethod: 'Cash on Delivery',
          payment: { method: 'cod', status: 'pending' },
          orderStatus: 'Order Placed',
          status: 'Confirmed (COD)'
        }).catch(() => {});

        clearCart();
        navigate(`/order-confirmation/${codOrderNumber}`);
        return;
      }

      // 1. Create order on backend

      const orderData = await api.createPaymentOrder(orderPayload);

      const resolvedOrderId = orderData?.order_id || orderData?.razorpayOrderId;
      if (!resolvedOrderId || resolvedOrderId.startsWith('order_mock_')) {
        setErrorMsg('Payment server is not reachable. Please ensure the backend server is running on port 5005 and try again.');
        setLoading(false);
        return;
      }

      // 2. Prepare Razorpay options
      const options = {
        key: orderData.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "DT Dynamic Televisions",
        description: `Aura Series Order – ${cart[0].modelNumber}`,
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=200&q=80",
        order_id: orderData.order_id || orderData.razorpayOrderId,
        handler: async function (response) {
          try {
            const verifyRes = await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id || orderData.razorpayOrderId,
              razorpay_payment_id: response.razorpay_payment_id || `pay_${Date.now()}`,
              razorpay_signature: response.razorpay_signature || 'mock_signature_success',
              orderDetails: {
                ...orderPayload,
                pricing: {
                  subtotal: totals.subtotal,
                  discount: totals.discount,
                  gstAmount: totals.gstAmount,
                  totalAmount: totals.total
                }
              }
            });

            // Sync order to Cloud Firestore database
            firebaseDb.saveOrder({
              orderNumber: verifyRes.order.orderNumber,
              items: orderPayload.items,
              customerInfo: orderPayload.customerInfo,
              shippingAddress: orderPayload.shippingAddress,
              pricing: {
                subtotal: totals.subtotal,
                discount: totals.discount,
                gstAmount: totals.gstAmount,
                totalAmount: totals.total
              },
              paymentId: response.razorpay_payment_id || `pay_${Date.now()}`,
              status: 'Confirmed'
            }).catch(() => {});

            clearCart();
            navigate(`/order-confirmation/${verifyRes.order.orderNumber}`);
          } catch (err) {
            setErrorMsg("Payment verification failed. Please contact DT Support.");
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: "#176BFF"
        },
        modal: {
          ondismiss: function () {
            setErrorMsg("Payment cancelled. You can retry whenever you're ready.");
            setLoading(false);
          }
        }
      };

      // 3. Open Razorpay Checkout Modal
      if (window.Razorpay) {
        try {
          const rzp = new window.Razorpay(options);
          rzp.on('payment.failed', function (resp) {
            setErrorMsg(resp?.error?.description || "Payment failed. Please try again.");
            setLoading(false);
          });
          rzp.open();
        } catch (e) {
          setErrorMsg("Unable to open Razorpay checkout. Please try again.");
          setLoading(false);
        }
      } else {
        setErrorMsg("Razorpay Checkout SDK failed to load. Please refresh the page and try again.");
        setLoading(false);
      }

    } catch (err) {
      setErrorMsg(err.message || 'Error initializing transaction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      {/* Header */}
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl flex items-center justify-between shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Express Secure Checkout
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Shipping & Payment
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-500/10 px-3.5 py-1.5 rounded-full border border-emerald-500/20 font-semibold">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      <form onSubmit={handlePayment} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form: Customer & Shipping Address */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Customer Contact */}
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_8px_24px_rgba(23,107,255,0.04)] space-y-4">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
              <span>1. Your Details</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#64748B]">Full Name (Letters Only)</label>
                <input
                  type="text"
                  name="name"
                  required
                  pattern="[A-Za-z\s]+"
                  title="Full name should only contain letters"
                  placeholder="Vikram Malhotra"
                  value={formData.name}
                  onChange={handleChange}
                  onPaste={handleNamePaste}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#64748B]">Mobile Phone (10 Digits Only)</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit mobile phone number"
                  placeholder="9820012345"
                  value={formData.phone}
                  onChange={handleChange}
                  onPaste={handlePhonePaste}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-semibold text-[#64748B]">Email Address (for GST invoice & tracking)</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_8px_24px_rgba(23,107,255,0.04)] space-y-4">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
              <span>2. Delivery Address (Free Delivery)</span>
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#64748B]">Street / Apartment / Landmark</label>
                <input
                  type="text"
                  name="street"
                  required
                  value={formData.street}
                  onChange={handleChange}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#64748B]">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#64748B]">State</label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#64748B]">PIN Code</label>
                  <input
                    type="text"
                    name="pincode"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_8px_24px_rgba(23,107,255,0.04)] space-y-4">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider">
              3. Payment Method
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('razorpay')}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  paymentMethod === 'razorpay'
                    ? 'border-[#176BFF] bg-[#EBF2FF]/60 shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFF] hover:border-slate-300'
                }`}
              >
                <span className="text-xs font-bold text-[#101B35] block">Online Payment (Razorpay)</span>
                <span className="text-[11px] text-[#64748B] block mt-0.5">UPI, Cards, Net Banking</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3.5 rounded-2xl border text-left transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-[#176BFF] bg-[#EBF2FF]/60 shadow-xs'
                    : 'border-slate-200 bg-[#F8FAFF] hover:border-slate-300'
                }`}
              >
                <span className="text-xs font-bold text-[#101B35] block">Cash on Delivery (COD)</span>
                <span className="text-[11px] text-[#64748B] block mt-0.5">Pay when your TV arrives</span>
              </button>
            </div>
            <p className="text-[11px] text-[#475569] bg-[#F8FAFF] p-3 rounded-xl border border-slate-200/80">
              <strong className="text-[#101B35]">Free Delivery &amp; Installation – Selected Service Areas:</strong>{' '}
              Maharashtra (Sangli, Kolhapur, Satara, Solapur, Ratnagiri, Sindhudurg) &amp; Karnataka (Belgaum/Belagavi, Bagalkot, Bijapur/Vijayapura).
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['UPI', 'Google Pay', 'PhonePe', 'Visa', 'Mastercard', 'HDFC/ICICI EMI'].map(m => (
                <span key={m} className="px-3 py-1 rounded-full bg-[#F8FAFF] text-xs font-semibold text-[#101B35] border border-slate-200">
                  {m}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.06)] space-y-4 sticky top-28">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider">
              Order Summary
            </h3>

            {/* Cart Items Preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 scrollbar-none">
              {cart.map(item => (
                <div key={item._id} className="flex items-center gap-3 text-xs">
                  <img src={item.images?.primary} alt={item.name} className="w-12 h-12 object-contain rounded-xl bg-[#F8FAFF] p-1 border border-slate-100" />
                  <div className="flex-1 truncate">
                    <span className="text-[#101B35] font-semibold truncate block">{item.name}</span>
                    <span className="text-[#64748B]">Qty: {item.quantity} • {item.screenSize}"</span>
                  </div>
                  <span className="text-[#101B35] font-bold">
                    ₹{(item.sellingPrice * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 text-xs text-[#64748B] pt-4 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#101B35] font-semibold">₹{totals.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount Applied ({appliedCoupon?.code})</span>
                  <span>-₹{totals.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery & Demo Installation</span>
                <span className="text-emerald-600 font-bold uppercase">COMPLIMENTARY</span>
              </div>
              <div className="flex justify-between">
                <span>GST Breakdown (18% Included)</span>
                <span>₹{totals.gstAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#101B35] pt-2 border-t border-slate-100">
                <span>Total Amount</span>
                <span className="text-[#176BFF]">₹{totals.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-600 bg-red-500/10 p-3 rounded-2xl border border-red-500/20 font-medium">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary-blue w-full py-4 rounded-full font-bold text-xs uppercase tracking-wider shadow-[0_8px_24px_rgba(23,107,255,0.25)] flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>{loading ? 'Opening Payment...' : `Proceed to Pay ₹${totals.total.toLocaleString('en-IN')}`}</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-[#64748B] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Includes 2-Year Home Service & 100% Genuine DT Aura Panel Guarantee</span>
            </div>
          </div>
        </div>

      </form>

    </div>
  );
}
