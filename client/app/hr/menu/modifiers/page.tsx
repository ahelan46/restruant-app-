"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, Edit2, Trash2, Search, X, CheckSquare, Layers, 
  Settings2, AlignLeft, Tags, AlertCircle, Puzzle,
  Loader2
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function ModifiersPage() {
  const [modifiers, setModifiers] = useState<any[]>([]);
  const [dishes, setDishes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    groupName: "",
    type: "Multiple Choice",
  });
  
  const [options, setOptions] = useState([
    { id: "", name: "", price: "0", is_available: true }
  ]);

  const [selectedDishes, setSelectedDishes] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const modifiersRes = await httpClient.get("/api/menu/modifier-groups/");
      setModifiers(modifiersRes.data);
      
      const savedDishes = localStorage.getItem("adminDishes_v2");
      if (savedDishes) {
        setDishes(JSON.parse(savedDishes));
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ groupName: "", type: "Multiple Choice" });
    setOptions([{ id: "", name: "", price: "0", is_available: true }]);
    setSelectedDishes([]);
  };

  const handleEdit = (mod: any) => {
    setEditingId(mod.id);
    setFormData({
      groupName: mod.name,
      type: mod.max_selections === 1 ? "Single Choice" : "Multiple Choice"
    });
    setOptions(mod.options.map((o: any) => ({
      id: o.id,
      name: o.name,
      price: o.price,
      is_available: o.is_available
    })));
    setSelectedDishes(mod.attached_dish_ids || []);
    setIsDrawerOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this modifier?")) return;
    try {
      await httpClient.delete(`/api/menu/modifier-groups/${id}/`);
      setModifiers(modifiers.filter(m => m.id !== id));
    } catch (error) {
      console.error("Failed to delete modifier:", error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      
      const payload = {
        name: formData.groupName,
        is_required: formData.type === "Single Choice",
        max_selections: formData.type === "Single Choice" ? 1 : 10,
        min_selections: formData.type === "Single Choice" ? 1 : 0,
        options: options.filter(o => o.name.trim() !== "").map(o => ({
          ...(o.id ? { id: o.id } : {}),
          name: o.name,
          price: parseFloat(o.price) || 0,
          is_available: o.is_available
        })),
        attached_dish_ids: selectedDishes
      };

      if (editingId) {
        await httpClient.put(`/api/menu/modifier-groups/${editingId}/`, payload);
      } else {
        await httpClient.post("/api/menu/modifier-groups/", payload);
      }
      
      await fetchData();
      setIsDrawerOpen(false);
      resetForm();
    } catch (error) {
      console.error("Failed to save modifier:", error);
      alert("Failed to save modifier. Please check your inputs.");
    } finally {
      setIsSaving(false);
    }
  };

  const addOption = () => {
    setOptions([...options, { id: "", name: "", price: "0", is_available: true }]);
  };

  const toggleDish = (dishId: any) => {
    const stringId = String(dishId);
    if(selectedDishes.map(String).includes(stringId)) {
      setSelectedDishes(selectedDishes.filter(d => String(d) !== stringId));
    } else {
      setSelectedDishes([...selectedDishes, stringId]);
    }
  };

  const filteredModifiers = modifiers.filter(m => m.name?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col h-full animate-fade-in relative z-0">
      
      {/* Decorative Background Blur */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-50/50 to-transparent -z-10 pointer-events-none"></div>

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Modifiers & Add-ons</h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Create deep customizations and upsell options for your dishes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-3 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search modifiers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none w-64 text-sm font-medium transition-all shadow-sm" 
            />
          </div>
          <button 
            onClick={() => {
              resetForm();
              setIsDrawerOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus size={18} strokeWidth={3} /> Add Modifier
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : (
        /* Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
          {filteredModifiers.map((mod) => (
            <div key={mod.id} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden flex flex-col">
              
              {/* Top Badge area */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  <Puzzle size={24} strokeWidth={2.5} />
                </div>
                <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide uppercase bg-green-50 text-green-700 border border-green-200/50">
                  Active
                </span>
              </div>

              {/* Title & Type */}
              <h3 className="font-extrabold text-slate-900 text-xl leading-tight mb-2">{mod.name}</h3>
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm bg-indigo-50/50 w-fit px-3 py-1 rounded-lg border border-indigo-100">
                <Settings2 size={14} /> {mod.max_selections === 1 ? "Single Choice" : "Multiple Choice"}
              </div>

              <div className="flex gap-4 mt-6 pt-6 border-t border-slate-100">
                <div className="flex flex-col">
                  <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-1">Options</span>
                  <span className="text-slate-800 font-black text-lg">{mod.options?.length || 0} <span className="text-sm font-medium text-slate-500">items</span></span>
                </div>
                <div className="w-px bg-slate-200"></div>
                <div className="flex flex-col">
                  <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider mb-1">Linked To</span>
                  <span className="text-slate-800 font-black text-lg">{mod.attached_count || mod.menu_item_ids?.length || 0} <span className="text-sm font-medium text-slate-500">dishes</span></span>
                </div>
              </div>

              {/* Actions Hover */}
              <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
                <button onClick={() => handleEdit(mod)} className="bg-white p-2 text-slate-400 hover:text-indigo-600 rounded-xl shadow-md border border-slate-100 hover:border-indigo-100 transition-colors"><Edit2 size={16} strokeWidth={2.5}/></button>
                <button onClick={() => handleDelete(mod.id)} className="bg-white p-2 text-slate-400 hover:text-red-600 rounded-xl shadow-md border border-slate-100 hover:border-red-100 transition-colors"><Trash2 size={16} strokeWidth={2.5}/></button>
              </div>
            </div>
          ))}
          {filteredModifiers.length === 0 && !isLoading && (
            <div className="col-span-full py-12 text-center text-slate-500 font-medium border border-dashed border-slate-300 rounded-2xl">
              No modifiers found. Add your first modifier group!
            </div>
          )}
        </div>
      )}

      {/* Add Modifier Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl animate-slide-in-right flex flex-col rounded-l-3xl overflow-hidden">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white relative z-10 shadow-sm">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">{editingId ? 'Edit Modifier Group' : 'Add Modifier Group'}</h2>
                <p className="text-sm text-slate-500 font-medium mt-1">Configure customization rules and options.</p>
              </div>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors bg-slate-50 border border-slate-200">
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50/50">
              <form id="modifierForm" onSubmit={handleSave} className="space-y-8">
                
                {/* Group Details */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><AlignLeft size={16} className="text-indigo-500"/> Core Details</h3>
                  <div className="grid grid-cols-1 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Group Name *</label>
                      <input required type="text" placeholder="e.g. Choose Crust" value={formData.groupName} onChange={(e) => setFormData({...formData, groupName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white outline-none font-medium transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Selection Rule</label>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => setFormData({...formData, type: "Single Choice"})} className={`flex-1 py-3 px-4 border-2 rounded-xl text-sm font-bold transition-all ${formData.type === 'Single Choice' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                          Single Choice (Radio)
                        </button>
                        <button type="button" onClick={() => setFormData({...formData, type: "Multiple Choice"})} className={`flex-1 py-3 px-4 border-2 rounded-xl text-sm font-bold transition-all ${formData.type === 'Multiple Choice' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                          Multiple Choice (Checkbox)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><Tags size={16} className="text-indigo-500"/> Options & Pricing</h3>
                    <button type="button" onClick={addOption} className="text-xs font-extrabold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors shadow-sm">
                      + ADD NEW
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {options.map((opt, i) => (
                      <div key={i} className="flex gap-4 items-start p-4 border border-slate-200 rounded-xl bg-slate-50 group hover:border-indigo-300 transition-colors">
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-slate-500 mb-1">Option Name</label>
                          <input type="text" placeholder="e.g. Cheese Burst" value={opt.name} onChange={(e) => {
                            const newOpts = [...options]; newOpts[i].name = e.target.value; setOptions(newOpts);
                          }} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20" required />
                        </div>
                        <div className="w-32">
                          <label className="block text-xs font-bold text-slate-500 mb-1">Extra Price</label>
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-slate-400 font-bold">₹</span>
                            <input type="number" min="0" step="0.01" placeholder="0" value={opt.price} onChange={(e) => {
                              const newOpts = [...options]; newOpts[i].price = e.target.value; setOptions(newOpts);
                            }} className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20" />
                          </div>
                        </div>
                        <button type="button" onClick={() => {
                          const newOpts = options.filter((_, idx) => idx !== i); setOptions(newOpts);
                        }} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg mt-5 transition-colors">
                          <Trash2 size={16} strokeWidth={2.5} />
                        </button>
                      </div>
                    ))}
                    {options.length === 0 && (
                      <div className="text-center py-4 text-sm text-slate-500">No options added yet.</div>
                    )}
                  </div>
                </div>

                {/* Attach to Dishes */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-4"><Layers size={16} className="text-indigo-500"/> Apply to Dishes</h3>
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-inner bg-slate-50/50">
                    <div className="p-3 border-b border-slate-200 bg-white">
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <input type="text" placeholder="Search dishes to apply..." className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 font-medium" />
                      </div>
                    </div>
                    <div className="max-h-56 overflow-y-auto p-2 custom-scrollbar space-y-1">
                      {dishes.map(dish => (
                        <label 
                          key={dish.id} 
                          className="flex items-center gap-3 p-3 hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-sm rounded-lg cursor-pointer transition-all"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleDish(dish.id);
                          }}
                        >
                          <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors border ${selectedDishes.map(String).includes(String(dish.id)) ? 'bg-indigo-600 border-indigo-600 text-white shadow-inner' : 'border-slate-300 bg-white'}`}>
                            {selectedDishes.map(String).includes(String(dish.id)) && <CheckSquare size={14} strokeWidth={3} />}
                          </div>
                          <span className="text-sm text-slate-700 font-bold">{dish.name}</span>
                        </label>
                      ))}
                      {dishes.length === 0 && (
                        <div className="text-center py-4 text-sm text-slate-500">No dishes available.</div>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-start gap-2 text-indigo-700 bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <p className="text-xs font-medium leading-relaxed">Selecting a dish will automatically present these options to the customer when they add the dish to their cart.</p>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-slate-100 bg-white shadow-[0_-4px_15px_-5px_rgba(0,0,0,0.05)] flex gap-4 z-10">
              <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-3 px-4 bg-slate-50 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors">
                Cancel
              </button>
              <button disabled={isSaving} type="submit" form="modifierForm" className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                {isSaving ? <Loader2 size={18} className="animate-spin" /> : null}
                {editingId ? 'Update Modifier' : 'Publish Modifier'}
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
