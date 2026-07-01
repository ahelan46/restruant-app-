"use client";

import React, { useState } from "react";
import { 
  Undo2, 
  Search, 
  Filter, 
  Printer, 
  AlertCircle,
  FileX,
  RefreshCcw,
  MessageSquare,
  ChevronRight
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function RefundsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: fetchedPayments, loading } = usePolling<any[]>('/api/payments/', 20000);

  const refunds = fetchedPayments?.filter((p: any) => p.status === 'REFUNDED').map((r: any) => ({
    id: r.id.toString().substring(0, 8),
    billId: r.order.toString().substring(0, 8),
    amount: r.amount,
    reason: "Refund Processed",
    status: "Completed",
    time: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    type: "Full Refund"
  })) || [];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-amber-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Refunds & Voids</h2>
            <p className="text-red-400/80 font-medium mt-2 text-lg">Manage bill cancellations, item voids, and refunds.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Refunds List */}
        <div className="lg:w-2/3 flex flex-col space-y-6">
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl p-4 border border-white/5 shadow-lg flex gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Bill ID or Refund ID..." 
                className="w-full bg-slate-950/50 border border-white/10 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all shadow-inner placeholder:text-slate-500"
              />
            </div>
            <button className="flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-xl text-slate-300 hover:text-white hover:border-red-500/50 hover:bg-red-500/10 transition-colors shadow-sm">
              <Filter className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            {refunds.map((refund) => (
              <div key={refund.id} className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/5 shadow-lg overflow-hidden flex flex-col sm:flex-row hover:border-red-500/30 transition-all group">
                <div className="p-6 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-white/5 bg-slate-950/40 flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-red-500/10 rounded-full blur-[40px] group-hover:bg-red-500/20 transition-colors"></div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      {refund.type === "Full Refund" ? (
                        <RefreshCcw className="h-4 w-4 text-amber-400" />
                      ) : (
                        <FileX className="h-4 w-4 text-purple-400" />
                      )}
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{refund.type}</span>
                    </div>
                    <h3 className="text-xl font-black text-white">Bill #{refund.billId}</h3>
                    <p className="text-sm font-medium text-slate-400 mt-1">{refund.time}</p>
                  </div>
                </div>
                
                <div className="p-6 sm:w-2/3 flex flex-col justify-between">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-bold mb-1">Amount</p>
                      <p className="text-3xl font-black text-white">₹{refund.amount}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border shadow-sm ${
                      refund.status === "Approved" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.1)]" :
                      refund.status === "Pending" ? "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]" :
                      "bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]"
                    }`}>
                      {refund.status}
                    </span>
                  </div>
                  
                  <div className="flex items-start gap-3 p-4 bg-slate-950/50 rounded-xl border border-white/5">
                    <MessageSquare className="h-5 w-5 text-slate-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-slate-300 font-medium"><span className="font-bold text-slate-400 mr-2">Reason:</span> {refund.reason}</p>
                  </div>
                </div>
              </div>
            ))}
            {loading && <div className="py-10 text-center"><p className="text-slate-400 font-medium animate-pulse">Syncing refunds...</p></div>}
            {!loading && refunds.length === 0 && (
              <div className="py-16 flex flex-col items-center justify-center text-slate-500 bg-slate-900/40 rounded-2xl border border-dashed border-white/10">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Undo2 className="h-8 w-8 text-slate-600" />
                </div>
                <p className="font-bold tracking-wide">No refunds found</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Actions */}
        <div className="lg:w-1/3">
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] sticky top-32 overflow-hidden">
            <div className="p-6 border-b border-white/10 bg-gradient-to-br from-red-500/20 to-amber-500/10">
              <h3 className="text-xl font-black text-white flex items-center gap-3">
                <AlertCircle className="h-6 w-6 text-red-400" /> Void Actions
              </h3>
            </div>
            
            <div className="p-6 space-y-4">
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-red-500/30 hover:shadow-[0_0_15px_rgba(239,68,68,0.15)] transition-all group">
                <div className="flex items-center gap-4 font-bold text-slate-200">
                  <div className="p-2.5 bg-red-500/10 text-red-400 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-colors">
                    <Undo2 className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <span className="group-hover:text-white transition-colors text-lg">Initiate Refund</span>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-red-400 transition-colors group-hover:translate-x-1" />
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-amber-500/30 hover:shadow-[0_0_15px_rgba(245,158,11,0.15)] transition-all group">
                <div className="flex items-center gap-4 font-bold text-slate-200">
                  <div className="p-2.5 bg-amber-500/10 text-amber-400 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <FileX className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <span className="group-hover:text-white transition-colors text-lg">Void Entire Bill</span>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-amber-400 transition-colors group-hover:translate-x-1" />
              </button>
              
              <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all group">
                <div className="flex items-center gap-4 font-bold text-slate-200">
                  <div className="p-2.5 bg-blue-500/10 text-blue-400 rounded-xl group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Printer className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <span className="group-hover:text-white transition-colors text-lg">Reprint Bill</span>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-600 group-hover:text-blue-400 transition-colors group-hover:translate-x-1" />
              </button>

              <div className="mt-6 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                  <AlertCircle className="h-16 w-16 text-red-500" />
                </div>
                <p className="text-sm text-red-400/90 font-medium leading-relaxed relative z-10">
                  <strong className="text-red-400 font-bold block mb-1">Authorization Required</strong>
                  All void and refund actions are logged securely and require manager approval for amounts exceeding ₹1,000.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
