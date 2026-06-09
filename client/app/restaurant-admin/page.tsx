"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  IndianRupee, Receipt, Users, AlertTriangle, 
  ChefHat, ClipboardList, Package, FileText, CheckCircle2, TrendingUp, UserCheck, Activity, ChevronRight, Zap, MoreHorizontal, ArrowUpRight, Clock
} from "lucide-react";
import { AdminDashboardData, fetchAdminDashboardData } from "./services/adminDashboardApi";

export default function RestaurantAdminDashboard() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const dashboardData = await fetchAdminDashboardData();
        setData(dashboardData);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full w-full bg-slate-50/50 backdrop-blur-sm rounded-3xl">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-slate-100"></div>
            <div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent animate-spin"></div>
          </div>
          <p className="text-slate-500 font-medium animate-pulse">Loading intelligence...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex items-center justify-center h-full bg-slate-50/50 rounded-3xl">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-red-100 flex flex-col items-center max-w-md text-center">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Connection Error</h3>
          <p className="text-slate-500 mb-6">{error || "Data not found"}</p>
          <button onClick={() => window.location.reload()} className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-fade-in gap-8 pb-8 overflow-y-auto px-2">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end gap-6 bg-white/40 p-6 rounded-3xl border border-white/60 shadow-sm backdrop-blur-md">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/20">
              <Activity className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Manager Dashboard</h1>
          </div>
          <p className="text-slate-500 font-medium ml-13">Welcome back. Here's a live overview of your restaurant's performance.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/restaurant-admin/pos/orders" className="group relative overflow-hidden bg-slate-900 text-white px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all hover:shadow-xl hover:shadow-slate-900/20 hover:-translate-y-0.5">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            <span className="text-indigo-400">➕</span> New Order
          </Link>
          <Link href="/restaurant-admin/pos/tables" className="bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm">
            🍽 Tables
          </Link>
          <Link href="/restaurant-admin/kitchen/kds" className="bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm">
            👨‍🍳 Kitchen
          </Link>
          <Link href="/restaurant-admin/inventory/stock" className="bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all hover:-translate-y-0.5 shadow-sm">
            📦 Inventory
          </Link>
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-600 p-3 rounded-2xl transition-colors">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      {/* Top KPI Cards - Premium Redesign */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
        
        {/* Sales Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-400/20 to-emerald-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
              <IndianRupee size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-500 mb-1">Today's Sales</p>
          <p className="text-3xl font-black text-slate-800 tracking-tight">₹{data.kpis.today_sales.toLocaleString()}</p>
        </div>

        {/* Orders Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-indigo-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Receipt size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-500 mb-1">Orders Today</p>
          <p className="text-3xl font-black text-slate-800 tracking-tight">{data.kpis.orders_today}</p>
        </div>

        {/* Tables Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-fuchsia-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
              <ChefHat size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-500 mb-1">Active Tables</p>
          <p className="text-3xl font-black text-slate-800 tracking-tight">{data.kpis.active_tables}</p>
        </div>

        {/* Customers Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-400/20 to-red-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
              <Users size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-500 mb-1">Customers</p>
          <p className="text-3xl font-black text-slate-800 tracking-tight">{data.kpis.customers_today}</p>
        </div>

        {/* Staff Card */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-blue-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
              <UserCheck size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-500 mb-1">Staff Present</p>
          <p className="text-3xl font-black text-slate-800 tracking-tight">{data.kpis.staff_present}</p>
        </div>

        {/* Alerts Card */}
        <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-3xl p-6 shadow-[0_8px_30px_rgb(225,29,72,0.08)] border border-red-100 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-red-400/20 to-rose-600/0 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <AlertTriangle size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <p className="text-sm font-semibold text-red-700/70 mb-1">Low Stock Alerts</p>
          <p className="text-3xl font-black text-red-700 tracking-tight">{data.kpis.low_stock_items}</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* AI Insights - Premium Glassmorphism Card */}
          <div className="bg-slate-900 rounded-[2rem] p-1 relative overflow-hidden shadow-2xl shadow-indigo-900/20 group">
            {/* Animated gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[spin_4s_linear_infinite]"></div>
            
            <div className="bg-slate-900 rounded-[1.8rem] p-8 relative z-10 h-full flex flex-col md:flex-row gap-8 items-center border border-white/10">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
                    <Zap size={20} className="text-indigo-400 fill-indigo-400/30" />
                  </div>
                  <h3 className="font-bold text-white text-xl tracking-tight">AI Insights</h3>
                  <span className="px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-bold flex items-center gap-1.5 ml-auto">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Live
                  </span>
                </div>
                
                <ul className="space-y-4">
                  {data.ai_insights.map(insight => (
                    <li key={insight.id} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                      <div className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        insight.icon === "trend_up" ? "bg-green-500/20 text-green-400" :
                        insight.icon === "star" ? "bg-yellow-500/20 text-yellow-400" :
                        insight.icon === "alert" ? "bg-red-500/20 text-red-400" :
                        insight.icon === "money" ? "bg-emerald-500/20 text-emerald-400" :
                        "bg-blue-500/20 text-blue-400"
                      }`}>
                        {insight.icon === "trend_up" && <TrendingUp size={16} />}
                        {insight.icon === "star" && <Activity size={16} />}
                        {insight.icon === "alert" && <AlertTriangle size={16} />}
                        {insight.icon === "money" && <IndianRupee size={16} />}
                        {!["trend_up", "star", "alert", "money"].includes(insight.icon) && <CheckCircle2 size={16} />}
                      </div>
                      <p className="text-slate-300 font-medium leading-relaxed text-sm pt-1" dangerouslySetInnerHTML={{ __html: insight.text }}></p>
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Decorative graphic side */}
              <div className="hidden md:flex w-64 h-full relative items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl blur-2xl"></div>
                <div className="relative w-48 h-48 border border-white/10 rounded-full flex items-center justify-center before:absolute before:inset-4 before:border before:border-white/5 before:rounded-full before:border-dashed after:absolute after:inset-8 after:border after:border-white/5 after:rounded-full">
                  <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl shadow-2xl shadow-indigo-500/50 flex items-center justify-center rotate-12 hover:rotate-0 transition-transform duration-500 cursor-pointer">
                    <Activity className="text-white" size={32} />
                  </div>
                  
                  {/* Orbital dots */}
                  <div className="absolute w-3 h-3 bg-blue-400 rounded-full top-0 shadow-[0_0_15px_rgba(96,165,250,0.8)]"></div>
                  <div className="absolute w-2 h-2 bg-pink-400 rounded-full bottom-8 right-4 shadow-[0_0_10px_rgba(244,114,182,0.8)]"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Analytics & Tasks Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Sales Analytics Chart */}
            <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-7 flex flex-col h-[420px]">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    <TrendingUp size={20} className="text-indigo-600"/> Revenue Trend
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Hourly breakdown for today</p>
                </div>
                <select className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 outline-none hover:bg-slate-100 cursor-pointer transition-colors focus:ring-2 focus:ring-indigo-500/20">
                  <option>Today</option>
                  <option>This Week</option>
                </select>
              </div>
              
              <div className="flex-1 flex items-end justify-between gap-3 relative pb-6 border-b border-slate-100">
                {/* Horizontal grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between pb-6 pointer-events-none">
                  <div className="w-full h-px bg-slate-50"></div>
                  <div className="w-full h-px bg-slate-50"></div>
                  <div className="w-full h-px bg-slate-50"></div>
                  <div className="w-full h-px bg-slate-50"></div>
                </div>
                
                {data.sales_analytics.revenue_trend.map((val, idx) => (
                  <div key={idx} className="relative w-full group flex flex-col justify-end items-center h-full z-10">
                    {/* Tooltip */}
                    <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-xs font-bold py-1.5 px-3 rounded-lg pointer-events-none shadow-xl transform group-hover:-translate-y-1">
                      ₹{(val * 100).toLocaleString()}
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45"></div>
                    </div>
                    {/* Bar */}
                    <div 
                      className={`w-full rounded-t-xl transition-all duration-500 ease-out ${idx === data.sales_analytics.revenue_trend.length - 2 ? 'bg-gradient-to-t from-indigo-600 to-blue-500 shadow-lg shadow-indigo-500/30' : 'bg-slate-100 group-hover:bg-indigo-100'}`} 
                      style={{height: `${Math.max(val, 5)}%`}}>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span>9AM</span>
                <span>12PM</span>
                <span>3PM</span>
                <span>6PM</span>
                <span>9PM</span>
                <span>11PM</span>
              </div>
            </div>

            {/* Task Center */}
            <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-7 flex flex-col h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                    <ClipboardList size={20} className="text-orange-500"/> Action Items
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Requires your attention</p>
                </div>
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-600 font-bold text-sm">
                  {data.tasks.length}
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                {data.tasks.map(task => (
                  <label key={task.id} className="flex items-start gap-4 p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 cursor-pointer transition-all group">
                    <div className="relative flex items-center justify-center mt-0.5">
                      <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded-md checked:bg-orange-500 checked:border-orange-500 transition-colors cursor-pointer" />
                      <CheckCircle2 size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" strokeWidth={3} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800 group-hover:text-orange-600 transition-colors">{task.title}</p>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5"><Clock size={12}/> {task.subtitle}</p>
                    </div>
                  </label>
                ))}
              </div>
              <button className="w-full mt-4 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold text-sm rounded-xl transition-colors border border-slate-200/60">
                View All Tasks
              </button>
            </div>

          </div>

          {/* Top Items Table */}
          <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <ChefHat size={20} className="text-rose-500"/> Top Performing Items
              </h3>
              <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">Full Menu <ChevronRight size={16}/></button>
            </div>
            <div className="p-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-100">
                    <th className="p-4 pl-6 font-semibold">Rank</th>
                    <th className="p-4 font-semibold">Item Name</th>
                    <th className="p-4 text-right pr-6 font-semibold">Quantity Sold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {data.sales_analytics.top_items.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-4 pl-6 text-sm font-bold text-slate-400 group-hover:text-slate-600 w-16">#{idx + 1}</td>
                      <td className="p-4 font-semibold text-slate-800">{item.name}</td>
                      <td className="p-4 text-right pr-6">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm">
                          {item.qty} <TrendingUp size={14} className="opacity-50"/>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column (Widgets) */}
        <div className="space-y-6">
          
          {/* Live Restaurant Status */}
          <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6">
            <h3 className="font-bold text-slate-800 text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Live Floor Status
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col p-4 rounded-2xl bg-emerald-50 border border-emerald-100/50">
                <span className="text-sm font-bold text-emerald-600 mb-1">Available</span>
                <span className="text-3xl font-black text-emerald-700">{data.live_status.available}</span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-rose-50 border border-rose-100/50">
                <span className="text-sm font-bold text-rose-600 mb-1">Occupied</span>
                <span className="text-3xl font-black text-rose-700">{data.live_status.occupied}</span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-amber-50 border border-amber-100/50">
                <span className="text-sm font-bold text-amber-600 mb-1">Reserved</span>
                <span className="text-3xl font-black text-amber-700">{data.live_status.reserved}</span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-slate-50 border border-slate-200/50">
                <span className="text-sm font-bold text-slate-500 mb-1">Cleaning</span>
                <span className="text-3xl font-black text-slate-700">{data.live_status.cleaning}</span>
              </div>
            </div>
            
            {/* Table occupancy progress */}
            <div className="mt-5">
              <div className="flex justify-between text-xs font-bold text-slate-500 mb-2">
                <span>Occupancy Rate</span>
                <span className="text-slate-800">{Math.round((data.live_status.occupied / (data.live_status.available + data.live_status.occupied + data.live_status.cleaning + data.live_status.reserved)) * 100)}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                <div className="h-full bg-emerald-500" style={{ width: `${(data.live_status.available / 36) * 100}%` }}></div>
                <div className="h-full bg-rose-500" style={{ width: `${(data.live_status.occupied / 36) * 100}%` }}></div>
                <div className="h-full bg-amber-400" style={{ width: `${(data.live_status.reserved / 36) * 100}%` }}></div>
                <div className="h-full bg-slate-400" style={{ width: `${(data.live_status.cleaning / 36) * 100}%` }}></div>
              </div>
            </div>
          </div>

          {/* Order Status */}
          <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-slate-800 text-base">Kitchen Queue</h3>
              <Link href="/restaurant-admin/pos/orders" className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                <ArrowUpRight size={16} />
              </Link>
            </div>
            
            <div className="space-y-4">
              <div className="group flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500 group-hover:scale-150 transition-transform"></span>
                  </div>
                  <span className="font-semibold text-slate-700">New</span>
                </div>
                <span className="font-black text-lg text-slate-800">{data.order_status.new}</span>
              </div>
              
              <div className="group flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 group-hover:scale-150 transition-transform"></span>
                  </div>
                  <span className="font-semibold text-slate-700">Preparing</span>
                </div>
                <span className="font-black text-lg text-slate-800">{data.order_status.preparing}</span>
              </div>
              
              <div className="group flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 group-hover:scale-150 transition-transform"></span>
                  </div>
                  <span className="font-semibold text-slate-700">Ready</span>
                </div>
                <span className="font-black text-lg text-slate-800">{data.order_status.ready}</span>
              </div>
              
              <div className="group flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500 group-hover:scale-150 transition-transform"></span>
                  </div>
                  <span className="font-semibold text-slate-700">Served</span>
                </div>
                <span className="font-black text-lg text-slate-800">{data.order_status.served}</span>
              </div>
            </div>
          </div>

          {/* Customer Insights Mini */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-6 text-white shadow-xl shadow-slate-900/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <h3 className="font-bold text-white text-base mb-5 flex items-center gap-2 relative z-10">
              <UserCheck size={18} className="text-indigo-400"/> Audience
            </h3>
            
            <div className="space-y-4 relative z-10">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-300 font-medium">New vs Repeat</span>
                  <span className="font-bold">{data.customer_insights.new} / {data.customer_insights.repeat}</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden flex">
                  <div className="h-full bg-indigo-400" style={{ width: `${(data.customer_insights.new / (data.customer_insights.new + data.customer_insights.repeat)) * 100}%` }}></div>
                  <div className="h-full bg-emerald-400" style={{ width: `${(data.customer_insights.repeat / (data.customer_insights.new + data.customer_insights.repeat)) * 100}%` }}></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                <span className="text-sm font-medium text-slate-300">Active Loyalty Members</span>
                <span className="font-bold text-lg text-yellow-400">{data.customer_insights.loyalty}</span>
              </div>
            </div>
          </div>

          {/* Quick Staff overview */}
          <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6">
             <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-slate-800 text-base">Shift Overview</h3>
            </div>
            
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 mb-3">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white ${['bg-blue-500', 'bg-emerald-500', 'bg-purple-500', 'bg-rose-500'][i-1]}`}>
                    U{i}
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
                  +{data.employee_overview.present - 4}
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-slate-800 leading-none">{data.employee_overview.present}</p>
                <p className="text-xs font-semibold text-emerald-600">On shift</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
               <button className="py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition-colors text-center">
                 Schedule
               </button>
               <button className="py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl transition-colors text-center border border-slate-200/60">
                 Directory
               </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
