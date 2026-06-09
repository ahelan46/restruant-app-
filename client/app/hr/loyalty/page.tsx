"use client";

import React, { useState } from "react";
import { 
  Gift, Coins, ArrowRightLeft, Target, 
  Settings, Plus, Ticket, Trophy, PlusCircle, MinusCircle, Crown, Users, TrendingUp
} from "lucide-react";

// --- MOCK DATA ---
const mockRewards = [
  { id: 1, name: "Free Coffee", points: 50, status: "Active" },
  { id: 2, name: "Free Dessert", points: 100, status: "Active" },
  { id: 3, name: "₹100 Discount", points: 100, status: "Active" },
  { id: 4, name: "₹500 Discount", points: 500, status: "Active" },
];

const mockTransactions = [
  { id: "TX1", customer: "Ravi Kumar", type: "Earned", points: "+10", ref: "Order #1054", date: "02-Jun-2026" },
  { id: "TX2", customer: "Priya S", type: "Earned", points: "+5", ref: "Order #1048", date: "01-Jun-2026" },
  { id: "TX3", customer: "Ravi Kumar", type: "Redeemed", points: "-50", ref: "Free Coffee", date: "30-May-2026" },
  { id: "TX4", customer: "Amit Patel", type: "Redeemed", points: "-100", ref: "₹100 Discount", date: "29-May-2026" },
];

export default function LoyaltyPage() {
  const [activeTab, setActiveTab] = useState("rules");

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Loyalty Members</p>
            <p className="text-2xl font-bold text-gray-800">850</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Users size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Points Issued</p>
            <p className="text-2xl font-bold text-green-600">50,000</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><PlusCircle size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Points Redeemed</p>
            <p className="text-2xl font-bold text-orange-600">35,000</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><MinusCircle size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Active Rewards</p>
            <p className="text-2xl font-bold text-purple-600">10</p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Gift size={24}/></div>
        </div>
      </div>

      {/* Header & Tabs */}
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Loyalty & Rewards</h1>
          <p className="text-sm text-gray-500 mt-1">Configure earn/burn rules and track customer reward redemptions.</p>
        </div>
        
        <div className="flex bg-white rounded-lg p-1 border border-gray-200 w-fit">
          <button 
            onClick={() => setActiveTab("rules")}
            className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'rules' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
          >
            Loyalty Rules & Settings
          </button>
          <button 
            onClick={() => setActiveTab("rewards")}
            className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'rewards' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
          >
            Reward Catalog
          </button>
          <button 
            onClick={() => setActiveTab("transactions")}
            className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'transactions' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
          >
            Recent Transactions
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden p-6">
        
        {/* TAB 1: RULES */}
        {activeTab === 'rules' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Earn & Burn config */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                  <Coins size={20} className="text-blue-500"/> Earning Rules
                </h3>
                <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-700 mb-1">Every amount spent:</p>
                    <div className="relative w-32">
                      <span className="absolute left-3 top-2.5 text-gray-500 text-sm font-bold">₹</span>
                      <input type="number" defaultValue="100" className="w-full pl-8 pr-4 py-2 border border-blue-200 rounded-lg font-bold text-blue-800 outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>
                  <div className="px-4 text-blue-400 font-bold text-xl">=</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-700 mb-1">Earns Points:</p>
                    <input type="number" defaultValue="1" className="w-32 px-4 py-2 border border-blue-200 rounded-lg font-bold text-blue-800 outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-2 mb-4">
                  <Ticket size={20} className="text-orange-500"/> Redemption Value (Burn Rule)
                </h3>
                <div className="bg-orange-50/50 p-5 rounded-xl border border-orange-100 flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-700 mb-1">Points Redeemed:</p>
                    <input type="number" defaultValue="100" className="w-32 px-4 py-2 border border-orange-200 rounded-lg font-bold text-orange-800 outline-none focus:ring-2 focus:ring-orange-500" />
                  </div>
                  <div className="px-4 text-orange-400 font-bold text-xl">=</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-700 mb-1">Discount Value:</p>
                    <div className="relative w-32">
                      <span className="absolute left-3 top-2.5 text-gray-500 text-sm font-bold">₹</span>
                      <input type="number" defaultValue="100" className="w-full pl-8 pr-4 py-2 border border-orange-200 rounded-lg font-bold text-orange-800 outline-none focus:ring-2 focus:ring-orange-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <button className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-xl font-bold w-full transition-colors flex items-center justify-center gap-2">
                  <Settings size={18}/> Save Rule Configuration
                </button>
              </div>
            </div>

            {/* Customer Segmentation View */}
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
                <Target size={20} className="text-purple-500"/> Customer Segmentation
              </h3>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500"><Users size={18}/></div>
                    <div>
                      <p className="font-bold text-gray-800">New Customer</p>
                      <p className="text-xs text-gray-500">1-2 Orders</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-800">120</span>
                </div>
                
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600"><TrendingUp size={18}/></div>
                    <div>
                      <p className="font-bold text-gray-800">Regular Customer</p>
                      <p className="text-xs text-gray-500">3-10 Orders</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-800">350</span>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600"><Trophy size={18}/></div>
                    <div>
                      <p className="font-bold text-gray-800">Loyal Customer</p>
                      <p className="text-xs text-gray-500">11-25 Orders</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-gray-800">300</span>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl shadow-sm border border-purple-100 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600"><Crown size={18}/></div>
                    <div>
                      <p className="font-bold text-purple-900">VIP Customer</p>
                      <p className="text-xs text-purple-600">25+ Orders or ₹25k+ Spend</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-purple-800">80</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: REWARDS */}
        {activeTab === 'rewards' && (
          <div>
            <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <Gift size={20} className="text-blue-500"/> Reward Catalog
              </h3>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors">
                <Plus size={18} /> Add Reward
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockRewards.map(reward => (
                <div key={reward.id} className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:border-blue-300 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                      <Gift size={24}/>
                    </div>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold uppercase">{reward.status}</span>
                  </div>
                  <h4 className="font-bold text-gray-800 text-lg">{reward.name}</h4>
                  <p className="text-blue-600 font-bold mt-1">{reward.points} Points Required</p>
                  <div className="mt-4 flex gap-2">
                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-100">Edit</button>
                    <button className="flex-1 bg-white border border-red-200 text-red-600 py-1.5 rounded-lg text-sm font-medium hover:bg-red-50">Disable</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: TRANSACTIONS */}
        {activeTab === 'transactions' && (
          <div>
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 border-b border-gray-100 pb-4">
              <ArrowRightLeft size={20} className="text-blue-500"/> Loyalty History
            </h3>
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-200 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Type</th>
                  <th className="p-4 font-semibold">Points</th>
                  <th className="p-4 font-semibold">Reference</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map(tx => (
                  <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 text-sm text-gray-500">{tx.date}</td>
                    <td className="p-4 font-bold text-gray-800">{tx.customer}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${tx.type === 'Earned' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`p-4 font-bold text-lg ${tx.type === 'Earned' ? 'text-green-600' : 'text-orange-600'}`}>
                      {tx.points}
                    </td>
                    <td className="p-4 text-gray-600 font-medium">{tx.ref}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}
