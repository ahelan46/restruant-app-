"use client";

import { Clock, LayoutGrid, List, LogOut, User, X, CheckCircle2 } from "lucide-react";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


interface WaiterSidebarProps {
 isOpen: boolean;
 onClose: () => void;
}

export default function WaiterSidebar({ isOpen, onClose }: WaiterSidebarProps) {
 const pathname = usePathname();

 const menuItems = [
 { name: "Tables", icon: LayoutGrid, path: "/waiter" },
 { name: "Active Tickets", icon: List, path: "/waiter/orders" },
 { name: "Ready to Serve", icon: CheckCircle2, path: "/waiter/ready-orders" },
 { name: "History", icon: Clock, path: "/waiter/history" },
 { name: "Account", icon: User, path: "/waiter/account" },
 ];

 return (
 <>
  {/* Mobile Overlay */}
  {isOpen && (
    <div 
      className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity"
      onClick={onClose}
    />
  )}

  {/* Sidebar */}
  <aside className={`fixed top-0 left-0 h-screen w-24 flex flex-col items-center py-6 bg-slate-900 border-r border-slate-800 z-50 transform transition-transform duration-150 ease-in-out md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
    
    {/* Mobile Close Button */}
    <button className="md:hidden absolute top-4 right-4 text-gray-400 hover:text-white" onClick={onClose}>
      <X className="h-5 w-5" />
    </button>

    {/* Logo */}
    <div className="mb-8 font-bold text-amber-500 tracking-widest uppercase text-xs text-center px-2">
      POS
    </div>

    {/* Menu Items */}
    <nav className="flex-1 w-full flex flex-col gap-2 items-center overflow-y-auto">
      {menuItems.map((item) => {
        const isActive = pathname === item.path || (pathname.startsWith('/waiter/table/') && item.path === '/waiter');
        
        return (
          <Link 
            key={item.name} 
            href={item.path}
            onClick={() => { if(window.innerWidth < 768) onClose(); }}
            className={`relative flex flex-col items-center justify-center w-20 py-3 rounded-2xl transition-all duration-200 group ${
              isActive 
                ? "bg-amber-500/10 text-amber-500" 
                : "text-gray-400 hover:text-gray-200 hover:bg-slate-800"
            }`}
          >
            <item.icon size={22} className="mb-1.5" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-bold tracking-wider text-center">{item.name}</span>
            
            {isActive && (
              <div className="absolute left-[-16px] top-1/2 -translate-y-1/2 w-1 h-8 bg-amber-500 rounded-r-full" />
            )}
          </Link>
        );
      })}
    </nav>

    {/* Logout */}
    <div className="mt-auto pt-6 w-full flex justify-center">
      <Link href="/dashboard" className="flex flex-col items-center justify-center w-20 py-3 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-2xl transition-colors">
        <LogOut className="h-5 w-5 mb-1.5" />
        <span className="text-[10px] font-bold tracking-wider">Logout</span>
      </Link>
    </div>
  </aside>
 </>
 );
}
