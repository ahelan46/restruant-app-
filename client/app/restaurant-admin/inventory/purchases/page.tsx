"use client";

import React, { useState } from "react";
import { 
  Search, Plus, X, FileText, CheckCircle2, Clock, 
  PackageCheck, IndianRupee, AlertCircle, ShoppingBag
} from "lucide-react";

// --- MOCK DATA ---
const mockPurchases = [
  { id: "PO001", vendor: "ABC Foods", amount: 5000, date: "20-May-2026", expectedDate: "22-May-2026", status: "Received", items: [{name: "Rice", qty: 50, unit: "Kg"}, {name: "Wheat", qty: 20, unit: "Kg"}] },
  { id: "PO002", vendor: "Fresh Chicken Ltd", amount: 7000, date: "22-May-2026", expectedDate: "23-May-2026", status: "Pending", items: [{name: "Chicken", qty: 30, unit: "Kg"}] },
  { id: "PO003", vendor: "Green Veggies Co", amount: 2500, date: "23-May-2026", expectedDate: "23-May-2026", status: "Pending", items: [{name: "Tomato", qty: 15, unit: "Kg"}, {name: "Onion", qty: 20, unit: "Kg"}] },
];

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState(mockPurchases);
  const [isPoDrawerOpen, setIsPoDrawerOpen] = useState(false);
  const [grnOrder, setGrnOrder] = useState<any | null>(null);
  
  // Create PO Form State
  const [poForm, setPoForm] = useState({
    vendor: "", expectedDate: "", items: [{ name: "", qty: "", unit: "Kg" }]
  });

  const handleSavePO = (e: React.FormEvent) => {
    e.preventDefault();
    const newPO = {
      id: "PO00" + (purchases.length + 1),
      vendor: poForm.vendor,
      amount: Math.floor(Math.random() * 10000) + 1000, // Mock amount
      date: "23-May-2026",
      expectedDate: poForm.expectedDate,
      status: "Pending",
      items: poForm.items.map(i => ({ name: i.name, qty: parseInt(i.qty)||0, unit: i.unit }))
    };
    setPurchases([newPO, ...purchases]);
    setIsPoDrawerOpen(false);
  };

  const addPoItem = () => {
    setPoForm({...poForm, items: [...poForm.items, { name: "", qty: "", unit: "Kg" }]});
  };

  const handleReceiveStock = (e: React.FormEvent) => {
    e.preventDefault();
    setPurchases(purchases.map(p => p.id === grnOrder.id ? { ...p, status: "Received" } : p));
    setGrnOrder(null);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Received') return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit"><CheckCircle2 size={12}/> Received</span>;
    if (status === 'Pending') return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit"><Clock size={12}/> Pending</span>;
    return null;
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Dashboard Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Today's Purchases</p>
            <p className="text-2xl font-bold text-gray-800">₹12,000</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><IndianRupee size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Pending Orders</p>
            <p className="text-2xl font-bold text-orange-600">{purchases.filter(p => p.status === 'Pending').length}</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">This Month</p>
            <p className="text-2xl font-bold text-green-600">₹1,80,000</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><ShoppingBag size={24}/></div>
        </div>
      </div>

      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Purchase Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Manage vendor orders and receive stock via GRN.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search PO No..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <button 
            onClick={() => setIsPoDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Create PO
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main PO List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${grnOrder ? 'mr-[450px]' : ''}`}>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">PO No</th>
                  <th className="p-4 font-semibold">Vendor</th>
                  <th className="p-4 font-semibold">Date Info</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {purchases.map(po => (
                  <tr 
                    key={po.id} 
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${grnOrder?.id === po.id ? 'bg-orange-50/50' : ''}`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-gray-800 flex items-center gap-2">
                        <FileText size={16} className="text-gray-400"/> {po.id}
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-gray-700">{po.vendor}</td>
                    <td className="p-4">
                      <div className="text-sm text-gray-700">Ordered: {po.date}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Exp: {po.expectedDate}</div>
                    </td>
                    <td className="p-4 font-bold text-gray-800">₹{po.amount.toLocaleString()}</td>
                    <td className="p-4">{getStatusBadge(po.status)}</td>
                    <td className="p-4 text-right">
                      {po.status === 'Pending' ? (
                        <button onClick={() => setGrnOrder(po)} className="text-orange-600 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs flex items-center gap-1 ml-auto">
                          <PackageCheck size={14}/> Receive Stock
                        </button>
                      ) : (
                        <button className="text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors font-medium text-xs ml-auto">
                          View Invoice
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create PO Drawer */}
        {isPoDrawerOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
            <div className="w-[500px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
              
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-bold text-gray-800">Create Purchase Order</h2>
                <button onClick={() => setIsPoDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="poForm" onSubmit={handleSavePO} className="space-y-6">
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Vendor *</label>
                    <select required value={poForm.vendor} onChange={(e) => setPoForm({...poForm, vendor: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option value="">Select Vendor</option>
                      <option>ABC Foods</option>
                      <option>Fresh Chicken Ltd</option>
                      <option>Green Veggies Co</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Expected Delivery Date *</label>
                    <input required type="date" value={poForm.expectedDate} onChange={(e) => setPoForm({...poForm, expectedDate: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-sm font-semibold text-gray-700">Order Items *</label>
                      <button type="button" onClick={addPoItem} className="text-xs font-bold text-blue-600 hover:bg-blue-50 px-2 py-1 rounded">
                        + Add Item
                      </button>
                    </div>
                    
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
                      {poForm.items.map((item, i) => (
                        <div key={i} className="flex gap-2 items-start">
                          <div className="flex-[2]">
                            <input required type="text" placeholder="Item Name" value={item.name} onChange={(e) => {
                              const newItems = [...poForm.items]; newItems[i].name = e.target.value; setPoForm({...poForm, items: newItems});
                            }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500" />
                          </div>
                          <div className="flex-1">
                            <input required type="number" placeholder="Qty" value={item.qty} onChange={(e) => {
                              const newItems = [...poForm.items]; newItems[i].qty = e.target.value; setPoForm({...poForm, items: newItems});
                            }} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500" />
                          </div>
                          <div className="flex-1">
                            <select value={item.unit} onChange={(e) => {
                              const newItems = [...poForm.items]; newItems[i].unit = e.target.value; setPoForm({...poForm, items: newItems});
                            }} className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm outline-none bg-white">
                              <option>Kg</option>
                              <option>L</option>
                              <option>Pcs</option>
                            </select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-sm text-blue-800 flex items-start gap-2">
                      <AlertCircle size={16} className="mt-0.5 shrink-0"/>
                      Total amount will be calculated based on Vendor invoice when stock is received via GRN.
                    </p>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button type="button" onClick={() => setIsPoDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" form="poForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                  Create PO
                </button>
              </div>
              
            </div>
          </div>
        )}

        {/* Goods Received Note (GRN) Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[450px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${grnOrder && !isPoDrawerOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {grnOrder && (
            <>
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-orange-50 rounded-t-2xl">
                <div className="flex items-center gap-2 text-orange-800">
                  <PackageCheck size={20} />
                  <h3 className="text-lg font-bold">Goods Received (GRN)</h3>
                </div>
                <button onClick={() => setGrnOrder(null)} className="p-1.5 hover:bg-orange-200 rounded-full text-orange-700 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{grnOrder.id}</h4>
                    <p className="text-sm text-gray-500 font-medium mt-0.5">{grnOrder.vendor}</p>
                  </div>
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Pending</span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
                <form id="grnForm" onSubmit={handleReceiveStock} className="space-y-6">
                  
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Verify Received Items</h4>
                    <div className="space-y-4">
                      {grnOrder.items.map((item:any, idx:number) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-bold text-gray-800">{item.name}</span>
                            <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded-md">Ordered: {item.qty} {item.unit}</span>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 mb-1">Actual Received</label>
                              <div className="relative">
                                <input required type="number" defaultValue={item.qty} className="w-full px-3 py-1.5 border border-green-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-green-500 bg-green-50/30" />
                                <span className="absolute right-3 top-1.5 text-gray-400 text-sm font-medium">{item.unit}</span>
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-gray-500 mb-1">Remarks / Damaged</label>
                              <input type="text" placeholder="e.g. 2 Kg damaged" className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-500" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input required type="checkbox" className="mt-1 w-4 h-4 text-green-600 rounded focus:ring-green-500" />
                      <span className="text-sm font-medium text-green-800">
                        I confirm that the physical stock matches the entered quantities. Pressing "Receive Stock" will immediately update the main Stock Inventory counts.
                      </span>
                    </label>
                  </div>

                </form>
              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex gap-3">
                <button type="button" onClick={() => setGrnOrder(null)} className="flex-1 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  Cancel
                </button>
                <button type="submit" form="grnForm" className="flex-[2] py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold transition-colors shadow-sm flex items-center justify-center gap-2">
                  <PackageCheck size={18}/> Receive Stock
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
