"use client";

import React from "react";
import { 
  IndianRupee, Receipt, Wallet, Activity,
  Calendar, MapPin, Download, Printer, FileText, BarChart2,
  PieChart, ArrowUpRight, ArrowDownRight, Tag, Loader2
} from "lucide-react";
import { usePolling } from "../../../hooks/usePolling";

export default function SalesReportsPage() {
  const { data: salesData, loading } = usePolling<any>('/api/pos/reports/sales/', 30000);

  if (loading && !salesData) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  const kpis = salesData?.kpis || { total_sales: 0, total_orders: 0, average_order_value: 0, net_profit: 0 };
  const revenueTrend = salesData?.revenue_trend || [];
  const salesByOrderType = salesData?.sales_by_order_type || [];
  const topSellingItems = salesData?.top_selling_items || [];
  const dailySalesData = salesData?.daily_sales_data || [];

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
          <p className="text-3xl font-black text-gray-800">₹{kpis.total_sales.toLocaleString('en-IN')}</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><ArrowUpRight size={14}/> +15% vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><Receipt size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Orders</p>
          <p className="text-3xl font-black text-gray-800">{kpis.total_orders.toLocaleString('en-IN')}</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><ArrowUpRight size={14}/> +8% vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><Tag size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Average Order Value</p>
          <p className="text-3xl font-black text-gray-800">₹{kpis.average_order_value.toLocaleString('en-IN')}</p>
          <p className="text-xs font-bold text-red-500 mt-2 flex items-center gap-1"><ArrowDownRight size={14}/> -2% vs Last Month</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-5 shadow-sm border border-green-200 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10 text-green-700"><Activity size={80}/></div>
          <p className="text-xs font-bold text-green-700 uppercase tracking-wider mb-1">Net Profit</p>
          <p className="text-3xl font-black text-green-800">₹{kpis.net_profit.toLocaleString('en-IN')}</p>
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
            {revenueTrend.map((trend: any, index: number) => {
               const formatAmt = trend.amount >= 100000 ? `₹${(trend.amount/100000).toFixed(1)}L` : `₹${trend.amount}`;
               const bg = index === revenueTrend.length - 1 ? 'bg-blue-600 shadow-md hover:bg-blue-700' : 'bg-blue-300 hover:bg-blue-400';
               return (
                <div key={index} className="flex flex-col items-center gap-2 flex-1 group">
                  <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">{formatAmt}</span>
                  <div className={`w-full rounded-t-md transition-colors ${bg}`} style={{height: trend.height}}></div>
                  <span className="text-xs font-bold text-gray-500 mt-2">{trend.month}</span>
                </div>
               );
            })}
          </div>
        </div>

        {/* Sales By Order Type */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2"><PieChart className="text-purple-600" size={20}/> Sales By Order Type</h3>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-6">
            {salesByOrderType.map((typeObj: any, index: number) => {
              const bgColors = ['bg-indigo-500', 'bg-purple-500', 'bg-pink-500'];
              return (
                <div key={index}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-bold text-gray-700">{typeObj.type}</span>
                    <span className="text-sm font-black text-gray-800">{typeObj.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className={`${bgColors[index % bgColors.length]} h-3 rounded-full`} style={{width: `${typeObj.percentage}%`}}></div>
                  </div>
                </div>
              );
            })}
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
                {topSellingItems.map((item: any, index: number) => (
                  <tr key={index} className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">{item.item}</td>
                    <td className="p-4 text-right font-bold text-blue-600">{item.qty_sold}</td>
                    <td className="p-4 text-right font-bold text-green-700">₹{item.revenue.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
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
                {dailySalesData.map((day: any, index: number) => (
                  <tr key={index} className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">{day.date}</td>
                    <td className="p-4 text-right font-bold text-gray-600">{day.orders}</td>
                    <td className="p-4 text-right font-bold text-gray-900">₹{day.sales.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
