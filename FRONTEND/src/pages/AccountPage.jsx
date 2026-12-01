import React, { useState, useEffect } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  MapPin,
  ShieldCheck,
  LogOut,
  Heart,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function AccountPage() {
  const { user, logout, wishlist } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.getUserOrders()
      .then((res) => {
        if (res?.orders) setOrders(res.orders);
      })
      .catch(() => {});
  }, [user]);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
    { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
    { id: 'warranty', label: 'Warranty & Support', icon: ShieldCheck }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">

        {/* Customer Dashboard Sidebar */}
        <aside className="w-full lg:w-64 bg-white/90 backdrop-blur-2xl border border-white/95 rounded-3xl p-5 flex flex-col justify-between shrink-0 shadow-[0_10px_28px_rgba(23,107,255,0.06)] lg:sticky lg:top-6">
          <div className="space-y-6">
            {/* Customer Identity */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-11 h-11 rounded-2xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] font-black text-lg shrink-0">
                {user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                  {user.role === 'admin' ? 'Administrator' : 'Aura VIP Customer'}
                </span>
                <p className="text-sm font-black text-[#101B35] truncate">{user.name}</p>
                <p className="text-[11px] text-[#64748B] truncate">{user.email}</p>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <nav className="space-y-1.5">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all text-left ${
                      active
                        ? 'btn-primary-blue shadow-md'
                        : 'text-[#64748B] hover:text-[#101B35] hover:bg-[#F0F6FF]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions & Sign Out */}
          <div className="pt-5 mt-6 border-t border-slate-100 space-y-2">
            {user.role === 'admin' && (
              <Link
                to="/admin"
                className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl btn-primary-blue text-xs font-bold uppercase tracking-wider"
              >
                Open Admin Portal
              </Link>
            )}
            <Link
              to="/shop"
              className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs text-[#64748B] hover:text-[#176BFF] hover:bg-[#F0F6FF] transition-colors font-medium"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Browse Catalog</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs text-red-600 hover:bg-red-50 transition-colors font-semibold"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Customer Dashboard Content */}
        <div className="flex-1 w-full space-y-6">
          {/* Profile Header */}
          <div className="bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
            <div>
              <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                {user.role === 'admin' ? 'Administrator Account' : 'Aura VIP Customer Dashboard'}
              </span>
              <h1 className="text-2xl font-black text-[#101B35] mt-0.5">Welcome back, {user.name}</h1>
              <span className="text-xs text-[#64748B]">{user.email} • {user.phone || '+91 9820012345'}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="btn-glass-secondary inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-red-600 hover:bg-red-50 text-xs font-semibold self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Tab Content */}
          {(activeTab === 'overview' || activeTab === 'orders') && (
            <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
              <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
                <Package className="w-4 h-4 text-[#176BFF]" />
                <span>{activeTab === 'orders' ? `All Orders (${orders.length})` : 'Recent Orders & Deliveries'}</span>
              </h3>

              {orders.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F8FAFF] border border-slate-100 text-center space-y-3">
                  <p className="text-xs text-[#64748B]">You have not placed any orders yet.</p>
                  <Link
                    to="/shop"
                    className="btn-primary-blue inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold"
                  >
                    <span>Shop Aura Series</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord._id}
                      className="p-5 rounded-2xl bg-[#F8FAFF] border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={ord.items?.[0]?.image || '/images/televisions/dt-65qgt4k.webp'}
                          alt={ord.items?.[0]?.name || 'Aura Product'}
                          className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200"
                        />
                        <div>
                          <span className="text-[10px] font-bold text-[#176BFF] block font-mono">{ord.orderNumber}</span>
                          <h4 className="text-xs font-bold text-[#101B35]">
                            {ord.items?.[0]?.name || 'DT Aura Series Product'}
                          </h4>
                          <span className="text-[11px] text-emerald-600 font-semibold block">
                            Status: {ord.orderStatus}
                          </span>
                        </div>
                      </div>

                      <div className="text-right sm:shrink-0">
                        <span className="text-sm font-bold text-[#101B35] block">
                          ₹{(ord.pricing?.totalAmount || 0).toLocaleString('en-IN')}
                        </span>
                        <Link
                          to={`/track-order?ref=${ord.orderNumber}`}
                          className="text-xs text-[#176BFF] font-semibold hover:underline flex items-center gap-1 mt-1 justify-end"
                        >
                          <span>Track Transit</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {(activeTab === 'overview' || activeTab === 'addresses') && (
            <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
              <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#176BFF]" />
                <span>Primary Delivery Address</span>
              </h3>
              <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 text-xs text-[#64748B] space-y-1">
                <span className="text-[#101B35] font-bold block">{user.name}</span>
                <p>Penthouse 14B, Sky Heights, Bandra West</p>
                <p>Mumbai, Maharashtra – 400050</p>
                <p className="text-[#64748B]">Phone: {user.phone || '+91 9820012345'}</p>
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-4 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>Saved Wishlist ({wishlist.length})</span>
                </h3>
                <Link to="/wishlist" className="text-xs text-[#176BFF] font-bold hover:underline">
                  Open Full Wishlist &rarr;
                </Link>
              </div>
              {wishlist.length === 0 ? (
                <p className="text-xs text-[#64748B]">No saved items in your wishlist yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlist.map((item) => (
                    <Link
                      key={item._id}
                      to={`/product/${item.slug}`}
                      className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-100 flex items-center gap-3 hover:border-[#176BFF]/30 transition-all"
                    >
                      <img
                        src={item.images?.primary || item.images?.front}
                        alt={item.name}
                        className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#101B35] truncate">{item.name}</p>
                        <p className="text-xs font-bold text-[#176BFF]">₹{item.sellingPrice?.toLocaleString('en-IN')}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {(activeTab === 'overview' || activeTab === 'warranty') && (
            <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-3 shadow-[0_8px_24px_rgba(23,107,255,0.04)]">
              <h3 className="text-sm font-bold text-[#101B35] uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#176BFF]" />
                <span>Warranty Status</span>
              </h3>
              <p className="text-xs text-[#64748B]">
                Your DT Aura Series product comes with 2 Years Comprehensive On-Site Warranty.
              </p>
              <Link
                to="/warranty"
                className="text-xs text-[#176BFF] font-bold hover:underline block pt-1"
              >
                View Warranty Certificate &amp; Support Policy &rarr;
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
