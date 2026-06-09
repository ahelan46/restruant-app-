"use client";

import React from "react";
import { User, Briefcase, Hash, Clock, CheckCircle2 } from "lucide-react";

export default function EmployeeDashboardOverview() {
  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-2xl p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-2">
            Welcome, Arjun <span className="text-4xl animate-bounce">👋</span>
          </h1>
          <p className="text-indigo-100 font-medium">Have a great day at work!</p>
        </div>
        <div className="absolute right-0 top-0 opacity-10 transform scale-150 -translate-y-10 translate-x-10">
          <User size={200} />
        </div>
      </div>

      {/* Employee Details Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
        
        {/* Basic Info */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
            <Hash size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Employee ID</p>
            <p className="text-xl font-bold text-gray-800">EMP001</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
            <Briefcase size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Role</p>
            <p className="text-xl font-bold text-gray-800">Waiter</p>
            <p className="text-sm font-medium text-gray-500 mt-1">Service Department</p>
          </div>
        </div>

        {/* Status & Shift */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Today's Status</p>
            <p className="text-xl font-bold text-green-600">Present</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-start gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center text-orange-600 shrink-0">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Current Shift</p>
            <p className="text-xl font-bold text-gray-800">Morning Shift</p>
            <p className="text-sm font-medium text-gray-500 mt-1">09:00 AM - 05:00 PM</p>
          </div>
        </div>

      </div>
    </div>
  );
}
