"use client";

import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  UtensilsCrossed, 
  ShoppingBag, 
  Bike, 
  Clock, 
  CheckCircle2, 
  MoreVertical,
  ChevronRight,
  Printer,
  X
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";
import { httpClient } from "../../lib/authService";
import { toast } from "react-hot-toast";

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [billModalOpen, setBillModalOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState<any>(null);
  
  const filters = ["All", "Dine-In", "Takeaway", "Delivery", "OPEN", "PAID", "COMPLETED"];
  
  const { data: fetchedOrders, loading, mutate } = usePolling<any[]>('/api/orders/', 20000);

  const orders = fetchedOrders?.map(o => ({
    id: o.id.toString().substring(0, 8),
    fullId: o.id,
    type: o.order_type.replace('_', '-'),
    table: o.table ? o.table.toString() : "-",
    status: o.status,
    time: new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    items: o.items ? o.items.length : 0,
    amount: o.grand_total,
    icon: o.order_type === 'DINE_IN' ? UtensilsCrossed : (o.order_type === 'DELIVERY' ? Bike : ShoppingBag),
    color: o.order_type === 'DINE_IN' ? "text-cyan-400" : (o.order_type === 'DELIVERY' ? "text-purple-400" : "text-amber-400"),
    bg: o.order_type === 'DINE_IN' ? "bg-cyan-500/10 border-cyan-500/20" : (o.order_type === 'DELIVERY' ? "bg-purple-500/10 border-purple-500/20" : "bg-amber-500/10 border-amber-500/20"),
    glow: o.order_type === 'DINE_IN' ? "shadow-[0_0_15px_rgba(34,211,238,0.15)]" : (o.order_type === 'DELIVERY' ? "shadow-[0_0_15px_rgba(168,85,247,0.15)]" : "shadow-[0_0_15px_rgba(251,191,36,0.15)]"),
  })) || [];

  const handleMarkPaid = async (orderId: string) => {
    try {
      await httpClient.post(`/api/orders/${orderId}/mark_paid/`);
      toast.success("Order marked as paid!");
      mutate();
    } catch (err) {
      toast.error("Failed to update status");
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Active Orders</h2>
            <p className="text-cyan-400/80 font-medium mt-2 text-lg">Manage and track all kitchen orders.</p>
          </div>
          
          <div className="flex w-full md:w-auto gap-3">
            <div className="relative flex-1 md:w-72">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search order #..." 
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all shadow-inner placeholder:text-slate-500"
              />
            </div>
            <button className="flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-xl text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-colors shadow-sm">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 overflow-x-auto pb-6 mb-2 custom-scrollbar-light shrink-0">
        {filters.map((filter) => (
          <button 
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all duration-300 shadow-lg ${
              activeFilter === filter 
                ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] scale-105" 
                : "bg-slate-900/60 backdrop-blur-md text-slate-300 border border-white/10 hover:border-cyan-500/50 hover:bg-white/5 hover:text-white"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {loading && <div className="py-10 text-center"><p className="text-slate-400 font-medium animate-pulse">Syncing orders...</p></div>}
      
      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {orders
          .filter(o => activeFilter === "All" || o.type.toUpperCase() === activeFilter.toUpperCase() || o.status.toUpperCase() === activeFilter.toUpperCase())
          .filter(o => o.id.includes(searchQuery))
          .map((order) => {
          const Icon = order.icon;
          return (
            <div key={order.id} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-lg hover:border-white/10 transition-all overflow-hidden group flex flex-col relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-[40px] group-hover:bg-white/10 transition-colors"></div>
              
              <div className="p-6 border-b border-white/5 flex justify-between items-start relative z-10">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-2xl border ${order.bg} ${order.glow}`}>
                    <Icon className={`h-6 w-6 ${order.color}`} strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="font-black text-white text-xl">Order #{order.id}</h3>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={`text-xs font-bold uppercase tracking-widest ${order.color}`}>{order.type}</span>
                      {order.table !== "-" && (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
                          <span className="text-xs font-bold text-slate-400">Table {order.table}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <button className="text-slate-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg">
                  <MoreVertical className="h-5 w-5" />
                </button>
              </div>
              
              <div className="p-6 flex-1 bg-slate-950/40 space-y-5 relative z-10">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2 text-slate-400 font-medium">
                    <Clock className="h-4 w-4 text-slate-500" />
                    <span>{order.time}</span>
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border shadow-sm ${
                    order.status === "COMPLETED" || order.status === "DELIVERED" ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.1)]" :
                    order.status === "PAID" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.1)]" :
                    order.status === "HELD" ? "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]" :
                    order.status === "OPEN" ? "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]" :
                    "bg-slate-800 text-slate-400 border-slate-700"
                  }`}>
                    {order.status}
                  </span>
                </div>
                
                <div className="flex justify-between items-center pt-5 border-t border-white/10 border-dashed">
                  <div>
                    <span className="block text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Items</span>
                    <span className="font-bold text-slate-200">{order.items} items</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Amount</span>
                    <span className="font-black text-white text-2xl">₹{order.amount}</span>
                  </div>
                </div>
              </div>
              
              {/* Actions based on status */}
              <div className="p-4 bg-slate-900/80 border-t border-white/5 flex gap-3 relative z-10">
                {order.status === "OPEN" ? (
                  <div className="flex w-full gap-2">
                    <button 
                      onClick={() => {
                        setSelectedBill(order);
                        setBillModalOpen(true);
                      }}
                      className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl transition-all border border-white/10 shadow-sm flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <Printer className="h-5 w-5" /> Bill
                    </button>
                    <button 
                      onClick={() => handleMarkPaid(order.fullId)}
                      className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 font-black py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(52,211,153,0.3)] hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] flex items-center justify-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <CheckCircle2 className="h-5 w-5" /> Paid
                    </button>
                  </div>
                ) : (
                  <button className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl transition-all border border-white/10 shadow-sm flex items-center justify-center gap-2 group/btn">
                    View Details <ChevronRight className="h-4 w-4 text-slate-400 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {!loading && orders.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-slate-500 bg-slate-900/40 rounded-3xl border border-dashed border-white/10">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="h-10 w-10 text-slate-600" />
            </div>
            <p className="font-bold text-lg tracking-wide text-white">No active orders</p>
            <p className="text-slate-500 mt-1">Waiting for new orders to arrive...</p>
          </div>
        )}
      </div>

      {/* Bill Modal */}
      {billModalOpen && selectedBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white text-slate-900 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative animate-fade-in-up">
            <button 
              onClick={() => setBillModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="p-8 text-center border-b border-dashed border-slate-300">
              <h2 className="text-2xl font-black mb-1">Pinesphere</h2>
              <p className="text-slate-500 text-sm">POS Terminal Receipt</p>
              <div className="mt-6 text-left">
                <p><strong>Order #:</strong> {selectedBill.id}</p>
                <p><strong>Type:</strong> {selectedBill.type} {selectedBill.table !== "-" && `- Table ${selectedBill.table}`}</p>
                <p><strong>Date:</strong> {selectedBill.time}</p>
              </div>
            </div>
            <div className="p-8 bg-slate-50">
              <div className="flex justify-between items-center mb-4 text-lg font-black">
                <span>Total Amount</span>
                <span>₹{selectedBill.amount}</span>
              </div>
              <button 
                onClick={() => {
                  toast.success("Printing bill...");
                  setTimeout(() => setBillModalOpen(false), 1500);
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg shadow-slate-900/20"
              >
                <Printer className="h-5 w-5" /> Print Bill
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
