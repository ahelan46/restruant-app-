"use client";

import React, { useState } from "react";
import { 
  Users, CheckCircle2, User, Clock, Calendar, Phone, FileText, ChevronRight, X
} from "lucide-react";

// --- MOCK DATA ---
const tables = [
  { id: "T1", status: "available", seats: 4 },
  { id: "T2", status: "occupied", seats: 4, guests: 4, bill: 1200, waiter: "Arjun", orderStatus: "Preparing" },
  { id: "T3", status: "reserved", seats: 2, reservedFor: "Kumar", time: "19:30" },
  { id: "T4", status: "cleaning", seats: 6 },
  { id: "T5", status: "available", seats: 2 },
  { id: "T6", status: "occupied", seats: 4, guests: 3, bill: 850, waiter: "Rahul", orderStatus: "Served" },
  { id: "T7", status: "available", seats: 4 },
  { id: "T8", status: "reserved", seats: 8, reservedFor: "Sarah", time: "20:00" },
  { id: "T9", status: "occupied", seats: 2, guests: 2, bill: 450, waiter: "Arjun", orderStatus: "Ready" },
  { id: "T10", status: "available", seats: 4 },
  { id: "T11", status: "cleaning", seats: 4 },
  { id: "T12", status: "available", seats: 2 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "available": return "bg-green-100 border-green-300 text-green-700";
    case "occupied": return "bg-red-100 border-red-300 text-red-700";
    case "reserved": return "bg-yellow-100 border-yellow-300 text-yellow-700";
    case "cleaning": return "bg-gray-100 border-gray-300 text-gray-700";
    default: return "bg-gray-100 border-gray-300 text-gray-700";
  }
};

const getStatusIndicator = (status: string) => {
  switch (status) {
    case "available": return "🟢";
    case "occupied": return "🔴";
    case "reserved": return "🟡";
    case "cleaning": return "⚪";
    default: return "⚪";
  }
};

