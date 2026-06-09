"use client";

import React from "react";
import {
  Clock,
  MapPin,
  Phone,
  User,
  ChevronRight,
  Utensils,
} from "lucide-react";
import { Order } from "./types";
import { STATUS_COLORS, STATUS_LABELS } from "./orderConfig";
import ProgressTracker from "./ProgressTracker";

interface OrderCardProps {
  order: Order;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
}

function minutesUntil(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.round(diff / 60_000));
}

export default function OrderCard({ order }: OrderCardProps) {
  const colors = STATUS_COLORS[order.status];
  const isActive = !["DELIVERED", "CANCELLED", "PAYMENT_FAILED", "REFUNDED"].includes(order.status);
  const eta = order.estimatedDelivery ? minutesUntil(order.estimatedDelivery) : null;

  return (
    <article className="rounded-3xl border border-gray-800 bg-gray-900/60 backdrop-blur-xl shadow-[0_0_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden">

      {/* ── Header ── */}
      <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-gray-800/60">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gray-800 bg-gray-800/50 shadow-inner">
            <Utensils className="h-5 w-5 text-amber-500" strokeWidth={1.5} />
          </div>
          <div className="min-w-0">
            <p className="text-base font-bold text-gray-100 truncate">
              {order.restaurantName}
            </p>
            <p className="text-xs font-medium text-gray-500 mt-0.5">
              {order.orderNumber} · {formatDate(order.placedAt)} at {formatTime(order.placedAt)}
            </p>
          </div>
        </div>

        <span
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${colors.bg} ${colors.text} ${colors.border}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${colors.dot}`} />
          {STATUS_LABELS[order.status]}
        </span>
      </div>

      {/* ── ETA banner (active orders only) ── */}
      {isActive && eta !== null && (
        <div className="flex items-center gap-2.5 bg-blue-500/10 border-b border-blue-500/20 px-6 py-3 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent pointer-events-none" />
          <Clock className="h-4 w-4 text-blue-400 shrink-0 relative z-10" strokeWidth={2} />
          <p className="text-sm font-semibold text-blue-300 relative z-10">
            {eta === 0
              ? "Arriving any moment now"
              : `Estimated delivery in ${eta} min · ${formatTime(order.estimatedDelivery!)}`}
          </p>
        </div>
      )}

      {/* ── Progress tracker ── */}
      <div className="px-6 py-8">
        <ProgressTracker status={order.status} />
      </div>

      {/* ── Items ── */}
      <div className="border-t border-gray-800/60 bg-gray-950/30 px-6 py-5">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Items
        </p>
        <ul className="space-y-3">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-800 border border-gray-700 text-xs font-bold text-gray-300">
                  {item.quantity}
                </span>
                <span className="text-sm font-medium text-gray-200 truncate">{item.name}</span>
              </div>
              <span className="text-sm font-semibold text-gray-400 shrink-0">
                ₹{(item.price * item.quantity).toFixed(2)}
              </span>
            </li>
          ))}
        </ul>

        {/* Bill summary */}
        <div className="mt-5 space-y-2 border-t border-gray-800/60 pt-4">
          <div className="flex justify-between text-xs font-medium text-gray-500">
            <span>Subtotal</span>
            <span>₹{order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-500">
            <span>Delivery fee</span>
            <span>₹{order.deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-xs font-medium text-gray-500">
            <span>Tax</span>
            <span>₹{order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-gray-800/60 mt-2">
            <span>Total</span>
            <span className="text-amber-500">₹{order.total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* ── Delivery info ── */}
      <div className="border-t border-gray-800/60 bg-gray-900/40 px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" strokeWidth={2} />
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
              Delivery address
            </p>
            <p className="text-sm font-medium text-gray-300">{order.deliveryAddress}</p>
          </div>
        </div>

        {order.deliveryPartner && (
          <div className="flex items-start gap-3">
            <User className="mt-0.5 h-4 w-4 shrink-0 text-gray-500" strokeWidth={2} />
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                Delivery partner
              </p>
              <p className="text-sm font-medium text-gray-300">
                {order.deliveryPartner.name}
              </p>
              <a
                href={`tel:${order.deliveryPartner.phone}`}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                {order.deliveryPartner.phone}
              </a>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
