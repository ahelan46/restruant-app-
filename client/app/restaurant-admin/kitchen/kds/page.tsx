"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, Filter, Clock, CheckCircle2, Play, Bell, 
  ChefHat, UtensilsCrossed, AlertCircle, ArrowLeft
} from "lucide-react";
import Link from "next/link";

// --- MOCK DATA ---
const initialOrders = [
  { 
    id: "1025", table: "T5", type: "Dine-In", status: "NEW", timeAdded: Date.now() - 1000 * 60 * 2, // 2 mins ago
    items: [{ qty: 2, name: "Chicken Biryani", note: "Less Spicy" }, { qty: 1, name: "Coke", note: "" }] 
  },
  { 
    id: "1026", table: "T2", type: "Dine-In", status: "NEW", timeAdded: Date.now() - 1000 * 60 * 5, // 5 mins ago
    items: [{ qty: 1, name: "Masala Dosa", note: "Extra Chutney" }] 
  },
  { 
    id: "1024", table: "Delivery", type: "Delivery", status: "PREPARING", timeAdded: Date.now() - 1000 * 60 * 12, // 12 mins ago
    items: [{ qty: 2, name: "Mutton Biryani", note: "" }, { qty: 1, name: "Gulab Jamun", note: "" }] 
  },
  { 
    id: "1023", table: "Takeaway", type: "Takeaway", status: "PREPARING", timeAdded: Date.now() - 1000 * 60 * 18, // 18 mins ago (Delayed!)
    items: [{ qty: 4, name: "Margherita Pizza", note: "" }] 
  },
  { 
    id: "1022", table: "T8", type: "Dine-In", status: "READY", timeAdded: Date.now() - 1000 * 60 * 25, 
    items: [{ qty: 2, name: "Veg Biryani", note: "" }] 
  },
];

export default function KitchenDisplaySystem() {
  const [orders, setOrders] = useState(initialOrders);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update timers every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const moveOrder = (id: string, newStatus: string) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.includes(searchQuery);
    const matchesFilter = activeFilter === "All" || o.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const getMinutesElapsed = (timeAdded: number) => {
    return Math.floor((currentTime - timeAdded) / 60000);
  };

  const renderOrderCard = (order: any) => {
    const mins = getMinutesElapsed(order.timeAdded);
    const isDelayed = order.status === 'PREPARING' && mins > 15;

    return (
      <div key={order.id} className="bg-white rounded-xl shadow-sm border-2 border-gray-100 flex flex-col overflow-hidden transition-all hover:shadow-md animate-fade-in-up">
        {/* Card Header */}
        <div className={`p-3 flex justify-between items-center text-white ${
          order.status === 'NEW' ? 'bg-blue-600' : 
          order.status === 'PREPARING' ? (isDelayed ? 'bg-red-500' : 'bg-orange-500') : 
          order.status === 'READY' ? 'bg-green-500' : 'bg-gray-500'
        }`}>
          <div>
            <h3 className="font-bold text-lg leading-none">#{order.id}</h3>
            <span className="text-xs opacity-90">{order.type}</span>
          </div>
          <div className="text-right">
            <h3 className="font-bold text-lg leading-none">{order.table}</h3>
            <div className="flex items-center gap-1 text-xs font-semibold justify-end mt-1">
              {isDelayed && <AlertCircle size={12}/>}
              <Clock size={12}/> {mins} min
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="p-4 flex-1 bg-gray-50/50">
          <ul className="space-y-3">
            {order.items.map((item:any, idx:number) => (
              <li key={idx} className="flex gap-3 text-gray-800">
                <span className="font-bold text-lg">{item.qty}×</span>
                <div>
                  <span className="font-semibold text-base">{item.name}</span>
                  {item.note && (
                    <p className="text-sm text-red-500 font-medium leading-tight mt-0.5">⚠️ {item.note}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Card Action */}
        <div className="p-3 bg-white border-t border-gray-100">
          {order.status === 'NEW' && (
            <button onClick={() => moveOrder(order.id, 'PREPARING')} className="w-full py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Play size={18}/> Start Cooking
            </button>
          )}
          {order.status === 'PREPARING' && (
            <button onClick={() => moveOrder(order.id, 'READY')} className="w-full py-3 bg-orange-50 text-orange-700 hover:bg-orange-100 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
              <CheckCircle2 size={18}/> Mark Ready
            </button>
          )}
          {order.status === 'READY' && (
            <button onClick={() => moveOrder(order.id, 'SERVED')} className="w-full py-3 bg-green-50 text-green-700 hover:bg-green-100 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors">
              <Bell size={18}/> Notify Waiter
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderColumn = (title: string, status: string, icon: any, color: string) => {
    const colOrders = filteredOrders.filter(o => o.status === status);
    
    return (
      <div className="flex-1 min-w-[320px] flex flex-col bg-gray-100/50 rounded-2xl overflow-hidden border border-gray-200">
        <div className={`p-4 border-b border-gray-200 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10`}>
          <div className="flex items-center gap-2 font-bold text-gray-700">
            {icon} {title}
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-sm font-bold ${color}`}>
            {colOrders.length}
          </span>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar-light">
          {colOrders.map(renderOrderCard)}
          {colOrders.length === 0 && (
            <div className="flex flex-col items-center justify-center h-40 text-gray-400 opacity-60">
              <div className="mb-2">{icon}</div>
              <p className="text-sm font-medium">No orders</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* Top Header Bar */}
      <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between shadow-sm z-20 shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/restaurant-admin/dashboard" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center">
              <ChefHat size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 leading-tight">Kitchen Display</h1>
              <p className="text-xs text-green-600 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span> Live System
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {['All', 'Dine-In', 'Takeaway', 'Delivery'].map(f => (
              <button 
                key={f} 
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeFilter === f ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input type="text" placeholder="Search Order #..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 pr-4 py-2 bg-gray-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-48 font-medium" />
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto p-6">
        <div className="flex h-full gap-6 min-w-max pb-4">
          
          {renderColumn("NEW ORDERS", "NEW", <Clock className="text-blue-500" size={20}/>, "bg-blue-100 text-blue-700")}
          {renderColumn("PREPARING", "PREPARING", <ChefHat className="text-orange-500" size={20}/>, "bg-orange-100 text-orange-700")}
          {renderColumn("READY", "READY", <CheckCircle2 className="text-green-500" size={20}/>, "bg-green-100 text-green-700")}
          {renderColumn("SERVED", "SERVED", <UtensilsCrossed className="text-gray-500" size={20}/>, "bg-gray-200 text-gray-700")}

        </div>
      </div>

    </div>
  );
}
