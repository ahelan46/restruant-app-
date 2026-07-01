"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, XCircle, Plus, Search, AlertCircle, FileText } from "lucide-react";

import InventorySidebar from "./components/InventorySidebar";
import MobileSidebar from "./components/MobileSidebar";
import InventoryHeader from "./components/InventoryHeader";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import InventoryTable from "./components/InventoryTable";
import AddItemModal from "./components/AddItemModal";
import LoadingSkeleton from "./components/LoadingSkeleton";
import EmptyState from "./components/EmptyState";
import StatusBadge from "./components/StatusBadge";
import useInventory from "./hooks/useInventory";
import { getStockRequests, processStockRequest } from "./services/inventoryApi";

const columns = [
  { key: "name", label: "Item" },
  { key: "sku", label: "SKU" },
  { key: "category", label: "Category" },
  { key: "current_stock", label: "Stock" },
  { key: "status", label: "Status" },
];

export default function InventoryPage() {
  const [openModal, setOpenModal] = useState(false);
  const [stockRequests, setStockRequests] = useState<any[]>([]);

  const { items, loading, error } = useInventory();

  useEffect(() => {
    getStockRequests()
      .then(data => setStockRequests(data))
      .catch(console.error);
  }, []);

  const handleProcessRequest = async (id: number, status: 'APPROVE' | 'REJECT') => {
    try {
      await processStockRequest(id, status);
      setStockRequests(prev => prev.map(req => req.id === id ? { ...req, status } : req));
    } catch (err) {
      console.error(err);
      alert('Failed to process request');
    }
  };

  const pendingRequests = stockRequests.filter(req => req.status === 'PENDING');

  const formattedData = items.map((item) => ({
    ...item,
    status: (
      <StatusBadge
        status={Number(item.current_stock) <= Number(item.reorder_level) ? "Low Stock" : "In Stock"}
      />
    ),
  }));

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
      <MobileSidebar />
      <InventorySidebar />

      <main className="flex-1 p-6">
        <InventoryHeader onAddItem={() => setOpenModal(true)} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
          <div className="bg-white rounded-2xl p-5 ">
            <p className="text-sm text-gray-500">Total Items</p>
            <h2 className="text-3xl font-semibold mt-3">{items.length}</h2>
          </div>

          <div className="bg-white rounded-2xl p-5 ">
            <p className="text-sm text-gray-500">Low Stock Items</p>
            <h2 className="text-3xl font-semibold mt-3">
              {items.filter((item) => Number(item.current_stock) <= Number(item.reorder_level)).length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-5 ">
            <p className="text-sm text-gray-500">Active Suppliers</p>
            <h2 className="text-3xl font-semibold mt-3">--</h2>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Pending Kitchen Requests</h3>
            {stockRequests.length === 0 ? (
                <p className="text-slate-500 text-sm italic">No pending requests from the kitchen.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-50">
                                <th className="p-3 text-sm font-semibold text-slate-600 rounded-tl-lg">Item</th>
                                <th className="p-3 text-sm font-semibold text-slate-600">Type</th>
                                <th className="p-3 text-sm font-semibold text-slate-600">Quantity</th>
                                <th className="p-3 text-sm font-semibold text-slate-600 rounded-tr-lg">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stockRequests.map(req => (
                                <tr key={req.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                                    <td className="p-3 font-medium text-slate-800">{req.item_name || `Item #${req.inventory_item}`}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${req.request_type === 'WASTAGE' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {req.request_type}
                                        </span>
                                    </td>
                                    <td className="p-3 text-slate-600 font-semibold">{req.quantity}</td>
                                    <td className="p-3 flex gap-2">
                                        <button onClick={() => handleProcessRequest(req.id, 'APPROVE')} className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200 transition-colors shadow-sm" title="Approve">
                                            <CheckCircle2 className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => handleProcessRequest(req.id, 'REJECT')} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors shadow-sm" title="Reject">
                                            <XCircle className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>

        <div className="bg-white rounded-2xl p-6 mt-6 ">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <SearchBar />
            <FilterBar />
          </div>

          <div className="mt-6">
            {loading ? (
              <LoadingSkeleton />
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : formattedData.length === 0 ? (
              <EmptyState title="No Inventory Data" subtitle="Inventory items from backend will appear here" />
            ) : (
              <InventoryTable columns={columns} data={formattedData} />
            )}
          </div>
        </div>

        <AddItemModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          onItemAdded={() => window.location.reload()}
        />
      </main>
    </div>
  );
}