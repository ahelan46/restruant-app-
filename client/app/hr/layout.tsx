'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authService } from '@/app/lib/authService';
import { 
  Home, UtensilsCrossed, Users, Package, ChefHat, 
  UserCircle, IndianRupee, BarChart3, Bell, Settings,
  ChevronDown, LogOut, Flame, Rocket
} from "lucide-react";

export default function HRLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [openAccordion, setOpenAccordion] = useState<string | null>("dashboard");

  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const navigation = [
    {
      id: "dashboard",
      name: "Dashboard Home",
      icon: Home,
      href: "/hr",
      isStatic: true
    },
    {
      id: "operations",
      name: "Operations",
      icon: ChefHat,
      subItems: [
        { name: "Overview", href: "/hr/operations" },
        { name: "Live Orders", href: "/hr/operations/live-orders" },
        { name: "Tables", href: "/hr/operations/tables" },
        { name: "Kitchen Status", href: "/hr/operations/kitchen" },
        { name: "Reservations", href: "/hr/operations/reservations" }
      ]
    },
    {
      id: "kitchen",
      name: "Kitchen",
      icon: Flame,
      subItems: [
        { name: "KOT (Tickets)", href: "/hr/kitchen/kot" },
        { name: "KDS (Display)", href: "/hr/kitchen/kds" }
      ]
    },
    {
      id: "employees",
      name: "Employee Management",
      icon: Users,
      subItems: [
        { name: "Employee Directory", href: "/hr/employees" },
        { name: "Attendance", href: "/hr/attendance" },
        { name: "Shift Planner", href: "/hr/shifts" },
        { name: "Leave Management", href: "/hr/leaves" },
        { name: "Payroll", href: "/hr/payroll" },
        { name: "Performance", href: "/hr/performance" },
        { name: "Incentives", href: "/hr/incentives" }
      ]
    },
    {
      id: "inventory",
      name: "Inventory",
      icon: Package,
      subItems: [
        { name: "Dashboard Overview", href: "/hr/inventory" },
        { name: "Stock Overview", href: "/hr/inventory/stock" },
        { name: "Low Stock Alerts", href: "/hr/inventory/alerts" },
        { name: "Vendors", href: "/hr/inventory/vendors" },
        { name: "Purchases", href: "/hr/inventory/purchases" }
      ]
    },
    {
      id: "menu",
      name: "Menu Management",
      icon: UtensilsCrossed,
      subItems: [
        { name: "Categories", href: "/hr/menu/categories" },
        { name: "Dishes", href: "/hr/menu/dishes" },
        { name: "Modifiers", href: "/hr/menu/modifiers" }
      ]
    },
    {
      id: "customers",
      name: "Customers",
      icon: UserCircle,
      subItems: [
        { name: "Customer Directory", href: "/hr/customers" },
        { name: "Loyalty Program", href: "/hr/loyalty" },
        { name: "Feedback & Reviews", href: "/hr/feedback" }
      ]
    },
    {
      id: "finance",
      name: "Finance",
      icon: IndianRupee,
      subItems: [
        { name: "Daily Sales", href: "/hr/finance/sales" },
        { name: "Expenses", href: "/hr/finance/expenses" },
        { name: "Cash Register", href: "/hr/finance/register" },
        { name: "Payment Summary", href: "/hr/finance/payments" }
      ]
    },
    {
      id: "reports",
      name: "Reports",
      icon: BarChart3,
      subItems: [
        { name: "Sales Reports", href: "/hr/reports/sales" },
        { name: "Inventory Reports", href: "/hr/reports/inventory" },
        { name: "Employee Reports", href: "/hr/reports/employees" },
        { name: "Customer Reports", href: "/hr/reports/customers" }
      ]
    },
    {
      id: "notifications",
      name: "Notifications",
      icon: Bell,
      href: "/hr/notifications",
      isStatic: true
    },
    {
      id: "settings",
      name: "Settings",
      icon: Settings,
      href: "/hr/settings",
      isStatic: true
    },
    {
      id: "onboarding",
      name: "Onboarding Setup",
      icon: Rocket,
      href: "/hr/onboarding",
      isStatic: true
    }
  ];

  return (
    <div className="flex h-screen bg-[var(--color-bg-primary)] font-sans text-[var(--color-text-primary)]">

      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white flex flex-col z-10 border-r border-gray-200 hidden md:flex shadow-sm">
        <div className="p-6 border-b border-gray-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            <UtensilsCrossed size={16} />
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Manager <span className="text-blue-600">Pro</span></h1>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 custom-scrollbar-light space-y-1.5">
          {navigation.map((item) => {
            const Icon = item.icon;
            if (item.isStatic && item.href) {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 font-bold text-sm ${isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                >
                  <Icon size={18} className={isActive ? "text-blue-600" : "text-gray-400"} />
                  <span>{item.name}</span>
                </Link>
              );
            }

            const isExpanded = openAccordion === item.id;
            const hasActiveSubItem = item.subItems?.some(sub => pathname.startsWith(sub.href));

            return (
              <div key={item.id} className="mb-1">
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 font-bold text-sm ${
                    hasActiveSubItem && !isExpanded 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} className={hasActiveSubItem && !isExpanded ? "text-blue-600" : "text-gray-400"} />
                    <span>{item.name}</span>
                  </div>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`} />
                </button>
                
                {isExpanded && item.subItems && (
                  <div className="mt-1 ml-4 pl-4 border-l-2 border-gray-100 space-y-1">
                    {item.subItems.map((sub, idx) => {
                      const isSubActive = pathname === sub.href;
                      return (
                        <Link
                          key={idx}
                          href={sub.href}
                          className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                            isSubActive 
                              ? 'bg-blue-50 text-blue-700' 
                              : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                          }`}
                        >
                          {sub.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User Profile Snippet */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold shadow-inner border border-blue-200">
              AM
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-800 truncate">Admin Manager</p>
              <p className="text-xs font-semibold text-gray-500 truncate">admin@example.com</p>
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
