"use client";

import { Check, CheckCircle, Clock, DollarSign, LayoutGrid, List, X, XCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import React, { useMemo } from "react";
import { usePOS, WaiterOrder } from "../../components/shared/POSContext";

import Link from "next/link";
import toast from "react-hot-toast";

import { httpClient } from "../../lib/authService";

export default function CurrentOrdersPage() {
  const { orders, markAsServed, generateBill, cancelOrder } = usePOS();

  // Group orders by tableNumber
  const groupedOrders = useMemo(() => {
    const groups: { [tableNumber: string]: WaiterOrder[] } = {};
    orders.forEach((order) => {
      if (!groups[order.tableNumber]) {
        groups[order.tableNumber] = [];
      }
      groups[order.tableNumber].push(order);
    });
    return groups;
  }, [orders]);

  const handleGenerateBill = async (tableNumber: string) => {
    try {
      const parsedNumber = tableNumber.replace('T', '');
      const { data: tables } = await httpClient.get('/api/tables/');
      const table = tables.find((t: any) => t.table_number === parsedNumber);
      
      if (table) {
        await httpClient.post(`/api/tables/${table.id}/mark_billing_pending/`);
        toast.success(`Bill requested for Table ${tableNumber}. Cashier notified!`);
      } else {
        toast.error(`Table ${tableNumber} not found on server.`);
      }
    } catch (err) {
      toast.error(`Failed to request bill for Table ${tableNumber}`);
      console.error(err);
    }
    
    generateBill(tableNumber);
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Active Tickets</h2>
          <p className="text-sm text-gray-400">Track and manage active table orders.</p>
        </div>
      </div>

      {Object.keys(groupedOrders).length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 bg-slate-900 rounded-3xl border border-slate-800 p-10">
          <List className="h-12 w-12 mb-4 opacity-30" strokeWidth={1.5} />
          <p className="text-lg font-semibold">No active tickets yet.</p>
          <Link href="/waiter" className="mt-6 text-amber-500 font-bold hover:text-amber-400 flex items-center gap-2 bg-amber-500/10 px-6 py-3 rounded-xl transition-colors">
            Go to Floor Plan <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {Object.entries(groupedOrders).map(([tableNumber, tableOrders]) => {
            // Check if all orders for this table are served
            const allServed = tableOrders.every((o) => o.status === "Served");
            
            return (
              <div key={tableNumber} className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">
                
                {/* Table Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-6 border-b border-slate-800 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-950 text-white border border-slate-700 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner">
                      {tableNumber.replace('T', '')}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">Table {tableNumber}</h3>
                      <span className={`inline-flex mt-1 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md ${allServed ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                        {allServed ? 'All Served' : 'Action Required'}
                      </span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleGenerateBill(tableNumber)}
                    className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95 text-sm"
                  >
                    <DollarSign size={18} /> Generate Bill
                  </button>
                </div>

                {/* Orders Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {tableOrders.map((order, index) => {
                    const isServed = order.status === "Served";
                    const isCooked = order.status === "Cooked";

                    return (
                      <div 
                        key={order.orderId} 
                        className={`rounded-2xl p-5 flex flex-col transition-all border ${
                          isServed 
                            ? 'border-slate-800 bg-slate-950 opacity-75' 
                            : isCooked
                            ? 'border-emerald-500/40 bg-emerald-500/5 shadow-[0_0_15px_rgba(16,185,129,0.05)]'
                            : 'border-amber-500/30 bg-amber-500/5'
                        }`}
                      >
                        {/* Order Header */}
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="text-xs font-black text-white bg-slate-800 border border-slate-700 px-2 py-1 rounded-md block mb-1.5 w-fit uppercase tracking-widest">
                              Ticket {index + 1}
                            </span>
                            <span className="text-[10px] text-gray-500 font-mono">{order.orderId}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {order.status === "Pending" && (
                              <span className="text-xs font-bold text-amber-500 flex items-center gap-1.5 bg-amber-500/10 px-2.5 py-1.5 rounded-lg border border-amber-500/20">
                                <Clock size={14} className="animate-pulse" /> Cooking
                              </span>
                            )}
                            
                            {order.status === "Cooked" && (
                              <button 
                                onClick={() => markAsServed(order.orderId)}
                                className="text-xs font-bold bg-emerald-500 text-slate-950 px-4 py-2 rounded-lg hover:bg-emerald-400 transition-colors animate-pulse flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 active:scale-95"
                              >
                                <CheckCircle2 size={14} /> Serve Now
                              </button>
                            )}
                            
                            {order.status === "Served" && (
                              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1.5 bg-emerald-500/10 px-2.5 py-1.5 rounded-lg border border-emerald-500/20">
                                <CheckCircle size={14} /> Served
                              </span>
                            )}

                            {order.status !== "Served" && (
                              <button 
                                onClick={() => cancelOrder(order.orderId)}
                                className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                                title="Cancel Order"
                              >
                                <XCircle size={18} />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="flex-1 mb-6 bg-slate-900/50 rounded-xl p-3 border border-slate-800">
                          <ul className="text-sm text-gray-300 flex flex-col gap-2.5">
                            {order.items.map((item, idx) => (
                              <li key={idx} className="flex justify-between items-start font-medium">
                                <span className="flex-1 text-white pr-2">{item.name}</span>
                                <span className="text-amber-500 font-bold">₹{item.price.toFixed(2)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Order Footer */}
                        <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between">
                          <span className="text-xs text-gray-500 flex items-center gap-1.5 font-bold">
                            <Clock size={14} /> {order.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          <span className="text-sm font-black text-white">
                            Total: <span className="text-amber-500">₹{order.items.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</span>
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
