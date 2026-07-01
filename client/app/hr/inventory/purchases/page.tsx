"use client";

import React, { useState, useEffect } from "react";
import { ShoppingCart, Plus, X } from "lucide-react";
import CreatePOForm from "../../../inventory/components/CreatePOForm";
import { getPurchaseOrders } from "../../../inventory/services/inventoryApi";

export default function PurchasesPage() {
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    getPurchaseOrders()
      .then(data => {
         setPurchaseOrders(data);
         setLoading(false);
      })
      .catch(err => {
         console.error(err);
         setLoading(false);
      });
  }, []);

  const getStatusColor = (status: string) => {
    switch(status?.toLowerCase()) {
      case 'received': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-orange-100 text-orange-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Purchases & POs</h1>
          <p className="text-gray-500 mt-1 font-medium">Manage and track your Purchase Orders.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus size={16} /> Create PO
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1">
        <div className="p-4 border-b border-gray-100 bg-emerald-50/50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart size={18} className="text-emerald-600"/> All Purchase Orders
          </h3>
          <div className="flex gap-4">
            <div className="text-center">
              <p className="text-[10px] font-bold text-gray-500 uppercase">Total POs</p>
              <p className="font-black text-emerald-700">{purchaseOrders.length}</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 flex-1 overflow-auto">
          {loading ? <p className="text-center text-gray-400">Loading purchases...</p> : purchaseOrders.length === 0 ? (
             <p className="text-center text-gray-500 py-10">No Purchase Orders found.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr className="text-gray-500 font-bold uppercase tracking-wider text-xs">
                  <th className="p-3 rounded-tl-lg border-b border-gray-100">PO No</th>
                  <th className="p-3 border-b border-gray-100">Supplier</th>
                  <th className="p-3 border-b border-gray-100">Amount</th>
                  <th className="p-3 border-b border-gray-100">Date</th>
                  <th className="p-3 rounded-tr-lg border-b border-gray-100">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {purchaseOrders.map((po, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-bold text-gray-800">{po.po_number || `PO-${po.id}`}</td>
                    <td className="p-3 font-semibold text-gray-600">{po.supplier?.name || "No Supplier"}</td>
                    <td className="p-3 font-bold text-gray-800">₹{po.total || po.total_amount || 0}</td>
                    <td className="p-3 text-gray-500 text-xs font-semibold">{new Date(po.order_date).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${getStatusColor(po.status)}`}>
                        {po.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {showAddModal && (
        <>
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity" onClick={() => setShowAddModal(false)} />
          <div className="fixed top-0 right-0 h-full w-full md:w-[500px] bg-white shadow-2xl z-50 flex flex-col animate-slide-in-right">
             <div className="flex justify-between items-center p-6 border-b border-slate-100">
               <h2 className="text-xl font-bold text-slate-800">Create Purchase Order</h2>
               <button onClick={() => setShowAddModal(false)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"><X size={20}/></button>
             </div>
             <CreatePOForm onClose={() => setShowAddModal(false)} />
          </div>
        </>
      )}
    </div>
  );
}
