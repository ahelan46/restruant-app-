"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { useOperations } from "../hooks/useOperations";
import ReservationsWidget from "../components/ReservationsWidget";

export default function ReservationsPage() {
  const { data, loading } = useOperations();

  if (loading && !data) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-gray-900 min-h-[500px] rounded-3xl border border-gray-800">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="text-gray-400 font-medium">Loading reservations...</p>
      </div>
    );
  }

  const reservations = data?.reservations || [];

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50 text-slate-900 animate-fade-in pb-8">
      <div className="flex-1 max-w-7xl mx-auto w-full pt-6 px-4">
        <ReservationsWidget reservations={reservations} />
      </div>
    </div>
  );
}
