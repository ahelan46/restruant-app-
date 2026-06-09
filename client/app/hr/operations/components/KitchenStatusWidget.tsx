import React from "react";
import { ChefHat, AlertTriangle } from "lucide-react";

export default function KitchenStatusWidget({ kitchen }: { kitchen: any }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col relative overflow-hidden h-full w-full min-h-[400px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
          <ChefHat className="text-orange-500" size={24} /> Kitchen Overview
        </h2>
        <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-slate-500">
          <div className="flex flex-col items-center"><span className="text-slate-800 text-xl font-black">{kitchen.new.length}</span> NEW</div>
          <div className="flex flex-col items-center"><span className="text-orange-500 text-xl font-black">{kitchen.preparing.length}</span> PREPARING</div>
          <div className="flex flex-col items-center"><span className="text-emerald-500 text-xl font-black">{kitchen.ready.length}</span> READY</div>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 pb-16 overflow-auto custom-scrollbar pr-2">
        {/* NEW ORDERS Col */}
        <div className="flex flex-col gap-4 min-w-[200px]">
          <div className="text-xs font-black text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 flex justify-between items-center">
            New Orders
            <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full text-[10px]">{kitchen.new.length}</span>
          </div>
          {kitchen.new.map((kItem: any, i: number) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-col hover:border-slate-300 transition-colors shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-slate-700">{kItem.id}</span>
                <span className="text-[10px] font-bold text-slate-500">{kItem.time}</span>
              </div>
              <div className="text-sm font-semibold text-slate-800">
                <p className="flex items-start gap-2">
                  <span className="bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-xs mt-0.5">{kItem.qty}x</span> 
                  {kItem.name}
                </p>
              </div>
            </div>
          ))}
          {kitchen.new.length === 0 && (
            <div className="h-24 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-slate-500 text-sm font-medium">
              No new orders
            </div>
          )}
        </div>

        {/* PREPARING Col */}
        <div className="flex flex-col gap-4 min-w-[200px]">
          <div className="text-xs font-black text-orange-500 uppercase tracking-widest border-b border-orange-200 pb-2 flex justify-between items-center">
            Preparing
            <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-[10px]">{kitchen.preparing.length}</span>
          </div>
          {kitchen.preparing.map((kItem: any, i: number) => (
            <div key={i} className="bg-orange-50 border border-orange-200 rounded-2xl p-5 flex flex-col shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-orange-600">{kItem.id}</span>
                <span className="text-[10px] font-bold text-orange-700 border border-orange-200 px-2 py-0.5 rounded-md bg-white">
                  {kItem.time}
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-800">
                <p className="flex items-start gap-2">
                  <span className="bg-white border border-orange-200 text-orange-600 px-1.5 py-0.5 rounded text-xs mt-0.5">{kItem.qty}x</span> 
                  {kItem.name}
                </p>
              </div>
            </div>
          ))}
          {kitchen.preparing.length === 0 && (
            <div className="h-24 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-slate-500 text-sm font-medium">
              Kitchen is idle
            </div>
          )}
        </div>

        {/* READY Col */}
        <div className="flex flex-col gap-4 min-w-[200px]">
          <div className="text-xs font-black text-emerald-500 uppercase tracking-widest border-b border-emerald-200 pb-2 flex justify-between items-center">
            Ready for Pickup
            <span className="bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full text-[10px]">{kitchen.ready.length}</span>
          </div>
          {kitchen.ready.map((kItem: any, i: number) => (
            <div key={i} className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex flex-col shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-center mb-3">
                <span className="font-bold text-emerald-600">{kItem.id}</span>
                <span className="text-[10px] font-bold text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-md bg-white">
                  Ready
                </span>
              </div>
              <div className="text-sm font-semibold text-slate-800">
                <p className="flex items-start gap-2">
                  <span className="bg-white border border-emerald-200 text-emerald-600 px-1.5 py-0.5 rounded text-xs mt-0.5">{kItem.qty}x</span> 
                  {kItem.name}
                </p>
              </div>
            </div>
          ))}
          {kitchen.ready.length === 0 && (
            <div className="h-24 border border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-slate-500 text-sm font-medium">
              No orders ready
            </div>
          )}
        </div>
      </div>

      {/* Delayed Warning Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-rose-50 border-t border-rose-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
          <AlertTriangle size={18} /> Order Time Warning System
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700"><AlertTriangle size={14} className="inline text-rose-500 mr-1"/> Check delayed items</span>
          <span className="bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider">Live</span>
        </div>
      </div>

    </div>
  );
}
