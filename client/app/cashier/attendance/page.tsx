"use client";

import React, { useState, useEffect } from "react";
import { 
  Clock, 
  LogIn, 
  LogOut, 
  Coffee,
  CheckCircle2,
  CalendarDays
} from "lucide-react";
import { usePolling } from "../../hooks/usePolling";
import { httpClient } from "../../lib/authService";
import { toast } from "react-hot-toast";

export default function AttendancePage() {
  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [clockedIn, setClockedIn] = useState(true);
  const [onBreak, setOnBreak] = useState(false);

  useEffect(() => {
    setCurrentTime(new Date());
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const { data: fetchedAttendance, mutate } = usePolling<any[]>('/api/hr/attendance/', 60000);

  const attendanceLog = fetchedAttendance?.map((a: any) => ({
    type: a.clock_out ? "Clock Out" : "Clock In",
    time: new Date(a.clock_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    status: a.status || "Present"
  })) || [];

  const handleMarkAttendance = async (actionType: 'clock_in' | 'clock_out' | 'break_start' | 'break_end') => {
    try {
      await httpClient.post('/api/hr/attendance/mark/', { action: actionType });
      if (actionType === 'clock_in') setClockedIn(true);
      if (actionType === 'clock_out') setClockedIn(false);
      if (actionType === 'break_start') setOnBreak(true);
      if (actionType === 'break_end') setOnBreak(false);
      toast.success(`Successfully marked ${actionType.replace('_', ' ')}`);
      mutate();
    } catch (error) {
      toast.error("Failed to mark attendance.");
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up pb-10 space-y-8 relative z-10">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 p-8 text-white shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-blue-500/10 opacity-60 group-hover:opacity-80 transition-opacity duration-700"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-[80px]"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">Attendance</h2>
            <p className="text-cyan-400/80 font-medium mt-2 text-lg">Clock in, clock out, and manage your breaks.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Time Clock Action Area */}
        <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-10 flex flex-col items-center justify-center relative overflow-hidden h-[500px]">
          
          <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
            <Clock className="h-64 w-64 text-cyan-400" />
          </div>

          <div className="relative z-10 text-center space-y-3 mb-12">
            <h3 className="text-sm font-black uppercase tracking-widest text-cyan-400/70">Current Time</h3>
            <div className="text-6xl sm:text-7xl font-black text-white font-mono tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
              {currentTime ? formatTime(currentTime) : "--:--:--"}
            </div>
            <p className="text-slate-400 font-bold text-lg tracking-wide uppercase">
              {currentTime ? formatDate(currentTime) : "..."}
            </p>
          </div>

          <div className="relative z-10 w-full max-w-sm space-y-5">
            {!clockedIn ? (
              <button 
                onClick={() => handleMarkAttendance('clock_in')}
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-300 text-slate-950 py-5 rounded-2xl font-black text-xl transition-all shadow-[0_0_20px_rgba(52,211,153,0.3)] hover:shadow-[0_0_30px_rgba(52,211,153,0.5)] hover:-translate-y-1"
              >
                <LogIn className="h-6 w-6" /> CLOCK IN
              </button>
            ) : (
              <>
                <button 
                  onClick={() => handleMarkAttendance('clock_out')}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white py-5 rounded-2xl font-black text-xl transition-all shadow-[0_0_20px_rgba(225,29,72,0.3)] hover:shadow-[0_0_30px_rgba(225,29,72,0.5)] hover:-translate-y-1"
                >
                  <LogOut className="h-6 w-6" /> CLOCK OUT
                </button>
                <button 
                  onClick={() => handleMarkAttendance(onBreak ? 'break_end' : 'break_start')}
                  className={`w-full flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-lg transition-all border-2 ${
                    onBreak 
                      ? "bg-amber-500/10 border-amber-500/50 text-amber-400 hover:bg-amber-500 hover:text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
                      : "bg-white/5 border-white/10 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/10"
                  }`}
                >
                  <Coffee className="h-6 w-6" /> {onBreak ? "END BREAK" : "START BREAK"}
                </button>
              </>
            )}
          </div>

          <div className="relative z-10 mt-10">
            <span className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black tracking-widest uppercase border shadow-lg ${
              !clockedIn ? "bg-slate-800/50 text-slate-400 border-white/10" :
              onBreak ? "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.1)]" :
              "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.1)]"
            }`}>
              <CheckCircle2 className="h-4 w-4" /> 
              {!clockedIn ? "NOT CLOCKED IN" : onBreak ? "ON BREAK" : "CURRENTLY CLOCKED IN"}
            </span>
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] p-8 flex flex-col h-[500px]">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
              <CalendarDays className="h-6 w-6 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-black text-white">Today's Activity Log</h3>
          </div>

          <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar-light relative">
            {/* Timeline Line */}
            <div className="absolute left-[1.35rem] top-4 bottom-4 w-0.5 bg-white/10 z-0 rounded-full"></div>
            
            <div className="space-y-6 relative z-10">
              {attendanceLog.map((log, idx) => (
                <div key={idx} className="flex gap-5 group">
                  <div className={`mt-1.5 w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-4 border-slate-950 shadow-lg transition-transform group-hover:scale-110 ${
                    log.type.includes("Clock In") ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                    log.type.includes("Break") ? "bg-amber-500/20 text-amber-400 border-amber-500/30" :
                    "bg-rose-500/20 text-rose-400 border-rose-500/30"
                  }`}>
                    {log.type.includes("Clock In") && <LogIn className="h-4 w-4" />}
                    {log.type.includes("Break") && <Coffee className="h-4 w-4" />}
                    {log.type.includes("Clock Out") && <LogOut className="h-4 w-4" />}
                  </div>
                  
                  <div className="bg-white/5 hover:bg-white/10 p-5 rounded-2xl border border-white/10 flex-1 shadow-sm transition-colors">
                    <h4 className="font-black text-white text-lg">{log.type}</h4>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm font-bold text-slate-400">{log.time}</span>
                      <span className="text-xs font-black uppercase tracking-widest text-slate-500 bg-slate-950/50 px-3 py-1 rounded-lg border border-white/5">{log.status}</span>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="flex gap-5 group">
                  <div className="mt-1.5 w-11 h-11 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shrink-0 border-4 border-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.5)] animate-pulse">
                    <Clock className="h-5 w-5" />
                  </div>
                  
                  <div className="bg-cyan-500/5 p-5 rounded-2xl border border-cyan-500/20 flex-1 border-dashed">
                    <h4 className="font-black text-cyan-400 text-lg">Current Status</h4>
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm font-black tracking-widest uppercase text-cyan-500/70 animate-pulse">Active...</span>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
