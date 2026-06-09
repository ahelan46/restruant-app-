"use client";

import CustomerHeader from "../components/customer/CustomerHeader";
import CustomerBottomNav from "../components/customer/CustomerBottomNav";
import { CartProvider } from "../components/dashboard/CartContext";
import { Toaster } from "react-hot-toast";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-950 text-gray-200 pb-16 sm:pb-0">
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

        <CustomerBottomNav />
      </div>
    </CartProvider>
  );
}
