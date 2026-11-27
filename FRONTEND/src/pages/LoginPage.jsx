import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

  const { login } = useStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      if (isRegister) {
        const res = await api.register(formData.name, formData.email, formData.password, formData.phone);
        login(res.user, res.token);
      } else {
        const res = await api.login(formData.email, formData.password);
        login(res.user, res.token);
      }
      navigate('/account');
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoAdmin = async () => {
    setLoading(true);
    const res = await api.login('admin@dtelectronics.in', 'Admin@123');
    login(res.user, res.token);
    navigate('/admin');
  };

  const handleQuickDemoCustomer = async () => {
    setLoading(true);
    const res = await api.login('vikram@example.com', 'Customer@123');
    login(res.user, res.token);
    navigate('/account');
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

      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        
        {/* Quick Demo Fill Pills */}
        <div className="p-3.5 rounded-2xl bg-[#F8FAFF] border border-slate-100 text-[11px] text-[#64748B] space-y-2">
          <span className="font-bold text-[#176BFF] block uppercase tracking-wider">Quick Demo Login:</span>
          <div className="flex gap-2">
            <button
              onClick={handleQuickDemoCustomer}
              className="flex-1 py-1.5 px-2 rounded-full bg-white hover:bg-[#F0F6FF] border border-slate-200 text-[#101B35] font-semibold transition-colors shadow-xs"
            >
              Demo Customer
            </button>
            <button
              onClick={handleQuickDemoAdmin}
              className="flex-1 py-1.5 px-2 rounded-full bg-white hover:bg-[#F0F6FF] border border-slate-200 text-[#176BFF] font-semibold transition-colors shadow-xs"
            >
              Demo Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#64748B]">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Vikram Malhotra"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#64748B]">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                name="email"
                required
                placeholder="vikram@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#F8FAFF] border border-slate-200 text-[#101B35] text-xs pl-10 pr-3.5 py-2.5 rounded-xl focus:outline-none focus:border-[#176BFF]"
              />
            </div>
          </div>

          {isRegister && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#64748B]">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="9820012345"
                  value={formData.phone}
                  onChange={handleChange}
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
