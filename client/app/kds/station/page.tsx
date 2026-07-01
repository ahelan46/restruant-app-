"use client";

import React, { useState } from "react";
import { Flame, Info, CheckCircle2 } from "lucide-react";

export default function CookingStation() {
  const [activeStation, setActiveStation] = useState("ALL");

  const stations = ["ALL", "BIRYANI", "TANDOOR", "SOUTH INDIAN", "DESSERT"];

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      
      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <Flame className="h-6 w-6 text-amber-500" /> Cooking Station
        </h1>
        
        <div className="flex gap-2 bg-slate-800 p-1 rounded-lg">
          {stations.map(station => (
            <button 
              key={station}
              onClick={() => setActiveStation(station)}
              className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                activeStation === station 
                  ? "bg-amber-500 text-slate-900 shadow" 
                  : "text-slate-400 hover:text-slate-300"
              }`}
            >
              {station}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 flex-1 shadow-lg overflow-y-auto custom-scrollbar-dark">
        <div className="grid grid-cols-3 gap-8">
          
          {/* Biryani Station column */}
          {(activeStation === "ALL" || activeStation === "BIRYANI") && (
            <div>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
                <h2 className="font-black text-lg text-white">Biryani Station</h2>
                <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-xs font-bold">12 Items</span>
              </div>
              
              <div className="space-y-3">
                
                <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center font-black text-amber-500 text-xl border border-slate-700">
                      8
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Chicken Biryani</h3>
                      <p className="text-xs text-slate-400">Across 5 orders</p>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded bg-emerald-600/20 text-emerald-500 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center font-black text-amber-500 text-xl border border-slate-700">
                      3
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Mutton Biryani</h3>
                      <p className="text-xs text-slate-400">Across 2 orders</p>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded bg-emerald-600/20 text-emerald-500 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* South Indian Station column */}
          {(activeStation === "ALL" || activeStation === "SOUTH INDIAN") && (
            <div>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
                <h2 className="font-black text-lg text-white">South Indian</h2>
                <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-xs font-bold">4 Items</span>
              </div>
              
              <div className="space-y-3">
                <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center font-black text-amber-500 text-xl border border-slate-700">
                      2
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Masala Dosa</h3>
                      <p className="text-xs text-slate-400">Order #1018</p>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded bg-emerald-600/20 text-emerald-500 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tandoor Station column */}
          {(activeStation === "ALL" || activeStation === "TANDOOR") && (
            <div>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-700">
                <h2 className="font-black text-lg text-white">Tandoor Station</h2>
                <span className="bg-slate-700 text-slate-300 px-2 py-0.5 rounded text-xs font-bold">1 Item</span>
              </div>
              
              <div className="space-y-3">
                <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center font-black text-amber-500 text-xl border border-slate-700">
                      1
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Paneer Tikka</h3>
                      <p className="text-xs text-slate-400">Order #1022</p>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded bg-emerald-600/20 text-emerald-500 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-colors">
                    <CheckCircle2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
