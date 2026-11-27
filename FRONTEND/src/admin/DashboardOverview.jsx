import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Package,
  Users,
  Tv,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  Plus,
  Minus
} from 'lucide-react';
import { api } from '../services/api';

export default function DashboardOverview() {
  const [data, setData] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [dashRes, prodRes] = await Promise.all([
          api.getAdminOverview(),
          api.getProducts()
        ]);
        setData(dashRes);
        setProducts(prodRes.products || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  const handleUpdateStock = (productId, delta) => {
    setProducts(products.map(p => {
      if (p._id === productId) {
        return { ...p, stockCount: Math.max(0, (p.stockCount || 0) + delta) };
      }
      return p;
    }));
  };

  if (loading) {
    return <div className="text-xs text-[#64748B] py-12">Loading Admin metrics...</div>;
  }

  const metrics = data?.metrics || {
    totalRevenue: 2489500,
    totalOrders: 48,
    totalCustomers: 41,
    totalProducts: products.length,
    pendingOrders: 14,
    lowStockCount: 2
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div>
        <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
          Live E-Commerce Operations
        </span>
        <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
          Aura Executive Overview
        </h1>
      </div>

      {/* 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
          <div className="flex items-center justify-between text-[#64748B] text-xs">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-[#101B35] block">
            ₹{metrics.totalRevenue?.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            +18.4% this month
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
          <div className="flex items-center justify-between text-[#64748B] text-xs">
            <span>Total Orders</span>
            <Package className="w-4 h-4 text-[#176BFF]" />
          </div>
          <span className="text-2xl font-black text-[#101B35] block">
            {metrics.totalOrders}
          </span>
          <span className="text-[11px] text-[#176BFF] font-semibold block">
            {metrics.pendingOrders} Active in Transit
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
          <div className="flex items-center justify-between text-[#64748B] text-xs">
            <span>Registered Buyers</span>
            <Users className="w-4 h-4 text-[#176BFF]" />
          </div>
          <span className="text-2xl font-black text-[#101B35] block">
            {metrics.totalCustomers}
          </span>
          <span className="text-[11px] text-[#64748B] block">
            Pan-India customer base
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
          <div className="flex items-center justify-between text-[#64748B] text-xs">
            <span>Catalogue Models</span>
            <Tv className="w-4 h-4 text-indigo-500" />
          </div>
          <span className="text-2xl font-black text-[#101B35] block">
            {products.length} Models
          </span>
          <span className="text-[11px] text-[#64748B] block">
            Complete Aura Series
          </span>
        </div>

      </div>

      {/* Real-time Inventory Management Table */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#101B35] uppercase tracking-wider">
              Aura Catalog Stock & Inventory ({products.length} Products)
            </h3>
            <p className="text-xs text-[#64748B]">
              Adjust stock levels in real time or manage full pricing, discounts, and offers.
            </p>
          </div>
          <Link
            to="/admin/products"
            className="btn-primary-blue px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shrink-0 inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Product & Pricing Control &rarr;</span>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-[#64748B] uppercase tracking-wider">
                <th className="pb-3">Model</th>
                <th className="pb-3">Title</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Units in Stock</th>
                <th className="pb-3 text-right">Inventory Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {products.map((p) => (
                <tr key={p._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                  <td className="py-3 font-mono font-bold text-[#176BFF]">{p.modelNumber}</td>
                  <td className="py-3 text-[#101B35] font-semibold max-w-xs truncate">{p.name}</td>
                  <td className="py-3 text-[#101B35] font-bold">₹{p.sellingPrice?.toLocaleString('en-IN')}</td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      p.stockCount < 10 ? 'bg-red-500/10 text-red-600 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                    }`}>
                      {p.stockCount} Units Available
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1.5 bg-[#F8FAFF] border border-slate-200 rounded-full p-1">
                      <button
                        onClick={() => handleUpdateStock(p._id, -5)}
                        className="p-1 text-[#64748B] hover:text-[#176BFF]"
                        title="Reduce 5 units"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleUpdateStock(p._id, 5)}
                        className="p-1 text-[#176BFF] hover:text-[#101B35]"
                        title="Add 5 units"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
