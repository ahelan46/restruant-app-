"use client";

import React from "react";
import { UserCircle2, Hash, Phone, Building2, Briefcase, Mail } from "lucide-react";

export default function EmployeeProfilePage() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">View and manage your personal employee information.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto w-full">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
          
          {/* Cover Photo / Header */}
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-500 relative">
            <div className="absolute -bottom-12 left-8 border-4 border-white rounded-full bg-indigo-100 w-24 h-24 flex items-center justify-center text-indigo-600 shadow-md">
              <UserCircle2 size={48} />
            </div>
          </div>

          <div className="pt-16 pb-8 px-8">
            <h2 className="text-2xl font-black text-gray-800 mb-1">Arjun Kumar</h2>
            <p className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full w-max mb-6">EMP001</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                  <Hash size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Employee ID</p>
                  <p className="font-bold text-gray-800">EMP001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Mobile Number</p>
                  <p className="font-bold text-gray-800">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address</p>
                  <p className="font-bold text-gray-800">arjun.kumar@restaurant.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                  <Building2 size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Department</p>
                  <p className="font-bold text-gray-800">Service</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500 shrink-0">
                  <Briefcase size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Designation</p>
                  <p className="font-bold text-gray-800">Waiter</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
