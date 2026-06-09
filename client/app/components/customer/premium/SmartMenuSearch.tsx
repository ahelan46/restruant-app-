"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export default function SmartMenuSearch() {
  const [activeFilter, setActiveFilter] = useState("All");
  
  const filters = ["All", "Veg", "Non-Veg", "Spicy", "Healthy", "Premium", "Bestsellers"];

  return (
    <div className="w-full px-4 md:px-8 py-8 border-t border-gray-900 mt-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Search Input */}
        <div className="relative w-full md:max-w-md group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-gray-500 group-focus-within:text-amber-500 transition-colors h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Search our culinary creations..."
            className="w-full bg-gray-900/50 border border-gray-800 rounded-full pl-12 pr-4 py-3.5 text-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all font-light placeholder:text-gray-600"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
          <div className="flex items-center justify-center p-3 rounded-full bg-gray-900 border border-gray-800 text-gray-400 mr-2 shrink-0">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeFilter === filter 
                  ? "bg-amber-600/10 border-amber-500 text-amber-500" 
                  : "bg-gray-900/30 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
