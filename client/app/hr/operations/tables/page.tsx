"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Users, Clock, CheckCircle2, Wallet, Sparkles, LayoutGrid,
  ArrowUpRight, RefreshCw, ChevronRight, TrendingUp, AlertTriangle, Loader2, Calendar,
  Plus, X, Building2, Hash
} from "lucide-react";

type TableStatus = "available" | "occupied" | "reserved" | "cleaning" | "billing_pending";

const STATUS_CONFIG: Record<TableStatus, { label: string; badgeClass: string; dot: string }> = {
  available: { label: "Available", badgeClass: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  occupied: { label: "Occupied", badgeClass: "bg-red-100 text-red-700", dot: "bg-red-500" },
  reserved: { label: "Reserved", badgeClass: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  cleaning: { label: "Cleaning", badgeClass: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
  billing_pending: { label: "Billing Pending", badgeClass: "bg-purple-100 text-purple-700", dot: "bg-purple-500" },
};

type TableRow = {
  id: number;
  table_number: string;
  capacity: number;
  status: TableStatus;
  floor: string;
  zone: string;
  time_seated: number | null;
  order_total: number | null;
};

type ReservationRow = {
  id: number;
  customer_name: string;
  customer_phone: string;
  pax: number;
  reservation_time: string;
  status: string;
  created_at: string;
};

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export default function HRTablesPage() {
  const [tables, setTables] = useState<TableRow[]>([]);
  const [reservations, setReservations] = useState<ReservationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<TableStatus | "all">("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Fetch tables
      const tablesRes = await fetch(`${API_BASE}/api/tables/`, { cache: 'no-store' });
      if (tablesRes.ok) {
        const data = await tablesRes.json();
        const results = data?.results ?? data;
        setTables(
          (Array.isArray(results) ? results : []).map((t: any) => ({
            id: t.id,
            table_number: t.table_number,
            capacity: t.capacity,
            status: t.status as TableStatus,
            zone: t.zone || "Main Dining",
            floor: t.floor || "Ground Floor",
            time_seated: null,
            order_total: null,
          }))
        );
      }

      // Fetch reservations (today + upcoming, confirmed/waiting)
      const resRes = await fetch(`${API_BASE}/api/reservations/`, { cache: 'no-store' });
      if (resRes.ok) {
        const data = await resRes.json();
        const results = data?.results ?? data;
        setReservations(Array.isArray(results) ? results : []);
      }
    } catch (e) {
      console.error("Failed to fetch table data:", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [fetchData]);


  const stats = {
    total: tables.length,
    available: tables.filter(t => t.status === "available").length,
    occupied: tables.filter(t => t.status === "occupied").length,
    reserved: tables.filter(t => t.status === "reserved").length,
    cleaning: tables.filter(t => t.status === "cleaning").length,
    billing: tables.filter(t => t.status === "billing_pending").length,
    revenue: tables.reduce((a, t) => a + (t.order_total ?? 0), 0),
  };

  const filtered = filter === "all" ? tables : tables.filter(t => t.status === filter);
  const occupancyPct = tables.length > 0 ? Math.round((stats.occupied / tables.length) * 100) : 0;

  // Upcoming reservations (confirmed/waiting, sorted by newest created_at so updates are instantly visible)
  const upcomingReservations = reservations
    .filter(r => r.status !== "seated" && r.status !== "cancelled")
    .sort((a, b) => new Date(b.created_at || b.reservation_time).getTime() - new Date(a.created_at || a.reservation_time).getTime())
    .slice(0, 5);

  return (
    <div>
      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Table Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Live occupancy status across all zones</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Plus size={16} /> Add Tables
          </button>
          <Link
            href="/pos/tables"
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
          >
            <LayoutGrid size={16} /> Floor Layout <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[
          { label: "Total", value: stats.total, icon: LayoutGrid, grad: "from-gray-500 to-gray-600" },
          { label: "Available", value: stats.available, icon: CheckCircle2, grad: "from-emerald-400 to-emerald-600" },
          { label: "Occupied", value: stats.occupied, icon: Users, grad: "from-red-400 to-red-600" },
          { label: "Reserved", value: stats.reserved, icon: Clock, grad: "from-amber-400 to-amber-600" },
          { label: "Cleaning", value: stats.cleaning, icon: Sparkles, grad: "from-blue-400 to-blue-600" },
          { label: "Billing", value: stats.billing, icon: Wallet, grad: "from-purple-400 to-purple-600" },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-2">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.grad} flex items-center justify-center`}>
              <kpi.icon size={20} className="text-white" />
            </div>
            <p className="text-sm text-gray-500 font-semibold">{kpi.label}</p>
            <p className="text-2xl font-black text-gray-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Occupancy + Revenue */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-gray-900">Live Occupancy</h3>
            <span className="text-2xl font-black text-red-600">{occupancyPct}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-4">
            <div className="h-full rounded-full bg-gradient-to-r from-red-400 to-red-600 transition-all" style={{ width: `${occupancyPct}%` }} />
          </div>
          <div className="grid grid-cols-5 gap-2">
            {(Object.entries(STATUS_CONFIG) as [TableStatus, any][]).map(([key, cfg]) => (
              <div key={key} className="text-center">
                <div className={`w-2 h-2 rounded-full ${cfg.dot} mx-auto mb-1`} />
                <p className="text-[10px] text-gray-500 font-semibold">{cfg.label.split(" ")[0]}</p>
                <p className="text-sm font-black text-gray-900">{tables.filter(t => t.status === key).length}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-gray-900">Active Revenue</h3>
            <TrendingUp size={18} className="text-emerald-500" />
          </div>
          <p className="text-4xl font-black text-gray-900 mb-2">₹{stats.revenue.toLocaleString()}</p>
          <p className="text-sm text-gray-500 mb-4">In {stats.occupied} open orders right now</p>
          {stats.billing > 0 && (
            <div className="flex items-center gap-3 bg-purple-50 border border-purple-200 rounded-xl p-3">
              <AlertTriangle size={18} className="text-purple-600 shrink-0" />
              <p className="text-sm text-purple-700 font-semibold">{stats.billing} table(s) awaiting billing</p>
            </div>
          )}
        </div>
      </div>
 {/* Upcoming Reservations from Customer Bookings */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
              <Calendar size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-black text-gray-900">Upcoming Reservations</h3>
              <p className="text-xs text-gray-500">Booked from the restaurant page</p>
            </div>
          </div>
          <span className="bg-amber-100 text-amber-700 font-bold text-xs px-3 py-1 rounded-full">{upcomingReservations.length} upcoming</span>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 size={28} className="animate-spin text-gray-400" />
          </div>
        ) : upcomingReservations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-400">
            <Calendar size={40} className="mb-3 opacity-30" />
            <p className="font-bold text-sm">No upcoming reservations</p>
            <p className="text-xs mt-1">Customer bookings will appear here in real-time</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {upcomingReservations.map(r => {
              const parseDate = (dateStr?: string) => {
                if (!dateStr) return new Date();
                const timeMatch = dateStr.match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
                if (timeMatch) {
                  const today = new Date();
                  today.setHours(parseInt(timeMatch[1], 10), parseInt(timeMatch[2], 10), parseInt(timeMatch[3] || '0', 10));
                  return today;
                }
                const safeStr = dateStr.replace(' ', 'T');
                const d = new Date(safeStr);
                return isNaN(d.getTime()) ? new Date() : d;
              };
              const dt = parseDate(r.reservation_time);
              const isToday = dt.toDateString() === new Date().toDateString();
              return (
                <div key={r.id} className="flex items-center gap-4 px-6 py-4 hover:bg-amber-50/40 transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex flex-col items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-amber-600 leading-tight">{dt.toLocaleString('en', { month: 'short' })}</span>
                    <span className="text-lg font-black text-amber-700 leading-tight">{dt.getDate()}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{r.customer_name}</span>
                      {isToday && (
                        <span className="text-[10px] font-black bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase tracking-wider">Today</span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-0.5 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><Users size={11} /> {r.pax} guests</span>
                      <span className="flex items-center gap-1"><Clock size={11} /> {dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {r.created_at && (
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                          Booked: {parseDate(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                      {r.customer_phone && <span>{r.customer_phone}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${r.status === 'confirmed' ? 'bg-amber-100 text-amber-700' :
                        r.status === 'waiting' ? 'bg-gray-100 text-gray-600' :
                          'bg-emerald-100 text-emerald-700'
                      }`}>{r.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {/* Table List */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-wrap gap-3">
          <h3 className="font-black text-gray-900">All Tables</h3>
          <div className="flex items-center gap-2 overflow-x-auto">
            <button onClick={() => setFilter("all")} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${filter === "all" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
              All ({tables.length})
            </button>
            {(Object.keys(STATUS_CONFIG) as TableStatus[]).map(s => (
              <button key={s} onClick={() => setFilter(s)} className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap ${filter === s ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {STATUS_CONFIG[s].label} ({tables.filter(t => t.status === s).length})
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map(table => {
            const cfg = STATUS_CONFIG[table.status];
            return (
              <div key={table.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm ${cfg.badgeClass}`}>
                  {table.table_number}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900 text-sm">Table {table.table_number}</span>
                    <span className="text-xs text-gray-400">· {table.floor} · {table.zone}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Users size={11} /> {table.capacity} seats</span>
                    {table.time_seated !== null && (
                      <span className={`flex items-center gap-1 font-bold ${table.time_seated > 60 ? "text-red-600" : "text-amber-600"}`}>
                        <Clock size={11} /> {table.time_seated}m
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {table.order_total !== null && (
                    <span className="font-black text-gray-900 text-sm">₹{table.order_total.toLocaleString()}</span>
                  )}
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${cfg.badgeClass}`}>{cfg.label}</span>
                  <Link href="/pos/tables" className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">
                    <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

     

      {/* ── Add Tables Modal ─────────────────────────────────────────────────── */}
      {showAddModal && (
        <AddTablesModal
          onClose={() => setShowAddModal(false)}
          onSuccess={() => { setShowAddModal(false); fetchData(); }}
        />
      )}
    </div>
  );
}

// ─── Add Tables Modal Component ───────────────────────────────────────────────
function AddTablesModal({ onClose, onSuccess }: { onClose: () => void; onSuccess: () => void }) {
  const [floor, setFloor] = useState("Ground Floor");
  const [zone, setZone] = useState("Main Dining");
  const [tableCount, setTableCount] = useState(4);
  const [startingNumber, setStartingNumber] = useState(1);
  const [capacity, setCapacity] = useState(4);
  const [shape, setShape] = useState<"rectangle" | "circle">("rectangle");
  const [isAc, setIsAc] = useState(true);
  const [bookingDuration, setBookingDuration] = useState(60);
  const [overtimeRate, setOvertimeRate] = useState(5.00);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const FLOOR_PRESETS = ["Ground Floor", "First Floor", "Second Floor", "Rooftop"];
  const ZONE_PRESETS = ["Main Dining", "Patio", "Bar", "Private Room", "Banquet Hall"];
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

  const handleSave = async () => {
    if (!floor.trim()) { setError("Please enter a floor level."); return; }
    if (!zone.trim()) { setError("Please enter a zone/area name."); return; }
    if (tableCount < 1 || tableCount > 50) { setError("Table count must be between 1 and 50."); return; }
    setSaving(true);
    setError("");

    let created = 0;
    const COLS = 4;
    const GAP = 130;

    for (let i = 0; i < tableCount; i++) {
      const tableNumber = String(startingNumber + i);
      const payload = {
        table_number: tableNumber,
        capacity,
        status: "available",
        shape,
        floor,
        zone,
        x_position: (i % COLS) * GAP + 80,
        y_position: Math.floor(i / COLS) * GAP + 80,
        is_ac: isAc,
        booking_duration: bookingDuration,
        overtime_rate_per_minute: overtimeRate,
      };

      try {
        const res = await fetch(`${API_BASE}/api/tables/`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (res.ok) created++;
      } catch {
        // skip duplicates silently
      }
      setProgress(Math.round(((i + 1) / tableCount) * 100));
    }

    setSaving(false);
    if (created > 0) {
      onSuccess();
    } else {
      setError(`No tables were created. They may already exist (T${startingNumber}–T${startingNumber + tableCount - 1}).`);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-black text-gray-900">Add Tables</h2>
            <p className="text-sm text-gray-500 mt-0.5">Configure a floor/zone with tables</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700 font-medium">
              {error}
            </div>
          )}

          {/* Floor Name */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Floor Level
            </label>
            <div className="flex gap-2 flex-wrap mb-2">
              {FLOOR_PRESETS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFloor(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${floor === f
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Or type a custom floor level..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
            />
          </div>

          {/* Zone Name */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Zone / Area Name
            </label>
            <div className="flex gap-2 flex-wrap mb-2">
              {ZONE_PRESETS.map((z) => (
                <button
                  key={z}
                  onClick={() => setZone(z)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${zone === z
                      ? "bg-gray-900 text-white border-gray-900"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    }`}
                >
                  {z}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Or type a custom zone name..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
            />
          </div>

          {/* Table Count + Starting Number */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Number of Tables
              </label>
              <input
                type="number"
                min={1}
                max={50}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={tableCount}
                onChange={(e) => setTableCount(Math.max(1, Math.min(50, +e.target.value)))}
              />
              <p className="text-xs text-gray-400 mt-1">Max 50 per batch</p>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Starting Table No.
              </label>
              <input
                type="number"
                min={1}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={startingNumber}
                onChange={(e) => setStartingNumber(Math.max(1, +e.target.value))}
              />
            </div>
          </div>

          {/* Capacity + Shape */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Seats per Table
              </label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={capacity}
                onChange={(e) => setCapacity(+e.target.value)}
              >
                {[2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                  <option key={n} value={n}>{n} seats</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Table Shape
              </label>
              <div className="flex gap-2">
                {(["rectangle", "circle"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setShape(s)}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${shape === s
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                      }`}
                  >
                    {s === "rectangle" ? "▭ Rect" : "◯ Round"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* New Fields: Type, Duration, Overtime */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Type (A/C)
              </label>
              <select
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={isAc ? "true" : "false"}
                onChange={(e) => setIsAc(e.target.value === "true")}
              >
                <option value="true">A/C</option>
                <option value="false">Non A/C</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Default Duration
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={bookingDuration}
                  onChange={(e) => setBookingDuration(Math.max(1, +e.target.value))}
                />
                <span className="absolute right-4 top-3 text-gray-400 text-xs font-bold">mins</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Overtime Rate
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-400 text-sm font-bold">₹</span>
              <input
                type="number"
                step="0.5"
                min={0}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-8 pr-4 py-3 text-sm font-bold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={overtimeRate}
                onChange={(e) => setOvertimeRate(Math.max(0, +e.target.value))}
              />
              <span className="absolute right-4 top-3 text-gray-400 text-xs font-bold">/min</span>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Preview</p>
            <p className="text-sm text-gray-700 font-medium">
              Will create <span className="font-black text-gray-900">{tableCount}</span> tables (
              <span className="font-black text-blue-600">T{startingNumber}</span> to{" "}
              <span className="font-black text-blue-600">T{startingNumber + tableCount - 1}</span>) in{" "}
              <span className="font-black text-emerald-600">"{zone}"</span> zone,{" "}
              each with <span className="font-black">{capacity} seats</span>.
            </p>
          </div>

          {/* Progress bar during save */}
          {saving && (
            <div>
              <div className="flex justify-between text-xs text-gray-500 font-semibold mb-1">
                <span>Creating tables...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {saving ? (
              <><Loader2 size={16} className="animate-spin" /> Creating...</>
            ) : (
              <><Plus size={16} /> Create {tableCount} Table{tableCount > 1 ? "s" : ""}</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
