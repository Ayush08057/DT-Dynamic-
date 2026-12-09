import React, { useState, useEffect } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Heart,
  ShoppingBag,
  User,
  LogOut,
  ExternalLink,
  ArrowRight,
  Mail,
  Phone,
  ShieldCheck,
  Trash2,
  Search,
  Bell,
  ShoppingCart,
  Headphones,
  Zap,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function AccountPage() {
  const { user, logout, wishlist, toggleWishlist, cart, removeFromCart, addToCart, setCartDrawerOpen, getCartTotals } = useStore();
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

  const handleCancelOrder = async (orderId, orderNumber) => {
    if (!window.confirm(`Cancel order ${orderNumber}?`)) return;
    await api.updateOrderStatus(orderId, 'Cancelled');
    setOrders(prev => prev.map(o => (o._id === orderId ? { ...o, orderStatus: 'Cancelled' } : o)));
  };

  const cartTotals = getCartTotals();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'favourites', label: 'Favourites', icon: Heart },
    { id: 'cart', label: 'Added Cart', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-[#DCE4F2] flex flex-col lg:flex-row text-[#101B35]">
      
      {/* Customer Sidebar (Matches Admin Sidebar Layout) */}
      <aside className="w-full lg:w-64 bg-white/90 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-slate-200/80 p-6 flex flex-col justify-between shrink-0 shadow-sm lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto z-30">
        <div className="space-y-8">
          
          {/* Customer Identity */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#176BFF] to-[#8BC5FF] flex items-center justify-center font-bold text-white text-xs shadow-md shrink-0">
              {user.name?.charAt(0)?.toUpperCase() || 'C'}
            </div>
            <div className="min-w-0">
              <span className="text-sm font-black text-[#101B35] uppercase tracking-wider block truncate">
                {user.name}
              </span>
              <span className="text-[10px] text-[#176BFF] font-semibold tracking-widest uppercase block">
                {user.role === 'admin' ? 'Administrator' : 'Customer Portal'}
              </span>
            </div>
          </Link>

          {/* Sidebar Navigation */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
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

        {/* Bottom Actions (Single Sign Out Button) */}
        <div className="pt-6 border-t border-slate-100 space-y-2 mt-8 lg:mt-0">
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className="w-full flex items-center justify-center px-3.5 py-2 rounded-xl btn-primary-blue text-xs font-bold uppercase tracking-wider"
            >
              Open Admin Portal
            </Link>
          )}
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-[#64748B] hover:text-[#101B35] hover:bg-[#F0F6FF] transition-colors"
          >
            <span>Live Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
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

      {/* Main Content Area */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        <div className="space-y-8">

          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              {/* Top Header Row */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#176BFF] uppercase tracking-[0.2em]">
                      Aura VIP Customer
                    </span>
                    <span className="h-[1px] w-12 bg-gradient-to-r from-[#F59E0B] to-transparent" />
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-black text-[#101B35] tracking-tight mt-1">
                    Customer <span className="text-[#176BFF]">Overview</span>
                  </h1>
                  <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                    Your shopping journey, made smarter and easier.
                  </p>
                </div>

                {/* Search, Bell & Avatar */}
                <div className="flex items-center gap-3">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search orders, products..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                          navigate(`/shop?search=${encodeURIComponent(e.currentTarget.value.trim())}`);
                        }
                      }}
                      className="w-full bg-white/85 backdrop-blur-md border border-white rounded-full pl-10 pr-4 py-2 text-xs text-[#101B35] placeholder:text-[#64748B] shadow-xs focus:outline-none focus:ring-2 focus:ring-[#176BFF]/30"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="relative w-9 h-9 rounded-full bg-white/90 border border-white shadow-xs flex items-center justify-center text-[#101B35] hover:text-[#176BFF] transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    {orders.length > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                        {orders.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('profile')}
                    className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#176BFF] to-[#60A5FA] text-white font-bold text-xs flex items-center justify-center shadow-md ring-2 ring-white"
                    aria-label="Profile"
                  >
                    {user.name?.charAt(0)?.toUpperCase() || 'C'}
                  </button>
                </div>
              </div>

              {/* 3 Animated Glassmorphism KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="group text-left p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-white/95 to-[#EBF2FF]/90 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(23,107,255,0.1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(23,107,255,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#176BFF] to-[#3B82F6] text-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform">
                      <Package className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-[#475569] block">My Orders</span>
                      <span className="text-3xl font-black text-[#101B35] block">{orders.length}</span>
                      <span className="text-[11px] text-[#176BFF] font-semibold inline-flex items-center gap-1">
                        View order history <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('favourites')}
                  className="group text-left p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-white/95 to-[#F3E8FF]/80 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(139,92,246,0.1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(139,92,246,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#9333EA] to-[#C084FC] text-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-[#475569] block">Favourites</span>
                      <span className="text-3xl font-black text-[#101B35] block">{wishlist.length}</span>
                      <span className="text-[11px] text-[#7E22CE] font-semibold inline-flex items-center gap-1">
                        Saved Aura products <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('cart')}
                  className="group text-left p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-white/95 to-[#ECFDF5]/85 backdrop-blur-xl border border-white shadow-[0_12px_32px_rgba(16,185,129,0.1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,185,129,0.18)] transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#059669] to-[#34D399] text-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-[#475569] block">Added Cart</span>
                      <span className="text-3xl font-black text-[#101B35] block">{cart.length}</span>
                      <span className="text-[11px] text-[#059669] font-semibold inline-flex items-center gap-1">
                        Go to cart (₹{cartTotals.total.toLocaleString('en-IN')}) <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              {/* Recent Orders & Deliveries */}
              <div className="bg-white/90 backdrop-blur-2xl border border-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_16px_40px_rgba(16,27,53,0.08)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-1 h-5 rounded-full bg-[#F59E0B]" />
                    <h3 className="text-sm sm:text-base font-black text-[#101B35] uppercase tracking-wider">
                      Recent Orders &amp; Deliveries
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-bold text-[#176BFF] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View All Orders</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {orders.length === 0 ? (
                  <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#F4F8FF] via-white to-[#EEF4FF] border border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 text-center sm:text-left">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#DBEAFE] to-[#EFF6FF] border border-white shadow-inner flex items-center justify-center shrink-0">
                      <ShoppingCart className="w-11 h-11 text-[#176BFF]" />
                    </div>
                    <div className="space-y-3 max-w-sm">
                      <h4 className="text-base sm:text-lg font-black text-[#101B35]">
                        You haven&apos;t placed any orders yet!
                      </h4>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        Explore our premium range of electronics and start shopping today.
                      </p>
                      <Link
                        to="/shop"
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#176BFF] to-[#2F80FF] text-white text-xs font-bold shadow-[0_10px_24px_rgba(23,107,255,0.35)] hover:scale-105 transition-transform"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Shop Aura Series</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.slice(0, 3).map((ord) => (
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
                          {['order placed', 'confirmed'].includes((ord.orderStatus || 'Order Placed').toLowerCase()) && (
                            <button
                              type="button"
                              onClick={() => handleCancelOrder(ord._id, ord.orderNumber)}
                              className="text-[11px] text-rose-600 font-semibold hover:underline mt-1 block ml-auto"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* MY ORDERS */}
          {activeTab === 'orders' && (
            <>
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
                  Order History &amp; Tracking
                </span>
                <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
                  My Orders ({orders.length})
                </h1>
              </div>

              <div className="bg-white/92 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(16,27,53,0.06)]">
                {orders.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#F8FAFF] border border-slate-100 text-center space-y-3">
                    <p className="text-xs text-[#64748B]">You have not placed any orders yet.</p>
                    <Link
                      to="/shop"
                      className="btn-primary-blue inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold"
                    >
                      <span>Explore Products</span>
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
                          {['order placed', 'confirmed'].includes((ord.orderStatus || 'Order Placed').toLowerCase()) && (
                            <button
                              type="button"
                              onClick={() => handleCancelOrder(ord._id, ord.orderNumber)}
                              className="text-[11px] text-rose-600 font-semibold hover:underline mt-1 block ml-auto"
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* FAVOURITES */}
          {activeTab === 'favourites' && (
            <>
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
                  Saved Products
                </span>
                <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
                  Favourites ({wishlist.length})
                </h1>
              </div>

              <div className="bg-white/92 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-[0_15px_35px_rgba(16,27,53,0.06)]">
                {wishlist.length === 0 ? (
                  <p className="text-xs text-[#64748B] py-6 text-center">No favourite items saved yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {wishlist.map((item) => (
                      <div
                        key={item._id}
                        className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 flex flex-col justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.images?.primary || item.images?.front}
                            alt={item.name}
                            className="w-16 h-16 object-contain rounded-xl bg-white p-1 border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <Link to={`/product/${item.slug}`} className="text-xs font-bold text-[#101B35] hover:text-[#176BFF] line-clamp-2">
                              {item.name}
                            </Link>
                            <p className="text-xs font-black text-[#176BFF] mt-1">
                              ₹{item.sellingPrice?.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200/60">
                          <button
                            type="button"
                            onClick={() => {
                              addToCart(item, 1);
                              setCartDrawerOpen(true);
                            }}
                            className="flex-1 btn-primary-blue py-2 rounded-full text-[11px] font-bold"
                          >
                            Add to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(item)}
                            className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-red-500"
                            title="Remove"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* ADDED CART */}
          {activeTab === 'cart' && (
            <>
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
                  Shopping Bag
                </span>
                <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
                  Added Cart ({cart.length})
                </h1>
              </div>

              <div className="bg-white/92 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_15px_35px_rgba(16,27,53,0.06)]">
                {cart.length === 0 ? (
                  <div className="p-6 text-center space-y-3">
                    <p className="text-xs text-[#64748B]">Your shopping bag is currently empty.</p>
                    <Link
                      to="/shop"
                      className="btn-primary-blue inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold"
                    >
                      <span>Browse Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div
                          key={item._id}
                          className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.images?.primary || item.images?.front}
                              alt={item.name}
                              className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200 shrink-0"
                            />
                            <div className="min-w-0">
                              <Link to={`/product/${item.slug}`} className="text-xs font-bold text-[#101B35] hover:text-[#176BFF] truncate block">
                                {item.name}
                              </Link>
                              <span className="text-[11px] text-[#64748B]">
                                Qty: {item.quantity} × ₹{item.sellingPrice?.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-sm font-black text-[#101B35]">
                              ₹{((item.sellingPrice || 0) * item.quantity).toLocaleString('en-IN')}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item._id)}
                              className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-red-500"
                              title="Remove from Cart"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-[#64748B] block">Estimated Total</span>
                        <span className="text-2xl font-black text-[#101B35]">
                          ₹{cartTotals.total.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <Link
                        to="/checkout"
                        className="btn-primary-blue px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2"
                      >
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          {/* PROFILE */}
          {activeTab === 'profile' && (
            <>
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
                  Account Details
                </span>
                <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
                  My Profile
                </h1>
              </div>

              <div className="bg-white/92 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_15px_35px_rgba(16,27,53,0.06)] max-w-2xl">
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <div className="w-14 h-14 rounded-2xl bg-[#176BFF]/10 border border-[#176BFF]/20 flex items-center justify-center text-[#176BFF] font-black text-xl">
                    {user.name?.charAt(0)?.toUpperCase() || 'C'}
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-[#101B35]">{user.name}</h2>
                    <span className="text-xs font-bold text-[#176BFF] uppercase tracking-wider">
                      {user.role === 'admin' ? 'Administrator' : 'Aura VIP Customer'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 space-y-1">
                    <span className="text-[#64748B] font-semibold flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#176BFF]" />
                      Email Address
                    </span>
                    <p className="font-bold text-[#101B35]">{user.email}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 space-y-1">
                    <span className="text-[#64748B] font-semibold flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#176BFF]" />
                      Mobile Number
                    </span>
                    <p className="font-bold text-[#101B35]">{user.phone || '+91 9820012345'}</p>
                  </div>

                  <div className="sm:col-span-2 p-4 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 space-y-1">
                    <span className="text-[#64748B] font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Warranty &amp; Membership
                    </span>
                    <p className="font-bold text-[#101B35]">2-Year Comprehensive Pan-India On-Site Warranty</p>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </main>
    </div>
  );
}
