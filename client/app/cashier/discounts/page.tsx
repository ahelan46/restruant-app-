"use client";

import React, { useState } from "react";
import { 
  Tag, 
  Search, 
  Percent, 
  ShieldCheck, 
  Ticket,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function DiscountsPage() {
  const [couponCode, setCouponCode] = useState("");

  const { data: fetchedDiscounts, loading } = usePolling<any[]>('/api/discounts/', 60000);

  const activeDiscounts = fetchedDiscounts?.map(d => ({
    id: d.id,
    title: d.title,
    code: d.code,
    description: d.description,
    type: d.discount_type === 'PERCENTAGE' ? 'Percentage' : (d.discount_type === 'FLAT' ? 'Flat' : 'Custom'),
    requiresApproval: d.requires_approval,
    color: d.discount_type === 'PERCENTAGE' ? "text-blue-400" : (d.discount_type === 'FLAT' ? "text-emerald-400" : "text-purple-400"),
    bg: d.discount_type === 'PERCENTAGE' ? "bg-blue-500/10 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]" : (d.discount_type === 'FLAT' ? "bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_15px_rgba(52,211,153,0.15)]" : "bg-purple-500/10 border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]")
  })) || [];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Discounts & Coupons</h2>
            <p className="text-purple-400/80 font-medium mt-2 text-lg">Apply promo codes and request manager approvals.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Discounts List */}
        <div className="lg:w-2/3 flex flex-col space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeDiscounts.map((discount) => (
              <div key={discount.id} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-lg hover:border-white/10 hover:-translate-y-1 transition-all overflow-hidden flex flex-col group relative">
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-[30px] group-hover:bg-white/10 transition-colors"></div>
                
                <div className="p-6 flex justify-between items-start relative z-10">
                  <div className={`p-4 rounded-2xl border ${discount.bg}`}>
                    {discount.type === "Percentage" ? <Percent className={`h-6 w-6 ${discount.color}`} strokeWidth={2.5} /> : 
                     discount.type === "Flat" ? <Tag className={`h-6 w-6 ${discount.color}`} strokeWidth={2.5} /> : 
                     <ShieldCheck className={`h-6 w-6 ${discount.color}`} strokeWidth={2.5} />}
                  </div>
                  {discount.requiresApproval && (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black text-amber-400 bg-amber-500/10 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]">
                      <AlertCircle className="h-4 w-4" /> MANAGER APPROVAL
                    </span>
                  )}
                </div>
                
                <div className="px-6 flex-1 relative z-10">
                  <h3 className="text-xl font-black text-white">{discount.title}</h3>
                  <div className="inline-block mt-3 px-4 py-1.5 bg-slate-950/60 text-slate-200 font-mono text-sm font-bold tracking-widest rounded-xl border border-white/10 border-dashed shadow-inner">
                    {discount.code}
                  </div>
                  <p className="text-slate-400 text-sm mt-4 font-medium leading-relaxed">
                    {discount.description}
                  </p>
                </div>
                
                <div className="p-6 mt-4 relative z-10">
                  <button className={`w-full font-black py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 ${
                    discount.requiresApproval 
                      ? "bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-slate-950 border border-amber-500/30" 
                      : "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-white/20"
                  }`}>
                    {discount.requiresApproval ? "Request Approval" : "Apply Discount"}
                  </button>
                </div>
              </div>
            ))}
            {loading && <div className="col-span-full py-10 text-center"><p className="text-slate-400 font-medium animate-pulse">Syncing discounts...</p></div>}
            {!loading && activeDiscounts.length === 0 && (
              <div className="col-span-full py-16 flex flex-col items-center justify-center text-slate-500 bg-slate-900/40 rounded-3xl border border-dashed border-white/10">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Tag className="h-8 w-8 text-slate-600" />
                </div>
                <p className="font-bold tracking-wide">No active discounts available</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Quick Action & Validation */}
        <div className="lg:w-1/3">
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] sticky top-32 overflow-hidden">
            <div className="p-6 border-b border-white/10 bg-gradient-to-br from-purple-500/20 to-pink-500/10">
              <h3 className="text-xl font-black text-white flex items-center gap-3">
                <Ticket className="h-6 w-6 text-purple-400" /> Validate Coupon
              </h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-xs font-bold tracking-widest text-slate-400 uppercase mb-3">Enter Coupon Code</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Tag className="h-5 w-5 text-slate-500" />
                  </div>
                  <input 
                    type="text" 
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="e.g. WELCOME100" 
                    className="w-full bg-slate-950/50 border border-white/10 text-white rounded-2xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all shadow-inner font-mono uppercase font-bold tracking-wider placeholder:text-slate-600"
                  />
                </div>
              </div>
              
              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white py-4 rounded-2xl font-black transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:-translate-y-0.5 active:translate-y-0">
                <CheckCircle2 className="h-5 w-5" /> Validate & Apply
              </button>

              {/* Status Display Area */}
              <div className="bg-slate-950/40 rounded-2xl p-6 border border-white/10 border-dashed flex flex-col items-center justify-center text-center space-y-3 py-10 text-slate-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
                <Search className="h-10 w-10 opacity-30 text-slate-400" />
                <p className="text-sm font-medium">Enter a code above to check its validity and terms.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
