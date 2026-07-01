"use client";

import React, { useState } from "react";
import { PackageSearch, AlertTriangle, BookOpen, ChevronRight, PlusCircle, Plus, X } from "lucide-react";
import useInventory from "../../inventory/hooks/useInventory";
import { updateReorderLevel } from "../../inventory/services/inventoryApi";

export default function IngredientAlerts() {
  const [view, setView] = useState("ALERTS");
  const { items, loading, error } = useInventory();
  const [showAddModal, setShowAddModal] = useState(false);

  const lowStockItems = items.filter(item => Number(item.current_stock) <= Number(item.reorder_level));

  return (
    <div className="flex flex-col h-full animate-fade-in-up flex-1">
      
      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <PackageSearch className="h-6 w-6 text-blue-500" /> Inventory & Recipes
        </h1>
        
        <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
          <button 
            onClick={() => setView("ALERTS")}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
              view === "ALERTS" 
                ? "bg-blue-500 text-white shadow" 
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <AlertTriangle className="h-4 w-4" /> Alerts
          </button>
          <button 
            onClick={() => setView("RECIPES")}
            className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${
              view === "RECIPES" 
                ? "bg-indigo-500 text-white shadow" 
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <BookOpen className="h-4 w-4" /> Recipe Book
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {view === "ALERTS" && (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 h-full shadow-lg flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg text-white">Low Stock Warnings</h2>
              <button 
                onClick={() => setShowAddModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
              >
                <Plus size={16} /> Add Alert
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto custom-scrollbar-dark pr-2">
              {loading ? (
                <p className="text-slate-400">Loading alerts...</p>
              ) : error ? (
                <p className="text-red-400">{error}</p>
              ) : lowStockItems.length === 0 ? (
                <p className="text-slate-500">No low stock items at the moment.</p>
              ) : (
                lowStockItems.map((item) => (
                  <div key={item.id} className={`${Number(item.current_stock) === 0 ? 'bg-red-950/20 border-red-500/50' : 'bg-amber-950/20 border-amber-500/50'} border rounded-xl p-4 flex flex-col justify-between`}>
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className={`font-bold ${Number(item.current_stock) === 0 ? 'text-red-400' : 'text-amber-500'} text-lg flex items-center gap-2`}>
                          <AlertTriangle className="h-5 w-5" /> {item.name}
                        </h3>
                        <span className={`text-xs font-bold ${Number(item.current_stock) === 0 ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-500'} px-2 py-1 rounded`}>
                          {Number(item.current_stock) === 0 ? 'CRITICAL' : 'LOW'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-300 mb-1">Current Stock: <span className="font-bold text-white">{item.current_stock} {item.unit_type}</span></p>
                      <p className="text-sm text-slate-400 mb-4">Reorder at: {item.reorder_level} {item.unit_type}</p>
                    </div>
                    <button className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                      <PlusCircle className="h-4 w-4" /> Request from Store
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {view === "RECIPES" && (
          <div className="flex gap-6 h-full">
            {/* Recipe List */}
            <div className="w-1/3 bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-lg overflow-y-auto custom-scrollbar-dark flex flex-col">
              <input 
                type="text" 
                placeholder="Search Recipes..." 
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white mb-4 focus:outline-none focus:border-indigo-500"
              />
              <div className="space-y-2">
                <button className="w-full bg-indigo-500/20 border border-indigo-500/50 p-3 rounded-lg flex justify-between items-center text-left">
                  <div>
                    <h4 className="font-bold text-indigo-400">Chicken Biryani</h4>
                    <span className="text-xs text-slate-400">Main Course</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-indigo-400" />
                </button>
                <button className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center text-left hover:border-slate-500 transition-colors">
                  <div>
                    <h4 className="font-bold text-white">Mutton Biryani</h4>
                    <span className="text-xs text-slate-400">Main Course</span>
                  </div>
                  <ChevronRight className="h-5 w-5 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Recipe Detail */}
            <div className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg overflow-y-auto custom-scrollbar-dark">
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-700">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">Chicken Biryani</h2>
                  <div className="flex gap-4 text-sm font-bold">
                    <span className="text-amber-500 bg-amber-500/10 px-2 py-1 rounded">Prep: 15m</span>
                    <span className="text-red-400 bg-red-500/10 px-2 py-1 rounded">Cook: 45m</span>
                    <span className="text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">Yield: 2 Portions</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-300 mb-4 flex items-center gap-2">
                    <PackageSearch className="h-5 w-5 text-indigo-400" /> Ingredients
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex justify-between bg-slate-900 p-2 rounded border border-slate-700">
                      <span className="text-white">Basmati Rice</span>
                      <span className="font-bold text-indigo-400">250g</span>
                    </li>
                    <li className="flex justify-between bg-slate-900 p-2 rounded border border-slate-700">
                      <span className="text-white">Chicken (Bone-in)</span>
                      <span className="font-bold text-indigo-400">200g</span>
                    </li>
                    <li className="flex justify-between bg-slate-900 p-2 rounded border border-slate-700">
                      <span className="text-white">Biryani Masala</span>
                      <span className="font-bold text-indigo-400">20g</span>
                    </li>
                    <li className="flex justify-between bg-slate-900 p-2 rounded border border-slate-700">
                      <span className="text-white">Onions (Sliced)</span>
                      <span className="font-bold text-indigo-400">100g</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-300 mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-indigo-400" /> Instructions
                  </h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold shrink-0">1</div>
                      <p className="text-slate-300">Marinate the chicken with yogurt, biryani masala, and ginger-garlic paste for at least 30 minutes.</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold shrink-0">2</div>
                      <p className="text-slate-300">Par-boil the basmati rice with whole spices until 70% cooked. Drain and set aside.</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold shrink-0">3</div>
                      <p className="text-slate-300">Layer the chicken and rice in a thick-bottomed pot. Seal with dough and cook on dum for 20 minutes.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
    </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Add Low Stock Alert</h2>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white"><X size={20}/></button>
             </div>
             <form className="space-y-4" onSubmit={async (e) => { 
                 e.preventDefault(); 
                 const form = e.target as HTMLFormElement;
                 const itemId = (form.elements.namedItem('item_id') as HTMLSelectElement).value;
                 const threshold = (form.elements.namedItem('threshold') as HTMLInputElement).value;
                 if(!itemId || !threshold) return;

                 try {
                     const selectedItem = items.find(i => i.id.toString() === itemId);
                     await updateReorderLevel(Number(itemId), Number(threshold));
                     setShowAddModal(false);
                     
                     if (selectedItem && Number(selectedItem.current_stock) > Number(threshold)) {
                         alert(`Rule Saved Successfully!\n\nNote: ${selectedItem.name} will NOT appear on this page right now because its current stock (${selectedItem.current_stock}) is higher than your alert threshold (${threshold}). It will appear once stock drops below ${threshold}.`);
                     } else {
                         alert("Rule Saved Successfully! The item has been added to the Low Stock Warnings.");
                     }
                     window.location.reload(); 
                 } catch (err) {
                     console.error(err);
                     alert("Failed to save alert");
                 }
             }}>
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-1">Select Item</label>
                    <select name="item_id" className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2" required>
                      <option value="">Choose an item...</option>
                      {items.map(item => (
                          <option key={item.id} value={item.id}>{item.name} (Current: {item.current_stock})</option>
                      ))}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-bold text-slate-300 mb-1">Alert Threshold</label>
                   <input name="threshold" type="number" className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-2" required placeholder="e.g. 10" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl mt-4 transition-colors">Save Alert</button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
