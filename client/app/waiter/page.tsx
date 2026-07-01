"use client";

import { User, Users } from "lucide-react";
import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { httpClient } from "../lib/authService";

import { usePOS } from "../components/shared/POSContext";

export default function WaiterDashboard() {
  const { orders } = usePOS();
  const [reservations, setReservations] = useState<any[]>([]);
  const [dbTables, setDbTables] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res, tablesRes] = await Promise.all([
          httpClient.get("/api/reservations/"),
          httpClient.get("/api/tables/")
        ]);
        setReservations(res.data?.results || res.data);
        setDbTables(tablesRes.data?.results || tablesRes.data);
      } catch (err) {
        console.error("Failed to fetch data", err);
      }
    };
    fetchData();
    // Poll every 10 seconds for real-time updates
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const tables = useMemo(() => {
    return dbTables.map((t) => {
      const id = t.table_number;
      // Extract numeric part for display if possible, e.g., T-05 -> 5
      const numberMatch = t.table_number.match(/\d+/);
      const number = numberMatch ? parseInt(numberMatch[0], 10) : t.table_number;
      
      const tableOrders = orders.filter(o => o.tableNumber === id);
      
      // Look for a reservation matching this table id or table number
      const matchingRes = reservations.find(
        (r) => r.status === "pending" && r.table_number === id
      );
      
      let status = "Available";
      let pax = 0;
      
      if (matchingRes) {
        status = "Reserved";
        pax = matchingRes.pax || 2;
      }
      
      if (tableOrders.length > 0) {
        const hasPending = tableOrders.some(o => o.status === "Pending");
        status = hasPending ? "Waiting for food" : "Served";
        pax = 2; // Mock pax
      }

      return {
        id,
        number,
        status: t.status === "occupied" && status === "Available" ? "Occupied" : status,
        pax: pax || t.capacity || 0,
      };
    });
  }, [orders, reservations, dbTables]);

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Floor Plan</h2>
          <p className="text-sm text-gray-400">Select a table to manage orders</p>
        </div>
        <div className="flex gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-slate-800 border border-emerald-500/50"></div>Available</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50"></div>Occupied</div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500/20 border border-blue-500/50"></div>Reserved</div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tables.map((table) => {
          let cardClasses = 'border-slate-800 bg-slate-900 hover:border-emerald-500/50 hover:bg-slate-800';
          let circleClasses = 'bg-slate-950 text-white border-emerald-500/30';
          let badgeClasses = 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';

          if (table.status === 'Waiting for food') {
            cardClasses = 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50';
            circleClasses = 'bg-amber-500/20 text-amber-500 border-amber-500/30';
            badgeClasses = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
          } else if (table.status === 'Served') {
            cardClasses = 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50';
            circleClasses = 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30';
            badgeClasses = 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
          } else if (table.status === 'Reserved') {
            cardClasses = 'border-blue-500/30 bg-blue-500/5 hover:border-blue-500/50';
            circleClasses = 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            badgeClasses = 'bg-blue-500/10 text-blue-400 border-blue-500/20';
          } else if (table.status === 'Occupied') {
            cardClasses = 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50';
            circleClasses = 'bg-amber-500/20 text-amber-500 border-amber-500/30';
            badgeClasses = 'bg-amber-500/10 text-amber-500 border-amber-500/20';
          }

          return (
            <Link
              href={`/waiter/table/${table.id}`}
              key={table.id}
              className={`relative rounded-3xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all hover:scale-[1.02] border ${cardClasses}`}
            >
              {/* Table Top representation */}
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-bold mb-4 border-2 ${circleClasses}`}>
                {table.number}
              </div>
              
              <div className="text-center w-full">
                <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-md tracking-wider ${badgeClasses}`}>
                  {table.status}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-4 font-semibold bg-slate-950/50 px-3 py-1.5 rounded-full border border-slate-800">
                <Users className="h-3.5 w-3.5" /> {table.pax} seated
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
