"use client";

import React, { useState } from "react";
import { 
  Camera, CreditCard, KeyRound, Fingerprint, 
  Clock, CalendarCheck, CalendarX, AlertTriangle, FileInput, Calendar
} from "lucide-react";

export default function EmployeeAttendancePage() {
  const [activeMethod, setActiveMethod] = useState("Face");

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Daily check-in, check-out, and attendance history.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Mark Attendance */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-indigo-600"/> Mark Attendance
            </h2>
            
            {/* Method Selectors */}
            <div className="grid grid-cols-4 gap-2 mb-6 bg-gray-50 p-1.5 rounded-xl">
              <button 
                onClick={() => setActiveMethod("Face")}
                className={`flex flex-col items-center justify-center py-2 rounded-lg transition-colors ${activeMethod === "Face" ? "bg-white shadow-sm text-indigo-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <Camera size={20} />
                <span className="text-[10px] font-bold mt-1">Face</span>
              </button>
              <button 
                onClick={() => setActiveMethod("RFID")}
                className={`flex flex-col items-center justify-center py-2 rounded-lg transition-colors ${activeMethod === "RFID" ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <CreditCard size={20} />
                <span className="text-[10px] font-bold mt-1">RFID</span>
              </button>
              <button 
                onClick={() => setActiveMethod("PIN")}
                className={`flex flex-col items-center justify-center py-2 rounded-lg transition-colors ${activeMethod === "PIN" ? "bg-white shadow-sm text-orange-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <KeyRound size={20} />
                <span className="text-[10px] font-bold mt-1">PIN</span>
              </button>
              <button 
                onClick={() => setActiveMethod("Biometric")}
                className={`flex flex-col items-center justify-center py-2 rounded-lg transition-colors ${activeMethod === "Biometric" ? "bg-white shadow-sm text-purple-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <Fingerprint size={20} />
                <span className="text-[10px] font-bold mt-1">Bio</span>
              </button>
            </div>

            {/* Method Interfaces */}
            <div className="min-h-[220px] flex flex-col justify-center border-2 border-dashed border-gray-100 rounded-xl p-4 bg-gray-50">
              
              {activeMethod === "Face" && (
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto border-4 border-indigo-100 rounded-2xl flex items-center justify-center bg-white text-indigo-600 shadow-sm relative overflow-hidden">
                    <Camera size={32} />
                    <div className="absolute top-0 w-full h-1 bg-indigo-500 animate-scan"></div>
                  </div>
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition shadow-md">
                    Scan Face
                  </button>
                  <p className="text-xs font-bold text-green-600 bg-green-50 py-1.5 rounded-lg inline-block px-3">Face Verified • Check-In Successful</p>
                </div>
              )}

              {activeMethod === "RFID" && (
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shadow-sm animate-pulse">
                    <CreditCard size={32} />
                  </div>
                  <p className="text-sm font-bold text-gray-500">Tap RFID Card</p>
                  <p className="text-xs font-bold text-blue-600 bg-blue-50 py-1.5 rounded-lg inline-block px-3">Card ID: RFID-1001 • Attendance Marked</p>
                </div>
              )}

              {activeMethod === "PIN" && (
                <div className="text-center space-y-4">
                  <input type="password" placeholder="* * * *" maxLength={4} className="w-full text-center tracking-[1em] text-2xl font-mono p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none bg-white shadow-sm" />
                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition shadow-md">
                    Check-In
                  </button>
                </div>
              )}

              {activeMethod === "Biometric" && (
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center text-purple-600 shadow-sm">
                    <Fingerprint size={40} />
                  </div>
                  <p className="text-sm font-bold text-gray-500">Place Finger</p>
                  <p className="text-xs font-bold text-green-600 bg-green-50 py-1.5 rounded-lg inline-block px-3">Fingerprint Verified • Attendance Marked</p>
                </div>
              )}

            </div>
          </div>

          {/* Today's Dashboard */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Today's Dashboard</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <span className="text-sm font-bold text-gray-600 flex items-center gap-2"><FileInput size={16} className="text-green-500"/> Check-In</span>
                <span className="text-sm font-black text-gray-800">09:02 AM</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-50 pb-3">
                <span className="text-sm font-bold text-gray-600 flex items-center gap-2"><FileInput size={16} className="text-red-500 rotate-180"/> Check-Out</span>
                <span className="text-sm font-black text-gray-400">--</span>
              </div>
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl">
                <span className="text-sm font-bold text-gray-700">Working Hours</span>
                <span className="text-lg font-black text-indigo-600">7h 15m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - History & Summary */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Attendance Summary Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-2"><CalendarCheck size={16}/></div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Present Days</p>
              <p className="text-2xl font-black text-gray-800">24</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-2"><CalendarX size={16}/></div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Absent Days</p>
              <p className="text-2xl font-black text-gray-800">1</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2"><AlertTriangle size={16}/></div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Late Entries</p>
              <p className="text-2xl font-black text-gray-800">2</p>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mb-2"><Calendar size={16}/></div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Leaves Taken</p>
              <p className="text-2xl font-black text-gray-800">3</p>
            </div>
          </div>

          {/* Attendance History Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><Clock size={18} className="text-indigo-600"/> Attendance History</h3>
              <select className="text-xs font-bold border border-gray-200 rounded-lg px-2 py-1 outline-none text-gray-600 bg-white">
                <option>This Month</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Date</th>
                    <th className="p-4 font-bold">Check In</th>
                    <th className="p-4 font-bold">Check Out</th>
                    <th className="p-4 font-bold text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">05-Jun</td>
                    <td className="p-4 font-bold text-gray-600">09:02 AM</td>
                    <td className="p-4 font-bold text-gray-600">06:05 PM</td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-md">Present</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">04-Jun</td>
                    <td className="p-4 font-bold text-gray-600">08:55 AM</td>
                    <td className="p-4 font-bold text-gray-600">06:01 PM</td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-md">Present</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">03-Jun</td>
                    <td className="p-4 font-bold text-orange-600">09:15 AM</td>
                    <td className="p-4 font-bold text-gray-600">06:10 PM</td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2.5 py-1 rounded-md">Late</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">02-Jun</td>
                    <td className="p-4 font-bold text-gray-600">--</td>
                    <td className="p-4 font-bold text-gray-600">--</td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold bg-purple-100 text-purple-700 px-2.5 py-1 rounded-md">Leave</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">01-Jun</td>
                    <td className="p-4 font-bold text-gray-600">08:58 AM</td>
                    <td className="p-4 font-bold text-gray-600">06:05 PM</td>
                    <td className="p-4 text-right">
                      <span className="text-xs font-bold bg-green-100 text-green-700 px-2.5 py-1 rounded-md">Present</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
