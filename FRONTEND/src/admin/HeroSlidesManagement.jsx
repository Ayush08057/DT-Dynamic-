import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, Plus, Trash2, Save, Upload } from 'lucide-react';
import { firebaseDb } from '../services/firebaseDb';

const DEFAULT_SLIDES = [
  {
    id: 'slide-1',
    badgeText: 'FLAGSHIP AURA QLED 2026',
    titleLine1: 'Cinematic Brilliance.',
    highlightPart: 'Pure Acoustics.',
    description: 'Experience 4K Quantum Dot visuals with integrated 60W Dolby Atmos audio.',
    image: '/images/dt-65qgt4k-lifestyle.webp',
    primaryBtnText: 'Explore Televisions',
    primaryBtnLink: '/shop?category=TV'
  }
];

const compressImageFile = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new window.Image();
      img.onload = () => {
        const maxW = 1400;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/webp', 0.78));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function HeroSlidesManagement() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    firebaseDb.getHeroSlides().then((data) => {
      setSlides(data.length > 0 ? data : DEFAULT_SLIDES);
      setLoading(false);
    });
  }, []);

  const handleAddSlide = () => {
    setSlides((prev) => [
      ...prev,
      {
        id: `slide-${Date.now()}`,
        badgeText: 'AURA SERIES',
        titleLine1: 'DT Dynamic',
        highlightPart: '4K QLED TV',
        description: 'Ultra-crisp 4K display with Dolby Vision & Google TV.',
        image: '/images/hero-slide-tv-flagship-panoramic.webp',
        primaryBtnText: 'Shop Now',
        primaryBtnLink: '/shop?category=TV'
      }
    ]);
  };

  const handleRemoveSlide = (id) => {
    setSlides((prev) => prev.filter((s) => s.id !== id));
  };

  const handleFieldChange = (id, field, value) => {
    setSlides((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
  };

  const isVideoUrl = (url = '') => /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url) || url.startsWith('data:video/');

  const handleImageUpload = async (id, file) => {
    if (!file) return;
    if (file.type.startsWith('video/')) {
      if (file.size > 700000) {
        setStatusMsg('Video file is larger than 700 KB. Please paste an MP4/WebM video URL in the Image/Media URL field for best performance.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => handleFieldChange(id, 'image', ev.target.result);
      reader.readAsDataURL(file);
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      handleFieldChange(id, 'image', compressed);
    } catch {
      setStatusMsg('Failed to process image. Please try another file.');
    }
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setStatusMsg('');
    const res = await firebaseDb.saveHeroSlides(slides);
    setSaving(false);
    if (res.success) {
      setStatusMsg('Hero slides saved to Cloud Firestore and live on the website!');
    } else {
      setStatusMsg(res.error || 'Failed to save hero slides.');
    }
  };

  if (loading) {
    return <div className="p-8 text-xs text-[#64748B]">Loading Hero Slides...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Home Page Carousel
          </span>
          <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Hero Section Slides ({slides.length})
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleAddSlide}
            className="px-4 py-2.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#101B35] hover:border-[#176BFF] inline-flex items-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4 text-[#176BFF]" />
            <span>Add Slide</span>
          </button>
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="btn-primary-blue px-5 py-2.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Hero Slides'}</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-2xl bg-[#EBF2FF] border border-[#176BFF]/25 text-xs font-semibold text-[#176BFF]">
          {statusMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5">
        {slides.map((slide, idx) => (
          <div key={slide.id} className="bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-[#176BFF] uppercase tracking-wider flex items-center gap-2">
                <ImageIcon className="w-4 h-4" />
                Slide #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => handleRemoveSlide(slide.id)}
                className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
              <div className="space-y-2">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#DCE5F4] border border-slate-200">
                  {isVideoUrl(slide.image) ? (
                    <video src={slide.image} autoPlay muted loop playsInline className="w-full h-full object-cover" />
                  ) : (
                    <img src={slide.image} alt={slide.titleLine1} className="w-full h-full object-cover" />
                  )}
                </div>
                <label className="w-full cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#F8FAFF] border border-slate-200 text-xs font-bold text-[#176BFF] hover:bg-[#EBF2FF] transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image / Video</span>
                  <input
                    type="file"
                    accept="image/*,video/mp4,video/webm"
                    className="hidden"
                    onChange={(e) => handleImageUpload(slide.id, e.target.files?.[0])}
                  />
                </label>
              </div>

              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-semibold text-[#64748B] block mb-1">Badge Text</label>
                  <input
                    type="text"
                    value={slide.badgeText || ''}
                    onChange={(e) => handleFieldChange(slide.id, 'badgeText', e.target.value)}
                    className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#64748B] block mb-1">Headline</label>
                  <input
                    type="text"
                    value={slide.titleLine1 || ''}
                    onChange={(e) => handleFieldChange(slide.id, 'titleLine1', e.target.value)}
                    className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#64748B] block mb-1">Highlight Text</label>
                  <input
                    type="text"
                    value={slide.highlightPart || ''}
                    onChange={(e) => handleFieldChange(slide.id, 'highlightPart', e.target.value)}
                    className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#64748B] block mb-1">Image URL</label>
                  <input
                    type="text"
                    value={slide.image || ''}
                    onChange={(e) => handleFieldChange(slide.id, 'image', e.target.value)}
                    className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-3 py-2"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-semibold text-[#64748B] block mb-1">Description</label>
                  <input
                    type="text"
                    value={slide.description || ''}
                    onChange={(e) => handleFieldChange(slide.id, 'description', e.target.value)}
                    className="w-full bg-[#F8FAFF] border border-slate-200 rounded-xl px-3 py-2"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
