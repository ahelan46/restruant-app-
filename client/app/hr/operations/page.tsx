"use client";

import React from "react";
import { Plus, LayoutGrid, ChefHat, Receipt, Loader2 } from "lucide-react";
import { useOperations } from "./hooks/useOperations";
import KpiBarWidget from "./components/KpiBarWidget";
import LiveOrdersWidget from "./components/LiveOrdersWidget";
import TableStatusWidget from "./components/TableStatusWidget";
import KitchenStatusWidget from "./components/KitchenStatusWidget";
import ReservationsWidget from "./components/ReservationsWidget";

export default function OperationsCommandCenter() {
  const { data, loading } = useOperations();

  if (loading && !data) {
    return (
      <div className="flex flex-col h-full items-center justify-center bg-[#f8f9fc] min-h-[500px]">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="text-slate-500 font-medium">Connecting to operations backend...</p>
      </div>
    );
  }

  // Use fetched data or fallbacks
  const kpis = data?.kpis || { orders_today: 0, active_orders: 0, occupied_tables: 0, avg_wait_time: "0 Min" };
  const tables = data?.tables || { list: [], counts: { available: 0, occupied: 0, reserved: 0, cleaning: 0 } };
  const orders = data?.orders || [];
  const kitchen = data?.kitchen || { new: [], preparing: [], ready: [] };
  const reservations = data?.reservations || [];

  return (
    <div className="flex flex-col h-full bg-[#f8f9fc] text-slate-800 animate-fade-in pb-8">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Operations Command Center</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">Real-time monitoring of orders, tables, and kitchen.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-md shadow-blue-500/20">
            <Plus size={16} strokeWidth={3} /> New Reservation
          </button>
          <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm">
            <LayoutGrid size={16} /> Open Table View
          </button>
          <button className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-sm">
            <ChefHat size={16} /> Open Kitchen
          </button>
          <button className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-colors shadow-md">
            <Receipt size={16} /> Generate Bill
          </button>
        </div>
      </div>

      {/* --- KPI BAR --- */}
      <div className="mb-6">
        <KpiBarWidget kpis={kpis} />
      </div>

      {/* --- MIDDLE ROW --- */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
        <div className="xl:col-span-7 h-[400px]">
          <LiveOrdersWidget orders={orders} />
        </div>
        <div className="xl:col-span-5 h-[400px]">
          <TableStatusWidget tables={tables} />
        </div>
      </div>

      {/* --- BOTTOM ROW --- */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 h-[400px]">
          <KitchenStatusWidget kitchen={kitchen} />
        </div>
        <div className="xl:col-span-5 h-[400px]">
          <ReservationsWidget reservations={reservations} />
        </div>
      </div>
    </div>
  );
}