export default function TablesPage() {
  const [selectedTable, setSelectedTable] = useState<any | null>(null);
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);
  const [isAddTableModalOpen, setIsAddTableModalOpen] = useState(false);


  const availableCount = tables.filter(t => t.status === "available").length;
  const occupiedCount = tables.filter(t => t.status === "occupied").length;
  const reservedCount = tables.filter(t => t.status === "reserved").length;

  return (
    <div className="flex flex-col h-full animate-fade-in">
      {/* Live Restaurant View Summary */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 flex flex-wrap gap-6 items-center justify-between sticky top-0 z-10">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">🟢</span>
            <div>
              <p className="text-xs text-gray-500">Available Tables</p>
              <p className="font-bold text-gray-800">{availableCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🔴</span>
            <div>
              <p className="text-xs text-gray-500">Occupied Tables</p>
              <p className="font-bold text-gray-800">{occupiedCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🟡</span>
            <div>
              <p className="text-xs text-gray-500">Reserved Tables</p>
              <p className="font-bold text-gray-800">{reservedCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 border-l pl-6 border-gray-200">
            <Users className="text-blue-500" size={20} />
            <div>
              <p className="text-xs text-gray-500">Waiting Customers</p>
              <p className="font-bold text-gray-800">7</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsAddTableModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
          >
            Add Table
          </button>
          <button 
            onClick={() => setIsReserveModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
          >
            Reserve Table
          </button>
        </div>
      </div>

      <div className="flex gap-6 relative flex-1">
        {/* Floor Layout */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 flex-1 transition-all duration-300 ${selectedTable ? 'mr-80' : ''}`}>
          {tables.map(table => (
            <div 
              key={table.id}
              onClick={() => setSelectedTable(table)}
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md flex flex-col items-center justify-center min-h-[120px] ${getStatusColor(table.status)} ${selectedTable?.id === table.id ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
            >
              <span className="text-lg mb-1">{getStatusIndicator(table.status)}</span>
              <h3 className="text-xl font-bold">{table.id}</h3>
              <p className="text-xs font-semibold uppercase tracking-wider mt-1 opacity-80">
                {table.status}
              </p>
              <div className="flex items-center gap-1 mt-2 text-xs opacity-70">
                <Users size={12} /> {table.seats} seats
              </div>
            </div>
          ))}
        </div>

        {/* Table Information Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedTable ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedTable && (
            <>
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{getStatusIndicator(selectedTable.status)}</span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Table {selectedTable.id}</h3>
                    <p className="text-xs text-gray-500 uppercase font-semibold">{selectedTable.status}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedTable(null)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500">
                  <X size={20} />
                </button>
              </div>

              <div className="p-5 flex-1 overflow-y-auto">
                {selectedTable.status === 'occupied' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-500 text-sm flex items-center gap-2"><Users size={16}/> Guests</span>
                      <span className="font-semibold">{selectedTable.guests} / {selectedTable.seats}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-500 text-sm flex items-center gap-2"><User size={16}/> Waiter</span>
                      <span className="font-semibold">{selectedTable.waiter}</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-500 text-sm flex items-center gap-2"><Clock size={16}/> Order Status</span>
                      <span className="font-semibold text-orange-500 bg-orange-50 px-2 py-1 rounded-md text-xs">{selectedTable.orderStatus}</span>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl mt-4">
                      <p className="text-gray-500 text-xs mb-1">Current Bill</p>
                      <p className="text-3xl font-bold text-gray-800">₹{selectedTable.bill}</p>
                    </div>
                  </div>
                )}
                
                {selectedTable.status === 'available' && (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-3 pb-10">
                    <CheckCircle2 size={48} className="text-green-300" />
                    <p className="text-sm font-medium">Table is ready for guests</p>
                    <p className="text-xs">Capacity: {selectedTable.seats} seats</p>
                  </div>
                )}

                {selectedTable.status === 'reserved' && (
                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 mb-4">
                      <p className="text-yellow-800 text-sm font-semibold mb-2 flex items-center gap-2"><Calendar size={16}/> Reservation Details</p>
                      <p className="text-xs text-yellow-700 mb-1">Name: <strong className="text-yellow-900">{selectedTable.reservedFor}</strong></p>
                      <p className="text-xs text-yellow-700">Time: <strong className="text-yellow-900">{selectedTable.time}</strong></p>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                      <span className="text-gray-500 text-sm">Capacity</span>
                      <span className="font-semibold">{selectedTable.seats} seats</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl space-y-2">
                {selectedTable.status === 'occupied' && (
                  <>
                    <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 flex items-center justify-center gap-2">
                      <ChevronRight size={16}/> Add Order
                    </button>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium text-xs hover:bg-gray-50">
                        Transfer Table
                      </button>
                      <button className="flex-1 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium text-xs hover:bg-gray-50">
                        Merge
                      </button>
                    </div>
                    <button className="w-full py-2 bg-green-100 text-green-700 rounded-lg font-medium text-sm hover:bg-green-200 mt-2">
                      Generate Bill
                    </button>
                  </>
                )}
                {selectedTable.status === 'available' && (
                  <button className="w-full py-2.5 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 flex items-center justify-center gap-2">
                    <Users size={16}/> Assign Guests
                  </button>
                )}
                {selectedTable.status === 'reserved' && (
                  <button className="w-full py-2.5 bg-yellow-500 text-white rounded-lg font-medium text-sm hover:bg-yellow-600 flex items-center justify-center gap-2">
                    Seat Guests
                  </button>
                )}
                {selectedTable.status === 'cleaning' && (
                  <button className="w-full py-2.5 bg-green-500 text-white rounded-lg font-medium text-sm hover:bg-green-600 flex items-center justify-center gap-2">
                    <CheckCircle2 size={16}/> Mark Cleaned
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Reservation Modal */}
      {isReserveModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-lg font-bold text-gray-800">Table Reservation</h2>
              <button onClick={() => setIsReserveModalOpen(false)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Customer Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="text" className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" placeholder="Enter name" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="text" className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" placeholder="Phone number" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
                    <input type="date" className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-2.5 text-gray-400" size={16} />
                    <input type="time" className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Number of Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="number" min="1" className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" placeholder="Guests" />
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button onClick={() => setIsReserveModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                Confirm Reservation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Table Modal */}
      {isAddTableModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-lg font-bold text-gray-800">Add New Table</h2>
              <button onClick={() => setIsAddTableModalOpen(false)} className="p-1 hover:bg-gray-200 rounded-full text-gray-500">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Table Number</label>
                <div className="relative">
                  <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm" placeholder="e.g. T14" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Floor Section</label>
                  <div className="relative">
                    <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm" placeholder="e.g. 1st Floor" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Type (A/C)</label>
                  <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm bg-white">
                    <option value="true">A/C</option>
                    <option value="false">Non A/C</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Default Duration</label>
                  <div className="relative">
                    <input type="number" defaultValue="60" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm" />
                    <span className="absolute right-3 top-2.5 text-gray-400 text-xs">mins</span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Overtime Rate</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">₹</span>
                    <input type="number" step="0.5" defaultValue="5.00" className="w-full pl-7 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm" />
                    <span className="absolute right-3 top-2.5 text-gray-400 text-xs">/min</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
              <button onClick={() => setIsAddTableModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors">
                Cancel
              </button>
              <button className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition-colors shadow-sm">
                Save Table
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
