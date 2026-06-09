"use client";

import React from "react";
import { 
  Users, UserPlus, Star, Heart, TrendingUp,
  Printer, FileText, Download, Gift, ArrowRightLeft, MessageSquare, Award
} from "lucide-react";

export default function CustomerReportsPage() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customer Reports</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Analyze customer behavior, loyalty, and retention metrics.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Printer size={16} /> Print
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <FileText size={16} className="text-red-500" /> PDF
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Download size={16} className="text-green-600" /> Excel
          </button>
        </div>
      </div>

      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><Users size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Customers</p>
          <p className="text-3xl font-black text-blue-700">1,250</p>
          <p className="text-xs font-bold text-gray-500 mt-2">Overall Database</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-green-600"><UserPlus size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">New Customers</p>
          <p className="text-3xl font-black text-green-600 flex items-center gap-2">120</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12}/> +8% this month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-indigo-600"><ArrowRightLeft size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Repeat Customers</p>
          <p className="text-3xl font-black text-indigo-600">650</p>
          <p className="text-xs font-bold text-indigo-500 mt-2">52% Retention Rate</p>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-5 shadow-sm border border-yellow-200 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10 text-yellow-600"><Star size={80}/></div>
          <p className="text-xs font-bold text-yellow-700 uppercase tracking-wider mb-1">Average Rating</p>
          <p className="text-3xl font-black text-yellow-600">4.5★</p>
          <p className="text-xs font-bold text-yellow-700 mt-2 flex items-center gap-1"><TrendingUp size={12}/> Consistently high</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Customer Growth Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><TrendingUp className="text-blue-600" size={20}/> Customer Growth</h3>
          </div>
          <div className="flex-1 flex items-end gap-6 h-48 pb-2 border-b border-gray-100 mt-4 px-2">
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">800</span>
              <div className="w-full bg-blue-200 rounded-t-md hover:bg-blue-400 transition-colors" style={{height: '60%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Jan</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">920</span>
              <div className="w-full bg-blue-300 rounded-t-md hover:bg-blue-400 transition-colors" style={{height: '70%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Feb</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">1050</span>
              <div className="w-full bg-blue-400 rounded-t-md hover:bg-blue-500 transition-colors" style={{height: '82%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Mar</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">1250</span>
              <div className="w-full bg-blue-600 rounded-t-md shadow-md hover:bg-blue-700 transition-colors" style={{height: '100%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Apr</span>
            </div>
          </div>
        </div>

        {/* Customer Segmentation & Feedback */}
        <div className="space-y-6">
          {/* Customer Segmentation */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><Users className="text-purple-600" size={20}/> Customer Segmentation</h3>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-5">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700 flex items-center gap-2"><Award size={14} className="text-yellow-500"/> VIP Customers</span>
                  <span className="text-sm font-black text-gray-800">45</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{width: '15%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700 flex items-center gap-2"><Heart size={14} className="text-red-500"/> Regular Customers</span>
                  <span className="text-sm font-black text-gray-800">650</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{width: '65%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700 flex items-center gap-2"><UserPlus size={14} className="text-green-500"/> New Customers</span>
                  <span className="text-sm font-black text-gray-800">120</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '20%'}}></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Most Ordered Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-4"><Heart className="text-pink-500" size={20}/> Most Ordered Items</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-pink-50 border border-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">Chicken Biryani</span>
              <span className="bg-pink-50 border border-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">Dosa</span>
              <span className="bg-pink-50 border border-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">Coffee</span>
              <span className="bg-pink-50 border border-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">Fried Rice</span>
              <span className="bg-pink-50 border border-pink-100 text-pink-700 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">Ice Cream</span>
            </div>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Customers Report */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <TrendingUp size={18} className="text-green-600"/>
            <h3 className="font-bold text-gray-800">Top Customers</h3>
          </div>
          <div className="p-0">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-bold">Customer</th>
                  <th className="p-4 font-bold text-right">Total Spend</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-50 hover:bg-green-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">RK</div>
                    Ravi Kumar
                  </td>
                  <td className="p-4 text-right font-bold text-green-700">₹18,500</td>
                </tr>
                <tr className="hover:bg-green-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">PS</div>
                    Priya S
                  </td>
                  <td className="p-4 text-right font-bold text-green-700">₹14,200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Loyalty Report */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <Gift size={18} className="text-purple-600"/>
            <h3 className="font-bold text-gray-800">Loyalty Report</h3>
          </div>
          <div className="p-0">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-bold">Metric</th>
                  <th className="p-4 font-bold text-right">Value</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-50 hover:bg-purple-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Active Members</td>
                  <td className="p-4 text-right font-bold text-purple-600">850</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-purple-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Points Issued</td>
                  <td className="p-4 text-right font-bold text-green-600">50,000 pts</td>
                </tr>
                <tr className="hover:bg-purple-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Points Redeemed</td>
                  <td className="p-4 text-right font-bold text-orange-600">35,000 pts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Feedback */}
        <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <MessageSquare size={18} className="text-yellow-600"/>
            <h3 className="font-bold text-gray-800">Customer Feedback</h3>
          </div>
          <div className="p-5 flex flex-col justify-center h-[calc(100%-53px)]">
            <div className="space-y-3 w-full">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-yellow-500 w-16">5 ★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '65%'}}></div>
                </div>
                <span className="text-xs font-bold text-gray-600 w-8 text-right">65%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-yellow-500 w-16">4 ★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '20%'}}></div>
                </div>
                <span className="text-xs font-bold text-gray-600 w-8 text-right">20%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-yellow-500 w-16">3 ★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '10%'}}></div>
                </div>
                <span className="text-xs font-bold text-gray-600 w-8 text-right">10%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-yellow-500 w-16">2 ★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '3%'}}></div>
                </div>
                <span className="text-xs font-bold text-gray-600 w-8 text-right">3%</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-yellow-500 w-16">1 ★</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2">
                  <div className="bg-yellow-400 h-2 rounded-full" style={{width: '2%'}}></div>
                </div>
                <span className="text-xs font-bold text-gray-600 w-8 text-right">2%</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
