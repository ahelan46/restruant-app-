"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Home, UtensilsCrossed, Users, Package, ChefHat, 
  UserCircle, IndianRupee, BarChart3, Bell, Settings,
  ChevronDown, LogOut, Activity
} from "lucide-react";
import { authService } from "../../lib/authService";

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const [openAccordion, setOpenAccordion] = useState<string | null>("dashboard");

  // Only run in browser
  const toggleAccordion = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const handleLogout = async () => {
    if (typeof window !== "undefined") {
      await authService.logout();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`w-64 bg-gray-900 text-gray-300 flex flex-col h-screen fixed left-0 top-0 z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-gray-800 bg-gray-950">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="text-blue-500">Pinesphere</span> POS
        </h1>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1">
        
        {/* Dashboard Home */}
        <Link 
          href="/restaurant-admin" 
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${openAccordion === 'dashboard' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 hover:text-white'}`}
          onClick={() => setOpenAccordion('dashboard')}
        >
          <Home size={18} />
          <span>Dashboard Home</span>
        </Link>


        {/* POS Management */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("pos")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "pos" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <UtensilsCrossed size={18} />
              <span>POS Management</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "pos" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "pos" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/pos" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Dashboard Overview</Link>
              <Link href="/restaurant-admin/pos/billing" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Billing</Link>
              <Link href="/restaurant-admin/pos/orders" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Orders</Link>
              <Link href="/restaurant-admin/pos/tables" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Tables</Link>
            </div>
          )}
        </div>

        {/* Menu Management */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("menu")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "menu" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <ChefHat size={18} />
              <span>Menu Management</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "menu" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "menu" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/menu" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Dashboard Overview</Link>
              <Link href="/restaurant-admin/menu/categories" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Categories</Link>
              <Link href="/restaurant-admin/menu/dishes" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Dishes</Link>
              <Link href="/restaurant-admin/menu/modifiers" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Modifiers</Link>
            </div>
          )}
        </div>

        {/* Kitchen */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("kitchen")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "kitchen" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <ChefHat size={18} />
              <span>Kitchen</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "kitchen" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "kitchen" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/kitchen/kds" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">KDS</Link>
              <Link href="/restaurant-admin/kitchen/kot" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">KOT</Link>
            </div>
          )}
        </div>

        {/* Inventory */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("inventory")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "inventory" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <Package size={18} />
              <span>Inventory</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "inventory" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "inventory" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/inventory" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Dashboard Overview</Link>
              <Link href="/restaurant-admin/inventory/stock" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Stock</Link>
              <Link href="/restaurant-admin/inventory/alerts" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Low Stock Alerts</Link>
              <Link href="/restaurant-admin/inventory/vendors" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Vendors</Link>
              <Link href="/restaurant-admin/inventory/purchases" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Purchases</Link>
            </div>
          )}
        </div>

        {/* Customers */}
        <Link 
          href="/restaurant-admin/customers" 
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${openAccordion === 'customers' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 hover:text-white'}`}
          onClick={() => setOpenAccordion('customers')}
        >
          <UserCircle size={18} />
          <span>Customers</span>
        </Link>

        {/* Finance */}
        <Link 
          href="/restaurant-admin/finance" 
          className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${openAccordion === 'finance' ? 'bg-blue-600 text-white' : 'hover:bg-gray-800 hover:text-white'}`}
          onClick={() => setOpenAccordion('finance')}
        >
          <IndianRupee size={18} />
          <span>Finance</span>
        </Link>

        {/* Employees */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("employees")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "employees" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <Users size={18} />
              <span>Employees</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "employees" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "employees" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/employees/staff" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Staff</Link>
              <Link href="/restaurant-admin/employees/attendance" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Attendance</Link>
            </div>
          )}
        </div>

        {/* Operations */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("operations")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "operations" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <Activity size={18} />
              <span>Operations</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "operations" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "operations" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/operations" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Dashboard Overview</Link>
              <Link href="/restaurant-admin/operations/live-orders" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Live Orders</Link>
              <Link href="/restaurant-admin/operations/tables" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Tables</Link>
              <Link href="/restaurant-admin/operations/reservations" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Reservations</Link>
            </div>
          )}
        </div>

        {/* Reports */}
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("reports")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "reports" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <BarChart3 size={18} />
              <span>Reports</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "reports" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "reports" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/reports/sales" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Sales Reports</Link>
              <Link href="/restaurant-admin/reports/inventory" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Inventory Reports</Link>
              <Link href="/restaurant-admin/reports/employees" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Employee Reports</Link>
              <Link href="/restaurant-admin/reports/customers" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Customer Reports</Link>
            </div>
          )}
        </div>

        {/* Notifications & Settings */}
        <Link 
          href="/restaurant-admin" 
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors mt-4"
        >
          <Bell size={18} />
          <span>Notifications</span>
        </Link>
        
        <div className="space-y-1">
          <button
            onClick={() => toggleAccordion("settings")}
            className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              openAccordion === "settings" ? "bg-gray-800 text-white" : "hover:bg-gray-800 hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <Settings size={18} />
              <span>Settings</span>
            </div>
            <ChevronDown size={16} className={`transition-transform ${openAccordion === "settings" ? "rotate-180" : ""}`} />
          </button>
          {openAccordion === "settings" && (
            <div className="mt-1 pl-11 space-y-1">
              <Link href="/restaurant-admin/settings/profile" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Restaurant Profile</Link>
              <Link href="/restaurant-admin/settings/taxes" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Taxes</Link>
              <Link href="/restaurant-admin/settings/users" className="block px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg">Users & Roles</Link>
            </div>
          )}
        </div>

      </div>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-gray-800 bg-gray-950">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-bold text-white">Admin</p>
            <p className="text-xs text-gray-500">Main Branch</p>
          </div>
        </div>
        
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-medium transition-colors"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

    </aside>
    </>
  );
}
