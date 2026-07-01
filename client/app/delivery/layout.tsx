import React from "react";
import BottomNavigation from "./components/BottomNavigation";

export const metadata = {
  title: "Delivery Partner App",
  description: "Pinesphere Delivery Partner Application",
};

export default function DeliveryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-slate-100 dark:bg-slate-900/50 min-h-screen text-slate-900 dark:text-slate-50 antialiased relative selection:bg-[#10b981] selection:text-white pb-20">
      {/* Mobile Constrained Container */}
      <div className="max-w-md mx-auto min-h-screen bg-slate-50 dark:bg-slate-900 shadow-2xl relative overflow-x-hidden">
        
        {/* Main Content Area */}
        <main className="min-h-screen">
          {children}
        </main>

        <BottomNavigation />
      </div>
    </div>
  );
}
