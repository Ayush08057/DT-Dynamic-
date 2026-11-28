import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Package, CheckCircle2, Clock, Truck, ShieldCheck, MapPin } from 'lucide-react';
import { api } from '../services/api';

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const [orderQuery, setOrderQuery] = useState(searchParams.get('ref') || 'DT-AURA-98214');
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchTracking = async (query) => {
    if (!query) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.trackOrder(query);
      if (res && res.order) {
        setOrderData(res.order);
      } else {
        setOrderData(null);
        setErrorMsg("Order not found with the provided details. Please check your reference number.");
      }
    } catch (err) {
      setOrderData(null);
      setErrorMsg(err.message || "Order not found with the provided details. Please check your reference number.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orderQuery) {
      fetchTracking(orderQuery);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTracking(orderQuery);
  };

  const stepsList = [
    { title: 'Order Placed', desc: 'Order details verified & recorded' },
    { title: 'Payment Confirmed', desc: 'Razorpay payment verified' },
    { title: 'Processing', desc: 'Panel calibrated & Aura luxury sealed' },
    { title: 'Dispatched', desc: 'In transit with BlueDart Express' },
    { title: 'Out for Delivery', desc: 'Arriving at local hub' },
    { title: 'Delivered', desc: 'Delivered & ready for installation' }
  ];

  const currentStatusIndex = stepsList.findIndex(
    s => s.title.toLowerCase() === (orderData?.orderStatus || 'dispatched').toLowerCase()
  );
  const activeIdx = currentStatusIndex !== -1 ? currentStatusIndex : 3;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      {/* Header */}
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-8 rounded-3xl text-center space-y-3 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Pan-India Logistics Tracker
        </span>
        <h1 className="text-3xl font-black text-[#101B35]">
          Track Your Aura Television Order
        </h1>
        <p className="text-xs text-[#64748B] max-w-md mx-auto">
          Enter your Order Reference Number (e.g. DT-AURA-98214) or contact phone to view real-time transit status.
        </p>

        {/* Search Input */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto flex pt-2">
          <input
            type="text"
            placeholder="Enter Order Number"
            value={orderQuery}
            onChange={(e) => setOrderQuery(e.target.value)}
            className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs px-4 py-3 rounded-l-full focus:outline-none focus:border-[#176BFF] font-mono"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn-primary-blue font-bold text-xs uppercase tracking-wider px-6 rounded-r-full flex items-center justify-center gap-1.5 shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Track</span>
          </button>
        </form>
      </div>

      {loading && (
        <div className="text-center py-12 text-xs text-[#64748B]">Fetching order updates...</div>
      )}

      {errorMsg && (
        <div className="text-center py-6 text-xs text-red-600 bg-red-500/10 rounded-2xl border border-red-500/20 font-medium">
          {errorMsg}
        </div>
      )}

      {orderData && (
        <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-10 space-y-8 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
          
          {/* Tracking Meta */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4">
            <div>
              <span className="text-[11px] text-[#64748B] uppercase tracking-wider block">Order Reference</span>
              <span className="text-xl font-bold text-[#101B35] font-mono">{orderData.orderNumber}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#64748B] uppercase tracking-wider block">Logistics Partner</span>
              <span className="text-sm font-bold text-[#176BFF]">
                BlueDart Express (AWB: {orderData.trackingNumber || 'BD98273641IN'})
              </span>
            </div>
          </div>

          {/* 6-Stage Visual Stepper */}
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider">
              Transit Progress
            </h3>

            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute top-5 left-4 right-4 h-0.5 bg-slate-200 hidden md:block" />

              <div className="grid grid-cols-1 md:grid-cols-6 gap-6 relative z-10">
                {stepsList.map((step, idx) => {
                  const isDone = idx <= activeIdx;
                  const isCurrent = idx === activeIdx;

                  return (
                    <div key={idx} className="flex md:flex-col items-center md:text-center gap-4 md:gap-2">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 transition-all ${
                          isDone
                            ? 'bg-[#176BFF] border-[#176BFF] text-white font-bold shadow-[0_4px_14px_rgba(23,107,255,0.3)]'
                            : 'bg-white border-slate-200 text-[#64748B]'
                        }`}
                      >
                        {isDone ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                      </div>
                      <div>
                        <span className={`text-xs font-bold block ${isCurrent ? 'text-[#176BFF]' : isDone ? 'text-[#101B35]' : 'text-[#64748B]'}`}>
                          {step.title}
                        </span>
                        <span className="text-[10px] text-[#64748B] hidden md:block mt-0.5">
                          {step.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Destination & Installation Info */}
          <div className="p-5 rounded-2xl bg-[#F8FAFF] border border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <span className="text-[#64748B] uppercase font-bold text-[10px] block">Delivery Address:</span>
              <p className="text-[#101B35] font-semibold">
                {orderData.shippingAddress?.street}, {orderData.shippingAddress?.city}, {orderData.shippingAddress?.state} – {orderData.shippingAddress?.pincode}
              </p>
            </div>
            <div className="space-y-1">
              <span className="text-[#64748B] uppercase font-bold text-[10px] block">Installation Support:</span>
              <p className="text-[#176BFF] font-semibold">
                Complimentary Wall Mount & Demo booked. Technician contact assigned upon delivery.
              </p>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
