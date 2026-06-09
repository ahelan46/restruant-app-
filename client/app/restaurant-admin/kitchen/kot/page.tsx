"use client";

import React, { useState } from "react";
import { 
  Search, Eye, Printer, XCircle, RotateCcw, 
  ChefHat, X, Receipt, Clock, User, MapPin
} from "lucide-react";

// --- MOCK DATA ---
const mockKots = [
  { id: "KOT001", orderId: "ORD1025", table: "T5", status: "Preparing", time: "14:30", waiter: "Arjun", department: "Main Kitchen", items: [{ qty: 2, name: "Chicken Biryani", note: "Less Spicy" }, { qty: 1, name: "Coke", note: "" }] },
  { id: "KOT002", orderId: "ORD1024", table: "Delivery", status: "Ready", time: "14:20", waiter: "System", department: "Main Kitchen", items: [{ qty: 2, name: "Mutton Biryani", note: "" }, { qty: 1, name: "Gulab Jamun", note: "" }] },
  { id: "KOT003", orderId: "ORD1026", table: "T2", status: "New", time: "14:35", waiter: "Rahul", department: "Main Kitchen", items: [{ qty: 1, name: "Masala Dosa", note: "Extra Chutney" }] },
  { id: "KOT004", orderId: "ORD1022", table: "T8", status: "Served", time: "14:05", waiter: "Arjun", department: "Beverages", items: [{ qty: 2, name: "Cold Coffee", note: "" }] },
  { id: "KOT005", orderId: "ORD1027", table: "T4", status: "Cancelled", time: "14:40", waiter: "Sarah", department: "Main Kitchen", items: [{ qty: 1, name: "Paneer Tikka", note: "" }] },
];

export default function KOTPage() {
  const [selectedKot, setSelectedKot] = useState<any | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New': return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">New</span>;
      case 'Preparing': return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Preparing</span>;
      case 'Ready': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Ready</span>;
      case 'Served': return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">Served</span>;
      case 'Cancelled': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Cancelled</span>;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Kitchen Order Tickets</h1>
          <p className="text-sm text-gray-500 mt-1">Manage printed tickets sent to the kitchen.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search KOT No..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <select className="px-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none text-sm bg-white font-medium text-gray-700">
            <option>All Departments</option>
            <option>Main Kitchen</option>
            <option>Bar / Beverages</option>
            <option>Bakery / Desserts</option>
          </select>
        </div>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main KOT List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedKot ? 'mr-[400px]' : ''}`}>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">KOT No</th>
                  <th className="p-4 font-semibold">Table / Order</th>
                  <th className="p-4 font-semibold">Department</th>
                  <th className="p-4 font-semibold">Time</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockKots.map(kot => (
                  <tr 
                    key={kot.id} 
                    className={`border-b border-gray-50 hover:bg-gray-50/80 transition-colors ${selectedKot?.id === kot.id ? 'bg-blue-50/50' : ''}`}
                  >
                    <td className="p-4 font-bold text-gray-800">{kot.id}</td>
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{kot.table}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Order #{kot.orderId}</div>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 bg-purple-50 px-2 py-1 rounded-md">{kot.department}</span>
                    </td>
                    <td className="p-4 font-semibold text-gray-600 flex items-center gap-1"><Clock size={14} className="text-gray-400"/> {kot.time}</td>
                    <td className="p-4">{getStatusBadge(kot.status)}</td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => setSelectedKot(kot)} className="text-blue-600 bg-blue-50 hover:bg-blue-100 p-2 rounded-lg transition-colors font-medium text-xs flex items-center gap-1">
                          <Eye size={14}/> View
                        </button>
                        <button className="text-gray-600 bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors">
                          <Printer size={16}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* KOT Receipt Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[400px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedKot ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedKot && (
            <>
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                <div className="flex items-center gap-2 text-gray-800">
                  <Receipt size={20} />
                  <h3 className="text-lg font-bold">KOT Details</h3>
                </div>
                <button onClick={() => setSelectedKot(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto bg-gray-50/50">
                
                {/* The Ticket Graphic */}
                <div className="bg-white border-2 border-gray-200 border-t-[12px] border-t-gray-800 p-6 shadow-sm font-mono relative overflow-hidden">
                  
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <ChefHat size={64}/>
                  </div>

                  <div className="text-center mb-6 border-b-2 border-dashed border-gray-300 pb-6 relative z-10">
                    <h2 className="text-2xl font-bold tracking-widest">{selectedKot.id}</h2>
                    <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest font-sans">{selectedKot.department}</p>
                  </div>

                  <div className="space-y-3 text-sm mb-6 border-b-2 border-dashed border-gray-300 pb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Order:</span>
                      <span className="font-bold">#{selectedKot.orderId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Table:</span>
                      <span className="font-bold text-lg">{selectedKot.table}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Waiter:</span>
                      <span className="font-bold">{selectedKot.waiter}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Time:</span>
                      <span className="font-bold">{selectedKot.time}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 border-b border-gray-200 pb-2">
                      <span>Item</span>
                      <span>Qty</span>
                    </div>
                    <div className="space-y-4 text-sm font-bold">
                      {selectedKot.items.map((item:any, idx:number) => (
                        <div key={idx}>
                          <div className="flex justify-between items-start">
                            <span className="pr-4">{item.name}</span>
                            <span className="text-lg">{item.qty}</span>
                          </div>
                          {item.note && (
                            <div className="text-red-500 mt-1 uppercase text-xs">
                              *** {item.note} ***
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center text-xs text-gray-400 pt-4 border-t-2 border-dashed border-gray-300 uppercase tracking-widest">
                    --- End of Ticket ---
                  </div>

                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  <Printer size={18}/> Print KOT
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  <RotateCcw size={18}/> Reprint
                </button>
                <button className="col-span-2 flex items-center justify-center gap-2 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-sm font-bold transition-colors">
                  <XCircle size={18}/> Cancel Ticket
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
