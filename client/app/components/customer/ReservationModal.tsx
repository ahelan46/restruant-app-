"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  ChevronDown,
  X,
  Sparkles,
  CheckCircle2,
  Gift,
  Star,
  PartyPopper,
  Video,
  Cake,
  Wine,
  Loader2
} from "lucide-react";
import { httpClient } from "../../lib/authService";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  tableNumber: string;
  onConfirm: (data: any) => void;
}

export default function ReservationModal({ isOpen, onClose, tableNumber, onConfirm }: ReservationModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [createdReservation, setCreatedReservation] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    date: new Date().toISOString().split('T')[0],
    time: "07:30 PM",
    guests: "4",
    seatingPreference: "Indoor",
    occasion: "",
    specialInstructions: "",
    extras: [] as string[],
  });

  if (!isOpen) return null;

  const handleExtraToggle = (extra: string) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.includes(extra)
        ? prev.extras.filter(e => e !== extra)
        : [...prev.extras, extra]
    }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMsg("");
    
    try {
      if (!formData.fullName.trim()) {
        setErrorMsg("Full Name is required.");
        setIsSubmitting(false);
        return;
      }
      if (!formData.mobileNumber.trim()) {
        setErrorMsg("Mobile Number is required.");
        setIsSubmitting(false);
        return;
      }

      // Create datetime from date and time
      const datetimeString = `${formData.date} ${formData.time}`;
      
      const payload = {
        customer_name: formData.fullName,
        customer_phone: formData.mobileNumber,
        email: formData.email,
        pax: parseInt(formData.guests.split(" ")[0]) || 2,
        reservation_time: new Date(datetimeString).toISOString(),
        occasion: formData.occasion,
        special_requests: formData.specialInstructions,
        extras: formData.extras,
        status: "pending",
        table_number: tableNumber // passed down as prop
      };

      const res = await httpClient.post("/api/reservations/", payload);
      setCreatedReservation(res.data);
      setStep("success");
    } catch (err: any) {
      console.error(err);
      if (err.response && err.response.data) {
        // Display the first error message from the backend if available
        const firstKey = Object.keys(err.response.data)[0];
        if (firstKey) {
          setErrorMsg(`${firstKey}: ${err.response.data[firstKey][0] || err.response.data[firstKey]}`);
          return;
        }
      }
      setErrorMsg("Failed to complete reservation. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinish = () => {
    onConfirm({ ...formData, id: createdReservation?.id });
    onClose();
    setStep("form"); // reset
  };

  if (step === "success") {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-3xl shadow-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/20 blur-[60px] rounded-full pointer-events-none" />
          
          <div className="mx-auto w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          
          <h2 className="text-2xl font-serif font-bold text-white mb-2">Reservation Confirmed</h2>
          <p className="text-gray-400 mb-8">We've received your booking and look forward to hosting you!</p>
          
          <div className="bg-gray-800/50 rounded-2xl p-5 mb-8 text-left border border-gray-700/50">
            <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-700">
              <span className="text-gray-400 font-medium">Reservation ID</span>
              <span className="text-white font-bold tracking-wider">RSV-1021</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500 block mb-1">Date</span>
                <span className="text-gray-200 font-medium">{formData.date}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Time</span>
                <span className="text-gray-200 font-medium">{formData.time}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Guests</span>
                <span className="text-gray-200 font-medium">{formData.guests}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Table</span>
                <span className="text-gray-200 font-medium">T-{tableNumber} (Assigned on arrival)</span>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-4 flex items-center gap-4 mb-8 text-left">
            <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
              <Star className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-amber-500 flex items-center gap-2">⭐ Gold Member</h4>
              <p className="text-xs text-amber-500/80 mt-1">Priority Seating • Free Welcome Drink</p>
            </div>
          </div>
          
          <button
            onClick={handleFinish}
            className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl transition-colors shadow-lg"
          >
            Back to Cart
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto py-10">
      <div className="w-full max-w-4xl bg-gray-950 border border-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px] relative">
        
        {/* Left Side - Form */}
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold text-white flex items-center gap-3">
              <Calendar className="w-6 h-6 text-amber-500" />
              Reserve a Table
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 transition-colors md:hidden">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-8">
            {/* Customer Information */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Customer Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    value={formData.mobileNumber}
                    onChange={e => setFormData({ ...formData, mobileNumber: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </section>

            {/* Reservation Details */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Reservation Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> Time</label>
                  <div className="relative">
                    <select
                      value={formData.time}
                      onChange={e => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                    >
                      {["06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM", "09:00 PM"].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center gap-1"><Users className="w-3 h-3" /> Guests</label>
                  <div className="relative">
                    <select
                      value={formData.guests}
                      onChange={e => setFormData({ ...formData, guests: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                    >
                      {["1 Person", "2 People", "3 People", "4 People", "5 People", "6+"].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>
            </section>

            {/* Preferences & Occasion */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Seating Preference</label>
                <div className="grid grid-cols-2 gap-3">
                  {["Indoor", "Outdoor", "Window Side", "Family Area", "Private Dining", "No Preference"].map(pref => (
                    <label key={pref} className="flex items-center gap-2 cursor-pointer group">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.seatingPreference === pref ? 'bg-amber-500 border-amber-500' : 'border-gray-700 group-hover:border-gray-500'}`}>
                        {formData.seatingPreference === pref && <CheckCircle2 className="w-3 h-3 text-gray-900" strokeWidth={3} />}
                      </div>
                      <span className={`text-sm ${formData.seatingPreference === pref ? 'text-white font-medium' : 'text-gray-400'}`}>{pref}</span>
                      <input type="radio" className="hidden" checked={formData.seatingPreference === pref} onChange={() => setFormData({ ...formData, seatingPreference: pref })} />
                    </label>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2 flex items-center gap-2"><PartyPopper className="w-4 h-4" /> Occasion</label>
                <div className="relative">
                  <select
                    value={formData.occasion}
                    onChange={e => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors appearance-none"
                  >
                    <option value="">Select Occasion (Optional)</option>
                    {["Birthday", "Anniversary", "Business Meeting", "Family Dinner", "Date Night", "Other"].map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </section>

            {/* Special Requests */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">Special Requests</h3>
              <textarea
                value={formData.specialInstructions}
                onChange={e => setFormData({ ...formData, specialInstructions: e.target.value })}
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors min-h-[100px] resize-none"
                placeholder="Example: Need Baby Chair, Wheelchair Access, Less Noise Area..."
              />
            </section>

            {/* Professional Extras */}
            <section>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-800 pb-2 flex items-center gap-2"><Sparkles className="w-4 h-4 text-amber-500" /> Professional Extras</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { id: "🎂 Birthday Decoration", icon: Gift },
                  { id: "🎉 Anniversary Setup", icon: PartyPopper },
                  { id: "📽 Projector Required", icon: Video },
                  { id: "🍰 Cake Pre-Order", icon: Cake },
                  { id: "🥂 Special Dining Package", icon: Wine }
                ].map(extra => {
                  const Icon = extra.icon;
                  const isSelected = formData.extras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      onClick={() => handleExtraToggle(extra.id)}
                      className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                        isSelected 
                          ? 'border-amber-500 bg-amber-500/10' 
                          : 'border-gray-800 bg-gray-900/50 hover:bg-gray-800'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-amber-500 text-gray-900' : 'bg-gray-800 text-gray-400'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`text-sm font-medium ${isSelected ? 'text-amber-500' : 'text-gray-300'}`}>{extra.id}</span>
                    </button>
                  );
                })}
              </div>
            </section>
            
          </div>
        </div>

        {/* Right Side - Summary */}
        <div className="w-full md:w-80 bg-gray-900 p-8 flex flex-col relative border-l border-gray-800">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-gray-800 rounded-full text-gray-400 transition-colors hidden md:block">
            <X className="w-5 h-5" />
          </button>

          <h3 className="text-lg font-serif font-bold text-white mb-6 pt-10 md:pt-0">Reservation Summary</h3>
          
          <div className="bg-gray-950 rounded-2xl border border-gray-800 p-6 flex-1 mb-6">
            <h4 className="text-amber-500 font-bold mb-4 border-b border-gray-800 pb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Pinesphere Restaurant
            </h4>
            
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Date:</span>
                <span className="text-white font-medium text-right">{formData.date || "-"}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Time:</span>
                <span className="text-white font-medium text-right">{formData.time || "-"}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Guests:</span>
                <span className="text-white font-medium text-right">{formData.guests || "-"}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Table:</span>
                <span className="text-white font-medium text-right">T-{tableNumber}</span>
              </div>
              <div className="flex justify-between items-start">
                <span className="text-gray-500">Area:</span>
                <span className="text-white font-medium text-right">{formData.seatingPreference || "-"}</span>
              </div>
              {formData.occasion && (
                <div className="flex justify-between items-start pt-3 border-t border-gray-800">
                  <span className="text-gray-500">Occasion:</span>
                  <span className="text-amber-500 font-medium text-right">{formData.occasion}</span>
                </div>
              )}
            </div>

            {formData.extras.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-800">
                <span className="text-gray-500 text-xs block mb-2">Extras Added:</span>
                <div className="flex flex-wrap gap-2">
                  {formData.extras.map(e => (
                    <span key={e} className="text-[10px] font-bold bg-gray-800 text-gray-300 px-2 py-1 rounded-full">{e}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!formData.fullName || !formData.mobileNumber || isSubmitting}
            className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(245,158,11,0.2)] flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Reserving...
              </>
            ) : (
              "Reserve Table"
            )}
          </button>
          {errorMsg && (
            <p className="text-xs text-red-400 mt-3 text-center bg-red-950/50 p-2 rounded-lg border border-red-900/50">{errorMsg}</p>
          )}
          {!formData.fullName || !formData.mobileNumber ? (
            <p className="text-xs text-amber-500/50 mt-3 text-center">Please fill required fields (*)</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
