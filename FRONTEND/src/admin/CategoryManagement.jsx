import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layers, Plus, Edit2, Trash2, X, Check, Image as ImageIcon } from 'lucide-react';
import { api } from '../services/api';

export default function CategoryManagement() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [name, setName] = useState('');
  const [image, setImage] = useState('/images/televisions/dt-65qgt4k.webp');
  const [error, setError] = useState('');

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await api.getCategories();
      setCategories(res.categories || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const openAdd = () => {
    setEditingCat(null);
    setName('');
    setImage('/images/televisions/dt-65qgt4k.webp');
    setError('');
    setShowModal(true);
  };

  const openEdit = (cat) => {
    setEditingCat(cat);
    setName(cat.name || '');
    setImage(cat.image || '/images/televisions/dt-65qgt4k.webp');
    setError('');
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingCat) {
        await api.updateCategory(editingCat.id, { name, image });
      } else {
        await api.createCategory({ name, image });
      }
      setShowModal(false);
      await loadCategories();
    } catch (err) {
      setError(err.message || 'Could not save category');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    await api.deleteCategory(id);
    await loadCategories();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-[#176BFF] uppercase tracking-widest block">
            Dynamic Storefront Taxonomy
          </span>
          <h1 className="text-3xl font-black text-[#101B35] tracking-tight mt-1">
            Categories ({categories.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="btn-primary-blue inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {loading ? (
        <div className="text-xs text-[#64748B] py-12">Loading categories...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white/92 backdrop-blur-xl border border-slate-200/80 rounded-3xl p-5 flex flex-col justify-between gap-4 shadow-[0_10px_28px_rgba(16,27,53,0.06)]"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 p-2 flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src={cat.image || '/images/televisions/dt-65qgt4k.webp'}
                    alt={cat.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono font-bold text-[#176BFF] uppercase block truncate">
                    /{cat.slug}
                  </span>
                  <h3 className="text-base font-bold text-[#101B35] truncate">{cat.name}</h3>
                  <span className="text-xs text-[#64748B] font-medium">
                    {cat.count || 0} {cat.count === 1 ? 'Model' : 'Models'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => navigate(`/admin/products?addCategory=${encodeURIComponent(cat.name)}`)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full btn-primary-blue text-xs font-bold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Product</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F8FAFF] hover:bg-[#EBF2FF] border border-slate-200 text-xs font-semibold text-[#101B35] hover:text-[#176BFF] transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-semibold text-red-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#101B35]/40 backdrop-blur-md p-4 flex items-center justify-center">
          <div className="relative bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl max-w-md w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#176BFF]" />
                <h3 className="text-base font-bold text-[#101B35]">
                  {editingCat ? 'Edit Category' : 'Add New Category'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close Category Form"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-[#64748B] hover:text-[#101B35] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-4 text-xs">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 font-semibold">
                  {error}
                </div>
              )}

              <div>
                <label className="text-[#64748B] font-semibold block mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Televisions, Smart Projectors"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-300/80 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                />
              </div>

              <div>
                <label className="text-[#64748B] font-semibold block mb-1">Category Showcase Image URL</label>
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#176BFF] shrink-0" />
                  <input
                    type="text"
                    placeholder="/images/televisions/dt-65qgt4k.webp"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFF] border border-slate-300/80 text-[#101B35] focus:outline-none focus:border-[#176BFF]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn-glass-secondary px-4 py-2 rounded-full font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary-blue inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-bold uppercase tracking-wider"
                >
                  <Check className="w-4 h-4" />
                  <span>{editingCat ? 'Update' : 'Create'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
