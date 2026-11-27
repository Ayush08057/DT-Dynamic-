import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Check,
  X,
  Sparkles,
  Tag,
  DollarSign,
  TrendingDown,
  Layers,
  Image as ImageIcon,
  Save,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form State for Add / Edit
  const [formData, setFormData] = useState({
    name: '',
    category: 'TV',
    modelNumber: '',
    mrp: '',
    sellingPrice: '',
    discountPercent: '',
    badge: 'Special Offer',
    stockCount: 50,
    heroHighlight: '',
    image: '/images/dt-65qgt4k-front.jpg',
    // Category specifics
    screenSize: 55,
    capacity: 7.5,
    type: 'fully-automatic',
    star: 5,
    operatingSystem: 'Google TV 5.0 (Android 14)',
    audioOutput: '60W Dolby Atmos'
  });

  const loadProducts = async () => {
    setLoading(true);
    const res = await api.getProducts();
    setProducts(res.products || []);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Preset image library choices
  const presetImages = [
    { label: '65" Flagship QLED TV', path: '/images/dt-65qgt4k-front.jpg' },
    { label: '55" Google QLED TV', path: '/images/dt-55qgt4k.jpg' },
    { label: '50" Google QLED TV', path: '/images/dt-50qgt4k.jpg' },
    { label: '43" WebOS TV', path: '/images/dt-43wb4k.jpg' },
    { label: '32" Smart LED TV', path: '/images/dt-32512.jpg' },
    { label: '24" Compact LED TV', path: '/images/dt-24512.jpg' },
    { label: 'Front-Load Washing Machine', path: '/images/carousel-washing-machine.jpg' },
    { label: 'Top-Load Washing Machine', path: '/images/wm-fully-automatic.jpg' },
    { label: 'Semi-Automatic Washing Machine', path: '/images/wm-semi-automatic.jpg' },
    { label: 'Convertible Refrigerator', path: '/images/carousel-refrigerator.jpg' },
    { label: 'Single-Door Refrigerator', path: '/images/rf-single-door.jpg' },
    { label: 'Mini Bar Refrigerator', path: '/images/rf-compact-minibar.jpg' },
    { label: '5-Star Dual Inverter AC', path: '/images/carousel-ac.jpg' },
    { label: '3-Star Inverter AC', path: '/images/ac-inverter.jpg' },
    { label: '240W Dolby Soundbar', path: '/images/carousel-soundbar.jpg' },
    { label: 'RGB Party Speaker', path: '/images/audio-party-speaker.jpg' },
    { label: 'Hi-Fi Tower Speakers', path: '/images/audio-tower-speaker.jpg' }
  ];

  // Auto-calculate discount percentage whenever MRP or Selling Price changes
  const handlePriceChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    const mrpNum = Number(field === 'mrp' ? value : updated.mrp);
    const sellNum = Number(field === 'sellingPrice' ? value : updated.sellingPrice);

    if (mrpNum > 0 && sellNum > 0 && mrpNum >= sellNum) {
      updated.discountPercent = Math.round(((mrpNum - sellNum) / mrpNum) * 100);
    }
    setFormData(updated);
  };

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      category: 'TV',
      modelNumber: 'DT ' + Math.floor(1000 + Math.random() * 9000),
      mrp: 49990,
      sellingPrice: 32990,
      discountPercent: 34,
      badge: 'Inaugural Offer',
      stockCount: 40,
      heroHighlight: 'Luxury Engineering with Smart Inverter Intelligence & 2-Year Pan-India Home Service Warranty',
      image: '/images/dt-65qgt4k-front.jpg',
      screenSize: 55,
      capacity: 7.5,
      type: 'fully-automatic',
      star: 5,
      operatingSystem: 'Google TV 5.0 (Android 14)',
      audioOutput: '60W Dolby Atmos'
    });
    setShowAddModal(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      modelNumber: product.modelNumber,
      mrp: product.mrp,
      sellingPrice: product.sellingPrice,
      discountPercent: product.discountPercent || Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100),
      badge: product.badge || 'Special Offer',
      stockCount: product.stockCount || 25,
      heroHighlight: product.heroHighlight || '',
      image: product.images?.primary || '/images/dt-65qgt4k-front.jpg',
      screenSize: product.screenSize || 55,
      capacity: product.capacity || 7.5,
      type: product.type || 'fully-automatic',
      star: product.star || 5,
      operatingSystem: product.operatingSystem || 'Google TV 5.0',
      audioOutput: product.audioOutput || '60W Dolby Atmos'
    });
  };

  const handleSaveAdd = async (e) => {
    e.preventDefault();
    const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProduct = {
      name: formData.name,
      slug: slug || `dt-product-${Date.now()}`,
      modelNumber: formData.modelNumber,
      series: 'Aura Series 2026',
      category: formData.category,
      mrp: Number(formData.mrp),
      sellingPrice: Number(formData.sellingPrice),
      discountPercent: Number(formData.discountPercent),
      badge: formData.badge,
      stockCount: Number(formData.stockCount),
      heroHighlight: formData.heroHighlight,
      images: {
        primary: formData.image,
        front: formData.image,
        lifestyle: formData.image,
        side: formData.image,
        back: formData.image
      },
      screenSize: formData.category === 'TV' ? Number(formData.screenSize) : undefined,
      capacity: ['Washing', 'Refrigerator', 'AC'].includes(formData.category) ? Number(formData.capacity) : undefined,
      type: formData.type,
      star: formData.category === 'AC' ? Number(formData.star) : undefined,
      operatingSystem: formData.operatingSystem,
      audioOutput: formData.audioOutput
    };

    await api.createProduct(newProduct);
    setShowAddModal(false);
    await loadProducts();
    alert(`Success: Added "${newProduct.name}" to Aura Catalog!`);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedFields = {
      name: formData.name,
      modelNumber: formData.modelNumber,
      mrp: Number(formData.mrp),
      sellingPrice: Number(formData.sellingPrice),
      discountPercent: Number(formData.discountPercent),
      badge: formData.badge,
      stockCount: Number(formData.stockCount),
      heroHighlight: formData.heroHighlight,
      images: {
        ...editingProduct.images,
        primary: formData.image,
        front: formData.image
      }
    };

    await api.updateProduct(editingProduct._id, updatedFields);
    setEditingProduct(null);
    await loadProducts();
    alert(`Success: Updated prices, discount & offers for "${formData.name}"!`);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to remove "${name}" from the catalog?`)) {
      await api.deleteProduct(id);
      await loadProducts();
    }
  };

  const handleStockAdjust = async (product, delta) => {
    const newStock = Math.max(0, (product.stockCount || 0) + delta);
    await api.updateProduct(product._id, { stockCount: newStock });
    setProducts(products.map(p => p._id === product._id ? { ...p, stockCount: newStock } : p));
  };

  // Filtered display list
  const filteredList = products.filter(p => {
    const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.modelNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    if (categoryFilter === 'all') return matchesSearch;
    if (categoryFilter === 'TV') return matchesSearch && (p.screenSize || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv'].includes(p.category?.toLowerCase()));
    return matchesSearch && p.category?.toLowerCase().includes(categoryFilter.toLowerCase());
  });

  return (
    <div className="space-y-6">
      
      {/* 1. Header with Add Product Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/85 backdrop-blur-xl border border-white/95 p-6 rounded-3xl shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Catalog, Pricing & Offer Control
          </span>
          <h1 className="text-2xl font-black text-[#101B35] tracking-tight mt-1">
            Product & Pricing Management
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Add new appliances, set MRPs, live selling prices, promotional offer badges, and real-time discounts.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="btn-primary-blue flex items-center gap-2 px-5 py-3 rounded-full font-bold text-xs uppercase tracking-wider shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* 2. Search & Category Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/85 backdrop-blur-xl border border-white/95 p-4 rounded-2xl text-xs shadow-xs">
        
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by model number or product name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] placeholder:text-[#64748B] focus:outline-none focus:border-[#176BFF]"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {[
            { key: 'all', label: 'All (' + products.length + ')' },
            { key: 'TV', label: 'Televisions' },
            { key: 'Washing', label: 'Washing' },
            { key: 'Refrigerator', label: 'Refrigerators' },
            { key: 'Audio', label: 'Audio' },
            { key: 'AC', label: 'ACs' }
          ].map(c => (
            <button
              key={c.key}
              onClick={() => setCategoryFilter(c.key)}
              className={`px-3.5 py-1.5 rounded-full font-semibold whitespace-nowrap transition-all ${
                categoryFilter === c.key
                  ? 'btn-primary-blue shadow-xs'
                  : 'bg-white text-[#64748B] hover:text-[#101B35] border border-slate-200/80'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

      </div>

      {/* 3. Products & Pricing Table */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl overflow-hidden shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#F8FAFF] border-b border-slate-100 text-[#64748B] uppercase tracking-wider">
                <th className="py-3.5 px-4">Product Details</th>
                <th className="py-3.5 px-4">Category / Type</th>
                <th className="py-3.5 px-4">MRP (Original)</th>
                <th className="py-3.5 px-4">Selling Price (Offer)</th>
                <th className="py-3.5 px-4">Discount & Offer Badge</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-[#64748B]">Loading catalog items...</td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-[#64748B]">No products match your search.</td>
                </tr>
              ) : (
                filteredList.map(product => (
                  <tr key={product._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                    
                    {/* Thumbnail & Title */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.images?.primary || '/images/dt-65qgt4k-front.jpg'}
                          alt={product.name}
                          className="w-12 h-10 object-contain bg-[#F8FAFF] rounded-xl border border-slate-200 shrink-0 p-1"
                        />
                        <div className="max-w-xs">
                          <span className="font-bold text-[#101B35] block line-clamp-1">{product.name}</span>
                          <span className="font-mono text-[11px] text-[#176BFF]">{product.modelNumber}</span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3 px-4 text-[#64748B] font-medium">
                      <span className="px-2 py-0.5 rounded-md bg-[#F0F6FF] border border-[#176BFF]/20 text-[10px] uppercase font-bold text-[#176BFF]">
                        {product.category}
                      </span>
                    </td>

                    {/* MRP */}
                    <td className="py-3 px-4 text-[#64748B] line-through">
                      ₹{product.mrp?.toLocaleString('en-IN')}
                    </td>

                    {/* Live Selling Price */}
                    <td className="py-3 px-4">
                      <span className="text-sm font-black text-[#101B35]">
                        ₹{product.sellingPrice?.toLocaleString('en-IN')}
                      </span>
                    </td>

                    {/* Discount & Badge */}
                    <td className="py-3 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-red-500/10 text-red-600 border border-red-500/20">
                          {product.discountPercent || Math.round(((product.mrp - product.sellingPrice) / product.mrp) * 100)}% OFF
                        </span>
                        {product.badge && (
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#D6AD55]/20 text-[#B8903B] border border-[#D6AD55]/40">
                            {product.badge}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Stock & Quick Adjust */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          (product.stockCount || 0) < 10 ? 'bg-red-500/10 text-red-600 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
                        }`}>
                          {product.stockCount || 0}
                        </span>
                        <button
                          onClick={() => handleStockAdjust(product, 5)}
                          className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[#176BFF] hover:bg-[#176BFF] hover:text-white font-bold transition-colors"
                          title="Add 5 units stock"
                        >
                          +5
                        </button>
                      </div>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          onClick={() => handleOpenEdit(product)}
                          className="btn-glass-secondary flex items-center gap-1 px-3 py-1.5 rounded-full text-[#176BFF] font-bold border border-[#176BFF]/20"
                          title="Edit Price, Offer Badge & Specs"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => handleDelete(product._id, product.name)}
                          className="p-1.5 rounded-full bg-white border border-slate-200 text-[#64748B] hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. MODAL: ADD NEW PRODUCT */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#101B35]/40 backdrop-blur-md p-4 overflow-y-auto flex items-center justify-center">
          <div className="relative bg-white/95 backdrop-blur-2xl border border-white/95 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#176BFF]" />
                <h3 className="text-lg font-bold text-[#101B35]">Add New Product to Aura Catalog</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-[#64748B] hover:text-[#101B35]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="space-y-4 text-xs">
              
              {/* Product Name & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DT Aura 55-inch 4K Google QLED TV"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>

                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Model Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DT 55QGT4K"
                    value={formData.modelNumber}
                    onChange={(e) => setFormData({ ...formData, modelNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-mono focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>

              {/* Category & Offer Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Product Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                  >
                    <option value="TV">Televisions (QLED, Google, Smart)</option>
                    <option value="Washing">Washing Machines (Fully & Semi)</option>
                    <option value="Refrigerator">Refrigerators (Frost-Free & Direct Cool)</option>
                    <option value="Audio">Audio (Soundbars & Party Speakers)</option>
                    <option value="AC">Air Conditioners (Inverter Split)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Promotional Offer Badge</label>
                  <input
                    type="text"
                    placeholder="e.g. Inaugural Deal, Flat 40% OFF, Diwali Deal"
                    value={formData.badge}
                    onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#176BFF] font-bold focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>

              {/* PRICING & OFFER CALCULATOR BOX */}
              <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-[#176BFF]/20 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#176BFF] block">
                  Price, Discount & Offer Calculator
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">MRP (Original ₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 59990"
                      value={formData.mrp}
                      onChange={(e) => handlePriceChange('mrp', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>

                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Selling Price (Offer ₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 34990"
                      value={formData.sellingPrice}
                      onChange={(e) => handlePriceChange('sellingPrice', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#101B35] font-black focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>

                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Discount (% OFF)</label>
                    <input
                      type="number"
                      placeholder="e.g. 42"
                      value={formData.discountPercent}
                      onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-red-600 font-black focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>
                </div>

                {/* Live Customer Preview */}
                {formData.mrp && formData.sellingPrice && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">Customer Preview:</span>
                    <span className="text-[#101B35] font-bold">
                      Pay <strong className="text-[#176BFF]">₹{Number(formData.sellingPrice).toLocaleString('en-IN')}</strong> (Saved ₹{(Number(formData.mrp) - Number(formData.sellingPrice)).toLocaleString('en-IN')} • {formData.discountPercent}% OFF)
                    </span>
                  </div>
                )}
              </div>

              {/* Product Visual Image Selector */}
              <div>
                <label className="text-[#64748B] font-semibold block mb-1">Product Visual Image</label>
                <select
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF] mb-2"
                >
                  {presetImages.map((img, i) => (
                    <option key={i} value={img.path}>{img.label} ({img.path})</option>
                  ))}
                </select>
                <div className="flex items-center gap-3 p-2 rounded-xl bg-[#F8FAFF] border border-slate-200">
                  <img src={formData.image} alt="Preview" className="w-14 h-12 object-contain bg-white rounded-lg p-1 border border-slate-200" />
                  <span className="text-[11px] text-[#64748B] font-mono">{formData.image}</span>
                </div>
              </div>

              {/* Stock Units & Hero Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Initial Stock Units *</label>
                  <input
                    type="number"
                    required
                    value={formData.stockCount}
                    onChange={(e) => setFormData({ ...formData, stockCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                  />
                </div>

                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Key Promotional Highlight</label>
                  <input
                    type="text"
                    placeholder="e.g. 10-Yr Motor Warranty, Direct Drive Inverter"
                    value={formData.heroHighlight}
                    onChange={(e) => setFormData({ ...formData, heroHighlight: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="btn-glass-secondary px-5 py-2.5 rounded-full text-[#64748B] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary-blue px-6 py-2.5 rounded-full font-bold uppercase tracking-wider"
                >
                  Save & Publish Product
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* 5. MODAL: EDIT PRICE, OFFERS & DISCOUNTS */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-[#101B35]/40 backdrop-blur-md p-4 overflow-y-auto flex items-center justify-center">
          <div className="relative bg-white/95 backdrop-blur-2xl border border-white/95 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#176BFF] tracking-wider block">Price & Offer Adjustment</span>
                <h3 className="text-lg font-bold text-[#101B35] truncate max-w-md">{editingProduct.name}</h3>
              </div>
              <button onClick={() => setEditingProduct(null)} className="text-[#64748B] hover:text-[#101B35]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 text-xs">
              
              {/* Product Title */}
              <div>
                <label className="text-[#64748B] font-semibold block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              {/* Price & Offer Fields */}
              <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-[#176BFF]/20 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Original MRP (₹)</label>
                    <input
                      type="number"
                      required
                      value={formData.mrp}
                      onChange={(e) => handlePriceChange('mrp', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>

                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Selling / Offer Price (₹)</label>
                    <input
                      type="number"
                      required
                      value={formData.sellingPrice}
                      onChange={(e) => handlePriceChange('sellingPrice', e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#176BFF] font-black text-sm focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Discount (% OFF)</label>
                    <input
                      type="number"
                      value={formData.discountPercent}
                      onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-red-600 font-bold focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>

                  <div>
                    <label className="text-[#64748B] font-semibold block mb-1">Promotional Offer Badge</label>
                    <input
                      type="text"
                      placeholder="e.g. Best Seller, Festive Offer"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-[#176BFF] font-bold focus:outline-none focus:border-[#176BFF]"
                    />
                  </div>
                </div>

                {/* Savings Live Display */}
                <div className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">Total Customer Savings:</span>
                  <span className="text-emerald-600 font-bold">
                    ₹{(Number(formData.mrp) - Number(formData.sellingPrice)).toLocaleString('en-IN')} ({formData.discountPercent}% OFF)
                  </span>
                </div>
              </div>

              {/* Stock Level */}
              <div>
                <label className="text-[#64748B] font-semibold block mb-1">Current Stock Level (Units)</label>
                <input
                  type="number"
                  required
                  value={formData.stockCount}
                  onChange={(e) => setFormData({ ...formData, stockCount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="btn-glass-secondary px-5 py-2.5 rounded-full text-[#64748B] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary-blue px-6 py-2.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Update Price & Offers</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
