"use client";

import React from "react";
import { 
  BarChart3, 
  Receipt, 
  Banknote, 
  CreditCard, 
  Smartphone, 
  WalletCards,
  TrendingUp,
  TrendingDown,
  Tag,
  Printer,
  CalendarDays
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function ShiftSummaryPage() {
  const { data: shiftData, loading } = usePolling<any>('/api/operations/shift-summary/', 30000);

  const metrics = shiftData?.metrics?.map((m: any) => ({
    label: m.label,
    value: m.value,
    icon: m.icon === 'Receipt' ? Receipt : m.icon === 'TrendingUp' ? TrendingUp : m.icon === 'TrendingDown' ? TrendingDown : Tag,
    color: m.color,
    bg: m.bg
  })) || [
    { label: "Bills Created", value: "0", icon: Receipt, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { label: "Sales Amount", value: "₹0", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
    { label: "Refunds", value: "₹0", icon: TrendingDown, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
    { label: "Discounts", value: "₹0", icon: Tag, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  ];

  const paymentBreakdown = shiftData?.paymentBreakdown?.map((p: any) => ({
    type: p.type,
    amount: p.amount,
    icon: p.icon === 'Banknote' ? Banknote : p.icon === 'Smartphone' ? Smartphone : p.icon === 'CreditCard' ? CreditCard : WalletCards,
    color: p.color,
    percentage: p.percentage
  })) || [];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-inner">
              <BarChart3 className="h-8 w-8 text-blue-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Shift Summary</h2>
              <div className="flex items-center gap-2 text-blue-400/80 font-medium mt-2 text-lg">
                <CalendarDays className="h-5 w-5" /> Today • Morning Shift (Priya)
              </div>
            </div>
          </div>
          
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-white px-6 py-3 rounded-2xl font-bold shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:-translate-y-0.5 transition-all">
            <Printer className="h-5 w-5" /> Print Summary
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Core Metrics */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-white px-2">Key Performance</h3>
          <div className="grid grid-cols-2 gap-6">
            {metrics.map((metric: any, idx: number) => {
              const Icon = metric.icon;
              return (
                <div key={idx} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg hover:border-white/10 hover:-translate-y-1 transition-all group relative overflow-hidden">
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-[20px] group-hover:bg-white/10 transition-colors"></div>
                  <div className={`inline-flex p-4 rounded-2xl border relative z-10 ${metric.bg} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-7 w-7 ${metric.color}`} strokeWidth={2.5} />
                  </div>
                  <div className="relative z-10">
                    <p className="text-slate-400 font-bold text-sm tracking-widest uppercase mb-2">{metric.label}</p>
                    <h3 className="text-3xl font-black text-white">{metric.value}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Summary */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-white px-2">Payment Breakdown</h3>
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 flex flex-col h-[calc(100%-2.5rem)] relative overflow-hidden">
            
            {/* Visual Bar */}
            <div className="flex h-5 rounded-full overflow-hidden mb-8 shadow-inner relative z-10 border border-white/5 bg-slate-950/50">
              {paymentBreakdown.length > 0 ? paymentBreakdown.map((item: any, idx: number) => (
                <div 
                  key={idx} 
                  style={{ width: `${item.percentage}%` }} 
                  className={`h-full ${
                    item.type === "Cash" ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" :
                    item.type === "UPI" ? "bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]" :
                    item.type === "Card" ? "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]" :
                    "bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.5)]"
                  }`}
                  title={`${item.type}: ${item.percentage}%`}
                ></div>
              )) : (
                <div className="h-full w-full bg-slate-800/50 flex items-center justify-center text-[10px] text-slate-500 uppercase tracking-widest font-bold">No Data</div>
              )}
            </div>

            <div className="flex-1 space-y-4 relative z-10">
              {paymentBreakdown.length > 0 ? paymentBreakdown.map((item: any, idx: number) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl border bg-white/5 ${item.color.replace('text', 'border').replace('500', '500/20')} ${item.color}`}>
                        <Icon className="h-5 w-5" strokeWidth={2.5} />
                      </div>
                      <div>
                        <p className="font-bold text-white text-lg">{item.type}</p>
                        <p className="text-xs font-bold text-slate-400 tracking-wider uppercase mt-1">{item.percentage}% of total</p>
                      </div>
                    </div>
                    <span className="font-black text-white text-xl">₹{item.amount.toLocaleString()}</span>
                  </div>
                );
              }) : (
                <div className="py-10 text-center text-slate-500 font-bold">No payment data available</div>
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex justify-between items-center px-4 relative z-10 bg-slate-950/30 -mx-4 -mb-4 p-6 rounded-b-3xl">
              <span className="text-slate-400 font-black uppercase tracking-widest text-sm">Total Collections</span>
              <span className="text-3xl font-black text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.3)]">₹{(shiftData?.totalCollections || 0).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
