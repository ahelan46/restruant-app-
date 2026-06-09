"use client";

import React, { useState } from "react";
import { 
  Package, AlertTriangle, Clock, TrendingUp, Truck, ShoppingCart, 
  IndianRupee, Plus, FileText, ChevronRight, X, Phone, History, Download
} from "lucide-react";

export default function InventoryDashboard() {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);

  const stockSummary = [
    { item: "Rice", available: "50", unit: "Kg", status: "Good" },
    { item: "Chicken", available: "8", unit: "Kg", status: "Low" },
    { item: "Cooking Oil", available: "2", unit: "Ltr", status: "Critical" },
    { item: "Onion", available: "15", unit: "Kg", status: "Good" },
  ];

  const vendors = [
    { name: "ABC Foods", category: "Grains", contact: "9876543210", deliveries: 52, onTime: 48, late: 4, items: ["Rice", "Wheat", "Pulses"] },
    { name: "Fresh Chicken", category: "Meat", contact: "9876543211", deliveries: 120, onTime: 118, late: 2, items: ["Chicken (Whole)", "Chicken Breast"] },
    { name: "Dairy Best", category: "Dairy", contact: "9876543212", deliveries: 85, onTime: 80, late: 5, items: ["Milk", "Paneer", "Butter"] },
  ];

  const purchaseOrders = [
    { po: "PO001", vendor: "ABC Foods", amount: "₹5,000", status: "Received" },
    { po: "PO002", vendor: "Fresh Chicken", amount: "₹7,000", status: "Pending" },
    { po: "PO003", vendor: "Dairy Best", amount: "₹2,500", status: "Pending" },
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Good': return 'bg-green-100 text-green-700';
      case 'Low': return 'bg-yellow-100 text-yellow-700';
      case 'Critical': return 'bg-red-100 text-red-700';
      case 'Received': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusDot = (status: string) => {
    switch(status) {
      case 'Good': return '🟢';
      case 'Low': return '🟡';
      case 'Critical': return '🔴';
      default: return '⚪';
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Inventory Command Center</h1>
          <p className="text-gray-500 mt-1 font-medium">Real-time overview of stock, vendors, and purchases.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Plus size={16} /> Create PO
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Package size={16} /> View Stock
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <FileText size={16} /> Reports
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Inventory Value</p>
            <p className="text-2xl font-black text-gray-800">₹2.5L</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><IndianRupee size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Low Stock Items</p>
            <p className="text-2xl font-black text-red-600">12</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600"><TrendingUp size={20} className="rotate-180"/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pending PO</p>
            <p className="text-2xl font-black text-orange-600">3</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600"><ShoppingCart size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Expiring Items</p>
            <p className="text-2xl font-black text-purple-600">5</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600"><Clock size={20}/></div>
        </div>
      </div>

      {/* Row 1: Stock Overview, Alerts, Top Items */}
      <div id="stock" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stock Summary Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Package size={18} className="text-blue-600"/> Stock Overview
            </h3>
            <span className="text-[10px] font-bold uppercase text-gray-500 bg-gray-200 px-2 py-1 rounded cursor-pointer hover:bg-gray-300">View All</span>
          </div>
          <div className="p-4 flex-1 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 font-bold uppercase tracking-wider text-xs border-b border-gray-100">
                  <th className="pb-3 font-bold">Item</th>
                  <th className="pb-3 font-bold text-right">Available</th>
                  <th className="pb-3 font-bold">Unit</th>
                  <th className="pb-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {stockSummary.map((item, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-bold text-gray-800">{item.item}</td>
                    <td className="py-3 font-black text-gray-700 text-right">{item.available}</td>
                    <td className="py-3 font-semibold text-gray-500 pl-2">{item.unit}</td>
                    <td className="py-3">
                      <span className="flex items-center gap-1 font-bold text-sm text-gray-700">
                        {getStatusDot(item.status)} {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts & Top Consumed (Stacked) */}
        <div className="flex flex-col gap-6" id="alerts">
          
          {/* Low Stock & Expiring Alerts */}
          <div className="bg-red-50 rounded-2xl shadow-sm border border-red-100 overflow-hidden">
            <div className="p-4 border-b border-red-100 flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-600 animate-pulse"/>
              <h3 className="font-bold text-red-800">Critical Alerts</h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="bg-white p-3 rounded-xl border border-red-100 shadow-sm">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-gray-800">Chicken</p>
                  <span className="text-[10px] font-bold bg-red-100 text-red-700 px-1.5 py-0.5 rounded">LOW</span>
                </div>
                <p className="text-xs text-gray-600 font-semibold">Available: <span className="text-red-600 font-bold">8 Kg</span> (Reorder: 10 Kg)</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-red-100 shadow-sm">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-gray-800">Cooking Oil</p>
                  <span className="text-[10px] font-bold bg-red-100 text-red-700 px-1.5 py-0.5 rounded">CRITICAL</span>
                </div>
                <p className="text-xs text-gray-600 font-semibold">Available: <span className="text-red-600 font-bold">2 Ltr</span> (Reorder: 5 Ltr)</p>
              </div>
              <div className="bg-white p-3 rounded-xl border border-purple-100 shadow-sm">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-gray-800">Milk</p>
                  <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded">EXPIRING</span>
                </div>
                <p className="text-xs text-purple-600 font-bold">Expires in 2 Days</p>
              </div>
            </div>
          </div>

          {/* Top Consumed */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex-1">
             <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
              <TrendingUp size={18} className="text-green-600"/>
              <h3 className="font-bold text-gray-800">Top Consumed Items</h3>
            </div>
            <div className="p-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-full">1. Rice</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-full">2. Chicken</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-full">3. Tomato</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-full">4. Onion</span>
                <span className="px-3 py-1.5 bg-gray-100 text-gray-700 font-bold text-xs rounded-full">5. Cooking Oil</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Row 2: Vendors & Purchases */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Vendors Section */}
        <div id="vendors" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col relative">
           <div className="p-4 border-b border-gray-100 bg-indigo-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Truck size={18} className="text-indigo-600"/> Vendor Summary
            </h3>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-500 uppercase">Active</p>
                <p className="font-black text-indigo-700">12</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-500 uppercase">Pending Pay</p>
                <p className="font-black text-orange-500">4</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <div className="space-y-3">
              {vendors.map((vendor, idx) => (
                <div key={idx} onClick={() => setSelectedVendor(vendor.name)} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                  <div>
                    <p className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{vendor.name}</p>
                    <p className="text-xs font-semibold text-gray-500">{vendor.category} • {vendor.contact}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600" />
                </div>
              ))}
            </div>
          </div>

          {/* Vendor Details Drawer */}
          {selectedVendor && (
            <div className="absolute inset-y-0 right-0 w-80 bg-white shadow-[auto_-5px_15px_rgba(0,0,0,0.1)] border-l border-gray-100 z-10 p-5 animate-slide-in-right flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-black text-gray-800">{selectedVendor}</h2>
                  <p className="text-gray-500 font-bold text-sm mt-1">{vendors.find(v => v.name === selectedVendor)?.category} Supplier</p>
                </div>
                <button onClick={() => setSelectedVendor(null)} className="p-1 bg-gray-100 rounded text-gray-500 hover:text-gray-800"><X size={16}/></button>
              </div>

              <div className="space-y-4 flex-1 overflow-auto">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><Phone size={16}/></div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Contact Person</p>
                    <p className="font-bold text-gray-800">Kumar</p>
                    <p className="text-xs font-semibold text-gray-500">{vendors.find(v => v.name === selectedVendor)?.contact}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Items Supplied</p>
                  <div className="flex flex-wrap gap-2">
                    {vendors.find(v => v.name === selectedVendor)?.items.map((item, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 font-semibold text-xs rounded border border-gray-200">{item}</span>
                    ))}
                  </div>
                </div>

                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mt-4">
                  <p className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Performance metrics</p>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                       <p className="text-2xl font-black text-indigo-700">{vendors.find(v => v.name === selectedVendor)?.onTime}</p>
                       <p className="text-[10px] font-bold text-indigo-500 uppercase">On-Time</p>
                    </div>
                    <div>
                       <p className="text-2xl font-black text-red-500">{vendors.find(v => v.name === selectedVendor)?.late}</p>
                       <p className="text-[10px] font-bold text-red-400 uppercase">Late</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <button className="w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm flex justify-center items-center gap-2"><Plus size={14}/> Create Order</button>
                <button className="w-full py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-lg flex justify-center items-center gap-2"><History size={14}/> Purchase History</button>
              </div>
            </div>
          )}
        </div>

        {/* Purchases Section */}
        <div id="purchases" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-emerald-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <ShoppingCart size={18} className="text-emerald-600"/> Purchases
            </h3>
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-500 uppercase">Today</p>
                <p className="font-black text-emerald-700">₹12K</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-gray-500 uppercase">This Month</p>
                <p className="font-black text-gray-800">₹1.8L</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 flex-1 flex flex-col gap-4">
            
            {/* Analytics Mini */}
             <div className="flex gap-2">
               <div className="flex-1 bg-gray-50 p-2 rounded-lg border border-gray-100 text-center">
                 <p className="text-[10px] font-bold text-gray-400 uppercase">Grains</p>
                 <p className="font-bold text-gray-800 text-sm">₹50K</p>
               </div>
               <div className="flex-1 bg-gray-50 p-2 rounded-lg border border-gray-100 text-center">
                 <p className="text-[10px] font-bold text-gray-400 uppercase">Meat</p>
                 <p className="font-bold text-gray-800 text-sm">₹40K</p>
               </div>
               <div className="flex-1 bg-gray-50 p-2 rounded-lg border border-gray-100 text-center">
                 <p className="text-[10px] font-bold text-gray-400 uppercase">Vegetables</p>
                 <p className="font-bold text-gray-800 text-sm">₹25K</p>
               </div>
             </div>

            {/* PO Table */}
            <div className="flex-1 overflow-auto border border-gray-100 rounded-xl">
               <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 sticky top-0">
                  <tr className="text-gray-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-3">PO No</th>
                    <th className="p-3">Vendor</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {purchaseOrders.map((po, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-gray-800">{po.po}</td>
                      <td className="p-3 font-semibold text-gray-600">{po.vendor}</td>
                      <td className="p-3 font-bold text-gray-800">{po.amount}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getStatusColor(po.status)}`}>
                          {po.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recent Deliveries */}
            <div className="flex gap-4">
               <div className="flex-1 bg-emerald-50 p-3 border border-emerald-100 rounded-xl">
                 <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Recent Delivery</p>
                 <p className="font-bold text-gray-800 text-sm">PO001 <span className="font-normal text-gray-600 ml-1">Rice 50 Kg</span></p>
                 <p className="text-xs font-semibold text-emerald-700 mt-1 flex items-center gap-1">✓ Received Successfully</p>
               </div>
               <div className="flex-1 bg-orange-50 p-3 border border-orange-100 rounded-xl">
                 <p className="text-[10px] font-bold text-orange-600 uppercase mb-1">Pending Delivery</p>
                 <p className="font-bold text-gray-800 text-sm">PO002 <span className="font-normal text-gray-600 ml-1">Chicken 20 Kg</span></p>
                 <p className="text-xs font-semibold text-orange-700 mt-1 flex items-center gap-1">⏱ Expected Today</p>
               </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
