"use client";

import { Bell, Menu } from "lucide-react";
import React from "react";

import { usePathname } from "next/navigation";

interface CashierHeaderProps {
 onMenuClick: () => void;
}

export default function CashierHeader({ onMenuClick }: CashierHeaderProps) {
 const pathname = usePathname();
 
 let title = "Cashier Dashboard";
 if (pathname === "/cashier/account") {
 title = "My Account";
 } else if (pathname === "/cashier") {
 title = "Pending Bills";
 }

  return (
    <header className="sticky top-0 z-30 w-full bg-slate-900/40 backdrop-blur-xl border-b border-white/5 h-24 flex items-center justify-between px-8 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2.5 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-all active:scale-95"
        >
          <Menu className="h-5 w-5" strokeWidth={2} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2.5 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-all active:scale-95 group">
          <Bell className="h-5 w-5" strokeWidth={2} />
          <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-rose-500 rounded-full border-2 border-slate-900 shadow-[0_0_8px_rgba(244,63,94,0.8)]"></span>
        </button>

        <div className="flex items-center gap-4 pl-6 border-l border-white/10 cursor-pointer group">
          <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 p-0.5 shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-shadow">
            <div className="w-full h-full bg-slate-900 rounded-full flex items-center justify-center text-white font-bold tracking-wider">
              JC
            </div>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">Jane Cashier</p>
            <p className="text-xs font-medium text-emerald-400/80 uppercase tracking-widest">Register 1</p>
          </div>
        </div>
      </div>
    </header>
  );
}
