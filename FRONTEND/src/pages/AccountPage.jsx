import React from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { User, Package, MapPin, ShieldCheck, LogOut, Tv, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function AccountPage() {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      {/* Profile Header */}
      <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] font-black text-xl shadow-xs">
            {user.name?.charAt(0) || 'U'}
          </div>
          <div>
            <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
              {user.role === 'admin' ? 'Administrator' : 'Aura VIP Customer'}
            </span>
            <h1 className="text-2xl font-black text-[#101B35]">{user.name}</h1>
            <span className="text-xs text-[#64748B]">{user.email} • {user.phone || '+91 9820012345'}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className="btn-primary-blue px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
            >
              Open Admin Portal
            </Link>
          )}
          <button
            onClick={handleLogout}
            className="btn-glass-secondary flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[#64748B] hover:text-red-500 text-xs font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Order History */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
              <Package className="w-4 h-4 text-[#176BFF]" />
              <span>Recent Orders & Deliveries</span>
            </h3>

            <div className="p-5 rounded-2xl bg-[#F8FAFF] border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=150&q=80"
                  alt="DT 65QGT4K"
                  className="w-14 h-14 object-cover rounded-xl bg-white p-1 border border-slate-200"
                />
                <div>
                  <span className="text-[10px] font-bold text-[#176BFF] block font-mono">DT-AURA-98214</span>
                  <h4 className="text-xs font-bold text-[#101B35]">DT 65-inch Flagship 4K UHD Google QLED TV</h4>
                  <span className="text-[11px] text-emerald-600 font-semibold block">Status: Dispatched via BlueDart</span>
                </div>
              </div>

              <div className="text-right sm:shrink-0">
                <span className="text-sm font-bold text-[#101B35] block">₹52,490</span>
                <Link
                  to="/track-order?ref=DT-AURA-98214"
                  className="text-xs text-[#176BFF] font-semibold hover:underline flex items-center gap-1 mt-1 justify-end"
                >
                  <span>Track Transit</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Addresses & Quick Links */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#176BFF]" />
              <span>Primary Delivery Address</span>
            </h3>

            <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 text-xs text-[#64748B] space-y-1">
              <span className="text-[#101B35] font-bold block">{user.name}</span>
              <p>Penthouse 14B, Sky Heights, Bandra West</p>
              <p>Mumbai, Maharashtra – 400050</p>
              <p className="text-[#64748B]">Phone: +91 9820012345</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-3 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
            <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#176BFF]" />
              <span>Warranty Status</span>
            </h3>
            <p className="text-xs text-[#64748B]">
              Your DT Aura Series television comes with 2 Years Comprehensive On-Site Warranty.
            </p>
            <Link
              to="/warranty"
              className="text-xs text-[#176BFF] font-bold hover:underline block pt-1"
            >
              View Warranty Certificate & Support Policy &rarr;
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}
