"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function LeaveManagement() {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = () => {
    // Simulate fetching from backend by reading localStorage
    const savedRequests = localStorage.getItem("mock_leave_requests");
    if (savedRequests) {
      setLeaves(JSON.parse(savedRequests));
    } else {
      // Create some default mock data if empty (same as employee side)
      const initial = [
        { id: 1, employee: "Arjun Kumar", type: "Casual Leave", startDate: "2026-06-15", endDate: "2026-06-16", reason: "Personal work", status: "Pending Approval" },
        { id: 2, employee: "Arjun Kumar", type: "Sick Leave", startDate: "2026-05-20", endDate: "2026-05-21", reason: "Fever", status: "Approved" },
      ];
      localStorage.setItem("mock_leave_requests", JSON.stringify(initial));
      setLeaves(initial);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaves();
    
    // Set up an interval to poll for new requests (simulating real-time updates)
    const interval = setInterval(() => {
      fetchLeaves();
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  const handleAction = (id: number, action: 'approve' | 'reject') => {
    const savedRequests = localStorage.getItem("mock_leave_requests");
    if (savedRequests) {
      let requests = JSON.parse(savedRequests);
      requests = requests.map((req: any) => {
        if (req.id === id) {
          return { ...req, status: action === 'approve' ? 'Approved' : 'Rejected' };
        }
        return req;
      });
      localStorage.setItem("mock_leave_requests", JSON.stringify(requests));
      setLeaves(requests); // refresh UI instantly
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-3xl font-semibold text-gray-900">Leave Approvals</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Dates</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Reason</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading && <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-500">Loading...</td></tr>}
            {!loading && leaves.length === 0 && <tr><td colSpan={6} className="px-6 py-4 text-center text-gray-500">No leave requests found.</td></tr>}
            {leaves.map((leave: any) => (
              <tr key={leave.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-bold text-gray-900">{leave.employee}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-md bg-blue-100 text-blue-800">
                    {leave.type}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-600">
                  {leave.startDate} to {leave.endDate}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                  {leave.reason}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-bold rounded-md ${
                    leave.status === 'Approved' ? 'bg-green-100 text-green-800' : 
                    leave.status === 'Rejected' ? 'bg-red-100 text-red-800' : 
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {leave.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold">
                  {leave.status === 'Pending Approval' ? (
                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleAction(leave.id, 'approve')} 
                        className="text-white bg-green-500 hover:bg-green-600 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => handleAction(leave.id, 'reject')} 
                        className="text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-gray-400">Processed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
