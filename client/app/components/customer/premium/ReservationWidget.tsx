"use client";
import React, { useState } from "react";
import { Calendar, Users, Clock, UtensilsCrossed } from "lucide-react";
import toast from "react-hot-toast";
import CustomerTableSelector from "../shared/CustomerTableSelector";

export default function ReservationWidget() {
  const [selectedTable, setSelectedTable] = useState("");
  const [isOrderingDineIn, setIsOrderingDineIn] = useState(false);
  const handleBook = () => {
    toast.success("Table reserved successfully! We look forward to hosting you.", {
      style: { background: '#111', color: '#fbbf24', border: '1px solid #d97706' }
    });
  };

  return (
    <div className="py-16 px-4 md:px-8 w-full border-t border-gray-900 mt-12">
      <div className="bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 flex flex-col lg:flex-row relative shadow-[0_0_40px_rgba(0,0,0,0.5)]">
        
        {/* Left Image Side */}
        <div 
          className="lg:w-1/2 h-64 lg:h-auto bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop')" }}
        >
          <div className="w-full h-full bg-gray-950/40 flex items-end p-8">
            <div>
              <h3 className="text-3xl font-serif text-white mb-2">Reserve Your Table</h3>
              <p className="text-gray-300 font-light">Experience the finest dining atmosphere in Erode.</p>
            </div>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          
          {isOrderingDineIn ? (
            <div className="flex-1 overflow-auto custom-scrollbar pr-2 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-bold tracking-tight">Pick an Available Table</h4>
                <button 
                  onClick={() => setIsOrderingDineIn(false)}
                  className="text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
              <CustomerTableSelector selectedTable={selectedTable} onSelectTable={setSelectedTable} className="mb-4" />
              <button 
                disabled={!selectedTable}
                onClick={() => {
                  if(selectedTable) {
                    toast.success(`Table T${selectedTable} selected. You can now add items to your cart!`, {
                      style: { background: '#111', color: '#fbbf24', border: '1px solid #d97706' }
                    });
                    // Ideally we store this in a context, but local storage is a quick hack
                    localStorage.setItem('customer_selected_dine_in_table', selectedTable);
                  }
                }}
                className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-gray-950 font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(217,119,6,0.2)] hover:shadow-[0_0_25px_rgba(217,119,6,0.4)]"
              >
                {selectedTable ? `Confirm Table T${selectedTable}` : "Select a Table"}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="date" 
                      className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors appearance-none">
                      <option>19:00 PM</option>
                      <option>19:30 PM</option>
                      <option>20:00 PM</option>
                      <option>20:30 PM</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors appearance-none">
                      <option>2 People</option>
                      <option>3 People</option>
                      <option>4 People</option>
                      <option>5+ People (Group)</option>
                    </select>
                  </div>
                </div>
                
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleBook}
                  className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold text-lg py-4 rounded-xl transition-all border border-gray-700"
                >
                  Book Table
                </button>
                <button 
                  onClick={() => setIsOrderingDineIn(true)}
                  className="flex-1 bg-amber-600 hover:bg-amber-500 text-gray-950 font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(217,119,6,0.2)] hover:shadow-[0_0_25px_rgba(217,119,6,0.4)] flex items-center justify-center gap-2"
                >
                  <UtensilsCrossed size={20} /> Start Dine-In
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
