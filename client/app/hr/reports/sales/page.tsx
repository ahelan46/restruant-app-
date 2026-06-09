"use client";

import React from "react";
import { 
  IndianRupee, Receipt, Wallet, Activity,
  Calendar, MapPin, Download, Printer, FileText, BarChart2,
  PieChart, ArrowUpRight, ArrowDownRight, Tag
} from "lucide-react";

export default function SalesReportsPage() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Sales Reports</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Analyze restaurant revenue and sales performance.</p>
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
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Download size={16} className="text-blue-600" /> CSV
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date Range</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <select className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none bg-white font-bold text-gray-700 min-w-[160px]">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Custom Date</option>
            </select>
          </div>
        </div>
        
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Branch</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <select className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none bg-white font-bold text-gray-700 min-w-[160px]">
              <option>All Branches</option>
              <option>Main Branch</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Payment Method</label>
          <div className="relative">
            <Wallet className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <select className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none bg-white font-bold text-gray-700 min-w-[160px]">
              <option>All Methods</option>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>
          </div>
        </div>

        <div className="flex-1">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Order Type</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"/> Dine-In
            </label>
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"/> Takeaway
            </label>
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"/> Delivery
            </label>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><IndianRupee size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Sales</p>
          <p className="text-3xl font-black text-gray-800">₹12,50,000</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><ArrowUpRight size={14}/> +15% vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><Receipt size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Orders</p>
          <p className="text-3xl font-black text-gray-800">8,540</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><ArrowUpRight size={14}/> +8% vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><Tag size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Average Order Value</p>
          <p className="text-3xl font-black text-gray-800">₹146</p>
          <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1"><ArrowDownRight size={14}/> -2% vs Last Month</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-5 shadow-sm border border-green-200 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10 text-green-700"><Activity size={80}/></div>
          <p className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">Net Profit</p>
          <p className="text-3xl font-black text-green-800">₹4,25,000</p>
          <p className="text-xs font-bold text-green-700 mt-2 flex items-center gap-1"><ArrowUpRight size={14}/> +18% vs Last Month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Revenue Trend Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><BarChart2 className="text-blue-600" size={20}/> Revenue Trend</h3>
          </div>
          <div className="flex-1 flex items-end gap-6 h-48 pb-2 border-b border-gray-100 mt-4 px-2">
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">₹8L</span>
              <div className="w-full bg-blue-200 rounded-t-md hover:bg-blue-400 transition-colors" style={{height: '40%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Jan</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">₹9L</span>
              <div className="w-full bg-blue-300 rounded-t-md hover:bg-blue-400 transition-colors" style={{height: '45%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Feb</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">₹10L</span>
              <div className="w-full bg-blue-400 rounded-t-md hover:bg-blue-500 transition-colors" style={{height: '50%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Mar</span>
            </div>
            <div className="flex flex-col items-center gap-2 flex-1 group">
              <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">₹12L</span>
              <div className="w-full bg-blue-600 rounded-t-md shadow-md hover:bg-blue-700 transition-colors" style={{height: '60%'}}></div>
              <span className="text-xs font-bold text-gray-500 mt-2">Apr</span>
            </div>
          </div>
        </div>

        {/* Sales By Order Type */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><PieChart className="text-purple-600" size={20}/> Sales By Order Type</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-6">
            
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-gray-700">Dine-In</span>
                <span className="text-sm font-black text-gray-800">55%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-indigo-500 h-3 rounded-full" style={{width: '55%'}}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-gray-700">Takeaway</span>
                <span className="text-sm font-black text-gray-800">25%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-purple-500 h-3 rounded-full" style={{width: '25%'}}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-bold text-gray-700">Delivery</span>
                <span className="text-sm font-black text-gray-800">20%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="bg-pink-500 h-3 rounded-full" style={{width: '20%'}}></div>
              </div>
            </div>

          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Top Selling Items */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <h3 className="font-bold text-gray-800">Top Selling Items</h3>
          </div>
          <div className="p-0">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-bold">Item</th>
                  <th className="p-4 font-bold text-right">Qty Sold</th>
                  <th className="p-4 font-bold text-right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Chicken Biryani</td>
                  <td className="p-4 text-right font-bold text-blue-600">1200</td>
                  <td className="p-4 text-right font-bold text-green-700">₹2,64,000</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Dosa</td>
                  <td className="p-4 text-right font-bold text-blue-600">950</td>
                  <td className="p-4 text-right font-bold text-green-700">₹66,500</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Paneer Tikka</td>
                  <td className="p-4 text-right font-bold text-blue-600">620</td>
                  <td className="p-4 text-right font-bold text-green-700">₹1,24,000</td>
                </tr>
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">Cold Coffee</td>
                  <td className="p-4 text-right font-bold text-blue-600">450</td>
                  <td className="p-4 text-right font-bold text-green-700">₹45,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-800">Daily Sales Data</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
          </div>
          <div className="p-0 overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-bold">Date</th>
                  <th className="p-4 font-bold text-right">Orders</th>
                  <th className="p-4 font-bold text-right">Sales</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">05-Jun-2026</td>
                  <td className="p-4 text-right font-bold text-gray-600">320</td>
                  <td className="p-4 text-right font-bold text-gray-900">₹45,600</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">04-Jun-2026</td>
                  <td className="p-4 text-right font-bold text-gray-600">298</td>
                  <td className="p-4 text-right font-bold text-gray-900">₹42,300</td>
                </tr>
                <tr className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">03-Jun-2026</td>
                  <td className="p-4 text-right font-bold text-gray-600">315</td>
                  <td className="p-4 text-right font-bold text-gray-900">₹44,200</td>
                </tr>
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 font-bold text-gray-800">02-Jun-2026</td>
                  <td className="p-4 text-right font-bold text-gray-600">280</td>
                  <td className="p-4 text-right font-bold text-gray-900">₹39,500</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
