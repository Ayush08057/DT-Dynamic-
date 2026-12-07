import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  AlertCircle,
  UploadCloud,
  Eye,
  FileText,
  Sliders,
  Tv,
  Cpu,
  Volume2,
  Zap,
  CheckCircle2,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { api } from '../services/api';

export default function ProductManagement() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Active perspective tab for dynamic image editor
  const [activePerspective, setActivePerspective] = useState('primary');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const fileInputRef = useRef(null);

  // Preset catalogue choices (including all 6 official models from the PDF & extracted brochure sheets)
  const presetImages = [
    { label: '65" Flagship 4K UHD QLED TV (DT 65QGT4K)', path: '/images/televisions/dt-65qgt4k.webp', category: 'TV', perspective: 'primary' },
    { label: '65" Flagship Lifestyle Room Showcase', path: '/images/televisions/dt-65qgt4k-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '65" Official Spec Sheet / Brochure', path: '/images/brochures/dt-65qgt4k-brochure.webp', category: 'TV', perspective: 'brochure' },
    
    { label: '55" Google QLED TV (DT 55QGT4K)', path: '/images/televisions/dt-55qgt4k.webp', category: 'TV', perspective: 'primary' },
    { label: '55" QLED Lifestyle Room Showcase', path: '/images/televisions/dt-55qgt4k-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '55" Official Spec Sheet / Brochure', path: '/images/brochures/dt-55qgt4k-brochure.webp', category: 'TV', perspective: 'brochure' },
    
    { label: '43" QLED WebOS 4K TV (DT 43WB4K)', path: '/images/televisions/dt-43wb4k.webp', category: 'TV', perspective: 'primary' },
    { label: '43" WebOS Lifestyle Room Showcase', path: '/images/televisions/dt-43wb4k-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '43" WebOS Official Spec Sheet', path: '/images/brochures/dt-43wb4k-brochure.webp', category: 'TV', perspective: 'brochure' },

    { label: '43" Google TV FHD QLED (DT 43GTVQFHD)', path: '/images/televisions/dt-43gtvqfhd.webp', category: 'TV', perspective: 'primary' },
    { label: '43" Google FHD Lifestyle Room Showcase', path: '/images/televisions/dt-43gtvqfhd-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '43" Google FHD Spec Sheet', path: '/images/brochures/dt-43gtvqfhd-brochure.webp', category: 'TV', perspective: 'brochure' },

    { label: '43" Smart LED TV (DT 43512)', path: '/images/televisions/dt-43512.webp', category: 'TV', perspective: 'primary' },
    { label: '43" Smart LED Lifestyle Room Showcase', path: '/images/televisions/dt-43512-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '43" Smart LED Spec Sheet', path: '/images/brochures/dt-43512-brochure.webp', category: 'TV', perspective: 'brochure' },

    { label: '32" Smart LED TV (DT 32512)', path: '/images/televisions/dt-32512.webp', category: 'TV', perspective: 'primary' },
    { label: '32" Smart LED Lifestyle Room Showcase', path: '/images/televisions/dt-32512-lifestyle.webp', category: 'TV', perspective: 'lifestyle' },
    { label: '32" Smart LED Spec Sheet', path: '/images/brochures/dt-32512-brochure.webp', category: 'TV', perspective: 'brochure' },

    { label: 'DT Aura Series Flagship Hero Showcase', path: '/images/televisions/dt-aura-hero-flagship.webp', category: 'TV', perspective: 'primary' },

    { label: 'Front-Load Washing Machine', path: '/images/carousel-washing-machine.jpg', category: 'Washing', perspective: 'primary' },
    { label: 'Top-Load Washing Machine', path: '/images/wm-fully-automatic.jpg', category: 'Washing', perspective: 'primary' },
    { label: 'Convertible Refrigerator', path: '/images/carousel-refrigerator.jpg', category: 'Refrigerator', perspective: 'primary' },
    { label: '5-Star Dual Inverter AC', path: '/images/carousel-ac.jpg', category: 'AC', perspective: 'primary' },
    { label: '240W Dolby Soundbar', path: '/images/carousel-soundbar.jpg', category: 'Audio', perspective: 'primary' }
  ];

  // Perspective definitions
  const perspectives = [
    { id: 'primary', label: 'Primary Hero', description: 'Catalog card & primary store showcase' },
    { id: 'front', label: 'Front Profile', description: 'Direct front studio view' },
    { id: 'lifestyle', label: 'Lifestyle Showcase', description: 'Living room luxury showcase' },
    { id: 'brochure', label: 'Spec Sheet / PDF', description: 'Manufacturer technical catalogue sheet' },
    { id: 'side', label: 'Side / Angle', description: 'Side profile & bezel depth' },
    { id: 'back', label: 'Rear & Ports', description: 'Rear connectivity & audio panel' }
  ];

  // Default initial form state
  const defaultFormData = {
    name: '',
    category: 'Televisions',
    modelNumber: '',
    mrp: '',
    sellingPrice: '',
    discountPercent: '',
    badge: 'Special Offer',
    stockCount: 50,
    heroHighlight: '',
    images: {
      primary: '/images/televisions/dt-65qgt4k.webp',
      front: '/images/televisions/dt-65qgt4k.webp',
      lifestyle: '/images/televisions/dt-65qgt4k-lifestyle.webp',
      brochure: '/images/brochures/dt-65qgt4k-brochure.webp',
      side: '/images/televisions/dt-65qgt4k.webp',
      back: '/images/televisions/dt-65qgt4k.webp'
    },
    // Technical Specifications
    screenSize: 55,
    resolution: '3840 x 2160 (4K Ultra HD)',
    displayTech: 'Quantum Dot QLED Panel',
    operatingSystem: 'Google TV 5.0 (Android 14)',
    ram: '2 GB',
    rom: '16 GB',
    audioOutput: '60W Dolby Atmos Soundbar',
    powerConsumption: '150W',
    warranty: '2-Year Comprehensive Pan-India Warranty',
    // Appliance specifics
    capacity: 7.5,
    type: 'fully-automatic',
    star: 5
  };

  const [formData, setFormData] = useState(defaultFormData);

  const loadProducts = async () => {
    setLoading(true);
    const [res, catRes] = await Promise.all([api.getProducts(), api.getCategories()]);
    setProducts(res.products || []);
    setCategories(catRes.categories || []);
    setLoading(false);
  };

  const isTVCategory = (cat) => /tv|television|qled|webos|google/i.test(cat || '');

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    const addCategory = searchParams.get('addCategory');
    if (addCategory) {
      setEditingProduct(null);
      setFormData({
        ...defaultFormData,
        category: addCategory
      });
      setShowAddModal(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams]);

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

  // Image manipulation for active perspective
  const handleImageChangeForActivePerspective = (newUrl) => {
    setFormData(prev => ({
      ...prev,
      images: {
        ...prev.images,
        [activePerspective]: newUrl,
        // If updating primary and front is identical, keep in sync
        ...(activePerspective === 'primary' && !prev.images?.front ? { front: newUrl } : {})
      }
    }));
  };

  // File Upload Handler (Converts to Base64 and pushes to Backend)
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WebP, etc.)');
      return;
    }

    setIsUploading(true);
    setUploadSuccessMsg('');

    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64Data = reader.result;
        const uploadRes = await api.uploadImage(base64Data, file.name);

        if (uploadRes && uploadRes.url) {
          handleImageChangeForActivePerspective(uploadRes.url);
          setUploadSuccessMsg(`Uploaded "${file.name}" to ${activePerspective.toUpperCase()} view!`);
          setTimeout(() => setUploadSuccessMsg(''), 4000);
        } else {
          // Fallback to client-side data url if backend offline
          handleImageChangeForActivePerspective(base64Data);
          setUploadSuccessMsg(`Image staged for ${activePerspective.toUpperCase()}!`);
          setTimeout(() => setUploadSuccessMsg(''), 4000);
        }
      } catch (err) {
        console.error('File Upload Error:', err);
        alert('Failed to upload image. Please try again or provide an image URL.');
      } finally {
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOpenAdd = () => {
    setFormData({
      ...defaultFormData,
      modelNumber: 'DT ' + Math.floor(1000 + Math.random() * 9000),
      mrp: 49990,
      sellingPrice: 32990,
      discountPercent: 34,
      badge: 'Inaugural Offer',
      stockCount: 40,
      heroHighlight: 'Luxury Engineering with Smart Inverter Intelligence & 2-Year Pan-India Home Service Warranty'
    });
    setActivePerspective('primary');
    setShowAddModal(true);
  };

  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setActivePerspective('primary');
    setFormData({
      name: product.name || '',
      category: product.category || 'TV',
      modelNumber: product.modelNumber || '',
      mrp: product.mrp || 0,
      sellingPrice: product.sellingPrice || 0,
      discountPercent: product.discountPercent || Math.round(((product.mrp - product.sellingPrice) / (product.mrp || 1)) * 100),
      badge: product.badge || 'Special Offer',
      stockCount: product.stockCount !== undefined ? product.stockCount : 25,
      heroHighlight: product.heroHighlight || '',
      images: {
        primary: product.images?.primary || product.image || '/images/televisions/dt-65qgt4k.webp',
        front: product.images?.front || product.images?.primary || product.image || '/images/televisions/dt-65qgt4k.webp',
        lifestyle: product.images?.lifestyle || '/images/televisions/dt-65qgt4k-lifestyle.webp',
        brochure: product.images?.brochure || '',
        side: product.images?.side || '',
        back: product.images?.back || ''
      },
      screenSize: product.screenSize || 55,
      resolution: product.resolution || (product.specifications?.display?.resolution || '3840 x 2160 (4K UHD)'),
      displayTech: product.displayTech || (product.specifications?.display?.type || 'Quantum Dot QLED Panel'),
      operatingSystem: product.operatingSystem || 'Google TV 5.0 (Android 14)',
      ram: product.ram || (product.specifications?.hardware?.ram || '2 GB'),
      rom: product.rom || (product.specifications?.hardware?.rom || '16 GB'),
      audioOutput: product.audioOutput || '60W Dolby Atmos Soundbar',
      powerConsumption: product.powerConsumption || (product.specifications?.general?.power || '150W'),
      warranty: product.warranty || '2-Year Comprehensive Pan-India Warranty',
      capacity: product.capacity || 7.5,
      type: product.type || 'fully-automatic',
      star: product.star || 5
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
        primary: formData.images.primary,
        front: formData.images.front || formData.images.primary,
        lifestyle: formData.images.lifestyle || formData.images.primary,
        brochure: formData.images.brochure || formData.images.primary,
        side: formData.images.side || formData.images.primary,
        back: formData.images.back || formData.images.primary
      },
      image: formData.images.primary,
      screenSize: isTVCategory(formData.category) ? Number(formData.screenSize) : undefined,
      resolution: formData.resolution,
      displayTech: formData.displayTech,
      operatingSystem: formData.operatingSystem,
      ram: formData.ram,
      rom: formData.rom,
      audioOutput: formData.audioOutput,
      powerConsumption: formData.powerConsumption,
      warranty: formData.warranty,
      capacity: /washing|refrigerator|ac|air/i.test(formData.category) ? Number(formData.capacity) : undefined,
      type: formData.type,
      star: /ac|air/i.test(formData.category) ? Number(formData.star) : undefined,
      keyHighlights: isTVCategory(formData.category)
        ? [
            `${formData.screenSize}-inch ${formData.displayTech}`,
            `${formData.resolution} Ultra-Crisp Display`,
            `${formData.operatingSystem} Smart Platform`,
            `${formData.audioOutput} Audio`,
            formData.warranty
          ]
        : [
            formData.heroHighlight || formData.name,
            formData.warranty
          ],
      specifications: {
        display: {
          size: `${formData.screenSize} inches`,
          resolution: formData.resolution,
          type: formData.displayTech
        },
        smartFeatures: {
          os: formData.operatingSystem
        },
        audio: {
          output: formData.audioOutput
        },
        hardware: {
          ram: formData.ram,
          rom: formData.rom
        },
        general: {
          power: formData.powerConsumption,
          warranty: formData.warranty
        }
      }
    };

    try {
      await api.createProduct(newProduct);
      setShowAddModal(false);
      await loadProducts();
      alert(`Success: Added "${newProduct.name}" to Aura Catalog!`);
    } catch (err) {
      alert(err?.response?.data?.message || err?.message || 'Failed to save product. Please try again.');
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedFields = {
      name: formData.name,
      modelNumber: formData.modelNumber,
      category: formData.category,
      mrp: Number(formData.mrp),
      sellingPrice: Number(formData.sellingPrice),
      discountPercent: Number(formData.discountPercent),
      badge: formData.badge,
      stockCount: Number(formData.stockCount),
      heroHighlight: formData.heroHighlight,
      images: {
        ...editingProduct.images,
        ...formData.images
      },
      image: formData.images.primary,
      screenSize: formData.category === 'TV' ? Number(formData.screenSize) : editingProduct.screenSize,
      resolution: formData.resolution,
      displayTech: formData.displayTech,
      operatingSystem: formData.operatingSystem,
      ram: formData.ram,
      rom: formData.rom,
      audioOutput: formData.audioOutput,
      powerConsumption: formData.powerConsumption,
      warranty: formData.warranty,
      specifications: {
        ...(editingProduct.specifications || {}),
        display: {
          ...(editingProduct.specifications?.display || {}),
          resolution: formData.resolution,
          type: formData.displayTech
        },
        smartFeatures: {
          ...(editingProduct.specifications?.smartFeatures || {}),
          os: formData.operatingSystem
        },
        audio: {
          ...(editingProduct.specifications?.audio || {}),
          output: formData.audioOutput
        },
        hardware: {
          ...(editingProduct.specifications?.hardware || {}),
          ram: formData.ram,
          rom: formData.rom
        },
        general: {
          ...(editingProduct.specifications?.general || {}),
          power: formData.powerConsumption,
          warranty: formData.warranty
        }
      }
    };

    await api.updateProduct(editingProduct._id, updatedFields);
    setEditingProduct(null);
    await loadProducts();
    alert(`Success: Updated images, specs & prices for "${formData.name}"!`);
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to remove "${name}" from the catalog?`)) {
      await api.deleteProduct(id);
      await loadProducts();
    }
  };

  const handleStockAdjust = async (product, delta) => {
    const newStock = Math.max(0, (product.stockCount || 0) + delta);
    await api.updateProduct(product._id, { stockCount: newStock, inStock: newStock > 0 });
    setProducts(products.map(p => p._id === product._id ? { ...p, stockCount: newStock, inStock: newStock > 0 } : p));
  };

  const handleToggleStockStatus = async (product) => {
    const currentlyOut = product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0);
    const nextInStock = currentlyOut;
    const nextCount = nextInStock ? (product.stockCount > 0 ? product.stockCount : 25) : 0;
    await api.updateProduct(product._id, { inStock: nextInStock, stockCount: nextCount });
    setProducts(products.map(p => p._id === product._id ? { ...p, inStock: nextInStock, stockCount: nextCount } : p));
  };

  // Filtered display list
  const filteredList = products.filter(p => {
    const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.modelNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    if (categoryFilter === 'all') return matchesSearch;
    if (categoryFilter === 'TV') return matchesSearch && (p.screenSize || ['google tvs', 'qled tvs', 'webos tvs', 'smart led tvs', 'led tv'].includes(p.category?.toLowerCase()));
    return matchesSearch && p.category?.toLowerCase().includes(categoryFilter.toLowerCase());
  });

  // Reusable Image Gallery & Dynamic Uploader Sub-Component
  const renderImageManager = () => {
    const currentActiveUrl = formData.images[activePerspective] || '';

    return (
      <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-[#176BFF]/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/80 pb-3">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#176BFF] flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4" />
              Dynamic Multi-Perspective & Brochure Gallery
            </span>
            <p className="text-[11px] text-[#64748B] mt-0.5">
              Upload custom images, set catalog spec sheets, or pick from the Aura catalogue library.
            </p>
          </div>
          <span className="text-[11px] font-bold text-[#101B35] bg-white px-2.5 py-1 rounded-full border border-slate-200 shrink-0">
            Active: <span className="text-[#176BFF]">{perspectives.find(p => p.id === activePerspective)?.label}</span>
          </span>
        </div>

        {/* Perspective View Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {perspectives.map(p => {
            const hasImg = Boolean(formData.images[p.id]);
            const isSelected = activePerspective === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePerspective(p.id)}
                className={`p-2 rounded-xl text-left border transition-all flex flex-col justify-between h-20 ${
                  isSelected
                    ? 'bg-white border-[#176BFF] shadow-sm ring-2 ring-[#176BFF]/20'
                    : 'bg-white/60 border-slate-200 hover:bg-white text-[#64748B]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold truncate ${isSelected ? 'text-[#176BFF]' : 'text-[#101B35]'}`}>
                    {p.label}
                  </span>
                  {hasImg ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-slate-300 shrink-0" />
                  )}
                </div>
                
                {hasImg ? (
                  <div className="w-full h-8 overflow-hidden rounded bg-slate-50 border border-slate-100 flex items-center justify-center">
                    <img src={formData.images[p.id]} alt={p.label} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <span className="text-[9px] text-[#94A3B8] italic">No image set</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Perspective Editor Box */}
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-xl border border-slate-200 bg-[#F8FAFF] p-1 shrink-0 flex items-center justify-center overflow-hidden">
                {currentActiveUrl ? (
                  <img src={currentActiveUrl} alt="Active Preview" className="w-full h-full object-contain" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-[#94A3B8]" />
                )}
              </div>
              <div>
                <span className="text-xs font-bold text-[#101B35] block">
                  {perspectives.find(p => p.id === activePerspective)?.label}
                </span>
                <span className="text-[11px] text-[#64748B] block">
                  {perspectives.find(p => p.id === activePerspective)?.description}
                </span>
                {currentActiveUrl && (
                  <a
                    href={currentActiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-[#176BFF] hover:underline inline-flex items-center gap-1 font-mono mt-0.5"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Open image in new tab
                  </a>
                )}
              </div>
            </div>

            {/* Upload Button */}
            <div className="shrink-0 flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="btn-primary-blue flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs shadow-xs hover:shadow-md transition-all disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>{isUploading ? 'Uploading & Publishing...' : 'Upload Image File'}</span>
              </button>
            </div>
          </div>

          {/* Success Notification */}
          {uploadSuccessMsg && (
            <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{uploadSuccessMsg}</span>
            </div>
          )}

          {/* Direct URL input */}
          <div>
            <label className="text-[11px] font-semibold text-[#64748B] block mb-1">
              Image Path / Web URL for {perspectives.find(p => p.id === activePerspective)?.label}:
            </label>
            <input
              type="text"
              placeholder="e.g. /images/televisions/dt-65qgt4k.webp or https://..."
              value={currentActiveUrl}
              onChange={(e) => handleImageChangeForActivePerspective(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-mono text-xs focus:outline-none focus:border-[#176BFF]"
            />
          </div>

          {/* Quick-Pick From Aura Catalogue Presets */}
          <div>
            <span className="text-[11px] font-bold text-[#64748B] block mb-1.5">
              Or pick from Aura Catalogue Presets:
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-1 bg-[#F8FAFF] rounded-xl border border-slate-200/60">
              {presetImages.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleImageChangeForActivePerspective(preset.path)}
                  className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all text-left truncate max-w-xs ${
                    currentActiveUrl === preset.path
                      ? 'bg-[#176BFF] text-white border-[#176BFF] font-bold'
                      : 'bg-white text-[#101B35] hover:bg-slate-100 border-slate-200'
                  }`}
                  title={preset.path}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    );
  };

  // Reusable Specifications Editor Sub-Component
  const renderSpecsEditor = () => {
    return (
      <div className="p-4 rounded-2xl bg-[#F8FAFF] border border-[#176BFF]/20 space-y-3">
        <span className="text-xs font-black uppercase tracking-wider text-[#176BFF] flex items-center gap-1.5">
          <Sliders className="w-4 h-4" />
          Technical Specifications & Hardware Parameters
        </span>

        {formData.category === 'TV' ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Screen Size (Inches)</label>
                <input
                  type="number"
                  value={formData.screenSize}
                  onChange={(e) => setFormData({ ...formData, screenSize: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Display Resolution</label>
                <input
                  type="text"
                  placeholder="e.g. 3840 x 2160 (4K Ultra HD)"
                  value={formData.resolution}
                  onChange={(e) => setFormData({ ...formData, resolution: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Display Technology</label>
                <input
                  type="text"
                  placeholder="e.g. Quantum Dot QLED Panel"
                  value={formData.displayTech}
                  onChange={(e) => setFormData({ ...formData, displayTech: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Operating System</label>
                <input
                  type="text"
                  placeholder="e.g. Google TV 5.0 (Android 14) / WebOS / GAYA"
                  value={formData.operatingSystem}
                  onChange={(e) => setFormData({ ...formData, operatingSystem: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">RAM Capacity</label>
                <input
                  type="text"
                  placeholder="e.g. 2 GB or 512 MB"
                  value={formData.ram}
                  onChange={(e) => setFormData({ ...formData, ram: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Internal Storage (ROM)</label>
                <input
                  type="text"
                  placeholder="e.g. 16 GB or 4 GB"
                  value={formData.rom}
                  onChange={(e) => setFormData({ ...formData, rom: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Audio System & Output</label>
                <input
                  type="text"
                  placeholder="e.g. 60W Dolby Atmos Soundbar"
                  value={formData.audioOutput}
                  onChange={(e) => setFormData({ ...formData, audioOutput: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Power Consumption</label>
                <input
                  type="text"
                  placeholder="e.g. 150W"
                  value={formData.powerConsumption}
                  onChange={(e) => setFormData({ ...formData, powerConsumption: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Warranty Coverage</label>
                <input
                  type="text"
                  placeholder="e.g. 2-Year Comprehensive Pan-India Warranty"
                  value={formData.warranty}
                  onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Capacity (KG / LTR / Ton)</label>
              <input
                type="number"
                step="0.1"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
              />
            </div>

            <div>
              <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Appliance Type</label>
              <input
                type="text"
                placeholder="e.g. fully-automatic, inverter split"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
              />
            </div>

            <div>
              <label className="text-[11px] text-[#64748B] font-semibold block mb-1">Energy Star Rating (1-5)</label>
              <input
                type="number"
                min="1"
                max="5"
                value={formData.star}
                onChange={(e) => setFormData({ ...formData, star: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-[#101B35] font-bold focus:outline-none focus:border-[#176BFF]"
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Header with Add Product Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/85 backdrop-blur-xl border border-white/95 p-6 rounded-3xl shadow-[0_10px_28px_rgba(23,107,255,0.06)]">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Aura Dynamic Catalog & Multimedia Engine
          </span>
          <h1 className="text-2xl font-black text-[#101B35] tracking-tight mt-1">
            Product & Image Management
          </h1>
          <p className="text-xs text-[#64748B] mt-1">
            Add new appliances, upload custom product images, configure multi-perspective galleries, edit technical spec sheets, and update real-time pricing.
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
                <th className="py-3.5 px-4">Gallery Perspectives</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-[#64748B]">Loading catalog items...</td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-12 text-center text-[#64748B]">No products match your search.</td>
                </tr>
              ) : (
                filteredList.map(product => {
                  const hasBrochure = Boolean(product.images?.brochure);
                  const hasLifestyle = Boolean(product.images?.lifestyle);

                  return (
                    <tr key={product._id} className="hover:bg-[#F0F6FF]/40 transition-colors">
                      
                      {/* Thumbnail & Title */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images?.primary || product.image || '/images/televisions/dt-65qgt4k.webp'}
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
                            {product.discountPercent || Math.round(((product.mrp - product.sellingPrice) / (product.mrp || 1)) * 100)}% OFF
                          </span>
                          {product.badge && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-[#D6AD55]/20 text-[#B8903B] border border-[#D6AD55]/40">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Gallery Perspectives Badges */}
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {hasLifestyle && (
                            <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[9px] font-semibold text-blue-700 border border-blue-200">
                              Lifestyle
                            </span>
                          )}
                          {hasBrochure && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[9px] font-semibold text-emerald-700 border border-emerald-200">
                              Spec Sheet
                            </span>
                          )}
                          {!hasLifestyle && !hasBrochure && (
                            <span className="text-[10px] text-slate-400">Standard</span>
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
                            onClick={() => handleToggleStockStatus(product)}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                              product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0)
                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                            }`}
                            title="Click to toggle In Stock / Out of Stock"
                          >
                            {product.inStock === false || (product.stockCount !== undefined && Number(product.stockCount) <= 0) ? 'Out of Stock' : 'In Stock'}
                          </button>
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
                            title="Edit Images, Specs, Prices & Offers"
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. MODAL: ADD NEW PRODUCT */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#101B35]/40 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white/95 backdrop-blur-2xl border border-white/95 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
            
            <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 sm:py-5 border-b border-slate-100 bg-white/95">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#176BFF]" />
                <h3 className="text-lg font-bold text-[#101B35]">Add New Product to Aura Catalog</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close Add Product Form"
                title="Close"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-[#64748B] hover:text-[#101B35] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAdd} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5 text-xs">
              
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
                    {categories.length > 0 ? (
                      categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="Televisions">Televisions</option>
                        <option value="Washing Machines">Washing Machines</option>
                        <option value="Refrigerators">Refrigerators</option>
                        <option value="Audio & Sound">Audio &amp; Sound</option>
                        <option value="Air Conditioners">Air Conditioners</option>
                      </>
                    )}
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

                {formData.mrp && formData.sellingPrice && (
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">Customer Preview:</span>
                    <span className="text-[#101B35] font-bold">
                      Pay <strong className="text-[#176BFF]">₹{Number(formData.sellingPrice).toLocaleString('en-IN')}</strong> (Saved ₹{(Number(formData.mrp) - Number(formData.sellingPrice)).toLocaleString('en-IN')} • {formData.discountPercent}% OFF)
                    </span>
                  </div>
                )}
              </div>

              {/* DYNAMIC IMAGE UPLOADER & MULTI-PERSPECTIVE MANAGER */}
              {renderImageManager()}

              {/* TECHNICAL SPECIFICATIONS & HARDWARE PARAMETERS */}
              {renderSpecsEditor()}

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

      {/* 5. MODAL: EDIT PRODUCT (IMAGES, SPECS, PRICES & OFFERS) */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-[#101B35]/40 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center">
          <div className="relative bg-white/95 backdrop-blur-2xl border border-white/95 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
            
            <div className="shrink-0 flex items-center justify-between px-6 sm:px-8 py-4 sm:py-5 border-b border-slate-100 bg-white/95">
              <div>
                <span className="text-[10px] font-bold uppercase text-[#176BFF] tracking-wider block">Comprehensive Product & Gallery Editor</span>
                <h3 className="text-lg font-bold text-[#101B35] truncate max-w-md">{editingProduct.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                aria-label="Close Edit Product Form"
                title="Close"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-[#64748B] hover:text-[#101B35] flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-5 text-xs">
              
              {/* Product Title & Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Model Number</label>
                  <input
                    type="text"
                    required
                    value={formData.modelNumber}
                    onChange={(e) => setFormData({ ...formData, modelNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-200 text-[#101B35] font-mono focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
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

              {/* DYNAMIC IMAGE UPLOADER & MULTI-PERSPECTIVE MANAGER */}
              {renderImageManager()}

              {/* TECHNICAL SPECIFICATIONS & HARDWARE PARAMETERS */}
              {renderSpecsEditor()}

              {/* Stock Level & Promotional Highlight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                <div>
                  <label className="text-[#64748B] font-semibold block mb-1">Key Promotional Highlight</label>
                  <input
                    type="text"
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
                  <span>Update Product, Images & Specs</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
