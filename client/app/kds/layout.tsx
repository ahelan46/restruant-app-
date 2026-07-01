"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, ListTodo, Flame, BellRing, PackageSearch, Clock } from "lucide-react";

export default function KDSLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { label: "Home", href: "/kds", icon: LayoutGrid },
    { label: "Queue", href: "/kds/queue", icon: ListTodo },
    { label: "Station", href: "/kds/station", icon: Flame },
    { label: "Ready", href: "/kds/ready", icon: BellRing },
    { label: "Alerts", href: "/kds/alerts", icon: PackageSearch },
  ];

  return (
    <div className="bg-slate-900 min-h-screen text-slate-50 font-sans selection:bg-amber-500 selection:text-slate-900 overflow-hidden flex flex-col">
      {/* Top Navigation Bar - Designed for easy tapping on touch displays */}
      <header className="bg-slate-950 border-b border-slate-800 h-16 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <Flame className="h-5 w-5 text-slate-900" />
            </div>
            <span className="font-black text-xl tracking-tight text-white uppercase">Chef<span className="text-amber-500">KDS</span></span>
          </div>

          <nav className="flex gap-2 ml-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/kds" && pathname?.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-amber-500/10 text-amber-500"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Kitchen</span>
            <span className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div> Online
            </span>
          </div>
          <div className="w-px h-8 bg-slate-800"></div>
          <div className="flex items-center gap-2 text-slate-300 font-mono text-lg font-medium bg-slate-900 px-4 py-1.5 rounded-lg border border-slate-800 shadow-inner">
            <Clock className="h-4 w-4 text-slate-500" />
            {time}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto custom-scrollbar-dark p-6">
        {children}
      </main>
    </div>
  );
}