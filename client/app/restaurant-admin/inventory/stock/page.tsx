"use client";

import React, { useState } from "react";
import { Package, Plus } from "lucide-react";
import useInventory from "../../../inventory/hooks/useInventory";
import AddItemModal from "../../../inventory/components/AddItemModal";

export default function StockOverviewPage() {
  const [openModal, setOpenModal] = useState(false);
  const { items, loading, error } = useInventory();

  const getStatusColor = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'in stock': return 'bg-green-100 text-green-700';
      case 'low stock': return 'bg-yellow-100 text-yellow-700';
      case 'critical': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Stock Overview</h1>
          <p className="text-gray-500 mt-1 font-medium">Manage and view all inventory items.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setOpenModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus size={16} /> Add Item
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Package size={18} className="text-blue-600"/> All Items
          </h3>
        </div>
        <div className="p-4 flex-1 overflow-auto">
          {loading ? <p className="text-center text-gray-400">Loading stock...</p> : error ? <p className="text-red-500">{error}</p> : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 font-bold uppercase tracking-wider text-xs border-b border-gray-100">
                  <th className="pb-3 font-bold">Item Name</th>
                  <th className="pb-3 font-bold">Category</th>
                  <th className="pb-3 font-bold text-right">Available</th>
                  <th className="pb-3 font-bold pl-2">Unit</th>
                  <th className="pb-3 font-bold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((item, idx) => {
                  const isLowStock = Number(item.current_stock) <= Number(item.reorder_level);
                  const status = isLowStock ? 'Low Stock' : 'In Stock';
                  return (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 font-bold text-gray-800">{item.name}</td>
                      <td className="py-3 text-gray-600">{item.category}</td>
                      <td className="py-3 font-black text-gray-700 text-right">{item.current_stock}</td>
                      <td className="py-3 font-semibold text-gray-500 pl-2">{item.unit_type}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(status)}`}>
                          {status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
      
      <AddItemModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onItemAdded={() => window.location.reload()}
      />
    </div>
  );
}
