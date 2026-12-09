import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Package,
  Users,
  Tv,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  MapPin,
  IndianRupee
} from 'lucide-react';
import { api } from '../services/api';
import { firebaseDb } from '../services/firebaseDb';

export default function DashboardOverview({ activeSection = 'overview' }) {
  const [data, setData] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderFilterTab, setOrderFilterTab] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const [dashRes, prodRes, ordRes, custRes] = await Promise.all([
        api.getAdminOverview(),
        api.getProducts(),
        api.getAdminOrders(),
        api.getAdminCustomers()
      ]);
      setData(dashRes);
      setProducts(prodRes.products || []);
      setOrders(ordRes.orders || []);
      setCustomers(custRes.customers || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    const unsubscribe = firebaseDb.subscribeToOrders((liveOrders) => {
      setOrders(liveOrders);
    });
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const handleUpdateStock = (productId, delta) => {
    setProducts(products.map(p => {
      if (p._id === productId) {
        return { ...p, stockCount: Math.max(0, (p.stockCount || 0) + delta) };
      }
      return p;
    }));
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      await loadDashboard();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return <div className="text-xs text-[#64748B] py-12">Loading Admin metrics...</div>;
  }

  // Strictly calculate Total Revenue ONLY from orders with completed payment and not cancelled
  const completedPaidOrders = orders.filter(
    o => o.payment?.status === 'completed' && o.orderStatus !== 'Cancelled'
  );
  const calculatedRevenue = completedPaidOrders.reduce(
    (sum, o) => sum + (o.pricing?.totalAmount || 0),
    0
  );
  const calculatedTotalOrders = orders.length;
  const calculatedPendingOrders = orders.filter(
    o => o.orderStatus !== 'Delivered' && o.orderStatus !== 'Cancelled'
  ).length;
  const calculatedCustomersCount = customers.length || data?.metrics?.totalCustomers || 0;

  const metrics = {
    totalRevenue: calculatedRevenue,
    completedPaidCount: completedPaidOrders.length,
    totalOrders: calculatedTotalOrders,
    totalCustomers: calculatedCustomersCount,
    totalProducts: products.length,
    pendingOrders: calculatedPendingOrders
  };

  // SECTION: TOTAL REVENUE
  if (activeSection === 'revenue') {
    const totalGst = completedPaidOrders.reduce((sum, o) => sum + (o.pricing?.gstAmount || 0), 0);
    return (
      <div className="space-y-8">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Financial Analytics (Completed &amp; Paid Orders Only)
          </span>
          <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Total Revenue
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
            <div className="flex items-center justify-between text-[#64748B] text-xs">
              <span>Verified Paid Revenue</span>
              <IndianRupee className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-2xl font-black text-[#101B35] block">
              ₹{metrics.totalRevenue.toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-emerald-600 font-semibold block">
              From {completedPaidOrders.length} completed &amp; paid {completedPaidOrders.length === 1 ? 'order' : 'orders'}
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
            <div className="flex items-center justify-between text-[#64748B] text-xs">
              <span>Embedded GST (18%)</span>
              <TrendingUp className="w-4 h-4 text-[#176BFF]" />
            </div>
            <span className="text-2xl font-black text-[#101B35] block">
              ₹{totalGst.toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] text-[#64748B] block">
              Included in paid invoice totals
            </span>
          </div>

          <div className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
            <div className="flex items-center justify-between text-[#64748B] text-xs">
              <span>Average Order Value</span>
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
            </div>
            <span className="text-2xl font-black text-[#101B35] block">
              ₹{completedPaidOrders.length > 0 ? Math.round(metrics.totalRevenue / completedPaidOrders.length).toLocaleString('en-IN') : 0}
            </span>
            <span className="text-[11px] text-[#64748B] block">
              Across paid transactions
            </span>
          </div>
        </div>

        <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
          <h3 className="text-base font-bold text-[#101B35] uppercase tracking-wider">
            Completed &amp; Paid Transactions ({completedPaidOrders.length})
          </h3>
          {completedPaidOrders.length === 0 ? (
            <p className="text-xs text-[#64748B] py-6">No completed paid orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[#64748B] uppercase tracking-wider">
                    <th className="pb-3">Order #</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Payment ID</th>
                    <th className="pb-3">Order Status</th>
                    <th className="pb-3 text-right">Amount Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {completedPaidOrders.map((ord) => (
                    <tr key={ord._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                      <td className="py-3 font-mono font-bold text-[#176BFF]">{ord.orderNumber}</td>
                      <td className="py-3 font-semibold text-[#101B35]">{ord.user?.name || 'Customer'}</td>
                      <td className="py-3 font-mono text-[#64748B]">{ord.payment?.razorpayPaymentId || 'Verified'}</td>
                      <td className="py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-700 border border-emerald-500/20">
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 text-right font-bold text-[#101B35]">
                        ₹{(ord.pricing?.totalAmount || 0).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // SECTION: CUSTOMER ORDERS
  if (activeSection === 'orders') {
    const filteredAdminOrders = orders.filter((ord) => {
      const st = (ord.orderStatus || 'Order Placed').toLowerCase();
      if (orderFilterTab === 'pending' && !['order placed', 'confirmed'].includes(st)) return false;
      if (orderFilterTab === 'transit' && !['shipped', 'out for delivery'].includes(st)) return false;
      if (orderFilterTab === 'delivered' && st !== 'delivered') return false;
      if (orderFilterTab === 'cancelled' && st !== 'cancelled') return false;

      if (orderSearch.trim()) {
        const q = orderSearch.toLowerCase().trim();
        const buyer = ord.customerInfo || ord.user || {};
        return (
          (ord.orderNumber || '').toLowerCase().includes(q) ||
          (buyer.name || '').toLowerCase().includes(q) ||
          (buyer.email || '').toLowerCase().includes(q) ||
          (buyer.phone || '').toLowerCase().includes(q)
        );
      }
      return true;
    });

    const orderTabs = [
      { id: 'all', label: 'All Orders', count: orders.length },
      { id: 'pending', label: 'Pending', count: orders.filter(o => ['order placed', 'confirmed'].includes((o.orderStatus || 'Order Placed').toLowerCase())).length },
      { id: 'transit', label: 'In Transit', count: orders.filter(o => ['shipped', 'out for delivery'].includes((o.orderStatus || '').toLowerCase())).length },
      { id: 'delivered', label: 'Completed', count: orders.filter(o => (o.orderStatus || '').toLowerCase() === 'delivered').length },
      { id: 'cancelled', label: 'Cancelled', count: orders.filter(o => (o.orderStatus || '').toLowerCase() === 'cancelled').length }
    ];

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
              Order Fulfillment &amp; Tracking
            </span>
            <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
              Customer Orders ({orders.length})
            </h1>
          </div>
          <input
            type="text"
            placeholder="Search Order #, Name, Phone..."
            value={orderSearch}
            onChange={(e) => setOrderSearch(e.target.value)}
            className="w-full sm:w-64 bg-white/90 border border-slate-200 text-xs text-[#101B35] px-4 py-2.5 rounded-full focus:outline-none focus:border-[#176BFF]"
          />
        </div>

        {/* Amazon / Flipkart Style Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {orderTabs.map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setOrderFilterTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                orderFilterTab === tab.id
                  ? 'bg-[#176BFF] text-white shadow-md'
                  : 'bg-white/85 text-[#475569] border border-slate-200 hover:border-[#176BFF]/40'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
          {filteredAdminOrders.length === 0 ? (
            <p className="text-xs text-[#64748B] py-8 text-center">No matching orders found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[#64748B] uppercase tracking-wider">
                    <th className="pb-3">Order #</th>
                    <th className="pb-3">Buyer</th>
                    <th className="pb-3">Items</th>
                    <th className="pb-3">Payment</th>
                    <th className="pb-3">Total</th>
                    <th className="pb-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAdminOrders.map((ord) => {
                    const buyer = ord.customerInfo || ord.user || {};
                    return (
                    <tr key={ord._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                      <td className="py-3.5 font-mono font-bold text-[#176BFF] whitespace-nowrap">{ord.orderNumber}</td>
                      <td className="py-3.5">
                        <span className="font-bold text-[#101B35] block">{buyer.name || 'Customer'}</span>
                        <span className="text-[11px] text-[#64748B]">{buyer.email || buyer.phone}</span>
                      </td>
                      <td className="py-3.5 max-w-xs">
                        <span className="text-[#101B35] font-medium block truncate">
                          {ord.items?.map(i => `${i.name} (x${i.quantity})`).join(', ') || 'Aura Product'}
                        </span>
                      </td>
                      <td className="py-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          ord.payment?.status === 'completed'
                            ? 'bg-emerald-500/10 text-emerald-700 border border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-700 border border-amber-500/20'
                        }`}>
                          {ord.payment?.status || 'pending'}
                        </span>
                      </td>
                      <td className="py-3.5 font-bold text-[#101B35] whitespace-nowrap">
                        ₹{(ord.pricing?.totalAmount || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="py-3.5 text-right">
                        <select
                          value={ord.orderStatus}
                          onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                          className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-xs font-semibold text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                        >
                          <option value="Order Placed">Order Placed</option>
                          <option value="Processing">Processing</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // SECTION: REGISTERED BUYERS
  if (activeSection === 'customers') {
    return (
      <div className="space-y-8">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Customer Directory
          </span>
          <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Registered Buyers ({customers.length})
          </h1>
        </div>

        <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
          {customers.length === 0 ? (
            <p className="text-xs text-[#64748B] py-8 text-center">No registered customers found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-[#64748B] uppercase tracking-wider">
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Contact</th>
                    <th className="pb-3">Location</th>
                    <th className="pb-3">Orders</th>
                    <th className="pb-3 text-right">Total Spent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {customers.map((cust) => {
                    const addr = cust.addresses?.[0];
                    return (
                      <tr key={cust._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                        <td className="py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#176BFF]/10 text-[#176BFF] font-bold flex items-center justify-center shrink-0">
                              {cust.name?.charAt(0)?.toUpperCase() || 'C'}
                            </div>
                            <span className="font-bold text-[#101B35]">{cust.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 space-y-0.5">
                          <span className="flex items-center gap-1 text-[#101B35]">
                            <Mail className="w-3 h-3 text-[#176BFF]" />
                            {cust.email}
                          </span>
                          {cust.phone && (
                            <span className="flex items-center gap-1 text-[#64748B]">
                              <Phone className="w-3 h-3 text-[#64748B]" />
                              {cust.phone}
                            </span>
                          )}
                        </td>
                        <td className="py-3.5 text-[#64748B]">
                          {addr ? (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#176BFF]" />
                              {addr.city}, {addr.state}
                            </span>
                          ) : (
                            'Pan-India'
                          )}
                        </td>
                        <td className="py-3.5 font-bold text-[#101B35]">{cust.orderCount || 0}</td>
                        <td className="py-3.5 text-right font-bold text-emerald-700">
                          ₹{(cust.totalSpent || 0).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // DEFAULT SECTION: OVERVIEW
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
        
        <Link to="/admin/revenue" className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all">
          <div className="flex items-center justify-between text-[#64748B] text-xs">
            <span>Total Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-[#101B35] block">
            ₹{metrics.totalRevenue.toLocaleString('en-IN')}
          </span>
          <span className="text-[11px] text-emerald-600 font-semibold block">
            {metrics.completedPaidCount} Completed &amp; Paid {metrics.completedPaidCount === 1 ? 'Order' : 'Orders'}
          </span>
        </Link>

        <Link to="/admin/orders" className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all">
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
        </Link>

        <Link to="/admin/customers" className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all">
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
        </Link>

        <Link to="/admin/products" className="p-6 rounded-3xl bg-white/85 backdrop-blur-xl border border-white/95 space-y-2 shadow-[0_10px_28px_rgba(23,107,255,0.06)] hover:shadow-[0_14px_34px_rgba(23,107,255,0.12)] transition-all">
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
        </Link>

      </div>

      {/* Real-time Inventory Management Table */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#101B35] uppercase tracking-wider">
              Aura Catalog Stock &amp; Inventory ({products.length} Products)
            </h3>
            <p className="text-xs text-[#64748B]">
              Adjust stock levels in real time or manage full pricing, discounts, and offers.
            </p>
          </div>
          <Link
            to="/admin/products"
            className="btn-primary-blue px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider shrink-0 inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Product &amp; Pricing Control &rarr;</span>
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
