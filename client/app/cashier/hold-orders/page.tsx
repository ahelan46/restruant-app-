"use client";

import React, { useState } from "react";
import { 
  PauseCircle, 
  Search, 
  PlayCircle, 
  Edit3, 
  Trash2,
  Clock,
  Filter,
  UserCircle2
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function HoldOrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: fetchedOrders, loading } = usePolling<any[]>('/api/orders/?status=HELD', 20000);

  const holdOrders = fetchedOrders?.map(o => ({
    id: o.id.toString().substring(0, 8),
    table: o.table ? o.table.toString() : "-",
    customer: o.customer_name || "Walk-in Customer",
    amount: o.grand_total,
    items: o.items ? o.items.length : 0,
    time: new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  })) || [];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-orange-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-inner">
              <PauseCircle className="h-8 w-8 text-amber-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Hold Orders</h2>
              <p className="text-amber-400/80 font-medium mt-2 text-lg">Manage bills that are put on hold (order now, pay later).</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg flex flex-col md:flex-row gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-[30px]"></div>
        <div className="relative flex-1 z-10">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Hold ID, Customer or Table..." 
            className="w-full bg-slate-950/50 border border-white/10 text-white rounded-2xl py-3.5 pl-14 pr-4 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all shadow-inner placeholder:text-slate-500 font-medium"
          />
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 border border-white/10 rounded-2xl text-slate-300 hover:text-white hover:border-amber-500/50 hover:bg-amber-500/10 transition-colors shadow-sm font-black tracking-wide uppercase text-sm z-10">
          <Filter className="h-5 w-5" /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {holdOrders.map((order) => (
          <div key={order.id} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-lg hover:border-white/10 hover:-translate-y-1 transition-all overflow-hidden group flex flex-col relative">
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-[30px] group-hover:bg-white/10 transition-colors"></div>
            
            <div className="p-6 border-b border-white/10 bg-gradient-to-br from-amber-500/20 to-transparent flex justify-between items-start relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                  <PauseCircle className="h-6 w-6" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="font-black text-white text-xl drop-shadow-sm">Hold #{order.id}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs font-black text-amber-400 uppercase tracking-widest">
                    {order.table !== "-" ? `Table ${order.table}` : "Takeaway"}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 flex-1 bg-slate-950/30 space-y-5 relative z-10">
              <div className="flex items-center gap-3 text-slate-300 text-sm font-bold tracking-wide">
                <UserCircle2 className="h-5 w-5 text-slate-400" />
                {order.customer}
              </div>
              
              <div className="flex items-center gap-3 text-slate-300 text-sm font-bold tracking-wide">
                <Clock className="h-5 w-5 text-slate-400" />
                Held {order.time}
              </div>

              <div className="flex justify-between items-center pt-5 mt-2 border-t border-white/10 border-dashed">
                <div>
                  <span className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Items</span>
                  <span className="font-black text-white text-lg">{order.items} items</span>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-slate-400 font-black uppercase tracking-widest mb-1">Amount</span>
                  <span className="font-black text-amber-400 text-2xl drop-shadow-[0_0_10px_rgba(245,158,11,0.3)]">₹{order.amount}</span>
                </div>
              </div>
            </div>
            
            <div className="p-5 bg-slate-950/60 border-t border-white/10 flex gap-3 relative z-10">
              <button className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(52,211,153,0.2)] hover:shadow-[0_0_20px_rgba(52,211,153,0.4)]">
                <PlayCircle className="h-5 w-5" /> RESUME
              </button>
              <button className="p-3 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white rounded-xl transition-colors shadow-sm" title="Edit Bill">
                <Edit3 className="h-5 w-5" />
              </button>
              <button className="p-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 rounded-xl transition-colors shadow-sm" title="Delete Hold">
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}

        {!loading && holdOrders.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center bg-slate-900/40 border border-white/10 rounded-3xl border-dashed">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
              <PauseCircle className="h-10 w-10 text-slate-500" />
            </div>
            <h3 className="text-xl font-black text-white tracking-wide">No Orders on Hold</h3>
            <p className="text-slate-400 mt-2 font-medium">All active bills are either pending or paid.</p>
          </div>
        )}
        {loading && (
          <p className="col-span-full text-center text-slate-400 font-bold tracking-widest py-16 animate-pulse">LOADING HOLD ORDERS...</p>
        )}
      </div>
    </div>
  );
}
