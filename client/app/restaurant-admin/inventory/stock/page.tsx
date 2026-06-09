"use client";

import React, { useState } from "react";
import { 
  Search, Plus, Package, AlertTriangle, XCircle, Clock, X, Eye, TrendingDown, TrendingUp
} from "lucide-react";

// --- MOCK DATA ---
const mockStock = [
  { id: "STK001", sku: "RICE001", name: "Rice", category: "Grains", available: 50, unit: "Kg", reorderLevel: 20, price: 60, status: "Normal" },
  { id: "STK002", sku: "CHK001", name: "Chicken", category: "Meat", available: 8, unit: "Kg", reorderLevel: 10, price: 180, status: "Low Stock" },
  { id: "STK003", sku: "TOM001", name: "Tomato", category: "Vegetables", available: 0, unit: "Kg", reorderLevel: 5, price: 40, status: "Out of Stock" },
  { id: "STK004", sku: "ONN001", name: "Onion", category: "Vegetables", available: 15, unit: "Kg", reorderLevel: 15, price: 35, status: "Low Stock" },
  { id: "STK005", sku: "OIL001", name: "Cooking Oil", category: "Pantry", available: 45, unit: "L", reorderLevel: 15, price: 120, status: "Normal" },
  { id: "STK006", sku: "MILK01", name: "Milk", category: "Dairy", available: 12, unit: "L", reorderLevel: 10, price: 50, status: "Normal" },
];

const mockHistory = [
  { date: "20-May-2026 10:30 AM", type: "Purchase", amount: 100, note: "PO001 Delivery", ref: "ABC Foods" },
  { date: "21-May-2026 14:00 PM", type: "Usage", amount: -5, note: "Used in Kitchen (Auto)", ref: "POS Sales" },
  { date: "22-May-2026 09:15 AM", type: "Wastage", amount: -2, note: "Water damage in store", ref: "Manual Adj." },
];

