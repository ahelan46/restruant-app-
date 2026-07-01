"use client";

import React, { useState, useEffect } from "react";
import { 
  Wallet, Loader2, AlertCircle, TrendingUp, TrendingDown, Clock, IndianRupee
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function CashRegisterDashboard() {
  const [sessionData, setSessionData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [openingBalance, setOpeningBalance] = useState("");
  const [isOpening, setIsOpening] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    fetchSession();
  }, []);

  const fetchSession = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await httpClient.get("/api/finance/register/");
      setSessionData(res.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setSessionData(null); // No active session
      } else {
        console.error("Failed to fetch session", err);
        setError("Could not load register data");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenRegister = async () => {
    if (!openingBalance) return;
    try {
      setIsOpening(true);
      const res = await httpClient.post("/api/finance/register/", {
        action: 'open',
        opening_balance: parseFloat(openingBalance)
      });
      // Refresh session
      fetchSession();
    } catch (err) {
      alert("Failed to open register");
    } finally {
      setIsOpening(false);
    }
  };

  const handleCloseRegister = async () => {
    if (!sessionData?.summary?.closing) return;
    try {
      setIsClosing(true);
      const res = await httpClient.post("/api/finance/register/", {
        action: 'close',
        closing_balance: sessionData.summary.closing
      });
      fetchSession();
    } catch (err) {
      alert("Failed to close register");
    } finally {
      setIsClosing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800">Connection Error</h3>
        <p className="text-gray-500 mb-6">{error}</p>
        <button onClick={fetchSession} className="px-6 py-2 bg-orange-500 text-white rounded-lg">Retry</button>
      </div>
    );
  }

  // State: No active session
  if (!sessionData || sessionData.status === 'closed') {
    return (
      <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto text-center animate-fade-in">
        <div className="w-24 h-24 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <Wallet size={48} />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">Register Closed</h2>
        <p className="text-gray-500 mb-8 font-medium">Open the cash register to start accepting transactions for the day.</p>
        
        <div className="w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <label className="block text-sm font-bold text-gray-700 mb-3 text-left">Opening Balance (₹)</label>
          <div className="relative mb-6">
            <IndianRupee className="absolute left-4 top-3 text-gray-400" size={20} />
            <input 
              type="number" 
              value={openingBalance}
              onChange={e => setOpeningBalance(e.target.value)}
              placeholder="0.00"
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-xl font-black bg-slate-50"
            />
          </div>
          <button 
            disabled={isOpening || !openingBalance}
            onClick={handleOpenRegister}
            className="w-full py-3.5 bg-orange-500 text-white font-bold rounded-xl hover:bg-orange-600 transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isOpening && <Loader2 className="animate-spin" size={20} />}
            Open Register
          </button>
        </div>
      </div>
    );
  }

  // State: Active Session
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto relative">
      
      <div className="flex justify-between items-end bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
             Cash Register
          </h1>
          <p className="text-gray-500 mt-2 font-medium flex items-center gap-2">
            <Clock size={16}/> Opened at {new Date(sessionData.opened_at).toLocaleTimeString()}
          </p>
        </div>
        <div>
          <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-sm font-bold border border-emerald-200 flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> STATUS: OPEN
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        
        {/* Summary Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100 bg-orange-50">
            <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-lg">
              <Wallet size={20} className="text-orange-500"/> Current Balance Summary
            </h3>
          </div>
          <div className="p-6 space-y-4 flex-1">
            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="font-bold text-gray-600 uppercase tracking-wider text-xs">Opening Cash</span>
              <span className="font-black text-gray-900 text-xl">₹{sessionData.summary?.opening?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-xl border border-emerald-100">
              <span className="font-bold text-emerald-700 uppercase tracking-wider text-xs flex items-center gap-1"><TrendingUp size={14}/> Cash Sales</span>
              <span className="font-black text-emerald-800 text-xl">+ ₹{sessionData.summary?.sales?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-rose-50 rounded-xl border border-rose-100">
              <span className="font-bold text-rose-700 uppercase tracking-wider text-xs flex items-center gap-1"><TrendingDown size={14}/> Refunds / Out</span>
              <span className="font-black text-rose-800 text-xl">- ₹{sessionData.summary?.refunds?.toLocaleString()}</span>
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-md text-white text-center">
              <span className="font-bold uppercase tracking-widest text-xs opacity-90 block mb-2">Expected Closing Balance</span>
              <span className="font-black text-5xl">₹{sessionData.summary?.closing?.toLocaleString()}</span>
            </div>
          </div>
          <div className="p-6 bg-slate-50 border-t border-gray-100">
            <button 
              disabled={isClosing}
              onClick={handleCloseRegister}
              className="w-full py-3.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isClosing && <Loader2 className="animate-spin" size={20} />}
              Close Register & Settle
            </button>
          </div>
        </div>

        {/* Movements Log */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100 bg-slate-50">
            <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-lg">
               Transaction Log
            </h3>
          </div>
          <div className="p-2 flex-1 overflow-y-auto">
            {sessionData.movements?.length === 0 ? (
              <div className="text-center py-12 text-gray-400 font-medium">No movements recorded yet.</div>
            ) : (
              <div className="space-y-1">
                {sessionData.movements?.map((move: any) => (
                  <div key={move.id} className="p-4 rounded-xl hover:bg-slate-50 transition-colors flex justify-between items-center group border border-transparent hover:border-gray-100">
                    <div>
                      <p className="font-bold text-gray-900 capitalize">{move.movement_type}</p>
                      <p className="text-xs text-gray-500 mt-1">{new Date(move.created_at).toLocaleTimeString()} {move.description ? `• ${move.description}` : ''}</p>
                    </div>
                    <div className="text-right">
                      <span className={`font-black text-lg ${parseFloat(move.amount) < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                         {parseFloat(move.amount) > 0 ? '+' : ''}₹{parseFloat(move.amount).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
