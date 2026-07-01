"use client";

import React, { useEffect, useState } from "react";
import { BellRing, CheckCircle2, UserCircle2, ArrowRight } from "lucide-react";

export default function ReadyOrders() {
  const [activeTab, setActiveTab] = useState("READY");
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = () => {
      const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
      setOrders(liveOrders);
    };
    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = (id: string, status: string) => {
    const updatedOrders = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updatedOrders);
    localStorage.setItem('restaurant_live_orders', JSON.stringify(updatedOrders));
  };

  const readyOrders = orders.filter((o) => o.status === "ready");
  const servedOrders = orders.filter((o) => ["served", "delivered", "handed_over"].includes(o.status));

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      
      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <BellRing className="h-6 w-6 text-emerald-500" /> Expediter Desk
        </h1>
        
        <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
          {["READY", "SERVED"].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                activeTab === tab 
                  ? "bg-emerald-500 text-slate-900 shadow" 
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        {activeTab === "READY" && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-y-auto custom-scrollbar-dark h-full pb-8">
            {readyOrders.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center h-[50vh] text-center">
                <CheckCircle2 className="h-16 w-16 text-slate-600 mb-4" />
                <h2 className="text-xl font-bold text-white mb-2">No ready orders</h2>
                <p className="text-slate-400">All orders are pending or preparing.</p>
              </div>
            ) : (
              readyOrders.map((order) => {
                let btnText = "MARK AS SERVED";
                let btnAction = "served";
                let typeLabel = `Table ${order.tableNumber}`;
                let typeColor = "text-amber-500 border-amber-500/20 bg-amber-500/10";
                
                const orderType = order.type?.toLowerCase();
                if (orderType === "delivery") {
                  btnText = "MARK AS DELIVERED";
                  btnAction = "delivered";
                  typeLabel = "Delivery";
                  typeColor = "text-blue-400 border-blue-500/20 bg-blue-500/10";
                } else if (orderType === "takeaway" || orderType === "pickup") {
                  btnText = "HANDED OVER";
                  btnAction = "handed_over";
                  typeLabel = "Takeaway";
                  typeColor = "text-emerald-400 border-emerald-500/20 bg-emerald-500/10";
                }

                return (
                  <div key={order.id} className="bg-emerald-950/20 border-2 border-emerald-500 rounded-xl overflow-hidden flex flex-col shadow-[0_0_20px_rgba(16,185,129,0.15)] relative">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500 rounded-bl-2xl"></div>
                    
                    <div className="p-4 border-b border-emerald-900/50 flex justify-between items-center bg-emerald-900/10">
                      <div>
                        <span className="text-3xl font-black text-emerald-400">{order.id}</span>
                        <span className={`ml-2 border px-2 py-0.5 rounded text-sm font-bold uppercase tracking-wider ${typeColor}`}>{typeLabel}</span>
                      </div>
                    </div>
                    
                    <div className="p-4 flex-1">
                      <div className="flex items-center gap-2 mb-4 bg-slate-900/50 p-2 rounded-lg border border-slate-700">
                        {order.type === "dine_in" ? (
                          <UserCircle2 className="h-5 w-5 text-slate-400" />
                        ) : (
                          <BellRing className="h-5 w-5 text-amber-400 animate-pulse" />
                        )}
                        <span className="text-sm font-bold text-slate-300">
                          {order.type === "dine_in" ? "Assigned Waiter:" : "Customer Waiting"} 
                          {order.type === "dine_in" && <span className="text-white ml-1">Pending</span>}
                        </span>
                      </div>

                      <ul className="space-y-2 mb-2">
                        {order.items?.map((item: any, idx: number) => (
                          <li key={idx} className="flex justify-between text-white font-medium text-lg">
                            <span>{item.quantity}x {item.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-slate-900/50 border-t border-emerald-900/50">
                      <button onClick={() => updateStatus(order.id, btnAction)} className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg rounded-xl transition-all shadow-[0_4px_15px_rgba(16,185,129,0.4)] flex items-center justify-center gap-2 active:scale-95">
                        {btnText} <ArrowRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {activeTab === "SERVED" && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-y-auto custom-scrollbar-dark h-full pb-8">
            {servedOrders.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center h-[60vh] text-center">
                 <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                   <CheckCircle2 className="h-10 w-10 text-slate-500" />
                 </div>
                 <h2 className="text-xl font-bold text-white mb-2">No recently served orders</h2>
                 <p className="text-slate-400">Orders marked as served will appear here.</p>
              </div>
            ) : (
              servedOrders.map((order) => {
                let typeLabel = `Table ${order.tableNumber}`;
                let typeColor = "text-amber-500 border-amber-500/20 bg-amber-500/10";
                
                if (order.type === "delivery") {
                  typeLabel = "Delivery";
                  typeColor = "text-blue-400 border-blue-500/20 bg-blue-500/10";
                } else if (order.type === "takeaway") {
                  typeLabel = "Takeaway";
                  typeColor = "text-emerald-400 border-emerald-500/20 bg-emerald-500/10";
                }

                return (
                  <div key={order.id} className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col opacity-75">
                    <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                      <div>
                        <span className="text-xl font-bold text-slate-300">{order.id}</span>
                        <span className={`ml-2 border px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${typeColor}`}>{typeLabel}</span>
                      </div>
                      <CheckCircle2 className="h-6 w-6 text-slate-500" />
                    </div>
                    <div className="p-4">
                      <ul className="space-y-1">
                        {order.items?.map((item: any, idx: number) => (
                          <li key={idx} className="flex justify-between text-slate-400 text-sm">
                            <span>{item.quantity}x {item.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
