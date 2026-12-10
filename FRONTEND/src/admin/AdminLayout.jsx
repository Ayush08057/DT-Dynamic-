import React from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Tv,
  ShoppingBag,
  Tag,
  Users,
  Layers,
  LogOut,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function AdminLayout() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
        <ShieldAlert className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-[#101B35]">Administrator Access Required</h2>
        <p className="text-xs text-[#64748B]">
          Please sign in with administrator credentials (ID: admin, Password: 123456).
        </p>
        <Link
          to="/login"
          className="btn-primary-blue inline-block px-5 py-2.5 rounded-full font-bold text-xs uppercase"
        >
          Sign In as Admin
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const navLinks = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/revenue', label: 'Total Revenue', icon: Tag },
    { to: '/admin/orders', label: 'Customer Orders', icon: ShoppingBag },
    { to: '/admin/customers', label: 'Registered Buyers', icon: Users },
    { to: '/admin/categories', label: 'Categories', icon: Layers },
    { to: '/admin/products', label: 'Product Inventory & Pricing', icon: Tv },
    { to: '/admin/hero-slides', label: 'Hero Section Slides', icon: LayoutDashboard }
  ];

  return (
    <div className="min-h-screen bg-[#F3F7FF] flex flex-col lg:flex-row text-[#101B35]">
      
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-64 bg-white/90 backdrop-blur-2xl border-b lg:border-b-0 lg:border-r border-slate-200/80 p-6 flex flex-col justify-between shrink-0 shadow-sm lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto z-30">
        <div className="space-y-8">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#176BFF] to-[#8BC5FF] flex items-center justify-center font-bold text-white text-xs shadow-md">
              DT
            </div>
            <div>
              <span className="text-sm font-black text-[#101B35] uppercase tracking-wider block">
                DT Admin
              </span>
              <span className="text-[10px] text-[#176BFF] font-semibold tracking-widest uppercase block">
                Aura Portal
              </span>
            </div>
          </Link>

          {/* Links */}
          <nav className="space-y-1.5">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    active
                      ? 'btn-primary-blue shadow-md'
                      : 'text-[#64748B] hover:text-[#101B35] hover:bg-[#F0F6FF]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 border-t border-slate-100 space-y-2 mt-8 lg:mt-0">
          <Link
            to="/"
            target="_blank"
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
        <Outlet />
      </main>

    </div>
  );
}
