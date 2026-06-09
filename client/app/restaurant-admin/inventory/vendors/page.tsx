"use client";

import React, { useState } from "react";
import { 
  Search, Plus, X, Building2, Phone, Mail, FileText, 
  MapPin, CheckCircle2, ChevronRight, Package, User
} from "lucide-react";

// --- MOCK DATA ---
const mockVendors = [
  { id: "VEN001", name: "ABC Foods", contact: "Kumar", mobile: "9876543210", email: "abc@gmail.com", gst: "33ABCDE1234F1Z5", category: "Grains", items: ["Rice", "Wheat", "Flour"], totalPurchases: 125000, pendingAmount: 10000, lastPurchase: "20-May-2026" },
  { id: "VEN002", name: "Fresh Chicken Ltd", contact: "Ravi", mobile: "9876543211", email: "fresh@chicken.com", gst: "33XYZDE1234F1Z5", category: "Meat", items: ["Chicken", "Mutton"], totalPurchases: 450000, pendingAmount: 0, lastPurchase: "22-May-2026" },
  { id: "VEN003", name: "Green Veggies Co", contact: "Priya", mobile: "9876543212", email: "orders@greenveg.in", gst: "33QWEDE1234F1Z5", category: "Vegetables", items: ["Tomato", "Onion", "Potato", "Chili"], totalPurchases: 85000, pendingAmount: 5000, lastPurchase: "21-May-2026" },
];

export default function VendorsPage() {
  const [vendors, setVendors] = useState(mockVendors);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<any | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "", contact: "", mobile: "", email: "", gst: "", address: "", category: "Grains", items: ""
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newVendor = {
      id: "VEN00" + (vendors.length + 1),
      name: formData.name,
      contact: formData.contact,
      mobile: formData.mobile,
      email: formData.email,
      gst: formData.gst,
      category: formData.category,
      items: formData.items.split(",").map(i => i.trim()),
      totalPurchases: 0,
      pendingAmount: 0,
      lastPurchase: "N/A"
    };
    setVendors([newVendor, ...vendors]);
    setIsDrawerOpen(false);
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Vendors & Suppliers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all your raw material suppliers and their details.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search vendors..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Add Vendor
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main Vendors List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedVendor ? 'mr-[450px]' : ''}`}>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Vendor Name</th>
                  <th className="p-4 font-semibold">Contact Info</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Items Supplied</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map(vendor => (
                  <tr 
                    key={vendor.id} 
                    onClick={() => setSelectedVendor(vendor)}
                    className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedVendor?.id === vendor.id ? 'bg-blue-50/80' : ''}`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-gray-800 flex items-center gap-2">
                        <Building2 size={16} className="text-gray-400"/> {vendor.name}
                      </div>
                      <div className="text-xs text-gray-500 mt-1 uppercase">{vendor.id}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-semibold text-gray-700">{vendor.contact}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5"><Phone size={12}/> {vendor.mobile}</div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-md">{vendor.category}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-600 max-w-[200px] truncate">
                      {vendor.items.join(", ")}
                    </td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 font-medium text-sm flex items-center gap-1 ml-auto">
                        View <ChevronRight size={16}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Vendor Drawer */}
        {isDrawerOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
            <div className="w-[500px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
              
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-bold text-gray-800">Add New Vendor</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="vendorForm" onSubmit={handleSave} className="space-y-6">
                  
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Business Info</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor Name *</label>
                        <div className="relative">
                          <Building2 className="absolute left-3 top-2.5 text-gray-400" size={16} />
                          <input required type="text" placeholder="e.g. ABC Foods" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                          <select required value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                            <option>Grains</option>
                            <option>Vegetables</option>
                            <option>Meat</option>
                            <option>Dairy</option>
                            <option>Packaging</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">GST Number</label>
                          <div className="relative">
                            <FileText className="absolute left-3 top-2.5 text-gray-400" size={16} />
                            <input type="text" placeholder="e.g. 33ABCDE..." value={formData.gst} onChange={(e) => setFormData({...formData, gst: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Contact Details</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person</label>
                        <input type="text" placeholder="e.g. Kumar" value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-2.5 text-gray-400" size={16} />
                            <input required type="text" placeholder="Phone" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-2.5 text-gray-400" size={16} />
                            <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                          <textarea rows={2} placeholder="Full address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Supplied Items</h3>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Items (Comma separated)</label>
                      <textarea rows={2} placeholder="e.g. Rice, Wheat, Flour" value={formData.items} onChange={(e) => setFormData({...formData, items: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" form="vendorForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                  Save Vendor
                </button>
              </div>
              
            </div>
          </div>
        )}

        {/* Vendor Details Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[450px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedVendor && !isDrawerOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedVendor && (
            <>
              <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50 rounded-t-2xl relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-5">
                  <Building2 size={120} />
                </div>
                <div className="relative z-10">
                  <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-md mb-3 inline-block uppercase tracking-wider">{selectedVendor.category} Vendor</span>
                  <h3 className="text-2xl font-bold text-gray-800">{selectedVendor.name}</h3>
                  <p className="text-sm text-gray-500 font-mono mt-1">ID: {selectedVendor.id} • GST: {selectedVendor.gst}</p>
                </div>
                <button onClick={() => setSelectedVendor(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors relative z-10">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 bg-white">
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <p className="text-xs font-bold text-green-800 uppercase tracking-wider mb-1">Total Purchases</p>
                    <p className="text-xl font-bold text-green-700">₹{selectedVendor.totalPurchases.toLocaleString()}</p>
                  </div>
                  <div className={`p-4 rounded-xl border ${selectedVendor.pendingAmount > 0 ? 'bg-orange-50 border-orange-100' : 'bg-gray-50 border-gray-100'}`}>
                    <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${selectedVendor.pendingAmount > 0 ? 'text-orange-800' : 'text-gray-500'}`}>Pending Amount</p>
                    <p className={`text-xl font-bold ${selectedVendor.pendingAmount > 0 ? 'text-orange-700' : 'text-gray-700'}`}>₹{selectedVendor.pendingAmount.toLocaleString()}</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2"><User size={14}/> Contact Person</h4>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3">
                      <p className="font-bold text-gray-800 text-lg">{selectedVendor.contact}</p>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Phone size={16} className="text-gray-400"/> {selectedVendor.mobile}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Mail size={16} className="text-gray-400"/> {selectedVendor.email}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Package size={14}/> Supplied Items</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedVendor.items.map((item:string, idx:number) => (
                        <span key={idx} className="bg-gray-100 border border-gray-200 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-500">Last Purchase Date: <strong className="text-gray-800">{selectedVendor.lastPurchase}</strong></p>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex gap-3">
                <button className="flex-1 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  Edit Details
                </button>
                <button className="flex-[2] py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2">
                  <Plus size={18}/> Create PO
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
