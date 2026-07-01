"use client";

import React, { useState } from "react";
import { 
  Banknote, 
  Smartphone, 
  CreditCard, 
  WalletCards,
  RefreshCcw,
  Search,
  Filter,
  ArrowDownToLine,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function PaymentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: fetchedPayments, loading, mutate } = usePolling<any[]>('/api/payments/', 20000);

  const breakdown = [
    { type: "Cash", amount: fetchedPayments?.filter(p => p.payment_method === 'CASH' && p.status === 'COMPLETED').reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0, icon: Banknote, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
    { type: "UPI", amount: fetchedPayments?.filter(p => p.payment_method === 'UPI' && p.status === 'COMPLETED').reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0, icon: Smartphone, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { type: "Card", amount: fetchedPayments?.filter(p => p.payment_method === 'CARD' && p.status === 'COMPLETED').reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0, icon: CreditCard, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
    { type: "Wallet", amount: fetchedPayments?.filter(p => p.payment_method === 'WALLET' && p.status === 'COMPLETED').reduce((sum, p) => sum + parseFloat(p.amount), 0) || 0, icon: WalletCards, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  ];

  const history = fetchedPayments?.map(txn => ({
    id: txn.id.substring(0, 8).toUpperCase(),
    billId: txn.order.toString().substring(0, 8).toUpperCase(),
    amount: parseFloat(txn.amount),
    type: txn.payment_method.charAt(0).toUpperCase() + txn.payment_method.slice(1).toLowerCase(),
    status: txn.status === 'COMPLETED' ? 'Success' : txn.status === 'FAILED' ? 'Failed' : txn.status,
    time: new Date(txn.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  })) || [];

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Payments</h2>
            <p className="text-emerald-400/80 font-medium mt-2 text-lg">Track and reconcile all transactions.</p>
          </div>
          
          <div className="flex gap-4">
            <button onClick={mutate} className="flex items-center gap-2 bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all">
              <RefreshCcw className={`h-5 w-5 ${loading ? 'animate-spin text-emerald-400' : 'text-slate-400'}`} /> Reconcile
            </button>
            <button className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 px-5 py-2.5 rounded-xl font-bold shadow-[0_0_15px_rgba(52,211,153,0.3)] hover:shadow-[0_0_25px_rgba(52,211,153,0.5)] hover:-translate-y-0.5 transition-all">
              <ArrowDownToLine className="h-5 w-5" /> Export
            </button>
          </div>
        </div>
      </div>

      {/* Payment Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {breakdown.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:border-white/10 transition-all flex items-center gap-5 group relative overflow-hidden">
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full blur-[20px] group-hover:bg-white/10 transition-colors"></div>
              <div className={`p-4 rounded-2xl border relative z-10 ${item.bg}`}>
                <Icon className={`h-8 w-8 ${item.color}`} strokeWidth={2} />
              </div>
              <div className="relative z-10">
                <p className="text-slate-400 font-bold text-sm tracking-widest uppercase mb-1">{item.type}</p>
                <h3 className="text-3xl font-black text-white">₹{item.amount.toLocaleString()}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment History */}
      <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex-1 flex flex-col overflow-hidden relative">
        <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 bg-slate-950/40 relative z-10">
          <h3 className="text-xl font-black text-white flex items-center gap-2">Transaction History</h3>
          
          <div className="flex w-full sm:w-auto gap-3">
            <div className="relative flex-1 sm:w-72">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search TXN or Bill ID..." 
                className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-2.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all shadow-inner placeholder:text-slate-500"
              />
            </div>
            <button className="flex items-center justify-center p-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-colors shadow-sm">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto relative z-10 custom-scrollbar-light">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-950/80 text-slate-400 text-xs tracking-widest uppercase border-b border-white/10">
                <th className="font-bold py-5 px-6">Transaction ID</th>
                <th className="font-bold py-5 px-6">Bill ID</th>
                <th className="font-bold py-5 px-6">Time</th>
                <th className="font-bold py-5 px-6">Method</th>
                <th className="font-bold py-5 px-6">Status</th>
                <th className="font-bold py-5 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {history
                .filter(txn => txn.id.includes(searchQuery.toUpperCase()) || txn.billId.includes(searchQuery.toUpperCase()))
                .map((txn, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                  <td className="py-4 px-6 text-sm font-bold text-slate-200">{txn.id}</td>
                  <td className="py-4 px-6 text-sm font-medium text-slate-400">#{txn.billId}</td>
                  <td className="py-4 px-6 text-sm font-medium text-slate-400">{txn.time}</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white/5 border border-white/10 text-slate-300 group-hover:border-white/20 transition-colors">
                      {txn.type === "Cash" && <Banknote className="h-4 w-4 text-emerald-400" />}
                      {txn.type === "Upi" && <Smartphone className="h-4 w-4 text-blue-400" />}
                      {txn.type === "Card" && <CreditCard className="h-4 w-4 text-amber-400" />}
                      {txn.type === "Wallet" && <WalletCards className="h-4 w-4 text-purple-400" />}
                      {txn.type}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    {txn.status === "Success" ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.1)]">
                        <CheckCircle2 className="h-4 w-4" /> SUCCESS
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-black text-red-400 bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]">
                        <XCircle className="h-4 w-4" /> FAILED
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-right font-black text-white text-lg">
                    ₹{txn.amount.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && history.length === 0 && (
            <div className="py-16 flex flex-col items-center justify-center text-slate-500">
              <Banknote className="h-12 w-12 text-slate-600 mb-4 opacity-50" />
              <p className="font-bold tracking-wide">No transactions found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
