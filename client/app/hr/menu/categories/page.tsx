"use client";

import React, { useState, useEffect } from "react";
import { LayoutGrid, Plus, Edit2, Trash2, Search, X, Activity, EyeOff } from "lucide-react";
import { httpClient } from "../../../lib/authService";
import { useToast } from "../../../components/Toast";

interface Category {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  item_count: number;
  image?: string;
}

const MOCK_CATEGORIES: Category[] = [
  { id: "1", name: "Biryani", description: "Authentic dum biryanis with rich spices", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=150&auto=format&fit=crop" },
  { id: "2", name: "South Indian", description: "Traditional breakfast and meals", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=150&auto=format&fit=crop" },
  { id: "3", name: "Pizza", description: "Wood-fired and classic crust pizzas", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=150&auto=format&fit=crop" },
  { id: "4", name: "Burgers", description: "Juicy patties and fresh buns", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop" },
  { id: "5", name: "Beverages", description: "Refreshing cold and hot drinks", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=150&auto=format&fit=crop" },
  { id: "6", name: "Desserts", description: "Sweet treats to end the meal", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=150&auto=format&fit=crop" },
  { id: "7", name: "Starters", description: "Appetizers to begin the feast", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=150&auto=format&fit=crop" },
  { id: "8", name: "Main Course", description: "Hearty and fulfilling curries & breads", is_active: true, item_count: 5, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=150&auto=format&fit=crop" },
];

export default function CategoriesPage() {
  const { success, error, ToastContainer } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    is_active: true,
    image: ""
  });
  const [isSaving, setIsSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === "image/png" || file.type === "image/jpeg")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const saved = localStorage.getItem("adminCategories_v2");
      if (saved) {
        setCategories(JSON.parse(saved));
      } else {
        setCategories(MOCK_CATEGORIES);
        localStorage.setItem("adminCategories_v2", JSON.stringify(MOCK_CATEGORIES));
      }
    } catch (err) {
      error("Error", "Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  const handleOpenModal = (cat?: Category) => {
    if (cat) {
      setEditingCategory(cat);
      setFormData({
        name: cat.name,
        description: cat.description,
        is_active: cat.is_active,
        image: cat.image || ""
      });
      setImagePreview(cat.image || null);
    } else {
      setEditingCategory(null);
      setFormData({ name: "", description: "", is_active: true, image: "" });
      setImagePreview(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setImagePreview(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      let updatedCategories = [...categories];
      if (editingCategory) {
        updatedCategories = updatedCategories.map(c => 
          c.id === editingCategory.id ? { ...c, ...formData } : c
        );
        success("Success", "Category updated successfully");
      } else {
        const newCategory = {
          id: Date.now().toString(),
          ...formData,
          item_count: 0
        };
        updatedCategories.push(newCategory);
        success("Success", "Category created successfully");
      }
      setCategories(updatedCategories);
      localStorage.setItem("adminCategories_v2", JSON.stringify(updatedCategories));
      handleCloseModal();
    } catch (err) {
      error("Error", "Failed to save category");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
      try {
        const updatedCategories = categories.filter(c => c.id !== id);
        setCategories(updatedCategories);
        localStorage.setItem("adminCategories_v2", JSON.stringify(updatedCategories));
        success("Success", "Category deleted");
      } catch (err) {
        error("Error", "Failed to delete category");
      }
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-8 pb-8 max-w-7xl mx-auto w-full">
      <ToastContainer />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <LayoutGrid size={24} strokeWidth={2} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Menu Categories</h1>
          </div>
          <p className="text-gray-500 font-medium ml-1">Organize your dishes and beverages into groups.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
            />
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-sm hover:shadow-md active:scale-95 whitespace-nowrap"
          >
            <Plus size={18} strokeWidth={2.5} /> Add Category
          </button>
        </div>
      </div>

      {/* Content Grid */}
      {loading ? (
        <div className="flex-1 flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center min-h-[400px] bg-white rounded-3xl border border-gray-100 border-dashed">
          <div className="p-4 bg-gray-50 rounded-full text-gray-400 mb-4">
            <LayoutGrid size={32} />
          </div>
          <h3 className="text-lg font-bold text-gray-800">No categories found</h3>
          <p className="text-gray-500 text-sm mt-1 mb-6 text-center max-w-sm">
            {search ? `No results match "${search}".` : "You haven't created any menu categories yet. Get started by adding your first one!"}
          </p>
          {!search && (
            <button onClick={() => handleOpenModal()} className="text-blue-600 font-bold hover:underline flex items-center gap-1">
              <Plus size={16} /> Create your first category
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              <div className="p-6 pb-5 border-b border-gray-50 flex-1 relative">
                {/* Status Badge */}
                <div className={`absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${cat.is_active ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-gray-100 text-gray-500 border border-gray-200'}`}>
                  {cat.is_active ? <Activity size={10} /> : <EyeOff size={10} />}
                  {cat.is_active ? "Active" : "Hidden"}
                </div>

                <h3 className="text-xl font-bold text-gray-800 pr-20 truncate">{cat.name}</h3>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed min-h-[40px]">
                  {cat.description || <span className="italic opacity-50">No description provided</span>}
                </p>

                <div className="mt-5 flex items-center gap-2">
                  <div className="flex items-center justify-center bg-gray-50 w-8 h-8 rounded-full border border-gray-100">
                    <span className="text-sm font-black text-gray-700">{cat.item_count || 0}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Dishes</span>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="bg-gray-50/50 p-3 flex justify-between items-center opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => handleDelete(cat.id, cat.name)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete category"
                >
                  <Trash2 size={16} strokeWidth={2} />
                </button>
                <button
                  onClick={() => handleOpenModal(cat)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 hover:border-blue-200 hover:text-blue-600 text-gray-600 rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <Edit2 size={14} /> Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl ring-1 ring-black/5 animate-slide-up">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                {editingCategory ? <Edit2 size={20} className="text-blue-600" /> : <Plus size={20} className="text-blue-600" />}
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h2>
              <button onClick={handleCloseModal} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
              <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
                <label
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center transition-all cursor-pointer group w-full relative overflow-hidden min-h-[140px] ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 text-gray-500 hover:bg-blue-50 hover:border-blue-400'}`}
                >
                  <input type="file" accept="image/png, image/jpeg" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                  {imagePreview ? (
                    <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all duration-300 shadow-sm ${isDragging ? 'bg-blue-200 scale-110' : 'bg-blue-100/50 group-hover:scale-110 group-hover:bg-blue-100'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                      </div>
                      <p className="font-bold text-gray-700 text-sm">
                        {isDragging ? 'Drop Image Here' : 'Upload Category Photo'}
                      </p>
                      <p className="text-xs font-medium text-gray-400 mt-1">PNG, JPG</p>
                    </>
                  )}
                </label>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Category Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-gray-800"
                  placeholder="e.g. Starters, Beverages"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Description <span className="text-gray-400 font-normal">(Optional)</span></label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm resize-none"
                  placeholder="Brief description of items in this category"
                />
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 mt-2">
                <div className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={formData.is_active}
                    onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Active Status</p>
                  <p className="text-xs text-gray-500 mt-0.5">Toggle to hide this category from the menu.</p>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-3 px-4 font-bold text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1 py-3 px-4 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    "Save Category"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
