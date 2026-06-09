"use client";

import React, { useState } from "react";
import { 
  Percent, Plus, X, Calculator, Receipt
} from "lucide-react";

const mockTaxes = [
  { id: 1, name: "GST 5%", rate: 5, type: "Exclusive", status: "Active" },
  { id: 2, name: "GST 12%", rate: 12, type: "Exclusive", status: "Active" },
  { id: 3, name: "GST 18%", rate: 18, type: "Exclusive", status: "Active" },
  { id: 4, name: "VAT (Liquor)", rate: 25, type: "Exclusive", status: "Inactive" },
];

const mockCategoryTax = [
  { category: "Biryani", tax: "GST 5%" },
  { category: "Beverages", tax: "GST 12%" },
  { category: "Packaged Items", tax: "GST 18%" },
  { category: "Desserts", tax: "GST 5%" },
];

export default function TaxesSettingsPage() {
  const [taxes, setTaxes] = useState(mockTaxes);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "", rate: "", type: "Exclusive"
  });

  const handleSaveTax = (e: React.FormEvent) => {
    e.preventDefault();
    setTaxes([
      ...taxes, 
      { id: Date.now(), name: formData.name, rate: Number(formData.rate), type: formData.type, status: "Active" }
    ]);
    setIsDrawerOpen(false);
    setFormData({ name: "", rate: "", type: "Exclusive" });
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <Percent className="text-blue-600" size={28}/> Tax Configuration
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage tax rates, service charges, and category mappings.</p>
        </div>
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm"
        >
          <Plus size={18} /> Add New Tax
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Taxes Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800">Defined Taxes</h3>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Tax Name</th>
                  <th className="p-4 font-semibold text-right">Rate (%)</th>
                  <th className="p-4 font-semibold">Type</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {taxes.map(tax => (
                  <tr key={tax.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">{tax.name}</td>
                    <td className="p-4 text-right font-bold text-blue-600">{tax.rate}%</td>
                    <td className="p-4 text-sm font-medium text-gray-600">{tax.type}</td>
                    <td className="p-4">
                      {tax.status === 'Active' 
                        ? <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-bold">Active</span>
                        : <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-bold">Inactive</span>
                      }
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 font-medium text-sm hover:underline">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Side Settings */}
        <div className="space-y-6">
          
          {/* Service Charge */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <Receipt size={18} className="text-gray-400"/>
              <h3 className="font-bold text-gray-800">Service Charge Settings</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Default Service Charge %</label>
                <div className="relative">
                  <Percent className="absolute right-3 top-2.5 text-gray-400" size={16} />
                  <input type="number" defaultValue="10" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>

              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-semibold text-gray-700">Auto Apply to Bills</span>
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              </label>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Minimum Bill Amount (₹)</label>
                <input type="number" defaultValue="500" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <button className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-lg font-bold text-sm transition-colors mt-2">
                Update Service Charge
              </button>
            </div>
          </div>

          {/* Tax Preview Widget */}
          <div className="bg-blue-600 rounded-xl shadow-md overflow-hidden text-white">
            <div className="p-4 border-b border-blue-500 bg-blue-700 flex items-center gap-2">
              <Calculator size={18} className="text-blue-200"/>
              <h3 className="font-bold">Live Tax Preview</h3>
            </div>
            <div className="p-6 space-y-3 font-mono text-sm">
              <div className="flex justify-between">
                <span className="text-blue-200">Subtotal</span>
                <span>₹ 1,000.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">GST 5%</span>
                <span>₹ 50.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Service Charge (10%)</span>
                <span>₹ 100.00</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-blue-500 font-bold text-lg">
                <span>Total</span>
                <span>₹ 1,150.00</span>
              </div>
            </div>
          </div>

        </div>

        {/* Category Tax Mapping */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">Assign Tax to Categories</h3>
            <span className="text-xs font-semibold text-gray-500">Items inherit their category's tax rate</span>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockCategoryTax.map((cat, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors bg-gray-50/50">
                <div className="font-bold text-gray-800 mb-3">{cat.category}</div>
                <select defaultValue={cat.tax} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none bg-white font-medium text-blue-700">
                  <option>None</option>
                  <option>GST 5%</option>
                  <option>GST 12%</option>
                  <option>GST 18%</option>
                </select>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Add Tax Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
          <div className="w-[400px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Add New Tax</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="taxForm" onSubmit={handleSaveTax} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tax Name *</label>
                  <input required type="text" placeholder="e.g. GST" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rate % *</label>
                  <div className="relative">
                    <Percent className="absolute right-3 top-2.5 text-gray-400" size={16} />
                    <input required type="number" step="0.1" placeholder="5" value={formData.rate} onChange={(e) => setFormData({...formData, rate: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Tax Type *</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="type" value="Exclusive" checked={formData.type === "Exclusive"} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <div>
                        <span className="block font-bold text-gray-800">Exclusive</span>
                        <span className="block text-xs text-gray-500">Added on top of item price</span>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="type" value="Inclusive" checked={formData.type === "Inclusive"} onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <div>
                        <span className="block font-bold text-gray-800">Inclusive</span>
                        <span className="block text-xs text-gray-500">Already included in item price</span>
                      </div>
                    </label>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
              <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="taxForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                Save Tax
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
