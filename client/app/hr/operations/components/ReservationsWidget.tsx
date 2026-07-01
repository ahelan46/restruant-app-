import React from "react";
import { Calendar, User, Clock, Check, X, Sparkles, ChefHat, BellRing } from "lucide-react";

export default function ReservationsWidget({ reservations }: { reservations: any[] }) {
  const upcomingReservations = reservations.filter(r => r.status === "pending" || r.status === "confirmed").slice(0, 2);

  const formatTime = (timeStr?: string) => {
    if (!timeStr) return "-";
    
    if (/[ap]m/i.test(timeStr)) return timeStr;

    const timeMatch = timeStr.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (timeMatch) {
      const h = parseInt(timeMatch[1], 10);
      const m = timeMatch[2];
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${h12}:${m} ${ampm}`;
    }

    try {
      const safeStr = timeStr.replace(' ', 'T');
      const d = new Date(safeStr);
      if (!isNaN(d.getTime())) return d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    } catch(e) {}
    
    return timeStr;
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full">
      {/* Upcoming Reservations Highlights */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4 tracking-tight">
          <BellRing className="text-amber-500" size={20} /> Upcoming Reservations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingReservations.map((res: any, i: number) => {
            const isPending = res.status === "pending";
            return (
              <div key={`upcoming-${i}`} className={`p-4 rounded-xl border ${isPending ? 'bg-amber-50/50 border-amber-200' : 'bg-emerald-50/50 border-emerald-200'} flex items-start justify-between relative overflow-hidden group`}>
                {isPending && <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />}
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className={`w-14 h-14 rounded-full flex flex-col items-center justify-center border shadow-sm shrink-0 ${isPending ? 'bg-white border-amber-200 text-amber-600' : 'bg-white border-emerald-200 text-emerald-600'}`}>
                    <Clock size={16} className="mb-0.5" />
                    <span className="text-[10px] font-black">{formatTime(res.reservation_time || res.time)}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">{res.customer_name || res.name}</h3>
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mt-1">
                      <span className="flex items-center gap-1"><User size={12} /> {res.pax} Guests</span>
                      <span>•</span>
                      <span>{res.table_number || (res.table ? `Table ${res.table}` : "Unassigned")}</span>
                    </div>
                    {res.extras && res.extras.length > 0 && (
                      <p className="text-[10px] font-bold text-purple-600 flex items-center gap-1 mt-1.5">
                        <Sparkles size={10} /> {res.extras[0]}
                      </p>
                    )}
                    {res.created_at && (
                      <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-wide">
                        Booked: {formatTime(res.created_at)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2 relative z-10">
                  <span className={`px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-widest text-center border ${isPending ? 'bg-amber-100 text-amber-700 border-amber-300' : 'bg-emerald-100 text-emerald-700 border-emerald-300'}`}>
                    {res.status}
                  </span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity justify-end">
                    {isPending && (
                      <button className="p-1.5 bg-white text-emerald-600 border border-emerald-200 rounded hover:bg-emerald-50 shadow-sm" title="Confirm">
                        <Check size={14} />
                      </button>
                    )}
                    <button className="p-1.5 bg-white text-blue-600 border border-blue-200 rounded hover:bg-blue-50 shadow-sm" title="Assign Table">
                      <ChefHat size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {upcomingReservations.length === 0 && (
            <div className="col-span-full py-6 text-center text-slate-500 text-sm font-medium border border-dashed border-slate-200 rounded-xl">
              No upcoming reservations at this time.
            </div>
          )}
        </div>
      </div>

      {/* All Reservations Table */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex-1">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
              <Calendar className="text-purple-600" size={24} /> All Reservations
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-1">Comprehensive view of today's bookings.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-bold rounded-lg shadow-sm">
              {reservations.filter(r => r.status === 'pending').length} Pending
            </span>
            <span className="px-3 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 text-xs font-bold rounded-lg shadow-sm">
              TODAY
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="border-b-2 border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 px-4">Time</th>
                <th className="pb-3 px-4">Customer Details</th>
                <th className="pb-3 px-4">Table & Guests</th>
                <th className="pb-3 px-4">Occasion & Extras</th>
                <th className="pb-3 px-4">Status</th>
                <th className="pb-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reservations.map((res: any, i: number) => {
                let statusStyles = "bg-blue-50 text-blue-700 border-blue-200";
                if (res.status === "confirmed") statusStyles = "bg-emerald-50 text-emerald-700 border-emerald-200";
                if (res.status === "seated") statusStyles = "bg-slate-100 text-slate-600 border-slate-200";
                if (res.status === "cancelled") statusStyles = "bg-rose-50 text-rose-700 border-rose-200";
                if (res.status === "pending") statusStyles = "bg-amber-50 text-amber-700 border-amber-200";

                return (
                  <tr key={`all-${i}`} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-slate-400" />
                          <span className="text-sm font-bold text-slate-700">{formatTime(res.reservation_time || res.time)}</span>
                        </div>
                        {res.created_at && (
                          <div className="text-[10px] font-bold text-slate-400 ml-5 tracking-wide uppercase">
                            Booked: {formatTime(res.created_at)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-bold text-slate-800 text-sm">{res.customer_name || res.name}</p>
                      <p className="text-xs text-slate-500 font-medium">{res.customer_phone || `RSV-10${i+1}`}</p>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-bold border border-slate-200">
                          {res.table_number || (res.table ? `Table ${res.table}` : "Unassigned")}
                        </span>
                        <span className="flex items-center gap-1 text-xs font-bold text-slate-600">
                          <User size={12} className="text-slate-400" /> {res.pax}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {res.occasion ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-amber-600">{res.occasion}</span>
                          {res.extras && res.extras.length > 0 && (
                            <span className="text-[10px] font-bold text-purple-600 flex items-center gap-1">
                              <Sparkles size={10} /> {res.extras.join(", ")}
                            </span>
                          )}
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded border text-[10px] font-black uppercase tracking-widest ${statusStyles}`}>
                        {res.status || "Pending"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="flex items-center justify-center p-2 text-emerald-600 hover:bg-emerald-50 border border-transparent hover:border-emerald-200 rounded-lg transition-all" title="Confirm/Seat">
                          <Check size={16} />
                        </button>
                        <button className="flex items-center justify-center p-2 text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-200 rounded-lg transition-all" title="Assign Table">
                          <ChefHat size={16} />
                        </button>
                        <button className="flex items-center justify-center p-2 text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-lg transition-all" title="Cancel">
                          <X size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {reservations.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12">
                    <div className="flex flex-col items-center justify-center text-center">
                      <Calendar className="text-slate-400 w-10 h-10 mb-3" />
                      <p className="text-slate-600 font-bold">No reservations today</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
