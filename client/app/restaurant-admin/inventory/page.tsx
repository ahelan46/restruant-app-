"use client";

import React, { useState, useEffect } from "react";
import { 
  Package, AlertTriangle, Clock, TrendingUp, Truck, ShoppingCart, 
  IndianRupee, Plus, FileText, ChevronRight, X, Phone, History, Download
} from "lucide-react";

import useInventory from "../../inventory/hooks/useInventory";
import { getSuppliers, getPurchaseOrders } from "../../inventory/services/inventoryApi";

export default function InventoryDashboard() {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  
  const { items, loading, error } = useInventory();
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([]);

  useEffect(() => {
    // Fetch Suppliers
    getSuppliers()
      .then(data => setSuppliers(data))
      .catch(console.error);

    // Fetch POs
    getPurchaseOrders()
      .then(data => setPurchaseOrders(data))
      .catch(console.error);
  }, []);

  const getStatusColor = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'in stock': return 'bg-green-100 text-green-700';
      case 'low stock': return 'bg-yellow-100 text-yellow-700';
      case 'critical': return 'bg-red-100 text-red-700';
      case 'received': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-orange-100 text-orange-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusDot = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'in stock': return '🟢';
      case 'low stock': return '🟡';
      case 'critical': return '🔴';
      default: return '⚪';
    }
  };

  // Calculate Metrics
  const lowStockItems = items.filter(item => Number(item.current_stock) <= Number(item.reorder_level));
  const totalValue = items.reduce((acc, item) => acc + (Number(item.current_stock) * Number(item.purchase_price || 0)), 0);
  const pendingPOs = purchaseOrders.filter(po => po.status === 'Pending').length;
  
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Inventory Command Center (Admin)</h1>
          <p className="text-gray-500 mt-1 font-medium">Real-time overview of stock, vendors, and purchases.</p>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Inventory Value</p>
            <p className="text-2xl font-black text-gray-800">₹{totalValue.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><IndianRupee size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Low Stock Items</p>
            <p className="text-2xl font-black text-red-600">{lowStockItems.length}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600"><TrendingUp size={20} className="rotate-180"/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pending PO</p>
            <p className="text-2xl font-black text-orange-600">{pendingPOs}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600"><ShoppingCart size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Active Suppliers</p>
            <p className="text-2xl font-black text-indigo-600">{suppliers.length}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600"><Truck size={20}/></div>
        </div>
      </div>

      {/* Row 1: Stock Overview, Alerts */}
      <div id="stock" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stock Summary Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Package size={18} className="text-blue-600"/> Stock Overview
            </h3>
          </div>
          <div className="p-4 flex-1 overflow-auto max-h-[400px]">
            {loading ? <p className="text-center text-gray-400">Loading stock...</p> : (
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
                {items.map((item, idx) => {
                  const status = Number(item.current_stock) <= Number(item.reorder_level) ? 'Low Stock' : 'In Stock';
                  return (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="py-3 font-bold text-gray-800">{item.name}</td>
                    <td className="py-3 font-black text-gray-700 text-right">{item.current_stock}</td>
                    <td className="py-3 font-semibold text-gray-500 pl-2">{item.unit_type}</td>
                    <td className="py-3">
                      <span className="flex items-center gap-1 font-bold text-sm text-gray-700">
                        {getStatusDot(status)} {status}
                      </span>
                    </td>
                  </tr>
                )})}
              </tbody>
            </table>
            )}
          </div>
        </div>

        {/* Alerts & Top Consumed (Stacked) */}
        <div className="flex flex-col gap-6" id="alerts">
          
          {/* Low Stock Alerts */}
          <div className="bg-red-50 rounded-2xl shadow-sm border border-red-100 overflow-hidden">
            <div className="p-4 border-b border-red-100 flex items-center gap-2">
              <AlertTriangle size={18} className="text-red-600 animate-pulse"/>
              <h3 className="font-bold text-red-800">Critical Alerts</h3>
            </div>
            <div className="p-4 space-y-3 max-h-[300px] overflow-auto">
              {lowStockItems.length === 0 ? (
                <p className="text-sm text-red-700">No critical alerts.</p>
              ) : lowStockItems.map((item) => (
              <div key={item.id} className="bg-white p-3 rounded-xl border border-red-100 shadow-sm">
                <div className="flex justify-between items-start mb-1">
                  <p className="font-bold text-gray-800">{item.name}</p>
                  <span className="text-[10px] font-bold bg-red-100 text-red-700 px-1.5 py-0.5 rounded">LOW</span>
                </div>
                <p className="text-xs text-gray-600 font-semibold">Available: <span className="text-red-600 font-bold">{item.current_stock} {item.unit_type}</span> (Reorder: {item.reorder_level})</p>
              </div>
              ))}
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
                <p className="font-black text-indigo-700">{suppliers.length}</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 flex-1 overflow-auto max-h-[400px]">
            <div className="space-y-3">
              {suppliers.map((vendor, idx) => (
                <div key={idx} onClick={() => setSelectedVendor(vendor.name)} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                  <div>
                    <p className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{vendor.name}</p>
                    <p className="text-xs font-semibold text-gray-500">{vendor.mobile}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-indigo-600" />
                </div>
              ))}
              {suppliers.length === 0 && <p className="text-sm text-gray-500 text-center">No suppliers configured.</p>}
            </div>
          </div>

          {/* Vendor Details Drawer */}
          {selectedVendor && (
            <div className="absolute inset-y-0 right-0 w-80 bg-white shadow-[auto_-5px_15px_rgba(0,0,0,0.1)] border-l border-gray-100 z-10 p-5 animate-slide-in-right flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-black text-gray-800">{selectedVendor}</h2>
                  <p className="text-gray-500 font-bold text-sm mt-1">Supplier Details</p>
                </div>
                <button onClick={() => setSelectedVendor(null)} className="p-1 bg-gray-100 rounded text-gray-500 hover:text-gray-800"><X size={16}/></button>
              </div>

              <div className="space-y-4 flex-1 overflow-auto">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center"><Phone size={16}/></div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">Contact</p>
                    <p className="font-bold text-gray-800">{suppliers.find(v => v.name === selectedVendor)?.mobile}</p>
                    <p className="text-xs font-semibold text-gray-500">{suppliers.find(v => v.name === selectedVendor)?.email}</p>
                  </div>
                </div>
                <div>
                   <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Address</p>
                   <p className="text-sm font-semibold text-gray-700">{suppliers.find(v => v.name === selectedVendor)?.address}</p>
                </div>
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
                <p className="text-[10px] font-bold text-gray-500 uppercase">Total POs</p>
                <p className="font-black text-emerald-700">{purchaseOrders.length}</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 flex-1 flex flex-col gap-4 max-h-[400px]">
            {/* PO Table */}
            <div className="flex-1 overflow-auto border border-gray-100 rounded-xl">
               <table className="w-full text-left text-sm">
                <thead className="bg-gray-50 sticky top-0">
                  <tr className="text-gray-500 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-3">PO No</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {purchaseOrders.length === 0 && (
                    <tr><td colSpan={3} className="p-3 text-center text-gray-500 text-sm">No Purchase Orders found.</td></tr>
                  )}
                  {purchaseOrders.map((po, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-3 font-bold text-gray-800">PO-{po.id}</td>
                      <td className="p-3 font-bold text-gray-800">₹{po.total_amount}</td>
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
          </div>
        </div>

      </div>

    </div>
  );
}
