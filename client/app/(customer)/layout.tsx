"use client";

import CustomerHeader from "../components/customer/CustomerHeader";
import CustomerBottomNav from "../components/customer/CustomerBottomNav";
import { CartProvider } from "../components/dashboard/CartContext";
import { Toaster } from "react-hot-toast";
import Link from "next/link";
import { MessageSquareText } from "lucide-react";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-950 text-gray-200 pb-16 sm:pb-0 relative">
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: {
              background: "#333",
              color: "#fff",
              borderRadius: "8px",
            },
          }}
        />
        <CustomerHeader />
        
        <main className="w-full">
          {children}
        </main>

        {/* Floating Feedback Button */}
        <Link
          href="/feedback"
          className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 rounded-full bg-amber-500 px-4 py-3 font-bold text-gray-950 shadow-lg shadow-amber-500/20 transition-transform hover:scale-105 active:scale-95"
        >
          <MessageSquareText size={20} />
          <span className="hidden sm:inline">Feedback</span>
        </Link>

        <CustomerBottomNav />
      </div>
    </CartProvider>
  );
}
