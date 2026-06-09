"use client";

import React, { useState } from "react";
import { 
  Plus, Edit2, Trash2, Search, X, GripVertical, Image as ImageIcon
} from "lucide-react";

// --- MOCK DATA ---
const mockCategories = [
  { id: 1, name: "Biryani", dishes: 15, status: "Active", order: 1 },
  { id: 2, name: "South Indian", dishes: 20, status: "Active", order: 2 },
  { id: 3, name: "Beverages", dishes: 12, status: "Active", order: 3 },
  { id: 4, name: "Desserts", dishes: 8, status: "Inactive", order: 4 },
  { id: 5, name: "Pizza", dishes: 10, status: "Active", order: 5 },
];

export default function CategoriesPage() {
  const [categories, setCategories] = useState(mockCategories);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    order: "",
    status: "Active"
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newCat = {
      id: Date.now(),
      name: formData.name,
      dishes: 0,
      status: formData.status,
      order: parseInt(formData.order) || categories.length + 1
    };
    setCategories([...categories, newCat]);
    setIsDrawerOpen(false);
    setFormData({ name: "", description: "", order: "", status: "Active" });
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6">
      
      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
          <p className="text-sm text-gray-500 mt-1">Organize your dishes into groups for easier navigation.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search categories..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Add Category
          </button>
        </div>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
              <th className="p-4 w-12 text-center"></th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold">Dishes</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat, idx) => (
              <tr key={cat.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group">
                <td className="p-4 text-gray-300 cursor-grab active:cursor-grabbing hover:text-gray-500">
                  <GripVertical size={20} />
                </td>
                <td className="p-4">
                  <div className="font-bold text-gray-800">{cat.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">Order: {cat.order}</div>
                </td>
                <td className="p-4">
                  <span className="font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full text-sm">{cat.dishes}</span>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${cat.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {cat.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit2 size={16}/></button>
                    <button className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Category Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
          <div className="w-[450px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Add Category</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="categoryForm" onSubmit={handleSave} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category Name <span className="text-red-500">*</span></label>
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. Biryani"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea 
                    placeholder="e.g. All biryani dishes"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Display Order</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 1"
                      value={formData.order}
                      onChange={(e) => setFormData({...formData, order: e.target.value})}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                    <div className="flex gap-2 p-1 border border-gray-200 rounded-lg bg-gray-50">
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, status: "Active"})}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${formData.status === 'Active' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        Active
                      </button>
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, status: "Inactive"})}
                        className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-colors ${formData.status === 'Inactive' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'}`}
                      >
                        Inactive
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category Image/Icon</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer group">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                      <ImageIcon size={24} />
                    </div>
                    <p className="font-medium text-sm text-gray-700">Click to upload image</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 5MB</p>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
              <button 
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                form="categoryForm"
                className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors"
              >
                Save Category
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
