import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, ArrowRight, Check } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function QuickViewModal() {
  const { user, quickViewProduct, setQuickViewProduct, addToCart, setCartDrawerOpen } = useStore();
  const navigate = useNavigate();

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
      }
    };
    if (quickViewProduct) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const isOutOfStock = product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0);

  const handleAddAndClose = () => {
    if (isOutOfStock) return;
    if (user?.role === 'admin') return;
    if (!user) {
      setQuickViewProduct(null);
      navigate('/login', {
        state: {
          from: window.location.pathname + window.location.search,
          authNotice: 'Please sign in to add this item to your bag.',
          pendingCartItem: { product, quantity: 1 }
        }
      });
      return;
    }
    addToCart(product, 1);
    setQuickViewProduct(null);
    setCartDrawerOpen(true);
  };

  const handleFullView = () => {
    setQuickViewProduct(null);
    navigate(`/product/${product.slug}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-12 bg-[#101B35]/40 backdrop-blur-md flex items-center justify-center"
      onClick={(e) => {
        if (e.target === e.currentTarget) setQuickViewProduct(null);
      }}
    >
      <div className="relative bg-white/95 backdrop-blur-3xl border border-white/95 rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-100/80 text-[#64748B] hover:text-[#101B35] hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image */}
          <div className="bg-[#F8FAFF] p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-100">
            <img
              src={product.images?.primary || product.images?.front}
              alt={product.name}
              className="w-full max-h-80 object-contain drop-shadow-xl"
            />
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#176BFF]/10 text-[#176BFF] border border-[#176BFF]/20">
                  {product.series || product.category}
                </span>
                <span className="text-xs text-[#64748B] font-mono">{product.modelNumber}</span>
              </div>

              <h2 className="text-xl font-bold text-[#101B35] mb-2">{product.name}</h2>
              <p className="text-xs text-[#64748B] leading-relaxed mb-4">{product.heroHighlight}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-2xl font-black text-[#101B35]">
                  ₹{product.sellingPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-[#64748B] line-through">
                  ₹{product.mrp.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Save {product.discountPercent}%
                </span>
              </div>

              {/* Specs Highlights */}
              <div className="space-y-1.5 text-xs text-[#64748B] mb-4">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#176BFF]" />
                  <span>
                    {product.screenSize ? `${product.screenSize} Inch • ${product.resolution || '4K UHD'}` : product.capacity ? `${product.capacity} ${product.category === 'Washing' ? 'KG Capacity' : product.category === 'Refrigerator' ? 'Litres' : 'Ton'}` : product.series}
                  </span>
                </div>
                {product.audioOutput && (
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#176BFF]" />
                    <span>{product.audioOutput}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#176BFF]" />
                  <span>
                    {product.operatingSystem ? `${product.operatingSystem} • ${product.ram || '2GB'} RAM` : product.type ? `${product.type.replace('-', ' ')} • Inverter Engine` : 'Aura Precision Engineering'}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <button
                onClick={handleAddAndClose}
                disabled={isOutOfStock}
                className={`w-full py-3 rounded-full font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 ${
                  isOutOfStock
                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    : 'btn-primary-blue'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOutOfStock ? 'Out of Stock' : 'Add to Shopping Bag'}</span>
              </button>

              <button
                onClick={handleFullView}
                className="w-full py-2 text-xs text-[#176BFF] hover:underline text-center transition-colors flex items-center justify-center gap-1 font-semibold"
              >
                <span>View Full Specifications & Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