export default function StockPage() {
  const [stock, setStock] = useState(mockStock);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "", sku: "", category: "Grains", unit: "Kg", currentQty: "", reorderLevel: "", price: "", vendor: ""
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newStock = {
      id: "STK" + Date.now(),
      sku: formData.sku,
      name: formData.name,
      category: formData.category,
      available: parseInt(formData.currentQty) || 0,
      unit: formData.unit,
      reorderLevel: parseInt(formData.reorderLevel) || 0,
      price: parseFloat(formData.price) || 0,
      status: parseInt(formData.currentQty) > parseInt(formData.reorderLevel) ? "Normal" : "Low Stock"
    };
    setStock([newStock, ...stock]);
    setIsDrawerOpen(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Normal': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Normal</span>;
      case 'Low Stock': return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Low Stock</span>;
      case 'Out of Stock': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Out of Stock</span>;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Total Items</p>
            <p className="text-2xl font-bold text-gray-800">250</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Package size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Low Stock</p>
            <p className="text-2xl font-bold text-orange-600">12</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><AlertTriangle size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Out of Stock</p>
            <p className="text-2xl font-bold text-red-600">3</p>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600"><XCircle size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Expiring Soon</p>
            <p className="text-2xl font-bold text-gray-800">5</p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Clock size={24}/></div>
        </div>
      </div>

      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Stock Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all your raw ingredients and supplies.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search items..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Add Stock Item
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main Stock List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedItem ? 'mr-[450px]' : ''}`}>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Item & SKU</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Available</th>
                  <th className="p-4 font-semibold">Reorder Level</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {stock.map(item => (
                  <tr 
                    key={item.id} 
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${selectedItem?.id === item.id ? 'bg-blue-50/50' : ''}`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{item.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.sku}</div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-md">{item.category}</span>
                    </td>
                    <td className="p-4 font-bold text-gray-800 text-lg">
                      {item.available} <span className="text-sm font-medium text-gray-500">{item.unit}</span>
                    </td>
                    <td className="p-4 font-semibold text-gray-600">{item.reorderLevel} {item.unit}</td>
                    <td className="p-4">{getStatusBadge(item.status)}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => setSelectedItem(item)} className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs flex items-center gap-1 ml-auto">
                        <Eye size={14}/> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Stock Drawer */}
        {isDrawerOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
            <div className="w-[500px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
              
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-bold text-gray-800">Add Stock Item</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="stockForm" onSubmit={handleSave} className="space-y-6">
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Item Name *</label>
                    <input required type="text" placeholder="e.g. Rice" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">SKU</label>
                      <input type="text" placeholder="e.g. RICE001" value={formData.sku} onChange={(e) => setFormData({...formData, sku: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                      <select required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                        <option>Grains</option>
                        <option>Vegetables</option>
                        <option>Meat</option>
                        <option>Dairy</option>
                        <option>Pantry</option>
                        <option>Spices</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Unit Type *</label>
                      <select required value={formData.unit} onChange={(e) => setFormData({...formData, unit: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                        <option>Kg</option>
                        <option>L</option>
                        <option>Pcs</option>
                        <option>Grams</option>
                        <option>Box</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Purchase Price *</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-gray-500 text-sm">₹</span>
                        <input required type="number" placeholder="0" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full pl-7 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-orange-50 p-4 rounded-xl border border-orange-100">
                    <div>
                      <label className="block text-sm font-bold text-orange-900 mb-2">Current Quantity *</label>
                      <input required type="number" placeholder="e.g. 50" value={formData.currentQty} onChange={(e) => setFormData({...formData, currentQty: e.target.value})} className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-orange-900 mb-2">Reorder Level *</label>
                      <input required type="number" placeholder="e.g. 20" value={formData.reorderLevel} onChange={(e) => setFormData({...formData, reorderLevel: e.target.value})} className="w-full px-4 py-2 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Supplier</label>
                    <select value={formData.vendor} onChange={(e) => setFormData({...formData, vendor: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option value="">Select Vendor</option>
                      <option>ABC Foods</option>
                      <option>Fresh Chicken Ltd</option>
                    </select>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" form="stockForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                  Save Item
                </button>
              </div>
              
            </div>
          </div>
        )}

        {/* Stock Movement History Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[450px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedItem && !isDrawerOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedItem && (
            <>
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedItem.name}</h3>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">{selectedItem.sku}</p>
                </div>
                <button onClick={() => setSelectedItem(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-blue-50/50">
                <div>
                  <p className="text-sm font-semibold text-gray-500">Current Stock</p>
                  <p className="text-4xl font-bold text-gray-800 mt-1">{selectedItem.available} <span className="text-lg text-gray-500 font-medium">{selectedItem.unit}</span></p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-500">Value</p>
                  <p className="text-2xl font-bold text-green-600 mt-1">₹{selectedItem.available * selectedItem.price}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">Stock Movement History</h4>
                
                <div className="relative">
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200 -z-10"></div>
                  <div className="space-y-6">
                    {mockHistory.map((hist, idx) => (
                      <div key={idx} className="flex gap-4 relative">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center bg-white shrink-0 mt-1 ${hist.type === 'Purchase' ? 'border-green-500 text-green-500' : 'border-red-500 text-red-500'}`}>
                          {hist.type === 'Purchase' ? <TrendingUp size={14}/> : <TrendingDown size={14}/>}
                        </div>
                        <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100">
                          <div className="flex justify-between items-start mb-1">
                            <span className="font-bold text-gray-800">{hist.note}</span>
                            <span className={`font-bold ${hist.type === 'Purchase' ? 'text-green-600' : 'text-red-600'}`}>
                              {hist.amount > 0 ? '+' : ''}{hist.amount} {selectedItem.unit}
                            </span>
                          </div>
                          <div className="flex justify-between items-center text-xs text-gray-500">
                            <span>{hist.date}</span>
                            <span className="font-semibold">{hist.ref}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex gap-3">
                <button className="flex-1 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  Adjust Stock
                </button>
                <button className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">
                  Order More
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
