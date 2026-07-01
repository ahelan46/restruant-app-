"use client";

import React, { useState } from "react";
import { 
  Search, 
  UserPlus, 
  Gift, 
  History, 
  Star,
  UserCircle2,
  ChevronRight,
  Filter
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: fetchedCustomers, loading } = usePolling<any[]>('/api/customers/', 60000);

  const customers = fetchedCustomers?.map(c => ({
    id: `C${c.id}`,
    name: `${c.first_name} ${c.last_name}`.trim() || 'Unknown',
    phone: c.mobile,
    loyalty: c.loyalty_points || 0,
    visits: c.visits || 0,
    lastVisit: "Unknown",
    tier: c.tier || "Bronze"
  })) || [];

  const getTierColor = (tier: string) => {
    switch(tier) {
      case "Platinum": return "text-purple-400 bg-purple-500/10 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.15)]";
      case "Gold": return "text-amber-400 bg-amber-500/10 border-amber-500/20 shadow-[0_0_10px_rgba(251,191,36,0.15)]";
      case "Silver": return "text-slate-300 bg-slate-500/10 border-slate-500/20 shadow-[0_0_10px_rgba(148,163,184,0.15)]";
      default: return "text-orange-400 bg-orange-500/10 border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.15)]"; // Bronze
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-5">
            <div className="p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-inner">
              <UserCircle2 className="h-8 w-8 text-blue-400" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Customers</h2>
              <p className="text-blue-400/80 font-medium mt-2 text-lg">Manage loyalty programs and customer lookup.</p>
            </div>
          </div>
          
          <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-slate-950 px-6 py-3 rounded-2xl font-black shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:-translate-y-0.5 transition-all">
            <UserPlus className="h-5 w-5" /> New Customer
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side: Search and List */}
        <div className="lg:w-2/3 flex flex-col space-y-6">
          {/* Search Box */}
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-6 border border-white/5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[30px]"></div>
            <h3 className="text-lg font-black text-white mb-5 relative z-10">Quick Lookup</h3>
            <div className="flex gap-4 relative z-10">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Name or Phone Number..." 
                  className="w-full bg-slate-950/50 border border-white/10 text-white rounded-2xl py-3.5 pl-14 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all shadow-inner placeholder:text-slate-500 font-medium"
                />
              </div>
              <button className="flex items-center justify-center p-3.5 bg-white/5 border border-white/10 rounded-2xl text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-colors shadow-sm">
                <Filter className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Customer List */}
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden flex-1 relative">
            <div className="overflow-x-auto relative z-10 custom-scrollbar-light">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-950/80 text-slate-400 text-xs tracking-widest uppercase border-b border-white/10">
                    <th className="font-bold py-5 px-6">Customer Details</th>
                    <th className="font-bold py-5 px-6">Tier</th>
                    <th className="font-bold py-5 px-6">Loyalty Points</th>
                    <th className="font-bold py-5 px-6">Last Visit</th>
                    <th className="font-bold py-5 px-6 text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer, idx) => (
                    <tr key={idx} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors group cursor-pointer">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                            <UserCircle2 className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-200 text-base">{customer.name}</p>
                            <p className="text-sm text-slate-400 font-medium mt-0.5 tracking-wider">{customer.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border ${getTierColor(customer.tier)}`}>
                          {customer.tier}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 font-black text-white text-lg drop-shadow-md">
                          <Star className="h-5 w-5 text-amber-400 fill-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]" /> {customer.loyalty}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-400 font-bold uppercase tracking-wider">
                        {customer.lastVisit}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button className="text-slate-400 hover:text-white p-2.5 rounded-xl hover:bg-white/10 transition-colors border border-transparent hover:border-white/20">
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {loading && <div className="py-10 text-center"><p className="text-slate-400 font-medium animate-pulse">Loading customers...</p></div>}
              {!loading && customers.length === 0 && (
                <div className="py-16 text-center">
                  <UserCircle2 className="h-12 w-12 text-slate-600 mx-auto mb-4 opacity-50" />
                  <p className="text-slate-500 font-bold tracking-wide">No customers found</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Selected Customer Actions */}
        <div className="lg:w-1/3">
          <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] sticky top-32 overflow-hidden">
            <div className="p-8 border-b border-white/10 bg-gradient-to-br from-blue-900/40 to-slate-900 relative">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent"></div>
              
              <div className="w-24 h-24 rounded-full bg-slate-950/80 text-blue-400 flex items-center justify-center mx-auto mb-5 border-4 border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.2)] relative z-10">
                <UserCircle2 className="h-12 w-12" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-black text-white text-center relative z-10">Amit Patel</h3>
              <p className="text-sm text-blue-300 font-bold tracking-widest text-center mt-2 relative z-10">+91 98765 43212</p>
              
              <div className="flex justify-center gap-6 mt-8 relative z-10 bg-slate-950/40 p-4 rounded-2xl border border-white/5">
                <div className="text-center flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-black mb-2">Points</p>
                  <p className="text-2xl font-black text-white flex items-center justify-center gap-1.5 drop-shadow-md"><Star className="h-5 w-5 text-amber-400 fill-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]" /> 850</p>
                </div>
                <div className="w-px bg-white/10"></div>
                <div className="text-center flex-1">
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-black mb-2">Visits</p>
                  <p className="text-2xl font-black text-white drop-shadow-md">24</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 space-y-4 relative z-10">
              <button className="w-full flex items-center justify-between p-5 rounded-2xl border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 transition-colors group shadow-inner">
                <div className="flex items-center gap-4 font-black">
                  <Gift className="h-6 w-6" /> Apply Loyalty Points
                </div>
                <ChevronRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="w-full flex items-center justify-between p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors group">
                <div className="flex items-center gap-4 font-bold">
                  <History className="h-6 w-6 text-slate-400 group-hover:text-white transition-colors" /> View Order History
                </div>
                <ChevronRight className="h-6 w-6 text-slate-500 group-hover:translate-x-1 group-hover:text-white transition-all" />
              </button>
              
              <div className="mt-8 pt-6 border-t border-white/10 border-dashed">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2"><History className="h-4 w-4"/> Recent Orders</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-slate-950/30 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                    <div>
                      <p className="font-bold text-white">Order #1015</p>
                      <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Today, 1:30 PM</p>
                    </div>
                    <span className="font-black text-emerald-400 text-lg drop-shadow-sm">₹850</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/30 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                    <div>
                      <p className="font-bold text-white">Order #982</p>
                      <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-wider">Aug 24, 8:15 PM</p>
                    </div>
                    <span className="font-black text-emerald-400 text-lg drop-shadow-sm">₹1,240</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
