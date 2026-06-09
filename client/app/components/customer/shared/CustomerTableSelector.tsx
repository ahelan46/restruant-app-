"use client";

import React, { useState, useEffect } from "react";
import { Layers, Loader2, CheckCircle2 } from "lucide-react";
import { useOperations } from "../../../hr/operations/hooks/useOperations";

interface FloorConfig {
  id: string;
  name: string;
  tableCount: number;
  startingNumber: number;
}

interface CustomerTableSelectorProps {
  selectedTable: string;
  onSelectTable: (table: string) => void;
  className?: string;
}

export default function CustomerTableSelector({ selectedTable, onSelectTable, className = "" }: CustomerTableSelectorProps) {
  const [floors, setFloors] = useState<FloorConfig[]>([]);
  const { data, loading } = useOperations();
  
  useEffect(() => {
    const saved = localStorage.getItem("restaurant_floor_config");
    if (saved) {
      try {
        setFloors(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse floor config");
      }
    }
  }, []);

  if (floors.length === 0) {
    return (
      <div className={`p-4 border-2 border-dashed border-gray-800 rounded-xl text-center text-gray-500 bg-gray-950/50 ${className}`}>
        <p className="text-sm font-medium">Table selection currently unavailable.</p>
      </div>
    );
  }

  const getTableStatus = (tableNumber: string) => {
    if (!data?.tables?.list) return "AVAILABLE";
    const backendTable = data.tables.list.find((t: any) => t.table_number === tableNumber);
    return backendTable ? backendTable.status : "AVAILABLE";
  };

  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      {loading && !data && (
        <div className="flex items-center justify-center py-4">
          <Loader2 className="animate-spin text-amber-500 w-6 h-6" />
        </div>
      )}

      {floors.map((floor) => {
        const floorTables = Array.from({ length: floor.tableCount }).map((_, i) => {
          const num = (floor.startingNumber + i).toString();
          return {
            table_number: num,
            status: getTableStatus(num),
          };
        });

        return (
          <div key={floor.id} className="animate-fade-in bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />
            <h4 className="text-sm font-bold text-gray-400 mb-4 uppercase tracking-widest flex items-center gap-2">
              <Layers size={14} className="text-amber-500" /> {floor.name}
            </h4>
            
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 relative z-10">
              {floorTables.map((table, i) => {
                const isAvailable = table.status.toUpperCase() === "AVAILABLE";
                const isSelected = selectedTable === table.table_number;
                
                return (
                  <button
                    key={i}
                    onClick={() => {
                      if (isAvailable) onSelectTable(table.table_number);
                    }}
                    disabled={!isAvailable}
                    className={`relative flex flex-col items-center justify-center p-3 h-20 rounded-xl border-2 transition-all group ${
                      isSelected
                        ? "border-amber-500 bg-amber-500/10 text-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                        : isAvailable
                        ? "border-gray-700 bg-gray-800/50 text-gray-300 hover:border-amber-500/50 hover:bg-gray-800"
                        : "border-gray-800 bg-gray-950 text-gray-600 opacity-60 cursor-not-allowed"
                    }`}
                  >
                    <span className="text-lg font-black font-sans tracking-tight">
                      T{table.table_number}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-widest mt-1">
                      {isSelected ? "Selected" : isAvailable ? "Available" : "Occupied"}
                    </span>
                    {isSelected && (
                      <div className="absolute -top-2 -right-2 bg-amber-500 text-gray-950 rounded-full p-0.5">
                        <CheckCircle2 size={12} strokeWidth={3} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
