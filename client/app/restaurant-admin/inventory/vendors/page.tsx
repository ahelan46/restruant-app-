"use client";

import React, { useState, useEffect } from "react";
import { Plus, Phone, Search, X, Mail, MapPin, Building2, FileText, ChevronRight } from "lucide-react";
import { getSuppliers, addSupplier, updateSupplier } from "../../../inventory/services/inventoryApi";

export default function VendorsPage() {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    getSuppliers()
      .then(data => {
         setSuppliers(data);
         setLoading(false);
      })
      .catch(err => {
         console.error(err);
         setLoading(false);
      });
  }, []);

  const filteredSuppliers = suppliers.filter(s => 
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.contact_person?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white relative animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 px-8 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Vendors & Suppliers</h1>
          <p className="text-sm text-slate-500 mt-1">Manage all your raw material suppliers and their details.</p>
        </div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search vendors..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus size={16} /> Add Vendor
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-4 px-8 font-semibold">Vendor Name</th>
              <th className="py-4 px-8 font-semibold">Contact Info</th>
              <th className="py-4 px-8 font-semibold">Category</th>
              <th className="py-4 px-8 font-semibold">Items Supplied</th>
              <th className="py-4 px-8 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-400">Loading vendors...</td>
              </tr>
            ) : filteredSuppliers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-500">No vendors found.</td>
              </tr>
            ) : (
              filteredSuppliers.map((vendor, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                  <td className="py-4 px-8">
                    <div className="flex items-start gap-3">
                      <div className="mt-1"><Building2 size={16} className="text-slate-400" /></div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{vendor.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">VEN{String(vendor.id).padStart(3, '0')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-8">
                    <p className="text-sm font-medium text-slate-700">{vendor.contact_person || vendor.name}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <Phone size={12} className="text-slate-400"/> {vendor.mobile}
                    </p>
                  </td>
                  <td className="py-4 px-8">
                    {vendor.category ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
                        {vendor.category}
                      </span>
                    ) : (
                      <span className="text-slate-400 text-xs">-</span>
                    )}
                  </td>
                  <td className="py-4 px-8">
                    <p className="text-sm text-slate-600 truncate max-w-xs">{vendor.items_supplied || '-'}</p>
                  </td>
                  <td className="py-4 px-8 text-right">
                    <button 
                      onClick={() => { setEditingVendor(vendor); setShowAddModal(true); }}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm inline-flex items-center gap-1 transition-colors"
                    >
                      View <ChevronRight size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Vendor Drawer */}
      {(showAddModal || editingVendor) && (
        <>
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity" onClick={() => { setShowAddModal(false); setEditingVendor(null); }} />
          <div className="fixed top-0 right-0 h-full w-full md:w-[480px] bg-white shadow-2xl z-50 flex flex-col animate-slide-in-right">
            
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">{editingVendor ? "Edit Vendor" : "Add New Vendor"}</h2>
              <button onClick={() => { setShowAddModal(false); setEditingVendor(null); }} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"><X size={20}/></button>
            </div>

            <form className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar" onSubmit={async (e) => { 
                e.preventDefault(); 
                const form = e.target as HTMLFormElement;
                try {
                    const payload = {
                        supplier_name: (form.elements.namedItem('name') as HTMLInputElement).value,
                        category: (form.elements.namedItem('category') as HTMLSelectElement).value,
                        gst_number: (form.elements.namedItem('gst') as HTMLInputElement).value,
                        contact_person: (form.elements.namedItem('contact_person') as HTMLInputElement).value,
                        phone: (form.elements.namedItem('phone') as HTMLInputElement).value,
                        email: (form.elements.namedItem('email') as HTMLInputElement).value,
                        address: (form.elements.namedItem('address') as HTMLInputElement).value,
                        items_supplied: (form.elements.namedItem('items_supplied') as HTMLTextAreaElement).value,
                    };

                    if (editingVendor) {
                        const updatedSupplier = await updateSupplier(editingVendor.id, payload);
                        if (updatedSupplier) {
                            setSuppliers(prev => prev.map(s => s.id === updatedSupplier.id ? updatedSupplier : s));
                        }
                    } else {
                        const newSupplier = await addSupplier(payload);
                        setSuppliers(prev => [...prev, newSupplier]);
                    }
                    setShowAddModal(false);
                    setEditingVendor(null);
                } catch (err) {
                    console.error(err);
                    alert(`Failed to ${editingVendor ? 'update' : 'add'} supplier`);
                }
            }}>
              
              {/* Business Info Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Business Info</h3>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Vendor Name *</label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input name="name" type="text" defaultValue={editingVendor?.name || ''} className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required placeholder="e.g. ABC Foods" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category *</label>
                    <select name="category" defaultValue={editingVendor?.category || 'Grains'} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option value="Grains">Grains</option>
                      <option value="Meat">Meat</option>
                      <option value="Vegetables">Vegetables</option>
                      <option value="Dairy">Dairy</option>
                      <option value="Beverages">Beverages</option>
                      <option value="Packaging">Packaging</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">GST Number</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input name="gst" type="text" defaultValue={editingVendor?.gst_number || ''} className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="e.g. 33ABCDE..." />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Details Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Contact Details</h3>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Contact Person</label>
                  <input name="contact_person" type="text" defaultValue={editingVendor?.contact_person || ''} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="e.g. Kumar" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input name="phone" type="tel" defaultValue={editingVendor?.mobile || ''} className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" required placeholder="Phone" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input name="email" type="email" defaultValue={editingVendor?.email || ''} className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" placeholder="Email" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-slate-400" size={16} />
                    <textarea name="address" defaultValue={editingVendor?.address || ''} className="w-full border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" rows={3} placeholder="Full address"></textarea>
                  </div>
                </div>
              </div>

              {/* Supplied Items Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-2">Supplied Items</h3>
                
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Items (Comma separated)</label>
                  <textarea name="items_supplied" defaultValue={editingVendor?.items_supplied || ''} className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" rows={3} placeholder="e.g. Rice, Wheat, Flour"></textarea>
                </div>
              </div>

              {/* Form Footer */}
              <div className="flex gap-3 pt-6 border-t border-slate-100 bg-white mt-auto sticky bottom-0 -mx-6 px-6 pb-2">
                <button 
                  type="button" 
                  onClick={() => { setShowAddModal(false); setEditingVendor(null); }}
                  className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 px-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
                >
                  {editingVendor ? "Update Vendor" : "Save Vendor"}
                </button>
              </div>

            </form>
          </div>
        </>
      )}
    </div>
  );
}
