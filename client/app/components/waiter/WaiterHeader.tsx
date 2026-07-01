"use client";

import React, { useState, useEffect } from "react";
import { FiBell, FiMenu } from "react-icons/fi";
import { Clock } from "lucide-react";
import { usePathname } from "next/navigation";

interface WaiterHeaderProps {
 onMenuClick: () => void;
}

export default function WaiterHeader({ onMenuClick }: WaiterHeaderProps) {
 const pathname = usePathname();
 const [time, setTime] = useState<string>("");

 useEffect(() => {
   const updateTime = () => {
     setTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
   };
   updateTime();
   const timer = setInterval(updateTime, 1000);
   return () => clearInterval(timer);
 }, []);
 
 let title = "Dashboard";
 if (pathname.includes("/waiter/table/")) {
 title = `Table ${pathname.split("/").pop()}`;
 } else if (pathname === "/waiter/orders") {
 title = "Active Tickets";
 } else if (pathname === "/waiter/account") {
 title = "My Profile";
 } else if (pathname === "/waiter") {
 title = "Floor Plan";
 }

  return (
    <header className="sticky top-0 z-30 w-full bg-slate-900 border-b border-slate-800 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-gray-400 hover:text-amber-500 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <FiMenu size={24} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-white tracking-wide">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-6">
        
        {/* Real-time Clock */}
        <div className="hidden sm:flex items-center gap-2 text-gray-400 font-medium">
          <Clock size={16} />
          <span className="text-sm">{time}</span>
        </div>

        {/* Sync Indicator */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-gray-500 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          SYNCED
        </div>

        <button className="relative p-2 text-gray-400 hover:text-amber-500 transition-colors">
          <FiBell size={22} />
          <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
        </button>

        <div className="flex items-center gap-3 border-l border-slate-800 pl-6 cursor-pointer group">
          <div className="h-9 w-9 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 font-bold transition-all group-hover:bg-amber-500 group-hover:text-slate-900">
            JW
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-white transition-colors">John Waiter</p>
            <p className="text-xs text-amber-500 font-semibold">Active Shift</p>
          </div>
        </div>
      </div>
    </header>
  );
}
