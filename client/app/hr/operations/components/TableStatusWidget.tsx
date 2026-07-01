import React, { useState, useEffect } from "react";
import { UtensilsCrossed, Plus, Trash2, Settings2, Save, Layers, RefreshCw } from "lucide-react";

interface FloorConfig {
  id: string;
  name: string;
  tableCount: number;
  startingNumber: number;
}

export default function TableStatusWidget({ tables }: { tables: any }) {
  const [isConfigMode, setIsConfigMode] = useState(false);
  const [isAddTableModalOpen, setIsAddTableModalOpen] = useState(false);
  const [floors, setFloors] = useState<FloorConfig[]>([
    { id: "floor-1", name: "Main Dining", tableCount: 15, startingNumber: 100 },
  ]);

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

  const saveConfig = () => {
    localStorage.setItem("restaurant_floor_config", JSON.stringify(floors));
    setIsConfigMode(false);
  };

  const addFloor = () => {
    const newId = `floor-${Date.now()}`;
    const nextStart = floors.length > 0 ? floors[floors.length - 1].startingNumber + 100 : 100;
    setFloors([
      ...floors,
      { id: newId, name: `Floor ${floors.length + 1}`, tableCount: 10, startingNumber: nextStart },
    ]);
  };

  const updateFloor = (id: string, field: keyof FloorConfig, value: any) => {
    setFloors(floors.map((f) => (f.id === id ? { ...f, [field]: value } : f)));
  };

  const removeFloor = (id: string) => {
    setFloors(floors.filter((f) => f.id !== id));
  };

  const getTableStatus = (tableNumber: string) => {
    const backendTable = tables.list.find((t: any) => t.table_number === tableNumber);
    return backendTable ? backendTable.status : "AVAILABLE";
  };

  const getStatusStyles = (status: string) => {
    switch (status.toUpperCase()) {
      case "OCCUPIED":
        return "border-rose-200 bg-rose-50 text-rose-700 shadow-sm";
      case "RESERVED":
        return "border-amber-200 bg-amber-50 text-amber-700 shadow-sm";
      case "CLEANING":
        return "border-slate-300 bg-slate-100 text-slate-600 shadow-sm";
      default:
        return "border-emerald-200 bg-white text-emerald-700 hover:border-emerald-400 shadow-sm hover:shadow-md";
    }
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3 tracking-tight">
            <UtensilsCrossed className="text-blue-600" size={24} /> 
            Table Operations
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-1">
            Manage floor layouts and monitor live table occupancies.
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-4 bg-slate-50 px-5 py-2.5 rounded-xl border border-slate-200">
            <span className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div> {tables.counts.available}
            </span>
            <span className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500"></div> {tables.counts.occupied}
            </span>
            <span className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div> {tables.counts.reserved}
            </span>
          </div>

          <button
            onClick={() => setIsAddTableModalOpen(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md"
          >
            <Plus size={18} />
            Add Table
          </button>
          
          <button
            onClick={() => setIsConfigMode(!isConfigMode)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
              isConfigMode 
                ? "bg-slate-800 text-white hover:bg-slate-700 shadow-md" 
                : "bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 hover:border-blue-300 shadow-sm"
            }`}
          >
            <Settings2 size={18} />
            {isConfigMode ? "Exit Configuration" : "Configure Layout"}
          </button>
        </div>
      </div>

      {isConfigMode && (
        <div className="bg-white rounded-2xl p-6 border border-blue-200 shadow-lg animate-fade-in-up">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Layers className="text-blue-500" size={20} /> Floor Manager
            </h3>
            <button
              onClick={saveConfig}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md transition-all"
            >
              <Save size={18} /> Save Changes
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            {floors.map((floor, idx) => (
              <div key={floor.id} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col gap-4 relative group">
                <button 
                  onClick={() => removeFloor(floor.id)}
                  className="absolute top-4 right-4 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Floor {idx + 1}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Floor Name</label>
                    <input
                      type="text"
                      value={floor.name}
                      onChange={(e) => updateFloor(floor.id, 'name', e.target.value)}
                      className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">No. of Tables</label>
                    <input
                      type="number"
                      min="1"
                      value={floor.tableCount}
                      onChange={(e) => updateFloor(floor.id, 'tableCount', parseInt(e.target.value) || 1)}
                      className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-slate-600 mb-1.5">Starting Table Number (e.g. 100)</label>
                    <input
                      type="number"
                      value={floor.startingNumber}
                      onChange={(e) => updateFloor(floor.id, 'startingNumber', parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-300 text-slate-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={addFloor}
            className="w-full py-4 rounded-xl border-2 border-dashed border-slate-300 text-slate-600 hover:text-blue-600 hover:border-blue-400 hover:bg-blue-50 flex items-center justify-center gap-2 font-bold text-sm transition-all"
          >
            <Plus size={20} /> Add New Floor
          </button>
        </div>
      )}

      <div className="space-y-8 flex-1 overflow-auto custom-scrollbar pr-2 pb-10">
        {floors.map((floor) => {
          const floorTables = Array.from({ length: floor.tableCount }).map((_, i) => {
            const num = (floor.startingNumber + i).toString();
            return {
              table_number: num,
              status: getTableStatus(num),
            };
          });

          return (
            <div key={floor.id} className="animate-fade-in bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <h3 className="text-xl font-bold text-slate-800">{floor.name}</h3>
                <div className="h-px flex-1 bg-slate-100"></div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {floorTables.map((table, i) => {
                  const styleClass = getStatusStyles(table.status);
                  
                  return (
                    <div 
                      key={i} 
                      className={`relative flex flex-col items-center justify-center p-5 h-32 rounded-xl border-2 transition-all cursor-pointer group ${styleClass}`}
                    >
                      <span className="text-2xl font-black mb-2 font-sans tracking-tight group-hover:scale-105 transition-transform">
                        T{table.table_number}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-white/50 backdrop-blur-sm border border-current/10">
                        {table.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
        
        {floors.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white">
            <Layers className="text-slate-400 w-12 h-12 mb-4" />
            <p className="text-lg font-bold text-slate-600">No floors configured</p>
            <p className="text-sm text-slate-500 mt-1">Click "Configure Layout" to start building your restaurant map.</p>
          </div>
        )}
      </div>

      {/* Add Table Modal */}
      {isAddTableModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-lg font-bold text-slate-800">Add New Table</h2>
              <button onClick={() => setIsAddTableModalOpen(false)} className="p-1 hover:bg-slate-200 rounded-full text-slate-500">
                <span className="text-xl leading-none">&times;</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Table Number</label>
                <div className="relative">
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-slate-800" placeholder="e.g. T14" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Floor Section</label>
                  <div className="relative">
                    <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-slate-800" placeholder="e.g. 1st Floor" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Type (A/C)</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm bg-white text-slate-800">
                    <option value="true">A/C</option>
                    <option value="false">Non A/C</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Default Duration</label>
                  <div className="relative">
                    <input type="number" defaultValue="60" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-slate-800" />
                    <span className="absolute right-3 top-2.5 text-slate-400 text-xs">mins</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Overtime Rate</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-slate-400 text-sm">₹</span>
                    <input type="number" step="0.5" defaultValue="5.00" className="w-full pl-7 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm text-slate-800" />
                    <span className="absolute right-3 top-2.5 text-slate-400 text-xs">/min</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setIsAddTableModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-lg transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                Save Table
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
