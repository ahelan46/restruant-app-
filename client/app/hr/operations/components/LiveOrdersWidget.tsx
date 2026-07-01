import React from "react";
import { ClipboardList, ExternalLink, Edit2, Search } from "lucide-react";

export default function LiveOrdersWidget({ orders }: { orders: any[] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col h-full w-full">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
            <ClipboardList className="text-blue-600" size={24} /> Live Orders
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-1">Monitor all active orders in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search orders..." 
              className="bg-white border border-slate-300 text-slate-900 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors w-48 focus:w-64"
            />
          </div>
          <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 rounded-lg transition-colors">Today</button>
            <button className="px-4 py-1.5 text-xs font-bold bg-white text-blue-600 shadow-sm rounded-lg border border-slate-200">Dine-in</button>
            <button className="px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 rounded-lg transition-colors">Pending</button>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">
              <th className="pb-4 pl-4">Order ID</th>
              <th className="pb-4">Table</th>
              <th className="pb-4">Customer</th>
              <th className="pb-4">Amount</th>
              <th className="pb-4">Status</th>
              <th className="pb-4 text-right pr-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((row: any, i: number) => {
              let statusColor = "border-blue-200 bg-blue-50 text-blue-700";
              if (row.status === "Preparing") statusColor = "border-amber-200 bg-amber-50 text-amber-700";
              if (row.status === "Ready") statusColor = "border-emerald-200 bg-emerald-50 text-emerald-700";

              return (
                <tr key={i} className="hover:bg-slate-50 transition-colors group">
                  <td className="py-4 pl-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 text-sm group-hover:border-slate-300 transition-colors">
                        {row.id.split('-').pop()?.slice(-4) || row.id}
                      </div>
                      <span className="text-sm font-bold text-slate-800">{row.id}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm font-bold text-slate-600">{row.table}</td>
                  <td className="py-4 text-sm font-bold text-slate-600">{row.customer}</td>
                  <td className="py-4 text-sm font-black text-slate-900">{row.amount}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-widest font-bold border ${statusColor}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 text-right pr-4">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Details">
                        <ExternalLink size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" title="Edit Order">
                        <Edit2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
            {orders.length === 0 && (
              <tr>
                <td colSpan={6} className="py-16 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center border border-slate-200 mb-4 shadow-sm">
                      <ClipboardList className="text-slate-400" size={24} />
                    </div>
                    <p className="font-bold text-slate-600">No live orders right now</p>
                    <p className="text-xs text-slate-500 mt-1">Waiting for incoming orders...</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
