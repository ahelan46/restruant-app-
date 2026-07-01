"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Layers, Loader2, CheckCircle2, RefreshCw, WifiOff } from "lucide-react";

interface LiveTable {
  id: number;
  table_number: string;
  capacity: number;
  status: string; // "available" | "occupied" | "reserved" | "cleaning" | "billing_pending"
  zone: string;
  floor?: string;
}

interface CustomerTableSelectorProps {
  selectedTable: string;
  onSelectTable: (table: string) => void;
  className?: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export default function CustomerTableSelector({
  selectedTable,
  onSelectTable,
  className = "",
}: CustomerTableSelectorProps) {
  const [tables, setTables] = useState<LiveTable[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchTables = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`${API_BASE}/api/tables/`);
      if (!res.ok) throw new Error("Failed to fetch tables");
      const data = await res.json();
      const results: LiveTable[] = data?.results ?? data;
      setTables(Array.isArray(results) ? results : []);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTables();
    // Refresh every 20 seconds so status stays current
    const interval = setInterval(fetchTables, 20000);
    return () => clearInterval(interval);
  }, [fetchTables]);

  // Group by floor and zone
  const floors = [...new Set(tables.map((t) => t.floor || "Ground Floor"))];

  if (loading) {
    return (
      <div className={`flex items-center justify-center py-10 ${className}`}>
        <Loader2 className="animate-spin text-amber-500 w-7 h-7" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={`p-5 border-2 border-dashed border-gray-700 rounded-2xl text-center ${className}`}>
        <WifiOff size={28} className="text-gray-500 mx-auto mb-2" />
        <p className="text-sm font-bold text-gray-400 mb-3">Could not load tables</p>
        <button
          onClick={fetchTables}
          className="flex items-center gap-2 mx-auto px-4 py-2 bg-gray-800 text-white rounded-lg text-xs font-bold hover:bg-gray-700"
        >
          <RefreshCw size={14} /> Retry
        </button>
      </div>
    );
  }

  if (tables.length === 0) {
    return (
      <div className={`p-5 border-2 border-dashed border-gray-800 rounded-2xl text-center text-gray-500 ${className}`}>
        <p className="text-sm font-medium">No tables configured yet.</p>
        <p className="text-xs mt-1 text-gray-600">Ask the manager to add tables from the dashboard.</p>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-8 ${className}`}>
      {/* Live badge */}
      <div className="flex items-center gap-2">
        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live availability
        </span>
        <button onClick={fetchTables} className="text-gray-600 hover:text-gray-400 transition-colors ml-auto">
          <RefreshCw size={14} />
        </button>
      </div>

      {floors.map((floor) => {
        const floorTables = tables.filter((t) => (t.floor || "Ground Floor") === floor);
        const zones = [...new Set(floorTables.map((t) => t.zone || "Main Dining"))];

        return (
          <div key={floor} className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-gray-800 pb-2">
              <Layers size={16} className="text-amber-500" /> {floor}
            </h3>

            {zones.map((zone) => {
              const zoneTables = floorTables.filter((t) => (t.zone || "Main Dining") === zone);
              return (
                <div key={zone} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 ml-4">
                  <h4 className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">
                    {zone}
                  </h4>

                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                    {zoneTables.map((table) => {
                      const isAvailable = table.status === "available";
                      const isSelected = selectedTable === table.table_number;

                      return (
                        <button
                          key={table.id}
                          onClick={() => isAvailable && onSelectTable(table.table_number)}
                          disabled={!isAvailable}
                          className={`relative flex flex-col items-center justify-center p-3 h-20 rounded-xl border-2 transition-all ${
                            isSelected
                              ? "border-amber-500 bg-amber-500/10 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                              : isAvailable
                              ? "border-gray-700 bg-gray-800/50 text-gray-300 hover:border-amber-500/50 hover:bg-gray-800"
                              : "border-gray-800 bg-gray-950 text-gray-600 opacity-50 cursor-not-allowed"
                          }`}
                        >
                          <span className="text-lg font-black leading-none">T{table.table_number}</span>
                          <span className="text-[9px] font-bold uppercase tracking-widest mt-1">
                            {isSelected ? "Selected" : isAvailable ? `${table.capacity}P · Free` : "Occupied"}
                          </span>
                          {isSelected && (
                            <div className="absolute -top-2 -right-2 bg-amber-500 text-gray-950 rounded-full p-0.5">
                              <CheckCircle2 size={12} strokeWidth={3} />
                            </div>
                          )}
                          {!isAvailable && !isSelected && (
                            <div className={`absolute bottom-1.5 w-1.5 h-1.5 rounded-full ${
                              table.status === "reserved" ? "bg-amber-500" :
                              table.status === "cleaning" ? "bg-blue-500" :
                              "bg-red-500"
                            }`} />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Status legend */}
                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-800">
                    {[
                      { dot: "bg-emerald-500", label: "Available" },
                      { dot: "bg-red-500",     label: "Occupied" },
                      { dot: "bg-amber-500",   label: "Reserved" },
                      { dot: "bg-blue-500",    label: "Cleaning" },
                    ].map(({ dot, label }) => (
                      <span key={label} className="flex items-center gap-1.5 text-[10px] text-gray-500 font-semibold">
                        <span className={`w-1.5 h-1.5 rounded-full ${dot}`} /> {label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
