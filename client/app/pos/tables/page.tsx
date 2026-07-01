"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import {
  Users, Clock, IndianRupee, CheckCircle2, Loader2,
  ArrowLeftRight, Layers2, Sparkles, X, Plus, UserPlus,
  ChefHat, Wallet, BellRing, RefreshCw, LayoutGrid
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type TableStatus = "available" | "occupied" | "reserved" | "cleaning" | "billing_pending";

type TableData = {
  id: number;
  table_number: string;
  capacity: number;
  status: TableStatus;
  shape: "rectangle" | "circle";
  x_position: number;
  y_position: number;
  zone: string;
  current_order_id: string | null;
  order_total: number | null;
  time_seated: number | null;
};

type WaitlistEntry = {
  id: number;
  customer_name: string;
  customer_phone: string;
  pax: number;
  quoted_wait_time: number;
  wait_minutes: number;
  status: string;
};

// ─── Static Demo Data (until backend seeded) ─────────────────────────────────
const DEMO_TABLES: TableData[] = [
  { id: 1, table_number: "T1", capacity: 2, status: "available",       shape: "circle",    x_position: 80,  y_position: 80,  zone: "Main Dining", current_order_id: null, order_total: null, time_seated: null },
  { id: 2, table_number: "T2", capacity: 4, status: "occupied",        shape: "rectangle", x_position: 220, y_position: 80,  zone: "Main Dining", current_order_id: "ORD-001", order_total: 1480, time_seated: 22 },
  { id: 3, table_number: "T3", capacity: 4, status: "reserved",        shape: "rectangle", x_position: 380, y_position: 80,  zone: "Main Dining", current_order_id: null, order_total: null, time_seated: null },
  { id: 4, table_number: "T4", capacity: 6, status: "occupied",        shape: "rectangle", x_position: 560, y_position: 80,  zone: "Main Dining", current_order_id: "ORD-002", order_total: 3220, time_seated: 45 },
  { id: 5, table_number: "T5", capacity: 2, status: "cleaning",        shape: "circle",    x_position: 80,  y_position: 250, zone: "Main Dining", current_order_id: null, order_total: null, time_seated: null },
  { id: 6, table_number: "T6", capacity: 4, status: "billing_pending", shape: "rectangle", x_position: 220, y_position: 250, zone: "Main Dining", current_order_id: "ORD-003", order_total: 920, time_seated: 68 },
  { id: 7, table_number: "T7", capacity: 2, status: "available",       shape: "circle",    x_position: 380, y_position: 250, zone: "Main Dining", current_order_id: null, order_total: null, time_seated: null },
  { id: 8, table_number: "T8", capacity: 8, status: "occupied",        shape: "rectangle", x_position: 540, y_position: 240, zone: "Main Dining", current_order_id: "ORD-004", order_total: 5640, time_seated: 18 },
  { id: 9,  table_number: "P1", capacity: 4, status: "available",  shape: "rectangle", x_position: 80,  y_position: 80,  zone: "Patio", current_order_id: null, order_total: null, time_seated: null },
  { id: 10, table_number: "P2", capacity: 2, status: "occupied",   shape: "circle",    x_position: 250, y_position: 80,  zone: "Patio", current_order_id: "ORD-005", order_total: 640, time_seated: 12 },
];

const DEMO_WAITLIST: WaitlistEntry[] = [
  { id: 1, customer_name: "Arjun Mehta",   customer_phone: "9876543210", pax: 3, quoted_wait_time: 15, wait_minutes: 8,  status: "waiting" },
  { id: 2, customer_name: "Priya Sharma",  customer_phone: "9123456780", pax: 2, quoted_wait_time: 20, wait_minutes: 15, status: "waiting" },
  { id: 3, customer_name: "Rahul Gupta",   customer_phone: "9988776655", pax: 5, quoted_wait_time: 30, wait_minutes: 22, status: "waiting" },
];

