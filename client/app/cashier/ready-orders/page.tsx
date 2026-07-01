"use client";

import React, { useState } from "react";
import { CheckCircle2, Search, Clock, Utensils, ShoppingBag, Truck, Check } from "lucide-react";
import { usePolling } from "../../hooks/usePolling";
import toast from "react-hot-toast";

import { httpClient } from "../../lib/authService";

export default function ReadyOrdersPage() {
  const { data: allOrders, mutate: refetch, loading } = usePolling<any[]>('/api/orders/live_kitchen_orders/', 10000);
  const [searchTerm, setSearchTerm] = useState("");

  const readyOrders = (allOrders || []).filter(o => o.status === 'served' && o.type !== 'dine_in');

  const filteredOrders = readyOrders.filter(order =>
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.short_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (order.tableNumber && order.tableNumber.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleMarkServed = async (id: string) => {
    try {
      await httpClient.patch(`/api/orders/${id}/`, { status: 'DELIVERED' });
      toast.success("Order dispatched/served!");
      refetch();
    } catch (err) {
      toast.error("Failed to update order status");
    }
  };

  const getOrderTypeIcon = (type: string) => {
    if (type === 'dine_in') return <Utensils className="h-5 w-5 text-indigo-400" />;
    if (type === 'takeaway') return <ShoppingBag className="h-5 w-5 text-emerald-400" />;
    if (type === 'delivery') return <Truck className="h-5 w-5 text-amber-400" />;
    return <Utensils className="h-5 w-5 text-indigo-400" />;
  };

  const getWaitTime = (timestamp?: string) => {
    if (!timestamp) return "Just now";
    const diff = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / 60000);
    return diff > 0 ? `${diff} min ago` : "Just now";
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-6 z-10 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg">
        <div>
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            Ready for Pickup / Dispatch
          </h1>
          <p className="text-slate-400 font-medium mt-1">Orders prepared by the kitchen and waiting to be served.</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search Order ID or Table..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            />
          </div>
        </div>
      </div>

      {loading && !allOrders ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="flex-1 bg-slate-900/60 backdrop-blur-xl rounded-3xl p-12 border border-white/5 shadow-lg flex flex-col items-center justify-center text-center">
          <div className="bg-emerald-500/10 p-6 rounded-full mb-6">
            <CheckCircle2 className="h-16 w-16 text-emerald-500 opacity-80" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">No Ready Orders</h3>
          <p className="text-slate-400 max-w-md">All orders are either pending in the kitchen or have already been served. Great job keeping the queue clear!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-slate-900/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)] hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-all duration-300 flex flex-col">

              <div className="p-5 border-b border-white/5 bg-emerald-950/20 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/20 rounded-full blur-[30px]"></div>

                <div className="flex justify-between items-start mb-3 relative z-10">
                  <div>
                    <span className="text-2xl font-black text-white block">{order.short_id}</span>
                    <span className="text-xs font-semibold text-emerald-400 uppercase tracking-widest flex items-center gap-1 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> READY
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-950/50 rounded-xl border border-white/5">
                    {getOrderTypeIcon(order.type)}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm mt-4 relative z-10">
                  <div className="bg-slate-950/60 px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-2">
                    <span className="text-slate-400">Type:</span>
                    <span className="text-white font-bold capitalize">{order.type.replace('_', ' ')}</span>
                  </div>
                  {order.tableNumber && (
                    <div className="bg-indigo-500/20 px-3 py-1.5 rounded-lg border border-indigo-500/20 flex items-center gap-2 text-indigo-300">
                      <span className="font-bold">Table {order.tableNumber}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 flex-1 bg-slate-900/40">
                <div className="flex justify-between text-xs text-slate-400 font-medium uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                  <span>Items ({order.items?.length || 0})</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {getWaitTime(order.timestamp)}</span>
                </div>

                <ul className="space-y-3 mb-6 flex-1 max-h-48 overflow-y-auto custom-scrollbar-light pr-2">
                  {order.items?.map((item: any, idx: number) => (
                    <li key={idx} className="flex justify-between items-center group">
                      <div className="flex items-center gap-3">
                        <span className="bg-slate-800 text-slate-300 text-xs font-bold px-2 py-1 rounded-md border border-slate-700 min-w-[28px] text-center">{item.quantity}x</span>
                        <span className="text-slate-200 font-medium group-hover:text-white transition-colors">{item.name}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 pt-0 mt-auto bg-slate-900/40">
                <button
                  onClick={() => handleMarkServed(order.id)}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] active:scale-[0.98]"
                >
                  <Check className="h-5 w-5" strokeWidth={3} />
                  {order.type === 'delivery' ? 'DISPATCH TO RIDER' : 'MARK AS SERVED'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
