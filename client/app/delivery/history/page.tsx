"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, MapPin, CalendarDays, Filter } from "lucide-react";

export default function DeliveryHistory() {
  const [filter, setFilter] = useState("Today");

  const history = [
    { id: "1021", status: "Delivered", amount: 65, time: "10:30 AM", pickup: "Pinesphere Restaurant", drop: "Perundurai", distance: "5.2 km", tip: 20 },
    { id: "1020", status: "Delivered", amount: 80, time: "09:45 AM", pickup: "Pinesphere Restaurant", drop: "Thindal", distance: "6.1 km", tip: 0 },
    { id: "1019", status: "Delivered", amount: 45, time: "09:00 AM", pickup: "Pinesphere Restaurant", drop: "Railway Station", distance: "2.8 km", tip: 10 },
    { id: "1015", status: "Cancelled", amount: 15, time: "08:15 AM", pickup: "Pinesphere Restaurant", drop: "Bus Stand", distance: "1.5 km", tip: 0, reason: "Customer Unavailable" }
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 animate-fade-in-up pb-24">
      
      {/* Header */}
      <div className="pt-8 px-6 pb-4 bg-white dark:bg-slate-800 sticky top-0 z-30 shadow-sm">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50 mb-4">Delivery History</h1>
        
        <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-light">
          {["Today", "Yesterday", "This Week", "This Month"].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors border ${
                filter === f 
                  ? "bg-[var(--color-text-primary)] text-[var(--color-bg-primary)] border-[var(--color-text-primary)]" 
                  : "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
          <button className="px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
            <Filter className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4">
        
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-semibold mb-2 px-1">
          <CalendarDays className="h-4 w-4" />
          {filter} - {history.length} Deliveries
        </div>

        {history.map((order) => (
          <div key={order.id} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 shadow-sm relative overflow-hidden">
            {/* Status indicator line */}
            <div className={`absolute left-0 top-0 w-1 h-full ${order.status === 'Delivered' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
            
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1 block">Order #{order.id}</span>
                <div className="flex items-center gap-1.5">
                  {order.status === 'Delivered' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    </div>
                  )}
                  <span className={`text-sm font-bold ${order.status === 'Delivered' ? 'text-emerald-600' : 'text-red-600'}`}>
                    {order.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-lg font-black text-slate-900 dark:text-slate-50">₹{order.amount}</span>
                <div className="flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 justify-end mt-0.5">
                  <Clock className="h-3 w-3" /> {order.time}
                </div>
              </div>
            </div>

            <div className="bg-slate-100 dark:bg-slate-900/50 rounded-xl p-3 mb-3">
              <div className="flex gap-3 mb-2">
                <div className="w-5 flex justify-center pt-0.5">
                  <div className="w-2 h-2 rounded-full bg-[var(--color-text-secondary)]"></div>
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-50 truncate">{order.pickup}</span>
              </div>
              <div className="flex gap-3">
                <div className="w-5 flex justify-center pt-0.5">
                  <MapPin className="h-3 w-3 text-red-500" />
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-50 truncate">{order.drop}</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span>{order.distance}</span>
              {order.tip > 0 && (
                <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">Includes ₹{order.tip} Tip</span>
              )}
              {order.reason && (
                <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded-md truncate max-w-[150px]">{order.reason}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