// ─── Status Config ────────────────────────────────────────────────────────────
const STATUS_CONFIG: Record<TableStatus, { label: string; color: string; bg: string; dot: string; ring: string }> = {
  available:       { label: "Available",       color: "text-emerald-700", bg: "bg-emerald-50",  dot: "bg-emerald-500", ring: "ring-emerald-300" },
  occupied:        { label: "Occupied",        color: "text-red-700",     bg: "bg-red-50",      dot: "bg-red-500",     ring: "ring-red-300" },
  reserved:        { label: "Reserved",        color: "text-amber-700",   bg: "bg-amber-50",    dot: "bg-amber-500",   ring: "ring-amber-300" },
  cleaning:        { label: "Cleaning",        color: "text-blue-700",    bg: "bg-blue-50",     dot: "bg-blue-500",    ring: "ring-blue-300" },
  billing_pending: { label: "Billing Pending", color: "text-purple-700",  bg: "bg-purple-50",   dot: "bg-purple-500",  ring: "ring-purple-300" },
};

// ─── Table Card Component ─────────────────────────────────────────────────────
function TableCard({
  table,
  selected,
  onSelect,
  onDragEnd,
}: {
  table: TableData;
  selected: boolean;
  onSelect: (t: TableData) => void;
  onDragEnd: (id: number, x: number, y: number) => void;
}) {
  const cfg = STATUS_CONFIG[table.status];
  const isCircle = table.shape === "circle";
  const dragStart = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    dragStart.current = { mx: e.clientX, my: e.clientY, ox: table.x_position, oy: table.y_position };

    const onMove = (me: MouseEvent) => {
      if (!dragStart.current) return;
      const dx = me.clientX - dragStart.current.mx;
      const dy = me.clientY - dragStart.current.my;
      onDragEnd(table.id, Math.max(0, dragStart.current.ox + dx), Math.max(0, dragStart.current.oy + dy));
    };
    const onUp = () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
  };

  const w = isCircle ? 90 : (table.capacity >= 6 ? 120 : 100);
  const h = isCircle ? 90 : 80;

  return (
    <div
      onMouseDown={handleMouseDown}
      onClick={() => onSelect(table)}
      style={{ left: table.x_position, top: table.y_position, width: w, height: h }}
      className={`absolute cursor-pointer select-none transition-shadow
        ${isCircle ? "rounded-full" : "rounded-2xl"}
        ${selected ? `ring-4 ${cfg.ring} shadow-2xl scale-110` : "ring-2 ring-gray-200 hover:shadow-xl hover:scale-105"}
        ${cfg.bg} flex flex-col items-center justify-center p-2
      `}
    >
      <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot} mb-1`} />
      <span className="font-black text-gray-900 text-sm leading-none">{table.table_number}</span>
      <span className="text-[10px] text-gray-500 font-semibold mt-0.5">{table.capacity}P</span>

      {table.status === "occupied" && table.time_seated !== null && (
        <span className="text-[9px] font-bold text-red-600 mt-0.5 flex items-center gap-0.5">
          <Clock size={8} /> {table.time_seated}m
        </span>
      )}
      {table.status === "billing_pending" && (
        <span className="text-[9px] font-bold text-purple-600 mt-0.5">₹ Bill</span>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export default function TableManagementPage() {
  const formatTime = (timeStr?: string) => {
    if (!timeStr) return "-";
    try {
      const d = new Date(timeStr);
      if (!isNaN(d.getTime())) return d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    } catch(e) {}
    return timeStr;
  };

  const [tables, setTables] = useState<TableData[]>(DEMO_TABLES);
  const [selectedTable, setSelectedTable] = useState<TableData | null>(null);
  const [activeZone, setActiveZone] = useState<string>("Main Dining");
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>(DEMO_WAITLIST);
  const [showWaitlistModal, setShowWaitlistModal] = useState(false);
  const [showActionModal, setShowActionModal] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const [newWaiter, setNewWaiter] = useState({ name: "", phone: "", pax: 2 });
  const [rightPanelTab, setRightPanelTab] = useState<"waitlist" | "reservations">("waitlist");

  const [reservations, setReservations] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tablesRes, resRes] = await Promise.all([
          fetch(`${API_BASE}/api/tables/`, { cache: 'no-store' }),
          fetch(`${API_BASE}/api/reservations/`, { cache: 'no-store' })
        ]);

        if (tablesRes.ok) {
          const data = await tablesRes.json();
          const results = data?.results ?? data;
          if (Array.isArray(results) && results.length > 0) {
            setTables(results);
          }
        }

        if (resRes.ok) {
          const data = await resRes.json();
          const results = data?.results ?? data;
          if (Array.isArray(results)) {
            setReservations(results);
          }
        }
      } catch (e) {
        console.error("Failed to fetch data", e);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const zones = [...new Set(tables.map(t => t.zone || "Main Dining"))];
  const zoneTables = tables.filter(t => t.zone === activeZone);

  // Live KPI stats
  const stats = {
    total: tables.length,
    available: tables.filter(t => t.status === "available").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    reserved: tables.filter(t => t.status === "reserved").length,
    cleaning: tables.filter(t => t.status === "cleaning").length,
    billing: tables.filter(t => t.status === "billing_pending").length,
  };

  const occupancyPct = Math.round((stats.occupied / stats.total) * 100);

  const handleDragEnd = useCallback((id: number, x: number, y: number) => {
    setTables(prev => prev.map(t => t.id === id ? { ...t, x_position: x, y_position: y } : t));
  }, []);

  const handleStatusChange = async (newStatus: TableStatus) => {
    if (!selectedTable) return;
    setActionLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/tables/${selectedTable.id}/`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setTables(prev => prev.map(t => t.id === selectedTable.id ? { ...t, status: newStatus } : t));
        setSelectedTable(prev => prev ? { ...prev, status: newStatus } : prev);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setActionLoading(false);
    }
  };

  const addToWaitlist = () => {
    if (!newWaiter.name) return;
    const entry: WaitlistEntry = {
      id: Date.now(),
      customer_name: newWaiter.name,
      customer_phone: newWaiter.phone,
      pax: newWaiter.pax,
      quoted_wait_time: 20,
      wait_minutes: 0,
      status: "waiting",
    };
    setWaitlist(prev => [...prev, entry]);
    setNewWaiter({ name: "", phone: "", pax: 2 });
  };

  const seatWaitlistGuest = (id: number) => {
    setWaitlist(prev => prev.filter(w => w.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Table Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">Live floor layout · Drag tables to rearrange</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowWaitlistModal(true)} className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 text-white rounded-xl font-bold text-sm hover:bg-purple-700 transition-colors shadow-sm">
            <BellRing size={16} /> Waitlist ({waitlist.length})
          </button>
          <Link href="/pos" className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors shadow-sm">
            <ChefHat size={16} /> Open POS
          </Link>
        </div>
      </header>

      {/* ── KPI Strip ──────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center gap-6 overflow-x-auto">
        {[
          { label: "Total Tables", value: stats.total, color: "text-gray-800", icon: LayoutGrid },
          { label: "Available",    value: stats.available, color: "text-emerald-600", icon: CheckCircle2 },
          { label: "Occupied",     value: stats.occupied,  color: "text-red-600",     icon: Users },
          { label: "Reserved",     value: stats.reserved,  color: "text-amber-600",   icon: Clock },
          { label: "Cleaning",     value: stats.cleaning,  color: "text-blue-600",    icon: Sparkles },
          { label: "Billing",      value: stats.billing,   color: "text-purple-600",  icon: Wallet },
        ].map(kpi => (
          <div key={kpi.label} className="flex items-center gap-2 shrink-0">
            <kpi.icon size={18} className={kpi.color} />
            <span className="text-sm font-bold text-gray-500">{kpi.label}:</span>
            <span className={`text-lg font-black ${kpi.color}`}>{kpi.value}</span>
          </div>
        ))}
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <div className="w-32 h-2.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full transition-all" style={{ width: `${occupancyPct}%` }} />
          </div>
          <span className="text-sm font-bold text-gray-600">{occupancyPct}% Occupancy</span>
        </div>
      </div>

      <div className="flex h-[calc(100vh-145px)]">

        {/* ── Floor Canvas ───────────────────────────────────────────────────── */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Zone tabs */}
          <div className="flex gap-2 px-6 pt-4 pb-2 bg-white border-b border-gray-100">
            {zones.map(zone => (
              <button
                key={zone}
                onClick={() => setActiveZone(zone)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  activeZone === zone
                    ? "bg-gray-900 text-white shadow"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {zone}
              </button>
            ))}
          </div>

          {/* Canvas */}
          <div className="flex-1 relative overflow-auto m-4 bg-white rounded-2xl border-2 border-dashed border-gray-200 shadow-inner"
               style={{ backgroundImage: "radial-gradient(circle, #e5e7eb 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
            {zoneTables.map(table => (
              <TableCard
                key={table.id}
                table={table}
                selected={selectedTable?.id === table.id}
                onSelect={(t) => { setSelectedTable(t); setShowActionModal(true); }}
                onDragEnd={handleDragEnd}
              />
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl px-4 py-3 flex items-center gap-4 shadow-md">
              {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                <div key={key} className="flex items-center gap-1.5">
                  <div className={`w-3 h-3 rounded-full ${cfg.dot}`} />
                  <span className="text-xs font-semibold text-gray-600">{cfg.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Panel: Table Detail / Waitlist / Reservations ──────────────────────────── */}
        <div className="w-80 border-l border-gray-200 bg-white flex flex-col overflow-y-auto">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setRightPanelTab("waitlist")}
              className={`flex-1 py-4 text-sm font-bold border-b-2 transition-colors ${rightPanelTab === "waitlist" ? "border-purple-600 text-purple-700 bg-purple-50/50" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              Waitlist
            </button>
            <button
              onClick={() => setRightPanelTab("reservations")}
              className={`flex-1 py-4 text-sm font-bold border-b-2 transition-colors ${rightPanelTab === "reservations" ? "border-amber-500 text-amber-600 bg-amber-50/50" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              Reservations
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            {rightPanelTab === "waitlist" ? (
              <>
                <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                  <p className="text-xs text-gray-500">{waitlist.length} parties waiting · Est. {waitlist.length > 0 ? waitlist[0].quoted_wait_time : 0} min</p>
                </div>
                {waitlist.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                    <CheckCircle2 size={36} className="mb-2 text-emerald-400" />
                    <p className="font-bold text-sm">No one waiting!</p>
                  </div>
                ) : (
                  waitlist.map((entry, i) => (
                    <div key={entry.id} className="border-b border-gray-100 p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center font-black text-purple-700 text-sm">{i + 1}</div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{entry.customer_name}</p>
                            <p className="text-xs text-gray-500">{entry.customer_phone}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => seatWaitlistGuest(entry.id)}
                          className="px-3 py-1.5 bg-emerald-500 text-white rounded-lg text-xs font-bold hover:bg-emerald-600 transition-colors"
                        >
                          Seat
                        </button>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Users size={12} /> {entry.pax} guests</span>
                        <span className="flex items-center gap-1 text-amber-600 font-bold"><Clock size={12} /> {entry.wait_minutes}m waiting</span>
                      </div>
                    </div>
                  ))
                )}
              </>
            ) : (
              <>
                <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                  <p className="text-xs text-gray-500 font-medium">New / Incoming</p>
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full">New (1)</span>
                </div>
                {reservations.map(res => (
                  <div key={res.id} className="p-4 border-b border-gray-100 bg-amber-50/30">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">RSV-{res.id}</span>
                        <h4 className="font-bold text-gray-900">{res.customer_name || res.name || "Walk-in"}</h4>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-white px-2 py-1 rounded shadow-sm border border-gray-200">
                        <Users size={12} className="text-amber-500" /> {res.pax || 2}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-4 bg-white p-2 rounded border border-gray-100">
                      <div><span className="text-gray-400">Time:</span> <span className="font-semibold text-gray-800">{formatTime(res.reservation_time || res.time)}</span></div>
                      <div><span className="text-gray-400">Occasion:</span> <span className="font-semibold text-amber-600">{res.occasion || "-"}</span></div>
                      {(res.extras || []).length > 0 && (
                        <div className="col-span-2 text-[10px] text-purple-600 font-bold flex gap-1 mt-1">
                          <Sparkles size={10} /> {(res.extras || []).join(", ")}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button className="w-full py-2 bg-gray-900 text-white rounded-lg text-xs font-bold shadow-sm hover:bg-gray-800 transition-colors">
                        Assign Table
                      </button>
                      <div className="flex gap-2">
                        <button className="flex-1 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors">
                          Confirm
                        </button>
                        <button className="flex-1 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors">
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Add to waitlist quick form (only show in waitlist tab) */}
          {rightPanelTab === "waitlist" && (
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <p className="text-xs font-bold text-gray-600 mb-3 uppercase tracking-wider">Add to Waitlist</p>
              <input
                type="text" placeholder="Guest name"
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                value={newWaiter.name} onChange={e => setNewWaiter(p => ({ ...p, name: e.target.value }))}
              />
              <div className="flex gap-2 mb-3">
                <input
                  type="text" placeholder="Phone"
                  className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                  value={newWaiter.phone} onChange={e => setNewWaiter(p => ({ ...p, phone: e.target.value }))}
                />
                <select
                  className="w-20 bg-white border border-gray-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                  value={newWaiter.pax} onChange={e => setNewWaiter(p => ({ ...p, pax: +e.target.value }))}
                >
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}
                </select>
              </div>
              <button
                onClick={addToWaitlist}
                className="w-full py-2.5 bg-purple-600 text-white rounded-xl text-sm font-bold hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <UserPlus size={16} /> Add to Queue
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Table Action Modal ────────────────────────────────────────────────── */}
      {showActionModal && selectedTable && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowActionModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Modal Header */}
            <div className={`p-6 ${STATUS_CONFIG[selectedTable.status].bg} border-b border-gray-100`}>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-black text-gray-900">Table {selectedTable.table_number}</h2>
                <button onClick={() => setShowActionModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-gray-500">
                  <X size={18} />
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1.5 text-gray-600 font-semibold"><Users size={14} /> {selectedTable.capacity} seats</span>
                {selectedTable.time_seated !== null && (
                  <span className="flex items-center gap-1.5 font-bold text-red-600"><Clock size={14} /> {selectedTable.time_seated}m seated</span>
                )}
                {selectedTable.order_total !== null && (
                  <span className="flex items-center gap-1.5 font-bold text-gray-900"><IndianRupee size={14} /> {selectedTable.order_total}</span>
                )}
              </div>
            </div>

            {/* Status Badge */}
            <div className="px-6 py-3 flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${STATUS_CONFIG[selectedTable.status].dot}`} />
              <span className={`text-sm font-bold ${STATUS_CONFIG[selectedTable.status].color}`}>
                {STATUS_CONFIG[selectedTable.status].label}
              </span>
            </div>

            {/* Quick Actions */}
            <div className="px-6 pb-4">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Change Status</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {(["available", "occupied", "reserved", "cleaning", "billing_pending"] as TableStatus[])
                  .filter(s => s !== selectedTable.status)
                  .map(s => {
                    const cfg = STATUS_CONFIG[s];
                    return (
                      <button
                        key={s}
                        disabled={actionLoading}
                        onClick={() => handleStatusChange(s)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition-all border ${cfg.bg} ${cfg.color} border-transparent hover:border-current`}
                      >
                        {actionLoading ? <Loader2 size={14} className="animate-spin" /> : <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />}
                        {cfg.label}
                      </button>
                    );
                  })}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                {selectedTable.status === "available" && (
                  <Link
                    href="/pos"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={16} /> New Order
                  </Link>
                )}
                {selectedTable.status === "occupied" && (
                  <>
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-50 border border-orange-200 text-orange-700 rounded-xl text-sm font-bold hover:bg-orange-100 transition-colors">
                      <ArrowLeftRight size={16} /> Transfer
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-indigo-50 border border-indigo-200 text-indigo-700 rounded-xl text-sm font-bold hover:bg-indigo-100 transition-colors">
                      <Layers2 size={16} /> Merge
                    </button>
                  </>
                )}
                {selectedTable.status === "billing_pending" && (
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors">
                    <Wallet size={16} /> Process Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Waitlist Modal ─────────────────────────────────────────────────────── */}
      {showWaitlistModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowWaitlistModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-black text-gray-900">Full Waitlist</h2>
              <button onClick={() => setShowWaitlistModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500">
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto max-h-96">
              {waitlist.map((entry, i) => (
                <div key={entry.id} className="flex items-center gap-4 p-4 border-b border-gray-100 hover:bg-gray-50">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center font-black text-purple-700">{i + 1}</div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{entry.customer_name}</p>
                    <div className="flex gap-3 text-xs text-gray-500 mt-0.5">
                      <span>{entry.customer_phone}</span>
                      <span className="flex items-center gap-1"><Users size={10} /> {entry.pax} guests</span>
                      <span className="flex items-center gap-1 text-amber-600 font-bold"><Clock size={10} /> {entry.wait_minutes}m</span>
                    </div>
                  </div>
                  <button
                    onClick={() => seatWaitlistGuest(entry.id)}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-colors"
                  >
                    Seat Now
                  </button>
                </div>
              ))}
              {waitlist.length === 0 && (
                <div className="flex flex-col items-center py-12 text-gray-400">
                  <CheckCircle2 size={40} className="text-emerald-400 mb-2" />
                  <p className="font-bold">Queue is empty!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
