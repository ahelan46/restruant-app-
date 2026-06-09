"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { useOperations } from "../hooks/useOperations";
import TableStatusWidget from "../components/TableStatusWidget";

export default function TablesPage() {
  const { data, loading } = useOperations();

  if (loading && !data) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-gray-900 min-h-[500px] rounded-3xl border border-gray-800">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="text-gray-400 font-medium">Loading tables...</p>
      </div>
    );
  }

  const tables = data?.tables || { list: [], counts: { available: 0, occupied: 0, reserved: 0, cleaning: 0 } };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-slate-50 text-slate-900 animate-fade-in pb-8">
      <div className="flex-1 max-w-7xl mx-auto w-full pt-6 px-4">
        <TableStatusWidget tables={tables} />
      </div>
    </div>
  );
}
