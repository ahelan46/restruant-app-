"use client";

import React, { useState } from "react";
import WaiterSidebar from "../components/waiter/WaiterSidebar";
import WaiterHeader from "../components/waiter/WaiterHeader";
import { Toaster } from "react-hot-toast";

export default function WaiterLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 const [isSidebarOpen, setIsSidebarOpen] = useState(false);

 return (
 <div className="flex min-h-screen bg-slate-950 font-sans text-gray-200">
 <Toaster
 position="top-center"
 toastOptions={{
 duration: 3000,
 style: {
 background: '#1e293b', // slate-800
 color: '#f1f5f9', // slate-100
 border: '1px solid #334155', // slate-700
 borderRadius: '12px',
 },
 }}
 />
 
 <WaiterSidebar 
 isOpen={isSidebarOpen} 
 onClose={() => setIsSidebarOpen(false)} 
 />
 
 <div className="flex-1 flex flex-col min-w-0 md:ml-24">
 <WaiterHeader onMenuClick={() => setIsSidebarOpen(true)} />
 <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 pb-24 bg-slate-950">
 {children}
 </main>
 </div>
 </div>
 );
}
