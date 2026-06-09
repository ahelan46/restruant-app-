"use client";

import React, { useState } from "react";
import AdminSidebar from "../components/restaurant-admin/AdminSidebar";
import AdminHeader from "../components/restaurant-admin/AdminHeader";
import { Toaster } from "react-hot-toast";
import { usePathname } from "next/navigation";

export default function RestaurantAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  
  const isFullWidthPage = pathname?.includes("/pos/billing") || pathname?.includes("/kitchen/kds");

  if (isFullWidthPage) {
    return (
      <div className="flex min-h-screen bg-[var(--color-bg-primary)] font-sans text-[var(--color-text-primary)]">
        <Toaster position="top-right" />
        <main className="flex-1 w-full h-screen overflow-hidden">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[var(--color-bg-primary)] font-sans text-[var(--color-text-primary)]">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'var(--color-bg-secondary)',
            color: 'var(--color-text-primary)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
          },
        }}
      />
      
      <AdminSidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <AdminHeader onMenuClick={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
