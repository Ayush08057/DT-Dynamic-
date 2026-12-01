import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, User, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: ''
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, addToCart, setCartDrawerOpen } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const authNotice = location.state?.authNotice;
  const redirectTarget = location.state?.from;
  const pendingCartItem = location.state?.pendingCartItem;

  const completeCustomerAuth = (user, token) => {
    login(user, token);
    if (pendingCartItem?.product) {
      addToCart(pendingCartItem.product, pendingCartItem.quantity || 1);
      if (pendingCartItem.goToCheckout) {
        navigate('/checkout', { replace: true });
        return;
      }
      setCartDrawerOpen(true);
      navigate(redirectTarget || '/shop', { replace: true });
      return;
    }
    navigate(redirectTarget || '/account', { replace: true });
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (isRegister) {
        const res = await api.register(formData.name, formData.email, formData.password, formData.phone);
        completeCustomerAuth(res.user, res.token);
      } else {
        const res = await api.login(formData.email, formData.password);
        if (res.user?.role === 'admin') {
          login(res.user, res.token);
          navigate('/admin', { replace: true });
        } else {
          completeCustomerAuth(res.user, res.token);
        }
      }
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoAdmin = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.login('admin', '123456');
      login(res.user, res.token);
      navigate('/admin');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || 'Admin login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoCustomer = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await api.login('vikram@example.com', 'Customer@123');
      completeCustomerAuth(res.user, res.token);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || err.message || 'Customer login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-6">
      
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Aura Membership
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-[#101B35]">
          {isRegister ? 'Create Your Account' : 'Sign In to Your Account'}
        </h1>
        <p className="text-xs text-[#64748B]">
          Access your order history, saved addresses, and 2-year warranty records.
        </p>
      </div>

      <div className="bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_15px_35px_rgba(16,27,53,0.1)]">
        
        {authNotice && (
          <div className="p-3 rounded-2xl bg-[#EBF2FF] border border-[#176BFF]/25 text-xs font-semibold text-[#176BFF] text-center">
            {authNotice}
          </div>
        )}
        
        {/* Quick Demo Fill Pills */}
        <div className="p-3.5 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 text-[11px] text-[#64748B] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#176BFF] uppercase tracking-wider">Quick Demo Login:</span>
            <span className="text-[10px] font-mono text-[#475569]">Admin: admin / 123456</span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleQuickDemoCustomer}
              disabled={loading}
              className="flex-1 py-1.5 px-2 rounded-full bg-white hover:bg-[#F0F6FF] border border-slate-200 text-[#101B35] font-semibold transition-colors shadow-xs"
            >
              Demo Customer
            </button>
            <button
              type="button"
              onClick={handleQuickDemoAdmin}
              disabled={loading}
              className="flex-1 py-1.5 px-2 rounded-full bg-white hover:bg-[#F0F6FF] border border-slate-200 text-[#176BFF] font-semibold transition-colors shadow-xs"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#64748B]">Full Name (Letters Only)</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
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
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#64748B]">Email Address or Admin ID</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="email"
                required
                autoComplete="username"
                placeholder="Email address or Admin ID (Admin)"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
              />
            </div>
          </div>

          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#64748B]">Mobile Phone (10 Digits)</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  name="phone"
                  required
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit mobile number"
                  placeholder="9820012345"
                  value={formData.phone}
                  onChange={handleChange}
                  onPaste={handlePhonePaste}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#64748B]">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
              />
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
            className="btn-primary-blue w-full py-3.5 rounded-full font-bold text-xs uppercase tracking-wider shadow-[0_8px_24px_rgba(23,107,255,0.25)] flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : isRegister ? 'Register Account' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <button
            onClick={() => { setIsRegister(!isRegister); setErrorMsg(''); }}
            className="text-xs font-bold text-[#176BFF] hover:underline"
          >
            {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Register Now"}
          </button>
        </div>

      </div>

    </div>
  );
}
