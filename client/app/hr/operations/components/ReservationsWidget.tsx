import React from "react";
import { Calendar, User, Clock, Check, X } from "lucide-react";

export default function ReservationsWidget({ reservations }: { reservations: any[] }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col h-full w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
            <Calendar className="text-purple-600" size={24} /> Reservations
          </h2>
          <p className="text-sm font-medium text-slate-500 mt-1">Manage today's table bookings.</p>
        </div>
        <span className="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold rounded-lg shadow-sm">
          TODAY
        </span>
      </div>

      <div className="flex flex-col gap-4 overflow-auto custom-scrollbar pr-2 pb-4">
        {reservations.map((res: any, i: number) => {
          let statusStyles = "bg-blue-50 text-blue-700 border-blue-200";
          if (res.status === "confirmed") statusStyles = "bg-emerald-50 text-emerald-700 border-emerald-200";
          if (res.status === "seated") statusStyles = "bg-slate-100 text-slate-600 border-slate-200";
          if (res.status === "cancelled") statusStyles = "bg-rose-50 text-rose-700 border-rose-200";

          return (
            <div key={i} className="flex flex-col md:flex-row md:justify-between md:items-center p-5 border border-slate-200 rounded-2xl hover:border-slate-300 transition-colors cursor-pointer bg-slate-50 group shadow-sm hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center text-slate-500 group-hover:text-purple-600 group-hover:border-purple-200 transition-colors">
                  <Clock size={16} className="mb-0.5" />
                  <span className="text-[10px] font-bold">{res.time}</span>
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm mb-1">{res.name}</p>
                  <p className="flex items-center gap-2 text-[10px] font-black text-slate-500 tracking-widest uppercase">
                    <span className="flex items-center gap-1"><User size={12}/> {res.pax}</span>
                    <span>•</span>
                    <span className={`px-2 py-0.5 rounded border ${statusStyles}`}>{res.status || "Waiting"}</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 md:mt-0 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 rounded-lg transition-all" title="Confirm/Seat">
                  <Check size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-lg transition-all" title="Cancel">
                  <X size={18} />
                </button>
              </div>
            </div>
          );
        })}
        {reservations.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 border-2 border-dashed border-slate-200 bg-slate-50 rounded-2xl text-center">
            <Calendar className="text-slate-400 w-10 h-10 mb-3" />
            <p className="text-slate-600 font-bold">No reservations today</p>
          </div>
        )}
      </div>
    </div>
  );
}
