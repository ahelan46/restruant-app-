"use client";

import React from "react";
import { 
  Package, AlertTriangle, Trash2, ShoppingCart, 
  Download, Printer, FileText, BarChart2, Calendar, ShieldCheck, TrendingUp
} from "lucide-react";

export default function InventoryReportsPage() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Inventory Reports</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Track stock usage, wastage, and purchasing efficiency.</p>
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

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-indigo-600"><Package size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Inventory Value</p>
          <p className="text-3xl font-black text-indigo-700">₹2,50,000</p>
          <p className="text-xs font-bold text-gray-500 mt-2">Optimal Stock Levels</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-red-600"><AlertTriangle size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Low Stock Items</p>
          <p className="text-3xl font-black text-red-600">12</p>
          <p className="text-xs font-bold text-red-500 mt-2">Requires Immediate Action</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-orange-600"><Trash2 size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Wastage Cost</p>
          <p className="text-3xl font-black text-orange-600">₹8,500</p>
          <p className="text-xs font-bold text-gray-500 mt-2">-5% vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-green-600"><ShoppingCart size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Purchase Cost</p>
          <p className="text-3xl font-black text-green-700">₹1,80,000</p>
          <p className="text-xs font-bold text-green-600 mt-2">This Month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Health Score & Charts Column */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Health Score */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl shadow-sm border border-green-200 p-6 flex flex-col items-center justify-center text-center">
            <ShieldCheck size={48} className="text-green-600 mb-3" />
            <h3 className="font-bold text-green-800 text-lg mb-1">Inventory Health Score</h3>
            <p className="text-5xl font-black text-green-700 my-2">92%</p>
            <p className="text-sm font-bold text-green-800 uppercase tracking-wider">Excellent</p>
            <p className="text-xs font-semibold text-green-600 mt-3 bg-white/50 px-3 py-1.5 rounded-full">Only 2 critical items need replenishment.</p>
          </div>

          {/* Inventory Consumption Chart */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-6"><Package className="text-blue-600" size={18}/> Consumption Breakdown</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700">Rice</span>
                  <span className="text-sm font-black text-gray-800">35%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-amber-500 h-2.5 rounded-full" style={{width: '35%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700">Chicken</span>
                  <span className="text-sm font-black text-gray-800">25%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-red-500 h-2.5 rounded-full" style={{width: '25%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700">Oil</span>
                  <span className="text-sm font-black text-gray-800">20%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-yellow-500 h-2.5 rounded-full" style={{width: '20%'}}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold text-gray-700">Others</span>
                  <span className="text-sm font-black text-gray-800">20%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-gray-400 h-2.5 rounded-full" style={{width: '20%'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Purchase Trend */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-6"><TrendingUp className="text-green-600" size={18}/> Monthly Purchase Trend</h3>
            <div className="flex items-end gap-3 h-32 pb-2 border-b border-gray-100">
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <span className="text-xs font-bold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">₹1.2L</span>
                <div className="w-full bg-green-200 rounded-t-md hover:bg-green-400 transition-colors" style={{height: '60%'}}></div>
                <span className="text-xs font-bold text-gray-500">Jan</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <span className="text-xs font-bold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">₹1.5L</span>
                <div className="w-full bg-green-300 rounded-t-md hover:bg-green-400 transition-colors" style={{height: '75%'}}></div>
                <span className="text-xs font-bold text-gray-500">Feb</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <span className="text-xs font-bold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">₹1.8L</span>
                <div className="w-full bg-green-400 rounded-t-md hover:bg-green-500 transition-colors" style={{height: '90%'}}></div>
                <span className="text-xs font-bold text-gray-500">Mar</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1 group">
                <span className="text-xs font-bold text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">₹2.0L</span>
                <div className="w-full bg-green-600 rounded-t-md shadow-sm hover:bg-green-700 transition-colors" style={{height: '100%'}}></div>
                <span className="text-xs font-bold text-gray-500">Apr</span>
              </div>
            </div>
          </div>

        </div>

        {/* Data Tables Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Stock Consumption */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><BarChart2 size={18} className="text-indigo-600"/> Stock Consumption Report</h3>
              <select className="text-xs font-bold border border-gray-200 rounded-lg px-2 py-1 outline-none text-gray-600">
                <option>This Month</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Item</th>
                    <th className="p-4 font-bold text-right">Used Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-50 hover:bg-indigo-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">Rice</td>
                    <td className="p-4 text-right font-bold text-indigo-700">250 Kg</td>
                  </tr>
                  <tr className="border-b border-gray-50 hover:bg-indigo-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">Chicken</td>
                    <td className="p-4 text-right font-bold text-indigo-700">180 Kg</td>
                  </tr>
                  <tr className="hover:bg-indigo-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">Oil</td>
                    <td className="p-4 text-right font-bold text-indigo-700">120 Ltr</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Wastage Report */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><Trash2 size={18} className="text-orange-500"/> Wastage Report</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Item</th>
                    <th className="p-4 font-bold text-right">Quantity Wasted</th>
                    <th className="p-4 font-bold text-right">Loss Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-50 hover:bg-orange-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">Rice</td>
                    <td className="p-4 text-right font-bold text-gray-600">10 Kg</td>
                    <td className="p-4 text-right font-bold text-red-600">₹600</td>
                  </tr>
                  <tr className="hover:bg-orange-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">Milk</td>
                    <td className="p-4 text-right font-bold text-gray-600">15 Ltr</td>
                    <td className="p-4 text-right font-bold text-red-600">₹900</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Purchase Analysis */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><ShoppingCart size={18} className="text-green-600"/> Purchase Analysis</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Vendor Name</th>
                    <th className="p-4 font-bold text-right">Total Purchases</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-50 hover:bg-green-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">ABC</div> 
                      ABC Foods
                    </td>
                    <td className="p-4 text-right font-bold text-green-700">₹80,000</td>
                  </tr>
                  <tr className="hover:bg-green-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">FC</div> 
                      Fresh Chicken
                    </td>
                    <td className="p-4 text-right font-bold text-green-700">₹60,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
