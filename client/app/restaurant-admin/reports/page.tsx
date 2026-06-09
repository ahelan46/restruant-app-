"use client";

import React from "react";
import Link from "next/link";
import { 
  TrendingUp, Users, Package, FileText, 
  IndianRupee, Star, AlertTriangle, ArrowRight,
  BarChart3, PieChart, Activity, Briefcase
} from "lucide-react";

export default function ReportsDashboardHome() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Reports Overview</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Enterprise performance metrics and actionable business intelligence.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/restaurant-admin/reports/sales" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <BarChart3 size={18} /> Detailed Reports
          </Link>
        </div>
      </div>

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><IndianRupee size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Revenue</p>
          <p className="text-2xl font-black text-gray-800">₹12,50,000</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12}/> +12.5%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-green-600"><Activity size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Net Profit</p>
          <p className="text-2xl font-black text-green-600">₹4,25,000</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12}/> +8.2%</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-orange-600"><Package size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Inventory Value</p>
          <p className="text-2xl font-black text-gray-800">₹2,50,000</p>
          <p className="text-xs font-bold text-gray-500 mt-2">Optimal Levels</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-purple-600"><Users size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Customers</p>
          <p className="text-2xl font-black text-gray-800">1,250</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12}/> +120 New</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-indigo-600"><Briefcase size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Employees</p>
          <p className="text-2xl font-black text-gray-800">35</p>
          <p className="text-xs font-bold text-gray-500 mt-2">96% Attendance</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Report Navigation & Mini Charts */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Sales Trend Card */}
            <Link href="/restaurant-admin/reports/sales" className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-blue-300 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Sales Trend</h3>
                    <p className="text-xs text-gray-500">Revenue & Orders Analysis</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
              </div>
              <div className="h-16 flex items-end gap-1 mt-4">
                <div className="w-1/6 bg-blue-100 rounded-t-sm h-[40%] group-hover:bg-blue-200 transition-colors"></div>
                <div className="w-1/6 bg-blue-200 rounded-t-sm h-[60%] group-hover:bg-blue-300 transition-colors"></div>
                <div className="w-1/6 bg-blue-300 rounded-t-sm h-[45%] group-hover:bg-blue-400 transition-colors"></div>
                <div className="w-1/6 bg-blue-400 rounded-t-sm h-[75%] group-hover:bg-blue-500 transition-colors"></div>
                <div className="w-1/6 bg-blue-500 rounded-t-sm h-[90%] group-hover:bg-blue-600 transition-colors"></div>
                <div className="w-1/6 bg-blue-600 rounded-t-sm h-[100%]"></div>
              </div>
            </Link>

            {/* Inventory Health Card */}
            <Link href="/restaurant-admin/reports/inventory" className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-orange-300 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Inventory Health</h3>
                    <p className="text-xs text-gray-500">Stock & Wastage Analysis</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-300 group-hover:text-orange-600 transition-colors" />
              </div>
              <div className="mt-4 pt-2">
                <div className="flex justify-between text-sm font-bold mb-1">
                  <span className="text-gray-700">Health Score</span>
                  <span className="text-green-600">92%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '92%'}}></div>
                </div>
                <p className="text-xs text-orange-600 mt-3 font-semibold flex items-center gap-1">
                  <AlertTriangle size={12}/> 2 critical items need replenishment
                </p>
              </div>
            </Link>

            {/* Staff Performance Card */}
            <Link href="/restaurant-admin/reports/employees" className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-purple-300 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <Briefcase size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Staff Performance</h3>
                    <p className="text-xs text-gray-500">Attendance & Productivity</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-300 group-hover:text-purple-600 transition-colors" />
              </div>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex-1">
                  <p className="text-xs font-semibold text-gray-500 mb-1">Kitchen Dept</p>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2"><div className="bg-purple-500 h-1.5 rounded-full" style={{width: '90%'}}></div></div>
                  <p className="text-xs font-semibold text-gray-500 mb-1">Service Dept</p>
                  <div className="w-full bg-gray-100 rounded-full h-1.5"><div className="bg-purple-400 h-1.5 rounded-full" style={{width: '95%'}}></div></div>
                </div>
              </div>
            </Link>

            {/* Customer Growth Card */}
            <Link href="/restaurant-admin/reports/customers" className="block bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-pink-300 hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">Customer Growth</h3>
                    <p className="text-xs text-gray-500">Loyalty & Retention</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-gray-300 group-hover:text-pink-600 transition-colors" />
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-800">1,250</p>
                  <p className="text-xs font-semibold text-pink-600">Total Base</p>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-pink-100 border-2 border-white flex items-center justify-center text-xs font-bold text-pink-700">★</div>
                  <div className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-bold text-blue-700">VIP</div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">+</div>
                </div>
              </div>
            </Link>

          </div>
        </div>

        {/* Right Column - AI Insights */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl shadow-lg p-6 text-white relative overflow-hidden h-full border border-indigo-500/30">
            <div className="absolute -right-10 -top-10 opacity-10">
              <BarChart3 size={150}/>
            </div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(96,165,250,0.8)]"></div>
                <h3 className="font-bold text-blue-200 uppercase tracking-widest text-xs flex items-center gap-2">
                  Business Insights <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-500/30 border border-indigo-400/30">AI GENERATED</span>
                </h3>
              </div>
              
              <div className="space-y-5 flex-1">
                <div className="flex gap-3 items-start">
                  <TrendingUp size={16} className="text-green-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">Sales increased 12%</strong> this month, outperforming previous quarterly trends.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <PieChart size={16} className="text-blue-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">Chicken Biryani</strong> remains the flagship item, contributing <strong className="text-white">28% of total revenue</strong>.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <AlertTriangle size={16} className="text-yellow-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">Rice stock</strong> consumption is high. Predicted to run out in <strong className="text-white">4 days</strong> based on current burn rate.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <Activity size={16} className="text-purple-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">Weekend sales</strong> are operating at <strong className="text-white">35% higher volume</strong> than weekdays. Consider adjusting staff shifts.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <Star size={16} className="text-pink-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">VIP customers</strong> (Top 10%) are contributing <strong className="text-white">42% of total revenue</strong>.</p>
                </div>
                <div className="flex gap-3 items-start">
                  <Users size={16} className="text-indigo-400 mt-1 shrink-0"/>
                  <p className="text-sm text-slate-300 leading-relaxed"><strong className="text-white">Employee attendance</strong> improved by 3% following the new incentive program.</p>
                </div>
              </div>
              
              <button className="w-full mt-6 py-2.5 bg-white/10 hover:bg-white/20 transition-colors rounded-xl text-sm font-semibold border border-white/10 backdrop-blur-sm">
                Generate Full Analysis PDF
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
