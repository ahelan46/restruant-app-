"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authService } from '@/app/lib/authService';
import { 
  Home, Clock, CalendarDays, UserCircle,
  LogOut, Briefcase
} from "lucide-react";

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navigation = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: Home,
      href: "/employee"
    },
    {
      id: "attendance",
      name: "Attendance",
      icon: Clock,
      href: "/employee/attendance"
    },
    {
      id: "leave",
      name: "Leave Management",
      icon: CalendarDays,
      href: "/employee/leave"
    },
    {
      id: "profile",
      name: "Profile",
      icon: UserCircle,
      href: "/employee/profile"
    }
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white flex flex-col z-10 border-r border-gray-200 hidden md:flex shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            <Briefcase size={16} />
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Staff <span className="text-indigo-600">Portal</span></h1>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar-light space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-bold text-sm ${isActive
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
              >
                <Icon size={18} className={isActive ? "text-indigo-600" : "text-gray-400"} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile Snippet */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold shadow-inner border border-indigo-200">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-800 truncate">Arjun</p>
              <p className="text-xs font-semibold text-gray-500 truncate">EMP001</p>
            </div>
          </div>
          <button 
            onClick={() => authService.logout()} 
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all shadow-sm"
          >
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-gray-50/50">
        <div className="md:p-8 p-4">
          {children}
        </div>
      </main>

    </div>
  );
}
