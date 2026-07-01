"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Clock, Check, List, ArrowRight } from "lucide-react";
import { usePolling } from "../../hooks/usePolling";
import { httpClient } from "../../lib/authService";
import toast from "react-hot-toast";
import Link from "next/link";

const OrderCard = ({ order, onDeliver }: { order: any, onDeliver: (id: string) => void }) => {
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  const toggleItem = (idx: number) => {
    if (checkedItems.includes(idx)) {
      setCheckedItems(checkedItems.filter(i => i !== idx));
    } else {
      setCheckedItems([...checkedItems, idx]);
    }
  };

  const allChecked = order.items?.length > 0 && order.items.length === checkedItems.length;

  return (
    <div className="bg-slate-900 rounded-3xl p-6 border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)] flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
        <CheckCircle2 size={100} className="text-emerald-500" />
      </div>

      <div className="flex justify-between items-start mb-6 border-b border-slate-800 pb-4 relative z-10">
        <div>
          <h3 className="text-3xl font-black text-white mb-1">Table {order.tableNumber}</h3>
          <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-md">
            Ready For Pickup
          </span>
        </div>
        <div className="text-right">
          <span className="text-lg font-black text-white">{order.short_id}</span>
        </div>
      </div>

      <div className="flex-1 mb-6 relative z-10 overflow-y-auto pr-2 custom-scrollbar">
        <p className="text-xs text-gray-400 font-semibold mb-3 uppercase tracking-wider">Dishes to serve</p>
        <ul className="text-sm text-gray-300 flex flex-col gap-3">
          {order.items?.map((item: any, idx: number) => {
            const isChecked = checkedItems.includes(idx);
            return (
              <li 
                key={idx} 
                onClick={() => toggleItem(idx)}
                className={`flex items-start font-medium cursor-pointer p-3 rounded-xl border transition-all ${
                  isChecked 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-inner' 
                    : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className={`mr-3 mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-colors flex-shrink-0 ${
                  isChecked ? 'bg-emerald-500 border-emerald-500' : 'border-slate-500'
                }`}>
                  {isChecked && <Check size={14} className="text-white" />}
                </div>
                <span className={`font-bold mr-2 ${isChecked ? 'text-emerald-500' : 'text-amber-500'}`}>{item.quantity}x</span>
                <span className={`flex-1 ${isChecked ? 'line-through opacity-70' : 'text-white'}`}>{item.name}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-auto relative z-10 pt-4 border-t border-slate-800">
        <div className="text-xs text-gray-500 flex items-center gap-1.5 font-bold mb-4">
          <Clock size={14} /> Sent at {new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
        
        <button
          onClick={() => onDeliver(order.id)}
          disabled={!allChecked}
          className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-black text-sm uppercase tracking-wider transition-all shadow-lg ${
            allChecked 
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-500/20 active:scale-95' 
              : 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none opacity-70'
          }`}
        >
          <Check size={18} /> {allChecked ? 'Deliver to Table' : 'Check all items to serve'}
        </button>
      </div>
    </div>
  );
};

export default function ReadyOrdersPage() {
  const { data: liveOrdersData, mutate: refetch } = usePolling<any[]>('/api/orders/live_kitchen_orders/', 5000);
  const [readyOrders, setReadyOrders] = useState<any[]>([]);

  useEffect(() => {
    if (liveOrdersData) {
      // Filter for dine_in orders that are 'served' by KDS (meaning they are ready for the waiter to pick up)
      const dineInReady = liveOrdersData.filter((o: any) => o.type === 'dine_in' && o.status === 'served');
      setReadyOrders(dineInReady);
    }
  }, [liveOrdersData]);

  const markAsDelivered = async (orderId: string) => {
    try {
      await httpClient.patch(`/api/orders/${orderId}/`, { status: "DELIVERED" });
      toast.success("Order delivered to table");
      refetch();
    } catch (err: any) {
      console.error("Failed to mark delivered", err);
      toast.error(err.response?.data?.error || "Failed to update order status");
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Ready to Serve</h2>
          <p className="text-sm text-gray-400">Orders prepared by the kitchen waiting to be served.</p>
        </div>
      </div>

      {readyOrders.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 bg-slate-900 rounded-3xl border border-slate-800 p-10">
          <CheckCircle2 className="h-12 w-12 mb-4 opacity-30 text-emerald-500" strokeWidth={1.5} />
          <p className="text-lg font-semibold">No orders waiting at the counter.</p>
          <Link href="/waiter" className="mt-6 text-amber-500 font-bold hover:text-amber-400 flex items-center gap-2 bg-amber-500/10 px-6 py-3 rounded-xl transition-colors">
            Back to Floor Plan <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {readyOrders.map((order) => (
            <OrderCard key={order.id} order={order} onDeliver={markAsDelivered} />
          ))}
        </div>
      )}
    </div>
  );
}
