import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Tv } from 'lucide-react';
import { useStore } from '../store/useStore';
import { api } from '../services/api';

export default function SearchModal() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setLoading(true);
      const res = await api.getProducts({ search: query });
      setResults(res.products || []);
      setLoading(false);
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  // Handle Escape key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isSearchOpen, setSearchOpen]);

  if (!isSearchOpen) return null;

  const handleSelect = (slug) => {
    setSearchOpen(false);
    setQuery('');
    navigate(`/product/${slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 bg-[#101B35]/40 backdrop-blur-md flex items-start justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="max-w-2xl w-full mx-auto bg-white/95 backdrop-blur-2xl border border-white/95 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Search Header */}
        <div className="relative border-b border-slate-100 p-4 flex items-center">
          <Search className="w-5 h-5 text-[#176BFF] absolute left-6" />
          <input
            type="text"
            placeholder="Search Aura Series televisions & appliances..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent pl-12 pr-10 text-[#101B35] placeholder:text-slate-400 text-sm focus:outline-none font-medium"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="text-[#64748B] hover:text-[#101B35] p-1.5 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          {loading ? (
            <p className="text-center text-xs text-[#64748B] py-8">Searching Aura Series catalog...</p>
          ) : results.length > 0 ? (
            results.map((product) => (
              <div
                key={product._id}
                onClick={() => handleSelect(product.slug)}
                className="flex items-center justify-between p-3 rounded-2xl hover:bg-[#F3F7FF] cursor-pointer transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={product.images?.primary || product.images?.front}
                    alt={product.name}
                    className="w-12 h-12 object-contain rounded-xl bg-[#F8FAFF] p-1"
                  />
                  <div>
                    <span className="text-[10px] text-[#176BFF] font-bold tracking-wider uppercase block">
                      {product.modelNumber} • {product.category}
                    </span>
                    <h4 className="text-sm font-bold text-[#101B35] group-hover:text-[#176BFF] transition-colors">
                      {product.name}
                    </h4>
                    <span className="text-xs text-[#64748B]">
                      {product.displayTech || product.type || ''}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-black text-[#101B35] block">
                    ₹{product.sellingPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-[#176BFF] font-bold group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-0.5">
                    View &rarr;
                  </span>
                </div>
              </div>
            ))
          ) : query ? (
            <p className="text-center text-xs text-[#64748B] py-8">
              No products matching "{query}". Try "QLED", "43", "Washing", or "AC".
            </p>
          ) : (
            <div className="py-6 px-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#64748B] block mb-3">
                Suggested Searches
              </span>
              <div className="flex flex-wrap gap-2">
                {["65-inch Flagship QLED", "Google TV Android 14", "WebOS 4K", "Dolby Atmos 240W", "Inverter AC", "Washing Machine"].map(term => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-xs px-3.5 py-1.5 rounded-full bg-[#F0F6FF] text-[#176BFF] hover:bg-[#176BFF] hover:text-white transition-colors font-medium border border-[#176BFF]/15"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
