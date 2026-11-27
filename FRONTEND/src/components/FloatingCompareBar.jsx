import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function FloatingCompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useStore();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 max-w-4xl mx-auto bg-white/90 backdrop-blur-2xl border border-white/95 rounded-3xl sm:rounded-full shadow-[0_15px_40px_rgba(23,107,255,0.15)] py-2.5 px-4 sm:px-6 animate-in slide-in-from-bottom duration-300">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Left Info & Items preview */}
        <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          <div className="flex items-center gap-1.5 text-[#176BFF] font-bold text-xs tracking-wide shrink-0">
            <Scale className="w-4 h-4" />
            <span>Compare ({compareList.length}/4)</span>
          </div>

          <div className="flex items-center gap-2">
            {compareList.map(item => (
              <div
                key={item._id}
                className="flex items-center gap-2 bg-[#F8FAFF] border border-slate-100 rounded-full p-1 pr-2.5 shrink-0"
              >
                <img
                  src={item.images?.primary || item.images?.front}
                  alt={item.name}
                  className="w-7 h-7 object-contain rounded-full bg-white p-0.5"
                />
                <span className="text-xs text-[#101B35] font-semibold max-w-[120px] truncate">
                  {item.modelNumber}
                </span>
                <button
                  onClick={() => removeFromCompare(item._id)}
                  className="text-slate-400 hover:text-rose-500 p-0.5 ml-0.5 transition-colors"
                  title="Remove"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={clearCompare}
            className="text-xs text-[#64748B] hover:text-[#101B35] px-2.5 py-1.5 transition-colors font-medium"
          >
            Clear All
          </button>
          <Link
            to="/compare"
            className="btn-primary-blue flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full shadow-xs"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </div>
  );
}
