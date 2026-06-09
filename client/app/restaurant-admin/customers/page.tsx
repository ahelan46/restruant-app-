"use client";

import React, { useState } from "react";
import {
  Users, Star, Gift, MessageSquare, TrendingUp,
  UserCheck, AlertTriangle, Phone, Mail, Clock,
  ChevronRight, X, Heart, Search, CheckCircle2,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

// --- MOCK DATA ---
const mockCustomers = [
  { id: "CUST001", name: "Ravi Kumar", mobile: "9876543210", email: "ravi@gmail.com", orders: 25, totalSpend: 18500, points: 250, lastVisit: "02-Jun-2026", type: "VIP Customer" },
  { id: "CUST002", name: "Priya S", mobile: "9876543211", email: "priya@yahoo.com", orders: 18, totalSpend: 14200, points: 180, lastVisit: "30-May-2026", type: "Loyal Customer" },
  { id: "CUST003", name: "John Doe", mobile: "9876543212", email: "john@doe.com", orders: 2, totalSpend: 1500, points: 15, lastVisit: "01-Jun-2026", type: "New Customer" },
  { id: "CUST004", name: "Sarah Smith", mobile: "9876543213", email: "sarah@gmail.com", orders: 8, totalSpend: 5600, points: 56, lastVisit: "28-May-2026", type: "Regular Customer" },
  { id: "CUST005", name: "Amit Patel", mobile: "9876543214", email: "amit.p@gmail.com", orders: 32, totalSpend: 28000, points: 280, lastVisit: "03-Jun-2026", type: "VIP Customer" },
];

const mockReviews = [
  { id: 1, customer: "Ravi Kumar", rating: 5, comment: "Food was excellent. Service was fast.", date: "03-Jun-2026" },
  { id: 2, customer: "Priya S", rating: 2, comment: "Order was delayed.", date: "02-Jun-2026" },
  { id: 3, customer: "John Doe", rating: 4, comment: "Good ambiance but crowded.", date: "01-Jun-2026" },
];

const mockComplaints = [
  { id: 1, issue: "Food Delay", status: "Open" },
  { id: 2, issue: "Wrong Order", status: "Resolved" },
  { id: 3, issue: "Billing Issue", status: "In Progress" },
];

export default function CustomersDashboard() {
  const [customers] = useState(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'VIP Customer': return <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit"><Star size={12} /> VIP</span>;
      case 'Loyal Customer': return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">Loyal</span>;
      case 'Regular Customer': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Regular</span>;
      case 'New Customer': return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">New</span>;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Resolved': return <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-semibold">Resolved</span>;
      case 'Open': return <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-semibold">Open</span>;
      case 'In Progress': return <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-semibold">In Progress</span>;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">

      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Customers & Loyalty</h1>
          <p className="text-gray-500 mt-1 font-medium">Customer retention and service-quality dashboard.</p>
        </div>
        <div className="flex gap-4">
          <Link href="/restaurant-admin/customers/list" className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-bold text-sm transition-all shadow-sm">
            View All Customers
          </Link>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Users size={100} /></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Total Customers</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-gray-800">1,250</p>
            <span className="text-sm font-bold text-green-500 flex items-center">↑ 120 this month</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Star size={100} /></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">VIP Customers</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-purple-600">45</p>
            <span className="text-sm font-bold text-gray-400">Top 3%</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><Gift size={100} /></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Loyalty Members</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-blue-600">850</p>
            <span className="text-sm font-bold text-gray-400">68% of total</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity"><MessageSquare size={100} /></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Average Rating</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-yellow-500">4.5★</p>
            <span className="text-sm font-bold text-gray-400">125 reviews</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">

        {/* Left Column (Directory & Insights) */}
        <div className={`lg:col-span-2 space-y-6 transition-all duration-300 ${selectedCustomer ? 'lg:col-span-1' : ''}`}>

          {/* Customer Directory List */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Users size={18} className="text-blue-600" /> Customer Directory
              </h3>
              <div className="relative">
                <Search className="absolute left-3 top-2 text-gray-400" size={14} />
                <input type="text" placeholder="Search..." className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-blue-500" />
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-3 font-semibold">Name</th>
                    <th className="p-3 font-semibold hidden md:table-cell">Contact</th>
                    <th className="p-3 font-semibold">Orders / Spend</th>
                    <th className="p-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map(customer => (
                    <tr
                      key={customer.id}
                      onClick={() => setSelectedCustomer(customer)}
                      className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedCustomer?.id === customer.id ? 'bg-blue-50' : ''}`}
                    >
                      <td className="p-3">
                        <div className="font-bold text-gray-800 text-sm">{customer.name}</div>
                        <div className="mt-1">{getTypeBadge(customer.type)}</div>
                      </td>
                      <td className="p-3 hidden md:table-cell">
                        <div className="text-xs text-gray-600">{customer.mobile}</div>
                        <div className="text-xs text-gray-400">{customer.email}</div>
                      </td>
                      <td className="p-3">
                        <div className="text-sm font-semibold text-gray-700">{customer.orders} orders</div>
                        <div className="text-xs font-bold text-green-600">₹{customer.totalSpend.toLocaleString()}</div>
                      </td>
                      <td className="p-3 text-right">
                        <button className="text-blue-600 font-medium text-xs flex items-center gap-1 ml-auto hover:underline">
                          View <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Feedback & Reviews Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Reviews List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-yellow-50/50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <Star size={18} className="text-yellow-500" /> Recent Reviews
                </h3>
              </div>
              <div className="p-4 space-y-4">
                {mockReviews.map((review, idx) => (
                  <div key={idx} className="border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-sm font-bold text-gray-800">{review.customer}</span>
                      <span className="flex text-yellow-400 text-xs">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 italic">"{review.comment}"</p>
                    <div className="flex gap-2 mt-2">
                      <button className="text-xs font-bold text-blue-600 hover:underline">Reply</button>
                      {review.rating <= 3 && <button className="text-xs font-bold text-orange-600 hover:underline">Escalate</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Complaint Tracker */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-red-50/50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <AlertTriangle size={18} className="text-red-500" /> Open Complaints
                </h3>
              </div>
              <div className="p-4 space-y-3">
                {mockComplaints.map(comp => (
                  <div key={comp.id} className="flex justify-between items-center p-3 rounded-lg border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="flex items-center gap-2">
                      {comp.status === 'Open' ? <AlertCircle size={16} className="text-red-500" /> :
                        comp.status === 'Resolved' ? <CheckCircle2 size={16} className="text-green-500" /> :
                          <Clock size={16} className="text-orange-500" />}
                      <span className="text-sm font-bold text-gray-700">{comp.issue}</span>
                    </div>
                    {getStatusBadge(comp.status)}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Loyalty & Insights or Profile Drawer space) */}
        {!selectedCustomer && (
          <div className="space-y-6 animate-fade-in">

            {/* Loyalty Program Summary */}
            <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl shadow-md p-6 text-white overflow-hidden relative">
              <div className="absolute -right-4 -bottom-4 opacity-20">
                <Gift size={120} />
              </div>
              <div className="relative z-10">
                <h3 className="font-bold text-blue-200 flex items-center gap-2 mb-4 uppercase tracking-wider text-xs">
                  Loyalty Program Performance
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-xs text-blue-300 font-semibold mb-1">Points Issued</p>
                    <p className="text-2xl font-black">50,000</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-300 font-semibold mb-1">Points Redeemed</p>
                    <p className="text-2xl font-black">35,000</p>
                  </div>
                </div>

                <div className="bg-black/20 rounded-xl p-4 backdrop-blur-sm border border-white/10">
                  <h4 className="text-xs font-bold text-blue-200 uppercase mb-2">Rules</h4>
                  <div className="flex justify-between items-center text-sm border-b border-white/10 pb-2 mb-2">
                    <span>Earn</span>
                    <span className="font-bold text-green-400">₹100 = 1 Point</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Redeem</span>
                    <span className="font-bold text-orange-400">100 Points = ₹100 Off</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Customers Widget */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-purple-50/50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider flex items-center gap-2">
                  <UserCheck size={16} className="text-purple-600" /> Top Spenders
                </h3>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold text-xs shadow-sm">1</div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">Amit Patel</p>
                      <p className="text-xs text-gray-500">32 Orders</p>
                    </div>
                  </div>
                  <span className="font-bold text-green-600">₹28,000</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-bold text-xs shadow-sm">2</div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">Ravi Kumar</p>
                      <p className="text-xs text-gray-500">25 Orders</p>
                    </div>
                  </div>
                  <span className="font-bold text-green-600">₹18,500</span>
                </div>
              </div>
            </div>

            {/* Common Complaints */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Common Complaints</h3>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                <span className="bg-red-50 text-red-700 border border-red-100 px-3 py-1.5 rounded-lg text-xs font-bold">Food Delay</span>
                <span className="bg-orange-50 text-orange-700 border border-orange-100 px-3 py-1.5 rounded-lg text-xs font-bold">Wrong Order</span>
                <span className="bg-yellow-50 text-yellow-700 border border-yellow-100 px-3 py-1.5 rounded-lg text-xs font-bold">Slow Service</span>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Embedded Customer Profile Drawer - Shown on the right when a row is clicked */}
      {selectedCustomer && (
        <div className="fixed top-24 right-6 bottom-6 w-[400px] lg:w-[450px] bg-white rounded-2xl shadow-2xl border border-gray-100 animate-slide-in-right z-30 flex flex-col">
          {/* Profile Header */}
          <div className="p-6 border-b border-gray-100 bg-gray-50 rounded-t-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-500 to-purple-500 opacity-10"></div>

            <div className="flex justify-between items-start relative z-10">
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-2xl font-bold shadow-sm">
                  {selectedCustomer.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{selectedCustomer.name}</h3>
                  <div className="mt-1">{getTypeBadge(selectedCustomer.type)}</div>
                </div>
              </div>
              <button onClick={() => setSelectedCustomer(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors bg-white shadow-sm border border-gray-100">
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 flex gap-6 text-sm text-gray-600 relative z-10">
              <div className="flex items-center gap-2 font-medium"><Phone size={16} className="text-gray-400" /> {selectedCustomer.mobile}</div>
              <div className="flex items-center gap-2 font-medium"><Clock size={16} className="text-gray-400" /> Joined: 15-Jan-2026</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 bg-white space-y-8 custom-scrollbar">

            {/* Stats */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Statistics</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                  <p className="text-2xl font-black text-gray-800">{selectedCustomer.orders}</p>
                  <p className="text-[11px] font-bold text-gray-500 uppercase mt-1">Total Orders</p>
                </div>
                <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-center">
                  <p className="text-2xl font-black text-green-700">₹{selectedCustomer.totalSpend.toLocaleString()}</p>
                  <p className="text-[11px] font-bold text-green-600 uppercase mt-1">Total Spend</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
                  <p className="text-2xl font-black text-blue-700">₹{Math.floor(selectedCustomer.totalSpend / (selectedCustomer.orders || 1))}</p>
                  <p className="text-[11px] font-bold text-blue-600 uppercase mt-1">Average Bill</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
                  <p className="text-2xl font-black text-purple-700">{selectedCustomer.lastVisit}</p>
                  <p className="text-[11px] font-bold text-purple-600 uppercase mt-1">Last Visit</p>
                </div>
              </div>
            </div>

            {/* Favorite Items */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-2"><Heart size={14} className="text-red-400" /> Favorite Items</h4>
              <div className="flex flex-wrap gap-2">
                <span className="bg-red-50 text-red-700 border border-red-100 px-3 py-1.5 rounded-lg text-sm font-semibold">Chicken Biryani</span>
                <span className="bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold">Masala Dosa</span>
                <span className="bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold">Cold Coffee</span>
              </div>
            </div>

            {/* Recent Orders */}
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-2"><Clock size={14} /> Recent Orders</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div>
                    <p className="font-bold text-gray-800">Order #1001</p>
                    <p className="text-xs text-gray-500 mt-0.5">02-Jun-2026</p>
                  </div>
                  <span className="font-bold text-green-700">₹650</span>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div>
                    <p className="font-bold text-gray-800">Order #0995</p>
                    <p className="text-xs text-gray-500 mt-0.5">30-May-2026</p>
                  </div>
                  <span className="font-bold text-green-700">₹420</span>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div>
                    <p className="font-bold text-gray-800">Order #0988</p>
                    <p className="text-xs text-gray-500 mt-0.5">25-May-2026</p>
                  </div>
                  <span className="font-bold text-green-700">₹780</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
              View Full Profile
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">
              Send Offer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
