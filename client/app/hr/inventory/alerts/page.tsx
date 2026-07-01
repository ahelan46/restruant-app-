"use client";
import React, { useState } from "react";
import { AlertTriangle, Plus, X } from "lucide-react";
import useInventory from "../../../inventory/hooks/useInventory";
import { updateReorderLevel } from "../../../inventory/services/inventoryApi";

export default function LowStockAlertsPage() {
  const { items, loading, error } = useInventory();
  const [showAddModal, setShowAddModal] = useState(false);

  const lowStockItems = items.filter(item => Number(item.current_stock) <= Number(item.reorder_level));

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Low Stock Alerts</h1>
          <p className="text-gray-500 mt-1 font-medium">Monitor critical and low inventory levels.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus size={16} /> Configure Alert Rule
          </button>
        </div>
      </div>

      <div className="bg-red-50 rounded-2xl shadow-sm border border-red-100 flex flex-col flex-1">
        <div className="p-4 border-b border-red-100 flex items-center gap-2">
          <AlertTriangle size={18} className="text-red-600 animate-pulse"/>
          <h3 className="font-bold text-red-800">Critical & Low Stock Items</h3>
        </div>
        <div className="p-4 overflow-auto">
          {loading ? <p className="text-center text-red-400">Loading alerts...</p> : error ? <p className="text-red-500">{error}</p> : lowStockItems.length === 0 ? (
            <p className="text-center text-red-700 py-10">No low stock alerts at the moment.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStockItems.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-xl border border-red-100 shadow-sm flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-gray-800 text-lg">{item.name}</p>
                    <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-1 rounded">LOW STOCK</span>
                  </div>
                  <div className="flex justify-between items-end mt-4">
                    <p className="text-sm text-gray-600 font-semibold">
                      Current: <span className="text-red-600 font-black text-lg">{item.current_stock} {item.unit_type}</span>
                    </p>
                    <p className="text-xs text-gray-500">Reorder at: {item.reorder_level}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Configure Alert Rule</h2>
                <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-800"><X size={20}/></button>
             </div>
             <form className="space-y-4" onSubmit={async (e) => { 
                 e.preventDefault(); 
                 const form = e.target as HTMLFormElement;
                 const itemId = (form.elements.namedItem('item_id') as HTMLSelectElement).value;
                 const threshold = (form.elements.namedItem('threshold') as HTMLInputElement).value;
                 if(!itemId || !threshold) return;

                 try {
                     await updateReorderLevel(Number(itemId), Number(threshold));
                     setShowAddModal(false);
                     window.location.reload(); // Quick refresh to show updated alert state
                 } catch (err) {
                     console.error(err);
                     alert("Failed to save rule");
                 }
             }}>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Select Item</label>
                    <select name="item_id" className="w-full border border-gray-200 rounded-xl px-4 py-2" required>
                      <option value="">Choose an item...</option>
                      {items.map(item => (
                          <option key={item.id} value={item.id}>{item.name} (Current: {item.current_stock})</option>
                      ))}
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Alert Threshold</label>
                   <input name="threshold" type="number" className="w-full border border-gray-200 rounded-xl px-4 py-2" required placeholder="e.g. 10" />
                </div>
                <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Notification Emails</label>
                   <input type="text" className="w-full border border-gray-200 rounded-xl px-4 py-2" placeholder="manager@example.com (Optional)" />
                </div>
                <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-xl mt-4">Save Rule</button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
