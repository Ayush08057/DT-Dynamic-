import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, Package, Truck, ShieldCheck, Download, ArrowRight, Tv } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function OrderConfirmationPage() {
  const { id } = useParams();

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#176BFF', '#8BC5FF', '#D6AD55', '#22C55E']
      });
    } catch (e) {}
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-8 text-center">
      
      {/* Success Badge */}
      <div className="w-20 h-20 rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-600 shadow-[0_8px_24px_rgba(34,197,94,0.2)] animate-in zoom-in duration-300">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Payment Confirmed via Razorpay
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#101B35]">
          Thank You for Choosing DT Aura
        </h1>
        <p className="text-sm text-[#64748B]">
          Your order has been verified and registered into our luxury delivery schedule.
        </p>
      </div>

      {/* Order Details Card */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 text-left space-y-6 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2">
          <div>
            <span className="text-[11px] text-[#64748B] uppercase tracking-wider block">Order Reference</span>
            <span className="text-lg font-bold text-[#101B35] font-mono">{id || 'DT-AURA-84721'}</span>
          </div>
          <div>
            <span className="text-[11px] text-[#64748B] uppercase tracking-wider block">Estimated Delivery</span>
            <span className="text-sm font-bold text-emerald-600">4–6 Business Days (White-Glove)</span>
          </div>
        </div>

        {/* 3 Steps Next */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 space-y-2">
            <Package className="w-5 h-5 text-[#176BFF]" />
            <h4 className="text-xs font-bold text-[#101B35] uppercase">1. Quality Inspection</h4>
            <p className="text-[11px] text-[#64748B]">Panel calibration and Aura luxury security sealing.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 space-y-2">
            <Truck className="w-5 h-5 text-[#176BFF]" />
            <h4 className="text-xs font-bold text-[#101B35] uppercase">2. Insured Transit</h4>
            <p className="text-[11px] text-[#64748B]">Specialized fragile-electronics dispatch via BlueDart Express.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 space-y-2">
            <ShieldCheck className="w-5 h-5 text-[#176BFF]" />
            <h4 className="text-xs font-bold text-[#101B35] uppercase">3. Free Wall Installation</h4>
            <p className="text-[11px] text-[#64748B]">Doorstep engineer arrival within 48 hours of delivery.</p>
          </div>
        </div>

        {/* Invoice Download */}
        <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 flex items-center justify-between">
          <div className="text-xs">
            <span className="text-[#101B35] font-semibold block">Official GST Tax Invoice (18%)</span>
            <span className="text-[#64748B] text-[11px]">Includes 2-Year Home Service Warranty Certificate</span>
          </div>
          <button
            onClick={() => alert(`Downloading GST Invoice for Order ${id}...`)}
            className="btn-glass-secondary flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#176BFF]"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Invoice</span>
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <Link
          to={`/track-order?ref=${id}`}
          className="btn-primary-blue w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <span>Track Order Live</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/"
          className="btn-glass-secondary w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-xs text-[#101B35]"
        >
          Return to Homepage
        </Link>
      </div>

    </div>
  );
}
