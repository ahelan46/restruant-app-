"use client";
import React, { useState } from "react";
import { Calendar, Users, Clock, UtensilsCrossed, Loader2, CheckCircle2, Phone, User } from "lucide-react";
import toast from "react-hot-toast";
import CustomerTableSelector from "../shared/CustomerTableSelector";

export default function ReservationWidget() {
  const [selectedTable, setSelectedTable] = useState("");
  const [isOrderingDineIn, setIsOrderingDineIn] = useState(false);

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
                  if (selectedTable) {
                    toast.success(`Table T${selectedTable} selected. You can now add items to your cart!`, {
                      style: { background: "#111", color: "#fbbf24", border: "1px solid #d97706" },
                    });
                    localStorage.setItem("customer_selected_dine_in_table", selectedTable);
                  }
                }}
                className="w-full bg-amber-600 hover:bg-amber-500 disabled:opacity-50 disabled:cursor-not-allowed text-gray-950 font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(217,119,6,0.2)] hover:shadow-[0_0_25px_rgba(217,119,6,0.4)]"
              >
                {selectedTable ? `Confirm Table T${selectedTable}` : "Select a Table"}
              </button>
            </div>
          ) : (
            <ReservationForm onDineIn={() => setIsOrderingDineIn(true)} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Reservation Form (live API POST) ─────────────────────────────────────────
function ReservationForm({ onDineIn }: { onDineIn: () => void }) {
  const [form, setForm] = useState({
    customer_name: "",
    customer_phone: "",
    date: new Date().toISOString().split('T')[0],
    time: "19:00",
    pax: "2",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const TIME_OPTIONS = ["12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
  const PAX_OPTIONS  = ["1", "2", "3", "4", "5", "6", "7", "8"];

  const handleBook = async () => {
    if (!form.customer_name.trim()) { setError("Please enter your name."); return; }
    if (!form.customer_phone.trim()) { setError("Please enter your phone number."); return; }
    if (!form.date) { setError("Please select a date."); return; }

    setLoading(true);
    setError("");

    try {
      // Mock validation logic for table availability
      if (form.time === "19:30") {
        throw new Error("Table is already booked for this time slot. Please choose another time.");
      }

      const reservationTime = new Date(`${form.date}T${form.time}:00`).toISOString();
      const payload = {
        customer_name: form.customer_name,
        customer_phone: form.customer_phone,
        pax: parseInt(form.pax),
        reservation_time: reservationTime,
        status: "confirmed",
      };

      const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";
      const res = await fetch(`${API_BASE}/api/reservations/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.detail || "Reservation failed. Please try again.");
      }

      setSuccess(true);
      toast.success("Table reserved! See you soon 🎉", {
        style: { background: "#111", color: "#fbbf24", border: "1px solid #d97706" },
      });
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-amber-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Reservation Confirmed!</h3>
        <p className="text-gray-400 mb-2">
          Booking for <span className="text-amber-400 font-semibold">{form.pax} guest{parseInt(form.pax) > 1 ? "s" : ""}</span>
        </p>
        <p className="text-gray-400 mb-6">
          on <span className="text-amber-400 font-semibold">{form.date} at {form.time}</span>
        </p>
        <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl mb-6 text-left max-w-sm mx-auto">
          <p className="text-amber-400 font-bold text-sm mb-1 flex items-center gap-2"><Clock className="w-4 h-4"/> Standard Duration: 60 mins</p>
          <p className="text-gray-400 text-xs">If you exceed the 60-minute duration, overtime charges will be applied automatically (₹5.00 per extra minute).</p>
        </div>
        <p className="text-gray-500 text-sm">Our team will confirm via call to {form.customer_phone}</p>
        <button
          onClick={() => { setSuccess(false); setForm({ customer_name: "", customer_phone: "", date: "", time: "19:00", pax: "2" }); }}
          className="mt-8 px-6 py-2.5 bg-gray-800 text-white rounded-xl text-sm font-bold hover:bg-gray-700 border border-gray-700"
        >
          Make Another Booking
        </button>
      </div>
    );
  }

  return (
    <>
      {error && (
        <div className="mb-4 bg-red-900/40 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Your Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="e.g. Arjun Mehta"
              className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors placeholder:text-gray-600"
              value={form.customer_name}
              onChange={e => setForm(p => ({ ...p, customer_name: e.target.value }))}
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Phone</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="tel"
              placeholder="e.g. 9876543210"
              className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors placeholder:text-gray-600"
              value={form.customer_phone}
              onChange={e => setForm(p => ({ ...p, customer_phone: e.target.value }))}
            />
          </div>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
              value={form.date}
              onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            />
          </div>
        </div>

        {/* Time */}
        <div className="space-y-2">
          <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Time</label>
          <div className="relative">
            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors appearance-none"
              value={form.time}
              onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
            >
              {TIME_OPTIONS.map(t => (
                <option key={t} value={t}>{t} {parseInt(t) < 12 ? "AM" : "PM"}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Guests */}
        <div className="space-y-2 md:col-span-2">
          <label className="text-xs uppercase tracking-wider text-gray-500 font-bold">Guests</label>
          <div className="relative">
            <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              className="w-full bg-gray-950 border border-gray-800 rounded-xl pl-12 pr-4 py-3.5 text-gray-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors appearance-none"
              value={form.pax}
              onChange={e => setForm(p => ({ ...p, pax: e.target.value }))}
            >
              {PAX_OPTIONS.map(n => (
                <option key={n} value={n}>{n} {n === "1" ? "Person" : "People"}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleBook}
          disabled={loading}
          className="flex-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-60 text-white font-bold text-lg py-4 rounded-xl transition-all border border-gray-700 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 size={20} className="animate-spin" />}
          {loading ? "Booking..." : "Book Table"}
        </button>
        <button
          onClick={onDineIn}
          className="flex-1 bg-amber-600 hover:bg-amber-500 text-gray-950 font-bold text-lg py-4 rounded-xl transition-all shadow-[0_0_15px_rgba(217,119,6,0.2)] hover:shadow-[0_0_25px_rgba(217,119,6,0.4)] flex items-center justify-center gap-2"
        >
          <UtensilsCrossed size={20} /> Start Dine-In
        </button>
      </div>
    </>
  );
}
