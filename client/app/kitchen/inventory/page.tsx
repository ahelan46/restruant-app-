"use client";

import { useState, useEffect } from "react";
import { AlertCircle, PlusCircle, Search, XCircle } from "lucide-react";

import { getInventoryItems, createStockRequest } from "../../inventory/services/inventoryApi";

export default function KitchenInventoryPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Request Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [requestType, setRequestType] = useState('REFILL');
  const [selectedItemId, setSelectedItemId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    getInventoryItems()
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSubmitRequest = async (e: any) => {
    e.preventDefault();
    try {
      await createStockRequest({
          inventory_item: selectedItemId,
          request_type: requestType,
          quantity: parseFloat(quantity),
          notes,
          status: 'PENDING'
      });
      alert("Request submitted successfully!");
      setIsModalOpen(false);
      setQuantity("");
      setNotes("");
    } catch (err) {
      console.error(err);
      alert("Failed to submit request.");
    }
  };

  const filteredItems = items.filter(item => 
    item.item_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 p-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Kitchen Inventory</h1>
            <p className="text-slate-500 mt-1">View current stock levels and report wastage or request refills.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2"
          >
            <PlusCircle className="w-5 h-5" />
            New Stock Request
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex gap-4 mb-6 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3 top-3" />
            <input 
              type="text" 
              placeholder="Search ingredients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
            />
          </div>

          {loading ? (
            <div className="text-center py-10 text-slate-500">Loading inventory...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-4 text-sm font-semibold text-slate-600 rounded-tl-lg">Item Name</th>
                    <th className="p-4 text-sm font-semibold text-slate-600">Category</th>
                    <th className="p-4 text-sm font-semibold text-slate-600">Current Stock</th>
                    <th className="p-4 text-sm font-semibold text-slate-600">Unit</th>
                    <th className="p-4 text-sm font-semibold text-slate-600 rounded-tr-lg">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map(item => {
                    const isLowStock = Number(item.current_stock) <= Number(item.reorder_level);
                    return (
                      <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="p-4 font-medium text-slate-800">{item.item_name}</td>
                        <td className="p-4 text-slate-600">{item.category}</td>
                        <td className={`p-4 font-bold ${isLowStock ? 'text-red-600' : 'text-slate-800'}`}>
                          {item.current_stock}
                        </td>
                        <td className="p-4 text-slate-600">{item.unit_type}</td>
                        <td className="p-4">
                          {isLowStock ? (
                            <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded w-fit">
                              <AlertCircle className="w-3 h-3" /> Low Stock
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded w-fit">
                              Sufficient
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
            <div className="flex justify-between items-center mb-5">
              <h2 className="text-xl font-bold text-slate-800">Submit Stock Request</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequest} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Request Type</label>
                <div className="flex gap-2">
                  <button 
                    type="button"
                    onClick={() => setRequestType('REFILL')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${requestType === 'REFILL' ? 'bg-blue-100 text-blue-700 border-2 border-blue-200' : 'bg-slate-100 text-slate-600 border-2 border-transparent hover:bg-slate-200'}`}
                  >
                    Request Stock
                  </button>
                  <button 
                    type="button"
                    onClick={() => setRequestType('WASTAGE')}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${requestType === 'WASTAGE' ? 'bg-red-100 text-red-700 border-2 border-red-200' : 'bg-slate-100 text-slate-600 border-2 border-transparent hover:bg-slate-200'}`}
                  >
                    Report Wastage
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Item</label>
                <select 
                  required
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="" disabled>Select Item</option>
                  {items.map(i => (
                    <option key={i.id} value={i.id}>{i.item_name} ({i.unit_type})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                <input 
                  type="number" 
                  required
                  step="0.01"
                  min="0.1"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. 2.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notes / Reason</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
                  placeholder={requestType === 'WASTAGE' ? "E.g. Spoiled chicken batch" : "E.g. Need more cheese for weekend"}
                />
              </div>

              <div className="flex justify-end gap-3 mt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-900 transition-colors shadow-sm"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
