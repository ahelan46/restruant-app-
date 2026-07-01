"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, DollarSign, Clock, User } from "lucide-react";

export default function BottomNavigation() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", icon: Home, href: "/delivery" },
    { label: "Orders", icon: Package, href: "/delivery/orders" },
    { label: "Earnings", icon: DollarSign, href: "/delivery/earnings" },
    { label: "History", icon: Clock, href: "/delivery/history" },
    { label: "Profile", icon: User, href: "/delivery/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 shadow-[0_-4px_15px_rgba(0,0,0,0.05)] z-50 rounded-t-2xl px-2 pb-safe">
      <div className="flex justify-between items-center py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/delivery" && pathname?.startsWith(item.href));
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-300 relative ${
                isActive 
                  ? "text-[#10b981]" 
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-slate-50 hover:bg-slate-100 dark:bg-slate-900/50"
              }`}
            >
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#10b981] rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              )}
              <Icon className={`mb-1 ${isActive ? "h-6 w-6 stroke-[2.5]" : "h-5 w-5 stroke-2"}`} />
              <span className={`text-[10px] tracking-wide ${isActive ? "font-bold" : "font-medium"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
