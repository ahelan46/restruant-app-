"use client";

import React, { useState } from "react";
import { 
  Search, Plus, X, Users, Star, UserPlus, Heart, 
  Calendar, Phone, Mail, MapPin, Gift, Clock, ChevronRight
} from "lucide-react";

// --- MOCK DATA ---
const mockCustomers = [
  { id: "CUST001", name: "Ravi Kumar", mobile: "9876543210", email: "ravi@gmail.com", orders: 25, totalSpend: 18500, points: 185, lastVisit: "02-Jun-2026", type: "VIP Customer" },
  { id: "CUST002", name: "Priya S", mobile: "9876543211", email: "priya@yahoo.com", orders: 12, totalSpend: 8200, points: 82, lastVisit: "30-May-2026", type: "Loyal Customer" },
  { id: "CUST003", name: "John Doe", mobile: "9876543212", email: "john@doe.com", orders: 2, totalSpend: 1500, points: 15, lastVisit: "01-Jun-2026", type: "New Customer" },
  { id: "CUST004", name: "Sarah Smith", mobile: "9876543213", email: "sarah@gmail.com", orders: 8, totalSpend: 5600, points: 56, lastVisit: "28-May-2026", type: "Regular Customer" },
  { id: "CUST005", name: "Amit Patel", mobile: "9876543214", email: "amit.p@gmail.com", orders: 32, totalSpend: 28000, points: 280, lastVisit: "03-Jun-2026", type: "VIP Customer" },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(mockCustomers);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: "", mobile: "", email: "", dob: "", anniversary: "", address: ""
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newCust = {
      id: "CUST00" + (customers.length + 1),
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      orders: 0,
      totalSpend: 0,
      points: 0,
      lastVisit: "N/A",
      type: "New Customer"
    };
    setCustomers([newCust, ...customers]);
    setIsDrawerOpen(false);
  };

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'VIP Customer': return <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit"><Star size={12}/> VIP</span>;
      case 'Loyal Customer': return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">Loyal</span>;
      case 'Regular Customer': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Regular</span>;
      case 'New Customer': return <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">New</span>;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Total Customers</p>
            <p className="text-2xl font-bold text-gray-800">1,250</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Users size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">New This Month</p>
            <p className="text-2xl font-bold text-green-600">120</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><UserPlus size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Repeat Customers</p>
            <p className="text-2xl font-bold text-orange-600">650</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">VIP Customers</p>
            <p className="text-2xl font-bold text-purple-600">45</p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Star size={24}/></div>
        </div>
      </div>

      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
          <p className="text-sm text-gray-500 mt-1">Manage customer profiles and track their order history.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Search by name or mobile..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm" />
          </div>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> Add Customer
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main Customers List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedCustomer ? 'mr-[500px]' : ''}`}>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Customer Name</th>
                  <th className="p-4 font-semibold">Contact</th>
                  <th className="p-4 font-semibold">Orders</th>
                  <th className="p-4 font-semibold">Total Spend</th>
                  <th className="p-4 font-semibold">Loyalty Points</th>
                  <th className="p-4 font-semibold">Segment</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map(customer => (
                  <tr 
                    key={customer.id} 
                    onClick={() => setSelectedCustomer(customer)}
                    className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedCustomer?.id === customer.id ? 'bg-blue-50/80' : ''}`}
                  >
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{customer.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">Last Visit: {customer.lastVisit}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm font-semibold text-gray-700">{customer.mobile}</div>
                    </td>
                    <td className="p-4 text-gray-700 font-semibold">{customer.orders}</td>
                    <td className="p-4 font-bold text-green-700">₹{customer.totalSpend.toLocaleString()}</td>
                    <td className="p-4 font-bold text-blue-600">{customer.points}</td>
                    <td className="p-4">{getTypeBadge(customer.type)}</td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 font-medium text-sm flex items-center gap-1 ml-auto">
                        View <ChevronRight size={16}/>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Customer Drawer */}
        {isDrawerOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
            <div className="w-[500px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
              
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-bold text-gray-800">Add New Customer</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 bg-blue-50 border-b border-blue-100">
                <p className="text-sm text-blue-800 font-medium flex items-center gap-2">
                  <Heart size={16} className="text-blue-500"/>
                  Customers are usually created automatically during billing, but you can add them manually here.
                </p>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="customerForm" onSubmit={handleSave} className="space-y-6">
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Customer Name</label>
                    <input type="text" placeholder="e.g. Ravi Kumar" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input required type="text" placeholder="Phone" value={formData.mobile} onChange={(e) => setFormData({...formData, mobile: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Date of Birth</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="date" value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-600" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Anniversary</label>
                      <div className="relative">
                        <Gift className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="date" value={formData.anniversary} onChange={(e) => setFormData({...formData, anniversary: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-600" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                      <textarea rows={3} placeholder="Full address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" form="customerForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                  Save Customer
                </button>
              </div>
              
            </div>
          </div>
        )}

        {/* Customer Profile Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[500px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedCustomer && !isDrawerOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedCustomer && (
            <>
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
                  <button onClick={() => setSelectedCustomer(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="mt-6 flex gap-6 text-sm text-gray-600 relative z-10">
                  <div className="flex items-center gap-2 font-medium"><Phone size={16} className="text-gray-400"/> {selectedCustomer.mobile}</div>
                  <div className="flex items-center gap-2 font-medium"><Mail size={16} className="text-gray-400"/> {selectedCustomer.email}</div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 bg-white space-y-8">
                
                {/* Stats */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Lifetime Statistics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 mb-1">Total Orders</p>
                      <p className="text-2xl font-bold text-gray-800">{selectedCustomer.orders}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                      <p className="text-xs font-semibold text-green-700 mb-1">Total Spending</p>
                      <p className="text-2xl font-bold text-green-800">₹{selectedCustomer.totalSpend.toLocaleString()}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 mb-1">Average Bill</p>
                      <p className="text-lg font-bold text-gray-700">₹{Math.floor(selectedCustomer.totalSpend / (selectedCustomer.orders || 1))}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <p className="text-xs font-semibold text-blue-700 mb-1">Loyalty Points</p>
                      <p className="text-lg font-bold text-blue-800">{selectedCustomer.points} pts</p>
                    </div>
                  </div>
                </div>

                {/* Favorite Items */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-2"><Heart size={14} className="text-red-400"/> Favorite Items</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-red-50 text-red-700 border border-red-100 px-3 py-1.5 rounded-lg text-sm font-semibold">Chicken Biryani</span>
                    <span className="bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold">Masala Dosa</span>
                    <span className="bg-gray-50 text-gray-700 border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-semibold">Cold Coffee</span>
                  </div>
                </div>

                {/* Recent Orders */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2 flex items-center gap-2"><Clock size={14}/> Recent Orders</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div>
                        <p className="font-bold text-gray-800">ORD1054</p>
                        <p className="text-xs text-gray-500 mt-0.5">02-Jun-2026</p>
                      </div>
                      <span className="font-bold text-green-700">₹650</span>
                    </div>
                    <div className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                      <div>
                        <p className="font-bold text-gray-800">ORD1045</p>
                        <p className="text-xs text-gray-500 mt-0.5">30-May-2026</p>
                      </div>
                      <span className="font-bold text-green-700">₹420</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm">
                  Add Points
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-colors shadow-sm">
                  Send Offer
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
