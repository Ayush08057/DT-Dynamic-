import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Filter,
  RotateCcw,
  Tv,
  Waves,
  Snowflake,
  Volume2,
  Wind,
  Sparkles,
  Check,
  X,
  SlidersHorizontal,
  ArrowLeft,
  Search,
  Tag,
  Cpu,
  Layers,
  Zap,
  ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { firebaseDb } from '../services/firebaseDb';
import ProductCard from '../components/ProductCard';
import OffersTicker from '../components/OffersTicker';

export default function ShopPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCapacities, setSelectedCapacities] = useState([]);
  const [selectedStar, setSelectedStar] = useState('all');
  const [selectedTech, setSelectedTech] = useState('all');
  const [selectedOS, setSelectedOS] = useState('all');
  const [maxPrice, setMaxPrice] = useState(250000);
  const [sortBy, setSortBy] = useState('featured');

  // Prevent background scroll when mobile filter drawer is open
  useEffect(() => {
    if (mobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileFilterOpen]);

  // Load catalog & categories on mount
  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      const [res, catRes] = await Promise.all([
        api.getProducts(),
        api.getCategories()
      ]);
      setProducts(res.products || []);
      setCategories(catRes.categories || []);
      setLoading(false);
    };
    fetchCatalog();
    const unsubscribe = firebaseDb.subscribeToProducts(() => {
      fetchCatalog();
    });
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // Sync with URL query parameters whenever searchParams changes
  useEffect(() => {
    const cat = searchParams.get('category');
    const size = searchParams.get('size');
    const type = searchParams.get('type');
    const cap = searchParams.get('capacity');
    const star = searchParams.get('star');
    const maxP = searchParams.get('maxPrice');
    const os = searchParams.get('os');
    const tech = searchParams.get('tech');

    if (cat) {
      setSelectedCategory(cat);
    } else {
      setSelectedCategory('all');
    }

    if (size) {
      setSelectedSizes([Number(size)]);
    } else {
      setSelectedSizes([]);
    }

    if (type) {
      setSelectedType(type);
    } else {
      setSelectedType('all');
    }

    if (tech) {
      setSelectedTech(tech);
    } else {
      setSelectedTech('all');
    }

    if (cap) {
      setSelectedCapacities([Number(cap)]);
    } else {
      setSelectedCapacities([]);
    }

    if (star) {
      setSelectedStar(Number(star));
    } else {
      setSelectedStar('all');
    }

    if (maxP) {
      setMaxPrice(Number(maxP));
    } else {
      setMaxPrice(250000);
    }

    if (os) {
      setSelectedOS(os);
    } else {
      setSelectedOS('all');
    }

    const q = searchParams.get('q');
    if (q) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Apply Filters, In-Place Search & Sorting
  useEffect(() => {
    let result = [...products];

    // 0. In-Place Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name?.toLowerCase().includes(q) ||
        p.modelNumber?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.series?.toLowerCase().includes(q) ||
        p.heroHighlight?.toLowerCase().includes(q) ||
        (p.specs && Object.values(p.specs).some(val => String(val).toLowerCase().includes(q)))
      );
    }

    // 1. Category Filter
    if (selectedCategory && selectedCategory !== 'all') {
      const cat = selectedCategory.toLowerCase();
      if (cat === 'tv' || cat === 'television' || cat === 'televisions' || cat === 'led tv') {
        result = result.filter(p => p.screenSize !== undefined || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv'].includes(p.category?.toLowerCase()));
      } else {
        result = result.filter(p => p.category?.toLowerCase().includes(cat));
      }
    }

    // 2. Type Filter (Fully/Semi Automatic for Washers, Soundbar/Party/Tower for Audio)
    if (selectedType && selectedType !== 'all') {
      const normSelected = selectedType.toLowerCase().replace(/[\s_]+/g, '-');
      result = result.filter(p => p.type && (
        p.type.toLowerCase() === normSelected ||
        p.type.toLowerCase() === selectedType.toLowerCase() ||
        p.type.toLowerCase().replace(/[\s_]+/g, '-') === normSelected
      ));
    }

    // 3. Screen Size Filter (for TVs)
    if (selectedSizes.length > 0) {
      result = result.filter(p => p.screenSize !== undefined && selectedSizes.includes(p.screenSize));
    }

    // 4. Capacity Filter (for Washing, Refrigerator, AC)
    if (selectedCapacities.length > 0) {
      result = result.filter(p => p.capacity !== undefined && selectedCapacities.includes(p.capacity));
    }

    // 5. Star Filter (for ACs)
    if (selectedStar !== 'all') {
      result = result.filter(p => p.star !== undefined && Number(p.star) === Number(selectedStar));
    }

    // 6. Display Tech Filter (for TVs)
    if (selectedTech !== 'all') {
      const techKey = selectedTech.toLowerCase();
      result = result.filter(p => {
        if (!p.displayTech) return false;
        const dt = p.displayTech.toLowerCase();
        if (techKey === 'qled') return dt.includes('qled') || dt.includes('quantum');
        if (techKey === 'ips') return dt.includes('ips') || dt.includes('tft') || dt.includes('boe') || dt.includes('hd panel');
        if (techKey === 'vivid') return dt.includes('vivid') || dt.includes('led');
        return dt.includes(techKey);
      });
    }

    // 7. OS Filter (for TVs)
    if (selectedOS !== 'all') {
      const osKey = selectedOS.toLowerCase();
      result = result.filter(p => {
        if (!p.operatingSystem) return false;
        const os = p.operatingSystem.toLowerCase();
        if (osKey === 'google') return os.includes('google');
        if (osKey === 'webos') return os.includes('webos');
        if (osKey === 'cloud') return os.includes('cloud') || os.includes('gaya') || os.includes('android');
        return os.includes(osKey);
      });
    }

    // 8. Max Price Filter
    result = result.filter(p => p.sellingPrice <= maxPrice);

    // 9. Sorting (Always keep In-Stock products on top and Out-of-Stock below)
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.sellingPrice - b.sellingPrice);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.sellingPrice - a.sellingPrice);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    const isAvailable = (p) => p.inStock !== false && (p.stockCount === undefined || p.stockCount > 0);
    result.sort((a, b) => {
      const dummyA = Number(a.sellingPrice) <= 1 ? 1 : 0;
      const dummyB = Number(b.sellingPrice) <= 1 ? 1 : 0;
      if (dummyA !== dummyB) return dummyA - dummyB;
      return Number(isAvailable(b)) - Number(isAvailable(a));
    });

    setFilteredProducts(result);
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedType,
    selectedSizes,
    selectedCapacities,
    selectedStar,
    selectedTech,
    selectedOS,
    maxPrice,
    sortBy
  ]);

  const handleCategorySelect = (catKey) => {
    setSelectedCategory(catKey);
    setSelectedSizes([]);
    setSelectedType('all');
    setSelectedCapacities([]);
    setSelectedStar('all');
    setSelectedTech('all');
    setSelectedOS('all');
    if (catKey === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catKey });
    }
  };

  const toggleSize = (size) => {
    const updated = selectedSizes.includes(size)
      ? selectedSizes.filter(s => s !== size)
      : [...selectedSizes, size];
    setSelectedSizes(updated);
  };

  const toggleCapacity = (cap) => {
    const updated = selectedCapacities.includes(cap)
      ? selectedCapacities.filter(c => c !== cap)
      : [...selectedCapacities, cap];
    setSelectedCapacities(updated);
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedSizes([]);
    setSelectedType('all');
    setSelectedCapacities([]);
    setSelectedStar('all');
    setSelectedTech('all');
    setSelectedOS('all');
    setMaxPrice(250000);
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({});
  };

  // Dynamic Header Titles
  const getPageTitle = () => {
    if (selectedCategory === 'TV') return 'Shop Televisions';
    if (selectedCategory === 'Washing') {
      if (selectedType === 'fully-automatic') return 'Fully Automatic Washing Machines';
      if (selectedType === 'semi-automatic') return 'Semi Automatic Washing Machines';
      return 'Shop Washing Machines';
    }
    if (selectedCategory === 'Refrigerator') return 'Shop Refrigerators';
    if (selectedCategory === 'Audio') {
      if (selectedType === 'soundbar') return 'Dolby Atmos Soundbars';
      if (selectedType === 'party-speaker') return 'RGB Party Speakers';
      if (selectedType === 'tower-speaker') return 'Tower Speakers';
      return 'Audio & Soundbars';
    }
    if (selectedCategory === 'AC') return 'Air Conditioners';
    return 'Complete Aura Series Catalogue';
  };

  const getPageSubtitle = () => {
    if (selectedCategory === 'TV') return '4K Quantum Dot QLED, Google TV and WebOS smart televisions (24" to 100").';
    if (selectedCategory === 'Washing') return 'Fully automatic inverter front/top load & heavy-duty semi-automatic machines (7.5 to 12.5 KG).';
    if (selectedCategory === 'Refrigerator') return 'Frost-Free 10-in-1 convertible and direct cool refrigerators with digital inverter compressors.';
    if (selectedCategory === 'Audio') return 'Immersive Dolby Atmos soundbars with wireless subwoofers and high-output party sound systems.';
    if (selectedCategory === 'AC') return '5-Star and 3-Star Arctic dual inverter split air conditioners with 100% grooved copper coils.';
    return 'Browse the complete DT Dynamic luxury consumer electronics portfolio backed by 2-Year Home Service Warranty.';
  };

  const categoryTabs = [
    { key: 'all', label: 'All Products', icon: Sparkles, count: products.length },
    ...(categories.length > 0
      ? categories.map((cat) => {
          const cSlug = (cat.slug || '').toLowerCase();
          const cName = (cat.name || '').toLowerCase();
          const key = cSlug === 'televisions' ? 'TV'
            : cSlug === 'washing-machines' ? 'Washing'
            : cSlug === 'refrigerators' ? 'Refrigerator'
            : cSlug === 'audio' ? 'Audio'
            : cSlug === 'air-conditioners' ? 'AC'
            : cat.name;
          const icon = key === 'TV' ? Tv
            : key === 'Washing' ? Waves
            : key === 'Refrigerator' ? Snowflake
            : key === 'Audio' ? Volume2
            : key === 'AC' ? Wind
            : Layers;
          const count = products.filter(p => {
            const pCat = (p.category || '').toLowerCase();
            if (key === 'TV') {
              return p.screenSize !== undefined || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv', 'televisions', 'tv'].includes(pCat);
            }
            return pCat.includes(key.toLowerCase()) || pCat.includes(cName) || cName.includes(pCat);
          }).length;
          return { key, label: cat.name, icon, count };
        })
      : [
          { key: 'TV', label: 'Televisions', icon: Tv, count: products.filter(p => p.screenSize).length },
          { key: 'Washing', label: 'Washing Machines', icon: Waves, count: products.filter(p => p.category === 'Washing').length },
          { key: 'Refrigerator', label: 'Refrigerators', icon: Snowflake, count: products.filter(p => p.category === 'Refrigerator').length },
          { key: 'Audio', label: 'Audio & Sound', icon: Volume2, count: products.filter(p => p.category === 'Audio').length },
          { key: 'AC', label: 'Air Conditioners', icon: Wind, count: products.filter(p => p.category === 'AC').length }
        ])
  ];

  // Quick budget price brackets (moved professionally from footer into filters)
  const getBudgetBrackets = () => {
    if (selectedCategory === 'Audio') {
      return [
        { label: 'Under ₹5,000', value: 5000 },
        { label: 'Under ₹10,000', value: 10000 },
        { label: 'Under ₹15,000', value: 15000 },
        { label: 'Under ₹20,000', value: 20000 }
      ];
    }
    if (selectedCategory === 'Washing') {
      return [
        { label: 'Under ₹15,000', value: 15000 },
        { label: 'Under ₹20,000', value: 20000 },
        { label: 'Under ₹25,000', value: 25000 },
        { label: 'Under ₹35,000', value: 35000 }
      ];
    }
    if (selectedCategory === 'Refrigerator') {
      return [
        { label: 'Under ₹15,000', value: 15000 },
        { label: 'Under ₹20,000', value: 20000 },
        { label: 'Under ₹25,000', value: 25000 },
        { label: 'Under ₹30,000', value: 30000 }
      ];
    }
    if (selectedCategory === 'AC') {
      return [
        { label: 'Under ₹25,000', value: 25000 },
        { label: 'Under ₹30,000', value: 30000 },
        { label: 'Under ₹35,000', value: 35000 },
        { label: 'Under ₹45,000', value: 45000 }
      ];
    }
    return [
      { label: 'Under ₹15,000', value: 15000 },
      { label: 'Under ₹20,000', value: 20000 },
      { label: 'Under ₹25,000', value: 25000 },
      { label: 'Under ₹50,000', value: 50000 },
      { label: 'Under ₹1,00,000', value: 100000 }
    ];
  };

  // Reusable Filter Content Component (Shared by Desktop Sidebar and Mobile Modal)
  const FilterControls = ({ isMobile = false }) => (
    <div className="space-y-6">
      
      {/* Category Selection Filter (Inside drawer/sidebar for instant switching) */}
      <div className="space-y-2.5">
        <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center justify-between">
          <span>Product Category</span>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => handleCategorySelect('all')}
              className="text-[10px] text-[#176BFF] hover:underline font-semibold"
            >
              Show All
            </button>
          )}
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {categoryTabs.map(tab => {
            const isActive = selectedCategory.toLowerCase() === tab.key.toLowerCase();
            return (
              <button
                key={tab.key}
                onClick={() => handleCategorySelect(tab.key)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-left ${
                  isActive
                    ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                    : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                }`}
              >
                <tab.icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-[#176BFF]'}`} />
                <span className="truncate">{tab.label.split(' ')[0]}</span>
                <span className={`text-[10px] ml-auto px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-200/60 text-[#64748B]'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual Filters: TV Screen Sizes */}
      {(selectedCategory === 'all' || selectedCategory === 'TV') && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Screen Size (Inches)</span>
            </h4>
            {selectedSizes.length > 0 && (
              <button
                onClick={() => setSelectedSizes([])}
                className="text-[10px] text-[#176BFF] hover:underline font-semibold"
              >
                Clear
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[24, 32, 43, 50, 55, 65, 75, 86, 100].map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                    active
                      ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                      : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                  }`}
                >
                  {size}"
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Contextual Filters: TV Display Technology */}
      {(selectedCategory === 'all' || selectedCategory === 'TV') && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Display Panel Tech</span>
            </h4>
            {selectedTech !== 'all' && (
              <button
                onClick={() => setSelectedTech('all')}
                className="text-[10px] text-[#176BFF] hover:underline font-semibold"
              >
                Clear
              </button>
            )}
          </div>
          <div className="space-y-1 text-xs">
            {[
              { label: 'All Display Tech', val: 'all' },
              { label: 'Flagship Quantum QLED', val: 'qled' },
              { label: 'IPS Frameless LED', val: 'ips' },
              { label: 'A+ Vivid HD / FHD LED', val: 'vivid' }
            ].map(t => (
              <button
                key={t.val}
                onClick={() => setSelectedTech(t.val)}
                className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                  selectedTech === t.val
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25'
                    : 'text-[#64748B] hover:bg-[#F3F7FF] hover:text-[#101B35]'
                }`}
              >
                <span>{t.label}</span>
                {selectedTech === t.val && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Contextual Filters: TV Operating System */}
      {(selectedCategory === 'all' || selectedCategory === 'TV') && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Smart Platform / OS</span>
            </h4>
            {selectedOS !== 'all' && (
              <button
                onClick={() => setSelectedOS('all')}
                className="text-[10px] text-[#176BFF] hover:underline font-semibold"
              >
                Clear
              </button>
            )}
          </div>
          <div className="space-y-1 text-xs">
            {[
              { label: 'All Smart Platforms', val: 'all' },
              { label: 'Google TV (Android 14)', val: 'google' },
              { label: 'LG WebOS TV Hub', val: 'webos' },
              { label: 'Cloud Smart TV OS', val: 'cloud' }
            ].map(o => (
              <button
                key={o.val}
                onClick={() => setSelectedOS(o.val)}
                className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                  selectedOS === o.val
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25'
                    : 'text-[#64748B] hover:bg-[#F3F7FF] hover:text-[#101B35]'
                }`}
              >
                <span>{o.label}</span>
                {selectedOS === o.val && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Contextual Filters: Washing Machine Types & Capacities */}
      {selectedCategory === 'Washing' && (
        <>
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Waves className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Washing Machine Type</span>
            </h4>
            <div className="space-y-1 text-xs">
              {[
                { label: 'All Washing Machines', val: 'all' },
                { label: 'Fully Automatic Inverter', val: 'fully-automatic' },
                { label: 'Semi Automatic Twin-Tub', val: 'semi-automatic' }
              ].map(t => (
                <button
                  key={t.val}
                  onClick={() => setSelectedType(t.val)}
                  className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                    selectedType === t.val
                      ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25'
                      : 'text-[#64748B] hover:bg-[#F3F7FF] hover:text-[#101B35]'
                  }`}
                >
                  <span>{t.label}</span>
                  {selectedType === t.val && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider">
                Capacity (KG)
              </h4>
              {selectedCapacities.length > 0 && (
                <button
                  onClick={() => setSelectedCapacities([])}
                  className="text-[10px] text-[#176BFF] hover:underline font-semibold"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[7.5, 8, 8.5, 9, 10, 10.5, 12, 12.5].map(cap => {
                const active = selectedCapacities.includes(cap);
                return (
                  <button
                    key={cap}
                    onClick={() => toggleCapacity(cap)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      active
                        ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                        : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                    }`}
                  >
                    {cap}k
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Contextual Filters: Refrigerator Capacities */}
      {selectedCategory === 'Refrigerator' && (
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Snowflake className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Capacity (Litres)</span>
            </h4>
            {selectedCapacities.length > 0 && (
              <button
                onClick={() => setSelectedCapacities([])}
                className="text-[10px] text-[#176BFF] hover:underline font-semibold"
              >
                Clear
              </button>
            )}
          </div>
          
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase text-[#64748B] tracking-wider block">
              Minibars & Compact:
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[48, 50, 92, 100].map(cap => {
                const active = selectedCapacities.includes(cap);
                return (
                  <button
                    key={cap}
                    onClick={() => toggleCapacity(cap)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      active
                        ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                        : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                    }`}
                  >
                    {cap}L
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold uppercase text-[#64748B] tracking-wider block">
              Frost-Free & Direct Cool:
            </span>
            <div className="grid grid-cols-4 gap-1.5">
              {[165, 170, 180, 188, 190, 215, 230].map(cap => {
                const active = selectedCapacities.includes(cap);
                return (
                  <button
                    key={cap}
                    onClick={() => toggleCapacity(cap)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      active
                        ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                        : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                    }`}
                  >
                    {cap}L
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Contextual Filters: Audio Types */}
      {selectedCategory === 'Audio' && (
        <div className="space-y-2.5 pt-2 border-t border-slate-100">
          <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5 text-[#176BFF]" />
            <span>Audio Category</span>
          </h4>
          <div className="space-y-1 text-xs">
            {[
              { label: 'All Audio Systems', val: 'all' },
              { label: 'Dolby Atmos Soundbars', val: 'soundbar' },
              { label: 'RGB Party Speakers', val: 'party-speaker' },
              { label: 'Tower Studio Speakers', val: 'tower-speaker' }
            ].map(t => (
              <button
                key={t.val}
                onClick={() => setSelectedType(t.val)}
                className={`w-full text-left px-3 py-2 rounded-xl transition-colors flex items-center justify-between ${
                  selectedType === t.val
                    ? 'bg-[#176BFF]/10 text-[#176BFF] font-bold border border-[#176BFF]/25'
                    : 'text-[#64748B] hover:bg-[#F3F7FF] hover:text-[#101B35]'
                }`}
              >
                <span>{t.label}</span>
                {selectedType === t.val && <Check className="w-3.5 h-3.5" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Contextual Filters: AC Capacity & Star */}
      {selectedCategory === 'AC' && (
        <>
          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Wind className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>AC Tonnage</span>
            </h4>
            <div className="grid grid-cols-3 gap-1.5">
              {[1.0, 1.5, 2.0].map(ton => {
                const active = selectedCapacities.includes(ton);
                return (
                  <button
                    key={ton}
                    onClick={() => toggleCapacity(ton)}
                    className={`px-2 py-1.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                      active
                        ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                        : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                    }`}
                  >
                    {ton} Ton
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-100">
            <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#176BFF]" />
              <span>Energy Efficiency</span>
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '3-Star Inverter', val: 3 },
                { label: '5-Star Super Saver', val: 5 }
              ].map(s => {
                const active = selectedStar === s.val;
                return (
                  <button
                    key={s.val}
                    onClick={() => setSelectedStar(active ? 'all' : s.val)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all text-center ${
                      active
                        ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                        : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Quick Budget Filters (Moved Professionally from Footer into Filter Section) */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h4 className="text-[11px] font-bold uppercase text-[#101B35] tracking-wider flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-[#176BFF]" />
            <span>Quick Budget Filters</span>
          </h4>
          {maxPrice < 250000 && (
            <button
              onClick={() => setMaxPrice(250000)}
              className="text-[10px] text-[#176BFF] hover:underline font-semibold"
            >
              Reset
            </button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-1.5">
          {getBudgetBrackets().map(bracket => {
            const active = maxPrice === bracket.value;
            return (
              <button
                key={bracket.value}
                onClick={() => setMaxPrice(active ? 250000 : bracket.value)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#176BFF] text-white border-[#176BFF] shadow-xs'
                    : 'bg-[#F8FAFF] text-[#101B35] border-slate-200 hover:border-[#176BFF]/40'
                }`}
              >
                {bracket.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter: Max Price Range Slider */}
      <div className="space-y-2.5 pt-3 border-t border-slate-100">
        <div className="flex justify-between text-xs">
          <span className="font-bold text-[#101B35] uppercase">Max Price Filter</span>
          <span className="text-[#176BFF] font-bold">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="5000"
          max="250000"
          step="5000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#176BFF] bg-slate-200 h-1.5 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-[#64748B]">
          <span>₹5,000</span>
          <span>₹2,50,000</span>
        </div>
      </div>

    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 space-y-3">
      
      {/* Inline Back Button + Dynamic Sliding Offers Ticker */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/95 hover:bg-white border border-slate-200/90 shadow-xs text-xs font-bold text-[#101B35] hover:text-[#176BFF] transition-all group shrink-0"
          aria-label="Go back"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back</span>
        </button>
        <div className="flex-1 min-w-0">
          <OffersTicker />
        </div>
      </div>
      
      {/* 1. Unified Category Switcher Pill Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-white shadow-[0_8px_24px_rgba(16,27,53,0.06)] scrollbar-none">
        {categoryTabs.map(tab => {
          const Icon = tab.icon;
          const isActive = selectedCategory.toLowerCase() === tab.key.toLowerCase();
          return (
            <button
              key={tab.key}
              onClick={() => handleCategorySelect(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                isActive
                  ? 'bg-[#176BFF] text-white shadow-[0_6px_16px_rgba(23,107,255,0.28)]'
                  : 'text-[#101B35] hover:bg-[#F0F6FF] hover:text-[#176BFF]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#176BFF]'}`} />
              <span>{tab.label}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                isActive ? 'bg-white text-[#176BFF]' : 'bg-[#F0F6FF] text-[#64748B]'
              }`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Sticky Header with In-Place Search Bar & Category Title (Pinned at Top) */}
      <div className="sticky top-2 sm:top-3 z-40 py-2.5 px-3 sm:px-5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_14px_34px_rgba(16,27,53,0.12)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Title & Count Badge */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2.5 min-w-0">
            <h1 className="text-base sm:text-xl font-black text-[#101B35] tracking-tight truncate">
              {getPageTitle()}
            </h1>
            <span className="text-[10.5px] sm:text-[11px] font-extrabold text-[#176BFF] bg-[#176BFF]/10 border border-[#176BFF]/20 px-2 sm:px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-2xs shrink-0">
              {filteredProducts.length} Models
            </span>
          </div>

          {/* Centered Sticky In-Place Search Bar */}
          <div className="relative flex-1 max-w-xl w-full mx-auto md:mx-4">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-[#176BFF] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search in ${selectedCategory === 'all' ? 'all 51 products' : getPageTitle()} (e.g. 65QGT4K, Inverter, 5-Star)...`}
                className="w-full pl-10 pr-9 py-2 rounded-full bg-white/95 hover:bg-white focus:bg-white text-xs font-semibold text-[#101B35] placeholder:text-[#94A3B8] border border-slate-200/80 focus:border-[#176BFF] focus:ring-2 focus:ring-[#176BFF]/20 shadow-xs transition-all outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 p-1 rounded-full text-slate-400 hover:text-[#101B35] hover:bg-slate-100 transition-colors"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Subtitle Description */}
          <p className="text-[11px] sm:text-xs text-[#64748B] max-w-xs xl:max-w-md truncate shrink-0 hidden xl:block text-right">
            {getPageSubtitle()}
          </p>

        </div>
      </div>

      {/* 3. Active Filters Chips Strip */}
      {(searchQuery.trim() || selectedSizes.length > 0 || selectedCapacities.length > 0 || selectedType !== 'all' || selectedStar !== 'all' || selectedTech !== 'all' || selectedOS !== 'all' || maxPrice < 250000 || selectedCategory !== 'all') && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-[#64748B] font-semibold mr-1">Active Filters:</span>
          {searchQuery.trim() && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs font-semibold">
              Search: "{searchQuery}"
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setSearchQuery('')} />
            </span>
          )}
          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs">
              Category: {selectedCategory}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => handleCategorySelect('all')} />
            </span>
          )}
          {selectedType !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs capitalize">
              Type: {selectedType.replace('-', ' ')}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setSelectedType('all')} />
            </span>
          )}
          {selectedSizes.map(size => (
            <span key={size} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs">
              {size}" Screen
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => toggleSize(size)} />
            </span>
          ))}
          {selectedTech !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs font-semibold uppercase">
              Tech: {selectedTech}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setSelectedTech('all')} />
            </span>
          )}
          {selectedOS !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs font-semibold">
              OS: {selectedOS === 'google' ? 'Google TV' : selectedOS === 'webos' ? 'LG WebOS' : 'Cloud Smart'}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setSelectedOS('all')} />
            </span>
          )}
          {selectedCapacities.map(cap => (
            <span key={cap} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs">
              Capacity: {cap} {selectedCategory === 'Washing' ? 'KG' : selectedCategory === 'Refrigerator' ? 'L' : 'Ton'}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => toggleCapacity(cap)} />
            </span>
          ))}
          {selectedStar !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs">
              {selectedStar}-Star Energy
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setSelectedStar('all')} />
            </span>
          )}
          {maxPrice < 250000 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/25 shadow-xs font-semibold">
              Under ₹{maxPrice.toLocaleString('en-IN')}
              <X className="w-3 h-3 cursor-pointer hover:text-[#101B35]" onClick={() => setMaxPrice(250000)} />
            </span>
          )}
          <button
            onClick={resetAllFilters}
            className="text-[11px] text-[#64748B] hover:text-[#176BFF] underline ml-2 font-medium"
          >
            Clear All
          </button>
        </div>
      )}

      {/* 4. Main Catalog Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
        
        {/* SIDEBAR FILTERS (DESKTOP) */}
        <aside className="hidden lg:block space-y-5 bg-white/95 backdrop-blur-xl border border-slate-200/90 p-6 rounded-3xl shadow-[0_10px_28px_rgba(16,27,53,0.06)] h-fit lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101B35] flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#176BFF]" />
              <span>Filters & Specs</span>
            </h3>
            <button
              onClick={resetAllFilters}
              className="text-xs text-[#176BFF] hover:underline flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          <FilterControls />
        </aside>

        {/* MAIN PRODUCT LISTING */}
        <div className="lg:col-span-3 space-y-5">
          
          {/* Sorting & Filter Trigger Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white/80 backdrop-blur-xl border border-white/95 px-5 py-3 rounded-2xl text-xs shadow-xs">
            <span className="text-[#64748B]">
              Showing <strong className="text-[#101B35]">{filteredProducts.length}</strong> products matching your criteria
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#176BFF] border border-[#176BFF]/30 text-xs font-bold shadow-xs active:scale-95 transition-all"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters & Specs</span>
                {(selectedSizes.length > 0 || selectedCapacities.length > 0 || selectedType !== 'all' || selectedStar !== 'all' || selectedTech !== 'all' || selectedOS !== 'all' || maxPrice < 250000) && (
                  <span className="w-2 h-2 rounded-full bg-[#176BFF]" />
                )}
              </button>

              <div className="flex items-center gap-2">
                <span className="text-[#64748B]">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#F8FAFF] border border-slate-200 rounded-full text-[#101B35] text-xs px-3 py-1.5 focus:outline-none focus:border-[#176BFF] cursor-pointer font-medium"
                >
                  <option value="featured">Featured First</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Top Customer Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="py-24 text-center">
              <div className="w-10 h-10 rounded-full border-2 border-[#176BFF] border-t-transparent animate-spin mx-auto mb-4" />
              <p className="text-xs text-[#64748B]">Loading catalog models and high-resolution visuals...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-24 text-center bg-white/70 border border-white rounded-3xl p-8 space-y-4 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-[#176BFF]/10 flex items-center justify-center text-[#176BFF] mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-[#101B35]">No products match your current filters</h3>
              <p className="text-xs text-[#64748B] max-w-md mx-auto">
                Try widening your budget, resetting category selections, or clicking below to view the entire catalogue.
              </p>
              <button
                onClick={resetAllFilters}
                className="btn-primary-blue px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider inline-block"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProducts.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* 5. MOBILE FILTER DRAWER MODAL */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop Blur */}
          <div
            className="fixed inset-0 bg-[#101B35]/50 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileFilterOpen(false)}
          />

          {/* Slide-out Drawer Panel */}
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#F8FAFF]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#176BFF]" />
                <h3 className="text-sm font-bold text-[#101B35]">Filters & Specifications</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#176BFF]/10 text-[#176BFF]">
                  {filteredProducts.length} Results
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={resetAllFilters}
                  className="text-xs text-[#176BFF] hover:underline font-semibold"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-[#101B35] hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Filters Body */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
              <FilterControls isMobile={true} />
            </div>

            {/* Sticky Action Footer */}
            <div className="p-4 border-t border-slate-100 bg-white shadow-lg">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="btn-primary-blue w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
              >
                <span>View {filteredProducts.length} Matching Products</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
