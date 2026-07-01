"use client";

import React from "react";
import { 
  TrendingUp, 
  Wallet, 
  ArrowRight,
  Gift,
  Zap,
  ChevronDown
} from "lucide-react";

export default function EarningsPage() {
  return (
    <div className="flex flex-col h-full bg-slate-50 dark:bg-slate-900 animate-fade-in-up pb-24">
      
      {/* Header */}
      <div className="bg-[#10b981] text-white px-6 pt-10 pb-8 rounded-b-3xl shadow-md">
        <h1 className="text-xl font-bold mb-4 opacity-90 text-center">Today's Earnings</h1>
        <div className="flex flex-col items-center justify-center">
          <span className="text-5xl font-black mb-2">₹1,250</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm">
            <TrendingUp className="h-3 w-3" /> +15% from yesterday
          </span>
        </div>
      </div>

      <div className="px-5 mt-6 space-y-6">
        
        {/* Breakdown */}
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-3">Earnings Breakdown</h2>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-2 shadow-sm">
            
            <div className="flex items-center justify-between p-3 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Wallet className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-50 text-sm">Base Pay</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">12 Deliveries</p>
                </div>
              </div>
              <span className="font-black text-lg text-slate-900 dark:text-slate-50">₹900</span>
            </div>

            <div className="flex items-center justify-between p-3 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <Gift className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-50 text-sm">Tips</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">From 5 Customers</p>
                </div>
              </div>
              <span className="font-black text-lg text-emerald-600">₹250</span>
            </div>

            <div className="flex items-center justify-between p-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-amber-500 fill-amber-500" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-slate-50 text-sm">Bonus</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">Rain Surge</p>
                </div>
              </div>
              <span className="font-black text-lg text-slate-900 dark:text-slate-50">₹100</span>
            </div>

          </div>
        </div>

        {/* Action Button */}
        <button className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl flex justify-between items-center shadow-sm active:scale-[0.98] transition-transform">
          <div className="text-left">
            <span className="block font-bold text-slate-900 dark:text-slate-50 mb-0.5">Withdraw to Bank</span>
            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">HDFC Bank ending in 1234</span>
          </div>
          <ArrowRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
        </button>

        {/* Weekly Chart Placeholder */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">This Week</h2>
            <button className="text-sm font-semibold text-[#10b981] flex items-center gap-1">
              Jun 5 - Jun 11 <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 flex items-center justify-center h-48 shadow-sm">
            <span className="text-slate-500 dark:text-slate-400 font-medium text-sm">Earnings Chart Placeholder</span>
          </div>
        </div>

      </div>
    </div>
  );
}
