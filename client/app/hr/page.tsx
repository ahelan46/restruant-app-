"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  IndianRupee, Receipt, Users, AlertTriangle, 
  ChefHat, ClipboardList, Package, FileText, CheckCircle2, TrendingUp, UserCheck, Loader2
} from "lucide-react";
import { httpClient } from "../lib/authService";

export default function HRDashboard() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await httpClient.get("/api/hr/dashboard/");
        setData(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  // Use dynamic data or fallback to zeros
  const metrics = data || {};
  const tableStatus = metrics.table_status || {};
  const orderStatus = metrics.order_status || {};
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Manager Dashboard</h1>
          <p className="text-gray-500 mt-1 font-medium">Welcome back. Here's what's happening at your restaurant today.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/hr/orders" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            ➕ New Order
          </Link>
          <Link href="/hr/tables" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            🍽 Manage Tables
          </Link>
          <Link href="/hr/kds" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            📋 View Kitchen
          </Link>
          <Link href="/hr/inventory/stock" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            📦 Inventory
          </Link>
          <Link href="/hr/employees" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            👨‍💼 Employees
          </Link>
          <Link href="/hr/reports/sales" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            📊 Reports
          </Link>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Today's Sales</p>
          <p className="text-2xl font-black text-gray-800">₹{metrics.sales_today?.toLocaleString() || "0"}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Orders Today</p>
          <p className="text-2xl font-black text-blue-600">{metrics.orders_today || 0}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Active Tables</p>
          <p className="text-2xl font-black text-indigo-600">{metrics.active_tables || 0}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Customers Today</p>
          <p className="text-2xl font-black text-green-600">{metrics.customers_today || 0}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Staff Present</p>
          <p className="text-2xl font-black text-purple-600">{metrics.present_today || 0}</p>
        </div>
        <div className="bg-red-50 rounded-2xl p-5 shadow-sm border border-red-100 hover:shadow-md transition-shadow">
          <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">Low Stock Items</p>
          <p className="text-2xl font-black text-red-600">{metrics.low_stock_items || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI Insights & Task Center Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* AI Insights Panel */}
            <div className="bg-gradient-to-br from-indigo-900 to-blue-900 rounded-2xl shadow-md p-6 text-white overflow-hidden relative">
              <div className="absolute -right-10 -top-10 opacity-10">
                <TrendingUp size={150}/>
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-blue-200 flex items-center gap-2 mb-4 uppercase tracking-wider text-xs">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span> AI Insights
                </h3>
                {metrics.orders_today > 0 ? (
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-green-400 mt-0.5 shrink-0"/>
                      <p className="text-sm font-medium leading-relaxed">Today's sales increased <strong className="text-white">12%</strong> compared to last Tuesday.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <TrendingUp size={18} className="text-yellow-400 mt-0.5 shrink-0"/>
                      <p className="text-sm font-medium leading-relaxed"><strong>Chicken Biryani</strong> is the top-selling item, driving 25% of revenue.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <AlertTriangle size={18} className="text-red-400 mt-0.5 shrink-0"/>
                      <p className="text-sm font-medium leading-relaxed"><strong>Rice stock</strong> will reach reorder level in 3 days based on current consumption.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <IndianRupee size={18} className="text-green-400 mt-0.5 shrink-0"/>
                      <p className="text-sm font-medium leading-relaxed">Average order value increased from <strong className="text-white">₹420</strong> to <strong className="text-white">₹470</strong>.</p>
                    </li>
                  </ul>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full py-8 opacity-70">
                    <p className="text-sm font-medium text-center">No insights available yet.</p>
                    <p className="text-xs text-center mt-2 text-blue-200">Start processing orders to generate insights.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Task Center */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <ClipboardList size={18} className="text-orange-500"/> Task Center
                </h3>
                <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-md">{metrics.orders_today > 0 ? "3 Pending" : "0 Pending"}</span>
              </div>
              <div className="p-4 flex-1 space-y-3">
                {metrics.orders_today > 0 ? (
                  <>
                    <label className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                      <input type="checkbox" className="mt-1 w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">Check stock delivery</p>
                        <p className="text-xs text-gray-500">From Fresh Chicken Ltd</p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                      <input type="checkbox" className="mt-1 w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">Approve leave request</p>
                        <p className="text-xs text-gray-500">Arjun (Waiter) - May 15</p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 border border-gray-100 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                      <input type="checkbox" className="mt-1 w-4 h-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500" />
                      <div>
                        <p className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">Verify cash closing</p>
                        <p className="text-xs text-gray-500">End of shift for Main Register</p>
                      </div>
                    </label>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full py-8 text-gray-400 text-sm">
                    No pending tasks.
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Sales Analytics Chart (Mock) & Top Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp size={18} className="text-blue-600"/> Sales Analytics
              </h3>
              <select className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-600 outline-none">
                <option>Today Sales</option>
                <option>This Week Sales</option>
                <option>This Month Sales</option>
              </select>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Fake Chart area */}
              <div className="flex flex-col">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Revenue Trend</h4>
                {metrics.orders_today > 0 ? (
                  <>
                    <div className="flex-1 flex items-end justify-between gap-2 h-40 pb-2 border-b border-gray-200 relative">
                      <div className="w-1/6 bg-blue-200 rounded-t-md" style={{height: '40%'}}></div>
                      <div className="w-1/6 bg-blue-300 rounded-t-md" style={{height: '60%'}}></div>
                      <div className="w-1/6 bg-blue-400 rounded-t-md" style={{height: '35%'}}></div>
                      <div className="w-1/6 bg-blue-500 rounded-t-md" style={{height: '80%'}}></div>
                      <div className="w-1/6 bg-blue-600 rounded-t-md shadow-md" style={{height: '100%'}}></div>
                      <div className="w-1/6 bg-blue-200 rounded-t-md" style={{height: '20%'}}></div>
                    </div>
                    <div className="flex justify-between mt-2 text-[10px] font-bold text-gray-400 uppercase">
                      <span>9AM</span>
                      <span>12PM</span>
                      <span>3PM</span>
                      <span>6PM</span>
                      <span>9PM</span>
                      <span>11PM</span>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-sm text-gray-400 h-40 border-b border-gray-200">
                    No sales data to display
                  </div>
                )}
              </div>

              {/* Top Items */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider">Top Selling Items</h4>
                <div className="space-y-4">
                  {metrics.orders_today > 0 ? (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">1. Chicken Biryani</span>
                        <span className="text-sm font-bold text-blue-600">120 Qty</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">2. Masala Dosa</span>
                        <span className="text-sm font-bold text-blue-600">95 Qty</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">3. Fried Rice</span>
                        <span className="text-sm font-bold text-blue-600">82 Qty</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">4. Coffee</span>
                        <span className="text-sm font-bold text-blue-600">60 Qty</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">5. Ice Cream</span>
                        <span className="text-sm font-bold text-blue-600">45 Qty</span>
                      </div>
                    </>
                  ) : (
                    <div className="text-sm text-gray-400 py-4 text-center">
                      No items sold yet today.
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column - Status Cards */}
        <div className="space-y-6">
          
          {/* Live Restaurant Status */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-indigo-50/50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Live Restaurant Status</h3>
            </div>
            <div className="p-4 grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-xl border border-gray-100 bg-gray-50">
                <p className="text-2xl font-black text-green-600 mb-1">{tableStatus.available || 0}</p>
                <p className="text-xs font-bold text-gray-500">Available</p>
              </div>
              <div className="text-center p-3 rounded-xl border border-gray-100 bg-gray-50">
                <p className="text-2xl font-black text-red-500 mb-1">{tableStatus.occupied || 0}</p>
                <p className="text-xs font-bold text-gray-500">Occupied</p>
              </div>
              <div className="text-center p-3 rounded-xl border border-gray-100 bg-gray-50">
                <p className="text-2xl font-black text-yellow-500 mb-1">{tableStatus.reserved || 0}</p>
                <p className="text-xs font-bold text-gray-500">Reserved</p>
              </div>
              <div className="text-center p-3 rounded-xl border border-gray-100 bg-gray-50">
                <p className="text-2xl font-black text-gray-500 mb-1">{tableStatus.cleaning || 0}</p>
                <p className="text-xs font-bold text-gray-500">Cleaning</p>
              </div>
            </div>
          </div>

          {/* Order Status Widget */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-orange-50/50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Order Status</h3>
              <Link href="/hr/orders" className="text-xs font-bold text-orange-600 hover:underline flex items-center">Open Orders &rarr;</Link>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> New Orders</span>
                <span className="font-bold text-gray-800">{orderStatus.new || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Preparing</span>
                <span className="font-bold text-gray-800">{orderStatus.preparing || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Ready</span>
                <span className="font-bold text-gray-800">{orderStatus.ready || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Served</span>
                <span className="font-bold text-gray-800">{orderStatus.served || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500"></span> Cancelled</span>
                <span className="font-bold text-gray-800">{orderStatus.cancelled || 0}</span>
              </div>
            </div>
          </div>

          {/* Employee Overview */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-purple-50/50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Employee Overview</h3>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Total Employees</span>
                <span className="font-bold text-indigo-600">{metrics.total_employees || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Present</span>
                <span className="font-bold text-green-600">{metrics.present_today || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Absent</span>
                <span className="font-bold text-red-500">{metrics.absent_today || 0}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Late Arrivals</span>
                <span className="font-bold text-orange-500">{metrics.late_today || 0}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button className="py-2 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold border border-purple-100 hover:bg-purple-100 transition-colors">Approve Leave</button>
                <button className="py-2 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold border border-purple-100 hover:bg-purple-100 transition-colors">Assign Shift</button>
                <button className="py-2 col-span-2 bg-gray-800 text-white rounded-lg text-xs font-bold hover:bg-gray-900 transition-colors">View Full Attendance</button>
              </div>
            </div>
          </div>

          {/* Inventory Alerts */}
          <div className="bg-white rounded-2xl shadow-sm border border-red-100 overflow-hidden">
            <div className="p-4 border-b border-red-100 bg-red-50 flex justify-between items-center">
              <h3 className="font-bold text-red-800 text-sm uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle size={16}/> Inventory Alerts
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-red-600 bg-red-50/50 p-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-red-500"></span> Rice Low Stock
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-red-600 bg-red-50/50 p-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-red-500"></span> Chicken Low Stock
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-orange-600 bg-orange-50/50 p-2 rounded-lg">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span> Tomato Expiring Tomorrow
              </div>
              <Link href="/hr/inventory/stock" className="block text-center w-full py-2.5 mt-2 border border-red-200 text-red-600 rounded-lg text-xs font-bold hover:bg-red-50 transition-colors">
                View Inventory
              </Link>
            </div>
          </div>

          {/* Customer Insights */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-green-50/50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider flex items-center gap-2">
                <UserCheck size={16} className="text-green-600"/> Customer Insights
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">New Customers</span>
                <span className="font-bold text-blue-600">25</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Repeat Customers</span>
                <span className="font-bold text-green-600">85</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-gray-50">
                <span className="font-semibold text-gray-600">Loyalty Members</span>
                <span className="font-bold text-purple-600">15</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

