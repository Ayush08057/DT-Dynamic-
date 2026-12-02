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
  Trash2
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
              <div>
                <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
                  Aura VIP Customer
                </span>
                <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
                  Customer Overview
                </h1>
              </div>

              {/* 3 KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-left p-6 rounded-3xl bg-white/92 backdrop-blur-xl border border-slate-200/80 space-y-2 shadow-[0_10px_28px_rgba(16,27,53,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all"
                >
                  <div className="flex items-center justify-between text-[#64748B] text-xs">
                    <span>My Orders</span>
                    <Package className="w-4 h-4 text-[#176BFF]" />
                  </div>
                  <span className="text-2xl font-black text-[#101B35] block">{orders.length}</span>
                  <span className="text-[11px] text-[#176BFF] font-semibold block">View order history &rarr;</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('favourites')}
                  className="text-left p-6 rounded-3xl bg-white/92 backdrop-blur-xl border border-slate-200/80 space-y-2 shadow-[0_10px_28px_rgba(16,27,53,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all"
                >
                  <div className="flex items-center justify-between text-[#64748B] text-xs">
                    <span>Favourites</span>
                    <Heart className="w-4 h-4 text-rose-500" />
                  </div>
                  <span className="text-2xl font-black text-[#101B35] block">{wishlist.length}</span>
                  <span className="text-[11px] text-[#64748B] block">Saved Aura products</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('cart')}
                  className="text-left p-6 rounded-3xl bg-white/92 backdrop-blur-xl border border-slate-200/80 space-y-2 shadow-[0_10px_28px_rgba(16,27,53,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all"
                >
                  <div className="flex items-center justify-between text-[#64748B] text-xs">
                    <span>Added Cart</span>
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-2xl font-black text-[#101B35] block">{cart.length}</span>
                  <span className="text-[11px] text-emerald-600 font-semibold block">
                    ₹{cartTotals.total.toLocaleString('en-IN')} in bag
                  </span>
                </button>
              </div>

              {/* Recent Orders */}
              <div className="bg-white/92 backdrop-blur-2xl border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(16,27,53,0.06)]">
                <h3 className="text-base font-bold text-[#101B35] uppercase tracking-wider">
                  Recent Orders &amp; Deliveries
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
