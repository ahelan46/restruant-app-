"use client";

import React, { useState } from "react";
import { 
  Lock, 
  Printer, 
  FileText, 
  Banknote,
  AlertTriangle,
  Calculator,
  Save,
  CheckCircle2
} from "lucide-react";
import { httpClient } from "../../lib/authService";
import { toast } from "react-hot-toast";

export default function DayClosePage() {
  const [actualCash, setActualCash] = useState<string>("22500");
  const [notes, setNotes] = useState("");

  const openingCash = 10000;
  const cashSales = 12000;
  const cashRefunds = 500;
  const cashAdded = 1000;
  
  const expectedCash = openingCash + cashSales - cashRefunds + cashAdded;
  const difference = parseInt(actualCash || "0") - expectedCash;
  
  const isBalanced = difference === 0;

  const handleCloseShift = async () => {
    try {
      await httpClient.post('/api/operations/day-close/', { notes, actualCash });
      toast.success("Shift closed successfully!");
    } catch (error) {
      toast.error("Failed to close shift.");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 to-orange-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-rose-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-inner">
              <Lock className="h-8 w-8 text-rose-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Day Close / Shift Close</h2>
              <p className="text-rose-400/80 font-medium mt-2 text-lg">Reconcile cash drawer and close your shift securely.</p>
            </div>
          </div>
          
          <div className="bg-slate-950/50 backdrop-blur-xl px-8 py-4 rounded-2xl border border-white/10 text-center shadow-inner relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent"></div>
            <p className="text-xs uppercase tracking-widest text-slate-400 font-black mb-2">Expected Cash</p>
            <p className="text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">₹{expectedCash.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cash Drawer Reconciliation */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-white px-2">Cash Drawer Calculation</h3>
          
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col h-[calc(100%-2.5rem)] relative">
            <div className="p-8 space-y-6 flex-1 relative z-10">
              <div className="flex justify-between items-center pb-5 border-b border-white/10 border-dashed">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-sm">Opening Cash</span>
                <span className="font-black text-white text-xl">₹{openingCash.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-5 border-b border-white/10 border-dashed">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-sm flex items-center gap-3"><span className="text-emerald-400 font-black bg-emerald-500/10 w-6 h-6 rounded-full flex items-center justify-center border border-emerald-500/20">+</span> Cash Sales</span>
                <span className="font-black text-white text-xl">₹{cashSales.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-5 border-b border-white/10 border-dashed">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-sm flex items-center gap-3"><span className="text-red-400 font-black bg-red-500/10 w-6 h-6 rounded-full flex items-center justify-center border border-red-500/20">-</span> Cash Refunds</span>
                <span className="font-black text-white text-xl">₹{cashRefunds.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pb-5 border-b border-white/10 border-dashed">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-sm flex items-center gap-3"><span className="text-blue-400 font-black bg-blue-500/10 w-6 h-6 rounded-full flex items-center justify-center border border-blue-500/20">+</span> Cash Added (Float)</span>
                <span className="font-black text-white text-xl">₹{cashAdded.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center pt-4 mt-2 bg-slate-950/40 p-6 rounded-2xl border border-white/5">
                <span className="text-rose-400 font-black text-lg uppercase tracking-widest">Expected Cash</span>
                <span className="font-black text-rose-400 text-3xl drop-shadow-[0_0_10px_rgba(244,63,94,0.3)]">₹{expectedCash.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-white px-2">Reconciliation & Actions</h3>
          
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 space-y-8 h-[calc(100%-2.5rem)] flex flex-col justify-between relative">
            <div className="space-y-8 relative z-10">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Enter Actual Cash in Drawer</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                    <Banknote className="h-6 w-6 text-emerald-400" />
                  </div>
                  <input 
                    type="number" 
                    value={actualCash}
                    onChange={(e) => setActualCash(e.target.value)}
                    className="w-full bg-slate-950/60 border-2 border-white/10 focus:border-emerald-500 text-white rounded-2xl py-5 pl-16 pr-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 transition-all shadow-inner text-3xl font-black placeholder:text-slate-600"
                  />
                  <div className="absolute inset-y-0 right-3 flex items-center">
                    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-300 transition-colors border border-transparent hover:border-white/10">
                      <Calculator className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className={`p-6 rounded-2xl border flex items-start gap-4 shadow-lg ${
                isBalanced 
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.15)]" 
                  : "bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.15)]"
              }`}>
                {isBalanced ? (
                  <CheckCircle2 className="h-8 w-8 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="h-8 w-8 shrink-0 mt-0.5" />
                )}
                <div>
                  <h4 className="font-black text-xl mb-2 tracking-wide uppercase">
                    {isBalanced ? "Drawer is Balanced" : "Drawer Discrepancy"}
                  </h4>
                  <p className="text-sm font-bold opacity-80 leading-relaxed text-slate-300">
                    {isBalanced 
                      ? "The actual cash matches the expected cash perfectly. You can proceed to close the shift."
                      : `There is a difference of ₹${Math.abs(difference).toLocaleString()}. ${difference > 0 ? "Drawer is over." : "Drawer is short."} Please recount or add a note.`
                    }
                  </p>
                </div>
              </div>

              {!isBalanced && (
                <div className="animate-fade-in-up">
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Discrepancy Note <span className="text-red-400">*</span></label>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Explain the reason for the cash difference..."
                    className="w-full bg-slate-950/60 border border-white/10 text-white rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all shadow-inner resize-none h-28 text-sm font-medium placeholder:text-slate-600"
                  ></textarea>
                </div>
              )}
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10 relative z-10">
              <div className="flex gap-4">
                <button className="flex-1 flex justify-center items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-bold py-4 rounded-2xl transition-all shadow-sm">
                  <Printer className="h-5 w-5 text-slate-400" /> Print Report
                </button>
                <button className="flex-1 flex justify-center items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-bold py-4 rounded-2xl transition-all shadow-sm">
                  <FileText className="h-5 w-5 text-slate-400" /> Day Close
                </button>
              </div>
              
              <button 
                onClick={handleCloseShift}
                disabled={!isBalanced && notes.trim() === ""}
                className="w-full flex justify-center items-center gap-3 bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-500 hover:to-orange-400 text-white disabled:opacity-50 disabled:grayscale font-black text-xl py-5 rounded-2xl transition-all shadow-[0_0_20px_rgba(244,63,94,0.3)] hover:shadow-[0_0_30px_rgba(244,63,94,0.5)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <Save className="h-6 w-6" /> Close Shift securely
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
