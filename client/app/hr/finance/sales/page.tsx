"use client";

import React, { useState, useEffect } from "react";
import { 
  IndianRupee, TrendingUp, Printer, FileText, BarChart3, Loader2, AlertCircle
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function SalesDashboard() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSalesData();
  }, []);

  const fetchSalesData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await httpClient.get("/api/finance/sales/");
      setData(res.data);
    } catch (err: any) {
      console.error("Failed to fetch sales data", err);
      setError(err.message || "Could not connect to server");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
          <p className="text-gray-500 font-medium animate-pulse">Analyzing Sales Data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
          <AlertCircle size={32} />
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Data Retrieval Failed</h3>
        <p className="text-gray-500 mb-6">{error}</p>
        <button onClick={fetchSalesData} className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-sm">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Quick Actions */}
      <div className="flex justify-between items-end bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
             Daily Sales <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-lg font-bold border border-green-200">LIVE</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Real-time revenue monitoring and performance insights.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all">
            <Printer size={16}/> Print Report
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
            <FileText size={16}/> Export CSV
          </button>
        </div>
      </div>

      {/* Main KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-600 to-emerald-800 rounded-2xl p-6 shadow-md text-white relative overflow-hidden group md:col-span-2">
          <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-30 transition-opacity"><IndianRupee size={140}/></div>
          <div className="relative z-10">
            <p className="text-green-100 font-bold uppercase tracking-widest text-xs mb-3">Gross Revenue</p>
            <p className="text-5xl font-black mb-6 flex items-center gap-3">
              ₹{data?.today?.toLocaleString()} 
              <TrendingUp size={28} className="text-green-300 bg-green-500/30 p-1 rounded-lg"/>
            </p>
            <div className="flex justify-between text-sm border-t border-white/20 pt-4 bg-black/10 -mx-6 -mb-6 px-6 pb-6">
              <div>
                <span className="text-green-200 block text-xs uppercase tracking-wider mb-1">Total Orders</span>
                <span className="font-bold text-xl">{data?.orders}</span>
              </div>
              <div className="text-right">
                <span className="text-red-300 block text-xs uppercase tracking-wider mb-1">Refunds</span>
                <span className="font-bold text-xl text-red-200">₹{data?.refunds}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center">
           <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
             <BarChart3 size={24} />
           </div>
           <p className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-1">Average Bill</p>
           <p className="text-3xl font-black text-gray-900">₹{data?.averageBill?.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Sales by Type */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h4 className="text-sm font-extrabold text-gray-900 uppercase mb-6 flex items-center gap-2">
            <BarChart3 size={18} className="text-indigo-500"/> Revenue Channels
          </h4>
          <div className="space-y-6">
            {data?.breakdown?.map((item: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <span className="font-bold text-gray-800 block">{item.type}</span>
                    <span className="text-xs text-gray-400 font-bold">{item.percent}% of total</span>
                  </div>
                  <span className="font-bold text-indigo-600 text-lg">₹{item.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div className="bg-indigo-500 h-3 rounded-full relative overflow-hidden" style={{ width: `${item.percent}%` }}>
                    <div className="absolute inset-0 bg-white/20 w-full h-full -translate-x-full animate-[shimmer_2s_infinite]"></div>
                  </div>
                </div>
              </div>
            ))}
            {!data?.breakdown?.length && (
               <div className="text-center py-8 text-gray-400 font-medium">No channel data available</div>
            )}
          </div>
        </div>

        {/* Top Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
           <div className="flex justify-between items-center mb-6">
             <h4 className="text-sm font-extrabold text-gray-900 uppercase flex items-center gap-2">
               <TrendingUp size={18} className="text-orange-500"/> Top Selling Items
             </h4>
           </div>
           <div className="space-y-3">
             {data?.topItems?.map((item: any, idx: number) => (
               <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all">
                 <div className="flex items-center gap-4">
                   <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm ${idx === 0 ? 'bg-yellow-400 text-yellow-900' : idx === 1 ? 'bg-slate-300 text-slate-800' : idx === 2 ? 'bg-orange-300 text-orange-900' : 'bg-white text-gray-500 border border-gray-200'}`}>
                     {idx + 1}
                   </div>
                   <div>
                     <p className="text-sm font-bold text-gray-900">{item.name}</p>
                     <p className="text-xs font-semibold text-gray-500">{item.qty} portions sold</p>
                   </div>
                 </div>
                 <span className="font-extrabold text-green-600">₹{item.revenue.toLocaleString()}</span>
               </div>
             ))}
             {!data?.topItems?.length && (
               <div className="text-center py-8 text-gray-400 font-medium border-2 border-dashed border-gray-100 rounded-xl">No sales recorded today</div>
             )}
           </div>
        </div>

      </div>

    </div>
  );
}
