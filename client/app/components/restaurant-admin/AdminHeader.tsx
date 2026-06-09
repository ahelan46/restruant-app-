"use client";

import { Bell, Menu, Search, MapPin, ChevronDown, UtensilsCrossed } from "lucide-react";
import React from "react";
import { usePathname } from "next/navigation";

interface AdminHeaderProps {
  onMenuClick: () => void;
}

export default function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const pathname = usePathname();
  
  // Format the path into a readable title
  const title = pathname === "/restaurant-admin" 
    ? "Dashboard" 
    : pathname.split("/").pop()?.charAt(0).toUpperCase() + pathname.split("/").pop()?.slice(1)!;

  return (
    <header className="sticky top-0 z-30 w-full glass-light border-b border-white/40 h-20 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 text-gray-700 hover:text-blue-600 rounded-lg hover:bg-white/60 transition-colors"
        >
          <Menu className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
            <UtensilsCrossed className="text-white" size={20} />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-[var(--color-text-primary)] tracking-wide">Pinesphere Restaurant</h1>
            <p className="text-xs text-gray-500 font-medium tracking-wide uppercase">{title}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Branch Selector */}
        <div className="hidden lg:flex items-center gap-2 bg-white/70 border border-white/60 rounded-xl px-4 py-2 cursor-pointer hover:bg-white transition-colors shadow-sm">
          <MapPin size={16} className="text-blue-500" />
          <span className="text-sm font-medium text-gray-700">Chennai Branch</span>
          <ChevronDown size={14} className="text-gray-400 ml-2" />
        </div>

        <div className="hidden md:flex relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="text-gray-400 group-focus-within:text-blue-500 transition-colors h-4 w-4" strokeWidth={1.5} />
          </div>
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-48 xl:w-64 bg-white/70 border border-white/60 rounded-xl pl-10 pr-4 py-2.5 text-[var(--color-text-primary)] focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition-all text-sm placeholder-gray-400"
          />
        </div>

        <button className="relative p-2 text-[var(--color-text-secondary)] hover:text-blue-600 transition-colors">
          <Bell className="h-5 w-5" strokeWidth={1.5} />
          <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-gray-200 pl-6 cursor-pointer group">
          <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold hover:scale-105 transition-all shadow-md">
            WJ
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Watson Joyce</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
