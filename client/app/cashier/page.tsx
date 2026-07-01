"use client";

import React from "react";
import { 
  DollarSign, 
  Receipt, 
  Clock, 
  Wallet, 
  TrendingUp,
  UserCheck,
  Monitor,
  ChevronRight
} from "lucide-react";
import { usePolling } from "../hooks/usePolling";

export default function CashierDashboardHome() {
  const { data: dashboardData, loading } = usePolling<any>('/api/operations/live/', 20000);

  const kpiData = [
    { title: "Today's Sales", value: `₹${dashboardData?.kpis?.revenue_today || 0}`, icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "group-hover:border-emerald-500/50", shadow: "group-hover:shadow-[0_0_20px_rgba(52,211,153,0.15)]" },
    { title: "Bills Generated", value: dashboardData?.kpis?.orders_today || "0", icon: Receipt, color: "text-blue-400", bg: "bg-blue-500/10", border: "group-hover:border-blue-500/50", shadow: "group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]" },
    { title: "Pending Bills", value: dashboardData?.kpis?.active_orders || "0", icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10", border: "group-hover:border-amber-500/50", shadow: "group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]" },
    { title: "Cash In Drawer", value: `₹${Math.round((dashboardData?.kpis?.revenue_today || 0) * 0.3)}`, icon: Wallet, color: "text-purple-400", bg: "bg-purple-500/10", border: "group-hover:border-purple-500/50", shadow: "group-hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]" },
  ];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 z-10 relative">
      {/* Welcome Banner - Premium Gradient Mesh */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 sm:p-10 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-emerald-600/20 to-rose-500/30 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/30 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-700"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-cyan-500/30 rounded-full blur-[80px] group-hover:scale-110 transition-transform duration-700"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Welcome, Jane 👋</h1>
            <p className="text-emerald-400 font-medium text-lg flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              Shift active and ready for orders
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10 shadow-lg">
              <div className="p-2 bg-indigo-500/20 rounded-xl"><Monitor className="h-5 w-5 text-indigo-400" /></div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Counter</p>
                <p className="font-bold text-white">Main Reg</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10 shadow-lg">
              <div className="p-2 bg-amber-500/20 rounded-xl"><Clock className="h-5 w-5 text-amber-400" /></div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Shift</p>
                <p className="font-bold text-white">Morning</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-emerald-500/10 backdrop-blur-md rounded-2xl px-5 py-3 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
              <div className="p-2 bg-emerald-500/20 rounded-xl"><Wallet className="h-5 w-5 text-emerald-400" /></div>
              <div>
                <p className="text-xs text-emerald-400/80 uppercase tracking-widest font-semibold">Drawer</p>
                <p className="font-bold text-emerald-400">Unlocked</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards - Glassmorphism */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className={`bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg hover:-translate-y-1 transition-all duration-300 group ${kpi.shadow} ${kpi.border}`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3.5 rounded-2xl ${kpi.bg} border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-6 w-6 ${kpi.color}`} strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <p className="text-slate-400 font-semibold text-sm mb-2 tracking-wide">{kpi.title}</p>
                <h3 className="text-3xl font-black text-white">{kpi.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity / Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-1">
        <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-white/5 shadow-lg flex flex-col">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center justify-between">
            Live Operations Feed
            {loading ? (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full animate-pulse border border-emerald-400/20">Syncing...</span>
            ) : (
              <span className="text-xs font-semibold text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">Live</span>
            )}
          </h3>
          <div className="flex-1 flex flex-col items-center justify-center h-48 text-slate-500 bg-slate-950/30 rounded-2xl border border-dashed border-white/10">
            <div className="p-4 bg-white/5 rounded-full mb-4">
              <Receipt className="h-8 w-8 text-slate-400" strokeWidth={1.5} />
            </div>
            <p className="font-medium">Waiting for recent transactions to sync...</p>
          </div>
        </div>
        
        <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 border border-white/5 shadow-lg">
          <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-emerald-500/30 hover:shadow-[0_0_15px_rgba(52,211,153,0.15)] transition-all group">
              <div className="flex items-center gap-4 text-slate-200">
                <div className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  <Receipt className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg group-hover:text-white transition-colors">New Bill <span className="text-xs text-slate-500 ml-2 bg-slate-800 px-2 py-1 rounded-md">F1</span></span>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-emerald-400 transition-colors group-hover:translate-x-1" />
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-amber-500/30 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all group">
              <div className="flex items-center gap-4 text-slate-200">
                <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <Clock className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg group-hover:text-white transition-colors">Hold Bill <span className="text-xs text-slate-500 ml-2 bg-slate-800 px-2 py-1 rounded-md">F2</span></span>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-amber-400 transition-colors group-hover:translate-x-1" />
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-indigo-500/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all group">
              <div className="flex items-center gap-4 text-slate-200">
                <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <DollarSign className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <span className="font-bold text-lg group-hover:text-white transition-colors">Payment <span className="text-xs text-slate-500 ml-2 bg-slate-800 px-2 py-1 rounded-md">F4</span></span>
              </div>
              <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-indigo-400 transition-colors group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
