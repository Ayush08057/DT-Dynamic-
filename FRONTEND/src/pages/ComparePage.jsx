import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, X, Check, ShoppingBag, Plus, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function ComparePage() {
  const { user, compareList, removeFromCompare, clearCompare, addToCompare, addToCart, setCartDrawerOpen } = useStore();
  const navigate = useNavigate();
  const [allProducts, setAllProducts] = useState([]);
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      const res = await api.getProducts();
      setAllProducts(res.products || []);
    };
    fetchAll();
  }, []);

  const handleAddModal = (product) => {
    addToCompare(product);
  };

  const handleAddToCart = (product) => {
    if (!user) {
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in or register to add products to your cart.'
        }
      });
      return;
    }
    addToCart(product, 1);
    setCartDrawerOpen(true);
  };

  if (compareList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-white/85 border border-white/95 shadow-[0_10px_28px_rgba(23,107,255,0.08)] flex items-center justify-center mx-auto text-[#176BFF]">
          <Scale className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black text-[#101B35]">No Televisions in Comparison</h2>
        <p className="text-sm text-[#64748B] max-w-md mx-auto">
          Select up to 4 models from the DT Aura Series catalogue to compare display panels, audio wattage, processors, and ports side-by-side.
        </p>
        <Link
          to="/shop"
          className="btn-primary-blue inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider"
        >
          <span>Browse All Televisions</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const comparisonAttributes = [
    { label: 'Screen Size', getVal: (p) => `${p.screenSize} Inch (${Math.round(p.screenSize * 2.54)} cm)` },
    { label: 'Display Panel', getVal: (p) => p.displayTech },
    { label: 'Resolution', getVal: (p) => p.resolution },
    { label: 'Refresh Rate & Motion', getVal: (p) => p.refreshRate || '60Hz' },
    { label: 'Operating System', getVal: (p) => p.operatingSystem },
    { label: 'RAM & Storage', getVal: (p) => `${p.ram} RAM / ${p.rom} Storage` },
    { label: 'Audio RMS Output', getVal: (p) => p.audioOutput },
    { label: 'Sound Processing', getVal: (p) => p.soundTechnology || 'Dolby Audio' },
    { label: 'Processor Engine', getVal: (p) => p.processor },
    { label: 'HDMI & USB Ports', getVal: (p) => p.specifications?.connectivity?.['HDMI Ports'] || '3 x HDMI / 2 x USB' },
    { label: 'Wi-Fi & Bluetooth', getVal: (p) => p.specifications?.connectivity?.['Wi-Fi'] || 'Dual Band Wi-Fi' },
    { label: 'Home Warranty', getVal: (p) => p.specifications?.warranty?.['Standard Warranty'] || '2 Years Home Service' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/85 backdrop-blur-xl border border-white/95 p-6 sm:p-8 rounded-3xl shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Side-by-Side Analysis
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Compare DT Aura Televisions ({compareList.length}/4)
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 cursor-pointer text-xs text-[#101B35] font-semibold select-none">
            <input
              type="checkbox"
              checked={highlightDiffs}
              onChange={(e) => setHighlightDiffs(e.target.checked)}
              className="accent-[#176BFF] w-4 h-4 rounded cursor-pointer"
            />
            <span>Highlight Differences</span>
          </label>

          <button
            onClick={clearCompare}
            className="text-xs font-bold text-[#64748B] hover:text-red-500 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-white/85 backdrop-blur-2xl border border-white/95 rounded-3xl overflow-x-auto shadow-[0_15px_35px_rgba(23,107,255,0.06)]">
        <table className="w-full text-left text-xs min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="p-6 w-1/4 bg-[#F8FAFF]/60 font-bold text-[#64748B] uppercase tracking-wider">
                Model Details
              </th>
              {compareList.map((product) => (
                <th key={product._id} className="p-6 w-1/4 align-top">
                  <div className="relative space-y-3">
                    <button
                      onClick={() => removeFromCompare(product._id)}
                      className="absolute -top-2 -right-2 p-1.5 rounded-full bg-white border border-slate-200 text-[#64748B] hover:text-red-500 shadow-xs"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    <img
                      src={product.images?.primary || product.images?.front}
                      alt={product.name}
                      className="w-full h-32 object-contain bg-[#F8FAFF] rounded-2xl p-3 border border-slate-100"
                    />
                    <span className="text-[10px] font-bold text-[#176BFF] uppercase tracking-widest block">
                      {product.modelNumber}
                    </span>
                    <h3 className="text-sm font-bold text-[#101B35] line-clamp-2">
                      {product.name}
                    </h3>
                    <div className="text-base font-black text-[#101B35]">
                      ₹{product.sellingPrice.toLocaleString('en-IN')}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-primary-blue w-full py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </th>
              ))}

              {/* Slot to add another product if less than 4 */}
              {compareList.length < 4 && (
                <th className="p-6 w-1/4 align-middle text-center bg-[#F8FAFF]/40 border-l border-dashed border-slate-200">
                  <div className="space-y-3">
                    <span className="text-xs text-[#64748B] block font-medium">Add another television</span>
                    <div className="max-h-40 overflow-y-auto space-y-1 text-left scrollbar-none">
                      {allProducts
                        .filter(p => !compareList.some(c => c._id === p._id))
                        .map(p => (
                          <button
                            key={p._id}
                            onClick={() => handleAddModal(p)}
                            className="w-full p-2 rounded-xl bg-white hover:bg-[#F0F6FF] border border-slate-100 text-left text-[11px] text-[#101B35] font-semibold flex items-center justify-between transition-colors"
                          >
                            <span className="truncate">{p.modelNumber} ({p.screenSize}")</span>
                            <Plus className="w-3.5 h-3.5 text-[#176BFF] shrink-0" />
                          </button>
                        ))}
                    </div>
                  </div>
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {comparisonAttributes.map((attr, idx) => {
              const values = compareList.map(p => attr.getVal(p));
              const isDifferent = new Set(values).size > 1;
              const rowHighlight = highlightDiffs && isDifferent;

              return (
                <tr
                  key={idx}
                  className={`transition-colors ${rowHighlight ? 'bg-[#176BFF]/5' : 'hover:bg-[#F0F6FF]/30'}`}
                >
                  <td className="p-5 font-bold text-[#64748B] bg-[#F8FAFF]/40">
                    <div className="flex items-center gap-2">
                      <span>{attr.label}</span>
                      {rowHighlight && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF]" title="Values differ" />
                      )}
                    </div>
                  </td>
                  {compareList.map((product) => (
                    <td key={product._id} className="p-5 text-[#101B35] font-semibold">
                      {attr.getVal(product)}
                    </td>
                  ))}
                  {compareList.length < 4 && <td className="p-5 bg-[#F8FAFF]/20" />}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
