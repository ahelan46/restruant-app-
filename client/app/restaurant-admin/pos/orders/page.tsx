"use client";

import React, { useState } from "react";
import { 
  Search, Filter, ChevronRight, X, Clock, MapPin, Phone, User, 
  Printer, CheckCircle2, XCircle, RotateCcw
} from "lucide-react";

// --- MOCK DATA ---
const orderStats = [
  { label: "New Orders", count: 12, color: "bg-blue-100 text-blue-700" },
  { label: "Preparing", count: 8, color: "bg-orange-100 text-orange-700" },
  { label: "Ready", count: 5, color: "bg-green-100 text-green-700" },
  { label: "Delivered", count: 40, color: "bg-gray-100 text-gray-700" },
  { label: "Cancelled", count: 2, color: "bg-red-100 text-red-700" },
];

const mockOrders = [
  { id: "ORD001", customer: "Kumar", type: "Dine In", amount: 450, status: "Preparing", time: "14:30", table: "T5", phone: "9876543210", items: [{name: "Chicken Biryani", qty: 2, price: 220}, {name: "Coke", qty: 1, price: 10}] },
  { id: "ORD002", customer: "Ravi", type: "Delivery", amount: 620, status: "Ready", time: "14:45", address: "123 Main St", phone: "8765432109", items: [{name: "Mutton Biryani", qty: 2, price: 280}, {name: "Gulab Jamun", qty: 1, price: 60}] },
  { id: "ORD003", customer: "Sarah", type: "Takeaway", amount: 180, status: "New", time: "15:00", phone: "7654321098", items: [{name: "Veg Biryani", qty: 1, price: 180}] },
  { id: "ORD004", customer: "John", type: "Dine In", amount: 1200, status: "Served", time: "13:15", table: "T2", phone: "6543210987", items: [{name: "Margherita Pizza", qty: 2, price: 250}, {name: "Cold Coffee", qty: 4, price: 90}] },
  { id: "ORD005", customer: "Priya", type: "Delivery", amount: 330, status: "Cancelled", time: "15:10", address: "456 Oak Rd", phone: "5432109876", items: [{name: "Masala Dosa", qty: 2, price: 80}, {name: "Idli Sambar", qty: 2, price: 50}] },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'New': return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">New</span>;
    case 'Preparing': return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Preparing</span>;
    case 'Ready': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Ready</span>;
    case 'Served': 
    case 'Delivered': return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">{status}</span>;
    case 'Cancelled': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Cancelled</span>;
    default: return null;
  }
};

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [activeFilter, setActiveFilter] = useState("Today");

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {orderStats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-600">{stat.label}</span>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${stat.color}`}>
              {stat.count}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main Orders List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedOrder ? 'mr-96' : ''}`}>
          
          {/* Filters Bar */}
          <div className="p-4 border-b border-gray-100 flex flex-wrap gap-4 justify-between items-center bg-gray-50">
            <div className="flex gap-2">
              {['Today', 'Yesterday', 'This Week'].map(f => (
                <button 
                  key={f} 
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeFilter === f ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  {f}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex gap-2 border-r border-gray-300 pr-4">
                {['Dine In', 'Takeaway', 'Delivery'].map(t => (
                  <button key={t} className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                    {t}
                  </button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-2 text-gray-400" size={16} />
                <input type="text" placeholder="Search Order ID..." className="pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg text-sm focus:border-blue-500 outline-none w-48" />
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-200 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Order ID</th>
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Type</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map(order => (
                  <tr 
                    key={order.id} 
                    onClick={() => setSelectedOrder(order)}
                    className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedOrder?.id === order.id ? 'bg-blue-50' : ''}`}
                  >
                    <td className="p-4 font-bold text-gray-800">{order.id}</td>
                    <td className="p-4">
                      <div className="font-semibold text-gray-700">{order.customer}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={12}/> {order.time}</div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-md">{order.type}</span>
                    </td>
                    <td className="p-4 font-bold text-gray-800">₹{order.amount}</td>
                    <td className="p-4">{getStatusBadge(order.status)}</td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 font-medium text-sm hover:underline flex items-center gap-1 ml-auto">
                        View <ChevronRight size={16}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-96 bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedOrder ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedOrder && (
            <>
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    Order #{selectedOrder.id}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium mt-1">{selectedOrder.time} • {selectedOrder.type}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 flex-1 overflow-y-auto">
                {/* Status Tracker */}
                <div className="mb-8 relative">
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gray-200 -z-10"></div>
                  <div className="space-y-4">
                    {['New', 'Preparing', 'Ready', 'Served'].map((step, idx) => {
                      const isActive = selectedOrder.status === step || (selectedOrder.status === 'Served' && idx <= 3);
                      return (
                        <div key={step} className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center bg-white ${isActive ? 'border-blue-500 text-blue-500' : 'border-gray-300 text-gray-300'}`}>
                            {isActive && <div className="w-2 h-2 rounded-full bg-blue-500"></div>}
                          </div>
                          <span className={`text-sm font-medium ${isActive ? 'text-gray-800' : 'text-gray-400'}`}>{step}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Customer Details */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="text-gray-400" size={16}/>
                    <span className="text-sm font-semibold text-gray-700">{selectedOrder.customer}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-gray-400" size={16}/>
                    <span className="text-sm text-gray-600">{selectedOrder.phone}</span>
                  </div>
                  {selectedOrder.type === 'Dine In' && (
                    <div className="flex items-center gap-3">
                      <MapPin className="text-blue-500" size={16}/>
                      <span className="text-sm font-bold text-blue-700">Table {selectedOrder.table}</span>
                    </div>
                  )}
                  {selectedOrder.type === 'Delivery' && (
                    <div className="flex items-center gap-3 items-start">
                      <MapPin className="text-gray-400 mt-0.5" size={16}/>
                      <span className="text-sm text-gray-600 leading-tight">{selectedOrder.address}</span>
                    </div>
                  )}
                </div>

                {/* Receipt */}
                <div className="border border-dashed border-gray-300 rounded-xl p-4 bg-yellow-50/30">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 border-b border-dashed border-gray-300 pb-2">Order Items</h4>
                  <div className="space-y-3 mb-4">
                    {selectedOrder.items.map((item:any, i:number) => (
                      <div key={i} className="flex justify-between text-sm">
                        <div className="flex gap-2">
                          <span className="font-semibold text-gray-800">{item.qty}x</span>
                          <span className="text-gray-700">{item.name}</span>
                        </div>
                        <span className="font-semibold text-gray-800">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-dashed border-gray-300 pt-3 mt-3 flex justify-between items-center">
                    <span className="font-bold text-gray-800">Total</span>
                    <span className="text-xl font-bold text-green-600">₹{selectedOrder.amount}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 transition-colors">
                  <Printer size={16}/> Print Bill
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg text-sm font-semibold text-gray-700 transition-colors">
                  <RotateCcw size={16}/> Edit Order
                </button>
                <button className="col-span-2 flex items-center justify-center gap-2 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-bold transition-colors">
                  <XCircle size={18}/> Cancel Order
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
