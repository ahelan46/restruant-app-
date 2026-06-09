import React from "react";
import { ClipboardList, Receipt, Users, Clock } from "lucide-react";

export default function KpiBarWidget({ kpis }: { kpis: any }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
      <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Orders Today</p>
          <h2 className="text-4xl font-black text-slate-800">{kpis.orders_today}</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
          <ClipboardList size={20} />
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Active Orders</p>
          <h2 className="text-4xl font-black text-orange-500">{kpis.active_orders}</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center">
          <Receipt size={20} />
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Occupied Tables</p>
          <h2 className="text-4xl font-black text-rose-500">{kpis.occupied_tables}</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center">
          <Users size={20} />
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex justify-between items-start">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Avg Wait Time</p>
          <h2 className="text-4xl font-black text-purple-600">{kpis.avg_wait_time}</h2>
        </div>
        <div className="w-10 h-10 rounded-full bg-purple-50 text-purple-500 flex items-center justify-center">
          <Clock size={20} />
        </div>
      </div>
    </div>
  );
}
