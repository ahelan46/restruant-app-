"use client";

import React, { useState, useEffect } from "react";
import { 
  CalendarDays, Umbrella, Pill, Wallet, 
  Send, Clock, CheckCircle2, XCircle
} from "lucide-react";

export default function EmployeeLeaveManagementPage() {
  const [leaveRequests, setLeaveRequests] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    type: "Casual Leave",
    startDate: "",
    endDate: "",
    reason: ""
  });

  // Load requests from localStorage on mount
  useEffect(() => {
    const savedRequests = localStorage.getItem("mock_leave_requests");
    if (savedRequests) {
      setLeaveRequests(JSON.parse(savedRequests));
    } else {
      // Default mock data if empty
      const initial = [
        { id: 1, employee: "Arjun Kumar", type: "Casual Leave", startDate: "2026-06-15", endDate: "2026-06-16", reason: "Personal work", status: "Pending Approval" },
        { id: 2, employee: "Arjun Kumar", type: "Sick Leave", startDate: "2026-05-20", endDate: "2026-05-21", reason: "Fever", status: "Approved" },
      ];
      localStorage.setItem("mock_leave_requests", JSON.stringify(initial));
      setLeaveRequests(initial);
    }

    // Set up an interval to poll for new requests/status updates
    const interval = setInterval(() => {
      const current = localStorage.getItem("mock_leave_requests");
      if (current) {
        setLeaveRequests(JSON.parse(current));
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.startDate || !formData.endDate || !formData.reason) return;

    const newRequest = {
      id: Date.now(),
      employee: "Arjun Kumar",
      type: formData.type,
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      status: "Pending Approval"
    };

    const updatedRequests = [newRequest, ...leaveRequests];
    setLeaveRequests(updatedRequests);
    localStorage.setItem("mock_leave_requests", JSON.stringify(updatedRequests));

    // Reset form
    setFormData({
      type: "Casual Leave",
      startDate: "",
      endDate: "",
      reason: ""
    });
    
    alert("Leave request submitted successfully!");
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Leave Management</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Apply for leaves and track your balances.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Apply Leave */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Send size={20} className="text-indigo-600"/> Apply Leave
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Leave Type</label>
                <select 
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-gray-50 font-bold text-gray-700"
                >
                  <option value="Casual Leave">Casual Leave</option>
                  <option value="Sick Leave">Sick Leave</option>
                  <option value="Earned Leave">Earned Leave</option>
                  <option value="Unpaid Leave">Unpaid Leave</option>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">From Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-gray-50 font-bold text-gray-700" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">To Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-gray-50 font-bold text-gray-700" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Reason</label>
                <textarea 
                  required
                  value={formData.reason}
                  onChange={e => setFormData({...formData, reason: e.target.value})}
                  placeholder="Briefly explain your reason for leave..." 
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm bg-gray-50 h-24 resize-none font-medium text-gray-700"
                ></textarea>
              </div>
              
              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl transition shadow-md shadow-indigo-600/20 mt-2">
                Submit Request
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Balances & History */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Leave Balances Grid */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Leave Balance</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Umbrella size={24}/>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-0.5">Casual Leave</p>
                  <p className="text-2xl font-black text-blue-700">8 <span className="text-sm font-bold text-blue-400">Left</span></p>
                </div>
              </div>
              
              <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <Pill size={24}/>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-orange-500 uppercase tracking-wider mb-0.5">Sick Leave</p>
                  <p className="text-2xl font-black text-orange-700">5 <span className="text-sm font-bold text-orange-400">Left</span></p>
                </div>
              </div>
              
              <div className="bg-green-50/50 p-4 rounded-xl border border-green-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                  <Wallet size={24}/>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-green-500 uppercase tracking-wider mb-0.5">Earned Leave</p>
                  <p className="text-2xl font-black text-green-700">12 <span className="text-sm font-bold text-green-400">Left</span></p>
                </div>
              </div>
            </div>
          </div>

          {/* Leave Requests Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><CalendarDays size={18} className="text-indigo-600"/> Leave Requests</h3>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Date Range</th>
                    <th className="p-4 font-bold">Type</th>
                    <th className="p-4 font-bold">Manager Approval Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leaveRequests.length === 0 && (
                    <tr>
                      <td colSpan={3} className="p-4 text-center text-sm text-gray-500">No leave requests found.</td>
                    </tr>
                  )}
                  {leaveRequests.map((req) => (
                    <tr key={req.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{req.startDate} to {req.endDate}</td>
                      <td className="p-4 font-bold text-gray-600">{req.type}</td>
                      <td className="p-4">
                        {req.status === 'Pending Approval' && (
                          <span className="flex items-center gap-1.5 text-xs font-bold text-orange-600 bg-orange-100 px-2.5 py-1 rounded-md w-max">
                            <Clock size={14} /> Pending Approval
                          </span>
                        )}
                        {req.status === 'Approved' && (
                          <span className="flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-100 px-2.5 py-1 rounded-md w-max">
                            <CheckCircle2 size={14} /> Approved
                          </span>
                        )}
                        {req.status === 'Rejected' && (
                          <span className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-100 px-2.5 py-1 rounded-md w-max">
                            <XCircle size={14} /> Rejected
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
