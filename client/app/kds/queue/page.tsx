"use client";

import React, { useState, useEffect } from "react";
import { CheckCircle2, Clock, Info, Search, Filter } from "lucide-react";

export default function OrderQueue() {
  const [filter, setFilter] = useState("ALL");

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      
      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h1 className="text-2xl font-black text-white">Order Queue</h1>
        
        <div className="flex gap-4">
          <div className="bg-slate-800 rounded-lg p-1 flex">
            {["ALL", "NEW", "PREPARING"].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${
                  filter === f 
                    ? "bg-slate-700 text-white shadow" 
                    : "text-slate-400 hover:text-slate-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex bg-slate-800 rounded-lg border border-slate-700 px-3 py-1.5 items-center">
            <Search className="h-4 w-4 text-slate-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search Ticket #..." 
              className="bg-transparent border-none text-white text-sm focus:outline-none w-32"
            />
          </div>
          
          <button className="bg-slate-800 border border-slate-700 p-2 rounded-lg text-slate-400 hover:text-white">
            <Filter className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Ticket Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto custom-scrollbar-dark pb-8">
        
        {/* Ticket: Urgent Priority (Red) */}
        <div className="bg-slate-800 border-2 border-red-500 rounded-xl overflow-hidden flex flex-col shadow-lg relative">
          <div className="absolute top-0 right-0 w-8 h-8 bg-red-500 rounded-bl-2xl"></div>
          
          <div className="p-3 bg-red-950/30 border-b border-slate-700 flex justify-between items-center">
            <div>
              <span className="text-2xl font-black text-white">#1018</span>
              <span className="ml-2 bg-slate-700 px-2 py-0.5 rounded text-xs font-bold text-white uppercase">Table 2</span>
            </div>
            <div className="text-right">
              <span className="block text-red-400 font-bold text-sm animate-pulse flex items-center gap-1 justify-end">
                <Clock className="h-3 w-3" /> 20m 00s
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Started: 12:45</span>
            </div>
          </div>
          
          <div className="p-4 flex-1">
            <ul className="space-y-3">
              <li className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className="font-bold text-slate-400">1x</span>
                  <span className="text-slate-500 line-through font-medium">Tomato Soup</span>
                </div>
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              </li>
              <li className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className="font-bold text-amber-500">2x</span>
                  <span className="text-white font-medium">Masala Dosa</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-slate-900 border-t border-slate-700 flex gap-2">
            <button className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-sm transition-colors">
              MARK READY
            </button>
            <button className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Ticket: VIP / High Priority (Blue) */}
        <div className="bg-slate-800 border-2 border-blue-500 rounded-xl overflow-hidden flex flex-col shadow-lg relative">
          <div className="absolute top-0 right-0 w-8 h-8 bg-blue-500 rounded-bl-2xl"></div>
          
          <div className="p-3 bg-blue-950/20 border-b border-slate-700 flex justify-between items-center">
            <div>
              <span className="text-2xl font-black text-white">#1021</span>
              <span className="ml-2 bg-slate-700 px-2 py-0.5 rounded text-xs font-bold text-white uppercase">Table 5</span>
            </div>
            <div className="text-right">
              <span className="block text-slate-300 font-bold text-sm">
                Waiting: 5m
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Placed: 13:02</span>
            </div>
          </div>
          
          <div className="p-4 flex-1">
            <div className="mb-3 text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-1 rounded w-fit border border-blue-500/20">
              VIP Customer - No Spice
            </div>
            <ul className="space-y-3">
              <li className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className="font-bold text-amber-500">2x</span>
                  <span className="text-white font-medium">Chicken Biryani</span>
                </div>
              </li>
              <li className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className="font-bold text-amber-500">1x</span>
                  <span className="text-white font-medium">Mutton Biryani</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-slate-900 border-t border-slate-700 flex gap-2">
            <button className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-sm transition-colors">
              START COOKING
            </button>
            <button className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Ticket: Normal Priority (Green) */}
        <div className="bg-slate-800 border-2 border-emerald-500/50 rounded-xl overflow-hidden flex flex-col shadow-lg relative">
          <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500 rounded-bl-2xl opacity-50"></div>
          
          <div className="p-3 border-b border-slate-700 flex justify-between items-center">
            <div>
              <span className="text-2xl font-black text-white">#1022</span>
              <span className="ml-2 bg-slate-700 px-2 py-0.5 rounded text-xs font-bold text-amber-400 uppercase">Takeaway</span>
            </div>
            <div className="text-right">
              <span className="block text-slate-300 font-bold text-sm">
                Waiting: 2m
              </span>
            </div>
          </div>
          
          <div className="p-4 flex-1">
            <ul className="space-y-3">
              <li className="flex justify-between items-start">
                <div className="flex gap-2">
                  <span className="font-bold text-amber-500">1x</span>
                  <span className="text-white font-medium">Paneer Tikka</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="p-3 bg-slate-900 border-t border-slate-700 flex gap-2">
            <button className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-sm transition-colors">
              START COOKING
            </button>
            <button className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
