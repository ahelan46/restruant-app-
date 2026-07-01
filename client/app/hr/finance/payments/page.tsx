"use client";

import React, { useState, useEffect } from "react";
import { 
  CreditCard, Loader2, AlertCircle, Smartphone, Banknote
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function PaymentsDashboard() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await httpClient.get("/api/finance/payments/");
      setData(res.data);
    } catch (err: any) {
      console.error("Failed to fetch payments data", err);
      setError("Could not load payment summary");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800">Error Loading Data</h3>
        <p className="text-gray-500 mb-6">{error}</p>
        <button onClick={fetchPayments} className="px-6 py-2 bg-indigo-600 text-white rounded-lg">Retry</button>
      </div>
    );
  }

  const totalAmount = data?.distribution?.reduce((sum: number, m: any) => sum + m.amount, 0) || 0;
  const totalTxns = data?.distribution?.reduce((sum: number, m: any) => sum + m.txns, 0) || 0;

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      <div className="flex justify-between items-end bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
             Payment Methods
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Analyze how your customers are paying today.</p>
        </div>
        <div className="text-right">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Processed Today</p>
           <p className="text-3xl font-black text-indigo-600">₹{totalAmount.toLocaleString()}</p>
           <p className="text-sm font-bold text-gray-500">{totalTxns} Transactions</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Method Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-slate-50 flex justify-between items-center">
            <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-lg">
              <CreditCard size={20} className="text-indigo-500"/> Revenue by Payment Type
            </h3>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            
            {/* Progress Bar Chart */}
            <div className="flex h-6 rounded-full overflow-hidden mb-8 shadow-inner bg-slate-100">
              {data?.distribution?.map((m: any, i: number) => (
                <div 
                  key={i} 
                  className={`h-full ${m.color} transition-all duration-1000 ease-out`} 
                  style={{ width: `${(m.amount / (totalAmount || 1)) * 100}%` }}
                  title={`${m.method}: ₹${m.amount}`}
                ></div>
              ))}
            </div>

            {/* Legend & Details */}
            <div className="space-y-4 flex-1">
              {data?.distribution?.length === 0 ? (
                 <div className="text-center py-8 text-gray-400 font-medium">No transactions recorded yet.</div>
              ) : (
                data?.distribution?.map((method: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center p-4 rounded-xl border border-gray-100 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full ${method.color} flex items-center justify-center text-white shadow-sm`}>
                        {method.method === 'Cash' ? <Banknote size={20}/> : method.method === 'Upi' ? <Smartphone size={20}/> : <CreditCard size={20}/>}
                      </div>
                      <div>
                        <span className="text-lg font-bold text-gray-900 block">{method.method}</span>
                        <span className="text-xs font-bold text-gray-400 uppercase">{method.txns} Transactions</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-gray-900 text-xl">₹{method.amount.toLocaleString()}</div>
                      <div className="text-sm font-bold text-indigo-500">{((method.amount / (totalAmount || 1)) * 100).toFixed(1)}%</div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
          </div>
        </div>

        {/* UPI Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
           <div className="p-6 border-b border-gray-100 bg-blue-50 flex justify-between items-center">
            <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-lg">
              <Smartphone size={20} className="text-blue-600"/> UPI App Breakdown
            </h3>
          </div>
          <div className="p-6 flex-1">
            {data?.upiBreakdown?.length === 0 ? (
               <div className="text-center py-12 text-gray-400 font-medium border-2 border-dashed border-gray-100 rounded-xl">No UPI transactions yet.</div>
            ) : (
              <div className="space-y-3">
                {data?.upiBreakdown?.map((upi: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-gray-100 flex items-center justify-center font-bold text-blue-800 text-sm">
                         {upi.app.charAt(0)}
                       </div>
                       <span className="text-base font-bold text-gray-800">{upi.app}</span>
                    </div>
                    <span className="text-lg font-black text-blue-600">₹{upi.amount.toLocaleString()}</span>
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
