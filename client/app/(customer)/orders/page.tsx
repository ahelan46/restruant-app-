"use client";

import React, { useState } from "react";
import { ArrowLeft, RefreshCw, PackageSearch } from "lucide-react";
import Link from "next/link";
import { useOrderTracking } from "./useOrderTracking";
import OrderCard from "./OrderCard";
import { OrderStatus } from "./types";
import { STATUS_COLORS, STATUS_LABELS } from "./orderConfig";

// ─── Demo: cycle through statuses to preview the tracker ─────────────────────
const DEMO_STATUSES: OrderStatus[] = [
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "READY_FOR_PICKUP",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "PAYMENT_FAILED",
  "REFUNDED",
];

// ─── Skeleton ─────────────────────────────────────────────────────────────────
function OrderSkeleton() {
  return (
    <div className="rounded-3xl border border-gray-800 bg-gray-900/40 backdrop-blur-xl overflow-hidden animate-pulse">
      <div className="flex items-center gap-4 px-6 py-5 border-b border-gray-800/60">
        <div className="h-12 w-12 rounded-2xl bg-gray-800" />
        <div className="flex-1 space-y-2.5">
          <div className="h-4 w-48 rounded-md bg-gray-800" />
          <div className="h-3 w-32 rounded-md bg-gray-800" />
        </div>
        <div className="h-7 w-28 rounded-full bg-gray-800" />
      </div>
      <div className="px-6 py-8 flex items-center justify-between gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-800" />
              <div className="h-2 w-16 rounded bg-gray-800" />
            </div>
            {i < 5 && <div className="h-0.5 flex-1 rounded bg-gray-800" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function OrdersPage() {
  // In production, get orderId from URL params or user session
  const orderId = "demo-order-001";

  const { orders, loading, error, refetch } = useOrderTracking({
    orderId,
    // wsUrl: `ws://localhost:8000/ws/orders/${orderId}/`,  // uncomment for real WS
  });

  // Demo status override for previewing all states
  const [demoStatus, setDemoStatus] = useState<OrderStatus | null>(null);
  const displayOrders = demoStatus 
    ? orders.map(o => ({ ...o, status: demoStatus })) 
    : orders;

  return (
    <div className="space-y-6 animate-fade-in-up">

      {/* ── Page header ── */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-800 bg-gray-900/50 text-gray-400 hover:text-white hover:border-gray-700 transition-colors backdrop-blur-xl"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
              Track Order
            </h1>
            <p className="text-sm font-medium text-gray-500 mt-0.5">
              Live order status and delivery updates
            </p>
          </div>
        </div>

        <button
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-gray-800 bg-gray-900/50 px-4 py-2.5 text-xs font-bold text-gray-300 hover:text-white hover:border-gray-700 hover:bg-gray-800 transition-all backdrop-blur-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          aria-label="Refresh order status"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-blue-400" : ""}`} strokeWidth={2} />
          Refresh
        </button>
      </div>

      {/* ── Demo status switcher (remove in production) ── */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-5 backdrop-blur-xl shadow-lg">
        <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">
          Preview status (demo only)
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setDemoStatus(null)}
            className={[
              "rounded-full border px-4 py-1.5 text-xs font-bold transition-all",
              demoStatus === null
                ? "border-blue-500/50 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                : "border-gray-800 bg-gray-900/50 text-gray-400 hover:text-white hover:border-gray-700",
            ].join(" ")}
          >
            Live
          </button>
          {DEMO_STATUSES.map((s) => {
            const active = demoStatus === s;
            return (
              <button
                key={s}
                onClick={() => setDemoStatus(s)}
                className={[
                  "rounded-full border px-4 py-1.5 text-xs font-bold transition-all",
                  active
                    ? `border-blue-500/50 bg-blue-500/10 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]`
                    : "border-gray-800 bg-gray-900/50 text-gray-400 hover:text-white hover:border-gray-700",
                ].join(" ")}
              >
                {STATUS_LABELS[s]}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Error state ── */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* ── Loading skeleton ── */}
      {loading && displayOrders.length === 0 && <OrderSkeleton />}

      {/* ── Order cards ── */}
      {displayOrders.length > 0 && (
        <div className="space-y-6">
          {displayOrders.map(order => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}

      {/* ── Empty state ── */}
      {!loading && !error && displayOrders.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-gray-800 bg-gray-900/40 py-20 text-center backdrop-blur-xl shadow-lg">
          <div className="h-16 w-16 bg-gray-800 rounded-full flex items-center justify-center mb-5 border border-gray-700 shadow-inner">
            <PackageSearch className="h-8 w-8 text-gray-400" strokeWidth={1.5} />
          </div>
          <p className="text-lg font-bold text-gray-100">No active orders</p>
          <p className="mt-2 text-sm font-medium text-gray-500 max-w-sm">
            Your order history will appear here once you place an order.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:bg-amber-400 hover:scale-105 transition-all"
          >
            Browse restaurants
          </Link>
        </div>
      )}
    </div>
  );
}
