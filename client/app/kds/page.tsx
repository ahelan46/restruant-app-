"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChefHat,
  Flame,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  Filter,
  AlertCircle
} from "lucide-react";
import { usePolling } from "../hooks/usePolling";
import { httpClient } from "../lib/authService";
import toast from "react-hot-toast";

export default function KDSHome() {
  const { data: liveOrdersData, mutate: refetch } = usePolling<any[]>('/api/orders/live_kitchen_orders/', 10000);
  const [orders, setOrders] = useState<any[]>([]);
  const [selectedStation, setSelectedStation] = useState("All Stations");

  useEffect(() => {
    if (liveOrdersData) {
      setOrders(liveOrdersData);
    }
  }, [liveOrdersData]);

  const updateStatus = async (id: string, status: string) => {
    try {
      await httpClient.post(`/api/orders/${id}/update_kot_status/`, { status });
      
      // Optimistically update the UI
      const updatedOrders = orders.map((o) => (o.id === id ? { ...o, status } : o));
      setOrders(updatedOrders);
      toast.success("Status updated");
      refetch(); // Trigger a re-fetch to ensure sync
    } catch (err: any) {
      console.error("Failed to update status", err);
      toast.error(err.response?.data?.error || "Failed to update status");
    }
  };

  const stations = ["All Stations", "Biryani Station", "South Indian Station", "Pizza Station", "Beverage Station", "Dessert Station"];

  // Note: in a real implementation we would filter by item categories matching the station.
  const filteredOrders = selectedStation === "All Stations" ? orders : orders;

  const newOrders = filteredOrders.filter((o) => o.status === "pending");
  const preparingOrders = filteredOrders.filter((o) => o.status === "preparing");
  const readyOrders = filteredOrders.filter((o) => o.status === "ready");
  const delayedOrders = filteredOrders.filter((o) => o.status === "delayed");

  const getWaitTime = (timestamp?: string) => {
    if (!timestamp) return "5 min";
    const diff = Math.floor((new Date().getTime() - new Date(timestamp).getTime()) / 60000);
    return diff > 0 ? `${diff} min` : "Just now";
  };

  const getReadyTitle = () => {
    if (readyOrders.length > 0) {
      const type = readyOrders[0].type?.toLowerCase();
      if (type === 'delivery') return 'Ready to deliver';
      if (type === 'takeaway') return 'Ready to take away';
      if (type === 'dine_in') return 'Ready to dine in';
    }
    return 'Ready To Serve';
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in-up h-full">

      {/* KPI Cards row */}
      <div className="grid grid-cols-4 gap-6 shrink-0">
        <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all">
            <Flame className="h-20 w-20 text-amber-500" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">New Orders</p>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-white">{newOrders.length}</span>
            <span className="text-amber-500 text-sm font-bold bg-amber-500/10 px-2 py-0.5 rounded flex items-center gap-1 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span> Live
            </span>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all">
            <ChefHat className="h-20 w-20 text-blue-500" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Preparing</p>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-white">{preparingOrders.length}</span>
            <span className="text-slate-400 text-sm font-medium mb-1.5">tickets</span>
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all">
            <CheckCircle2 className="h-20 w-20 text-emerald-500" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{getReadyTitle()}</p>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-emerald-400">{readyOrders.length}</span>
            <span className="text-emerald-500 text-sm font-bold bg-emerald-500/10 px-2 py-0.5 rounded mb-1">Pickup pending</span>
          </div>
        </div>

        <div className="bg-red-950/40 border border-red-900/50 p-5 rounded-2xl shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all">
            <AlertTriangle className="h-20 w-20 text-red-500" />
          </div>
          <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-1">Delayed Orders</p>
          <div className="flex items-end gap-3">
            <span className="text-5xl font-black text-red-500">{delayedOrders.length}</span>
            <span className="text-red-400 text-sm font-bold bg-red-500/10 px-2 py-0.5 rounded flex items-center gap-1 mb-1">
              Requires attention
            </span>
          </div>
        </div>
      </div>

      {/* Inventory Alerts Inside KDS */}
      <div className="bg-slate-900 border border-red-900/50 rounded-xl p-3 flex items-center gap-6 shrink-0 shadow-md">
        <div className="flex items-center gap-2 text-red-400 font-bold">
          <AlertCircle className="h-5 w-5" />
          <span>Low Stock Alerts:</span>
        </div>
        <div className="flex gap-4">
          <span className="bg-red-950/50 text-red-300 text-xs px-3 py-1.5 rounded-md border border-red-900/50 flex items-center gap-2">
            <AlertTriangle className="h-3 w-3" /> Chicken Stock Low
          </span>
          <span className="bg-amber-950/50 text-amber-300 text-xs px-3 py-1.5 rounded-md border border-amber-900/50 flex items-center gap-2">
            <AlertTriangle className="h-3 w-3" /> Rice Stock Low
          </span>
          <span className="bg-red-950/50 text-red-300 text-xs px-3 py-1.5 rounded-md border border-red-900/50 flex items-center gap-2">
            <AlertTriangle className="h-3 w-3" /> Paneer Out Of Stock
          </span>
        </div>
      </div>

      {/* Main Split Pane - Live Feed */}
      <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center shrink-0">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-500" /> Live Kitchen Feed
          </h2>

          <div className="flex items-center gap-4">
            {/* Kitchen Stations Dropdown */}
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                className="bg-transparent text-sm text-white font-medium outline-none cursor-pointer"
                value={selectedStation}
                onChange={(e) => setSelectedStation(e.target.value)}
              >
                {stations.map(station => (
                  <option key={station} value={station} className="bg-slate-800 text-white">{station}</option>
                ))}
              </select>
            </div>

            <Link href="/kds/queue" className="text-sm font-bold text-amber-500 hover:text-amber-400 flex items-center gap-1">
              Open Full Queue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="flex-1 p-6 grid grid-cols-4 gap-6 overflow-hidden">

          {/* New Orders Column */}
          <div className="flex flex-col">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div> New Orders ({newOrders.length})
            </h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar-dark space-y-4 pr-2">
              {newOrders.map((order) => (
                <div key={order.id} className="bg-slate-800 border-l-4 border-l-blue-500 rounded-r-xl p-4 shadow-md">
                  <div className="flex justify-between items-start mb-3 border-b border-slate-700 pb-2">
                    <div>
                      <span className="text-xl font-black text-white">{String(order.id).substring(0, 8).toUpperCase()}</span>
                      <span className={`ml-2 text-sm font-bold bg-amber-500/10 px-2 py-0.5 rounded ${order.type === 'dine_in' ? 'text-amber-500' : 'text-emerald-400 bg-emerald-500/10'}`}>
                        {order.type?.toLowerCase() === 'dine_in' ? `Table ${order.tableNumber}` : order.type?.toLowerCase() === 'delivery' ? 'Delivery' : 'Takeaway'}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-400">Waiting:</span>
                      <span className="text-sm font-bold text-amber-500">{getWaitTime(order.timestamp)}</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 p-2 rounded mb-3 text-xs text-slate-400 flex justify-between items-center">
                    <span>Received: {order.timestamp ? new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '7:15 PM'}</span>
                    <button className="text-blue-400 hover:text-blue-300 underline font-semibold cursor-pointer">KOT Details</button>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {order.items?.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between text-white font-medium">
                        <span>{item.quantity}x {item.name}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => updateStatus(order.id, 'preparing')} className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors">
                    START COOKING
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Preparing Column */}
          <div className="flex flex-col">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div> Preparing ({preparingOrders.length})
            </h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar-dark space-y-4 pr-2">
              {preparingOrders.map((order) => (
                <div key={order.id} className="bg-slate-800 border-l-4 border-l-amber-500 rounded-r-xl p-4 shadow-md opacity-90">
                  <div className="flex justify-between items-start mb-3 border-b border-slate-700 pb-2">
                    <div>
                      <span className="text-xl font-black text-white">{String(order.id).substring(0, 8).toUpperCase()}</span>
                      <span className="ml-2 text-sm font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                        {order.type?.toLowerCase() === 'dine_in' ? `Table ${order.tableNumber}` : order.type?.toLowerCase() === 'delivery' ? 'Delivery' : 'Takeaway'}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-400">Timer:</span>
                      <span className="text-sm font-bold text-blue-400">08:35</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 p-2 rounded mb-3 text-xs text-slate-400 flex justify-between items-center">
                    <span>Started: {order.timestamp ? new Date(new Date(order.timestamp).getTime() + 5 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '7:10 PM'}</span>
                    <button className="text-blue-400 hover:text-blue-300 underline font-semibold cursor-pointer">KOT Details</button>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {order.items?.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between text-white font-medium">
                        <span>{item.quantity}x {item.name}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <button onClick={() => updateStatus(order.id, 'ready')} className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2">
                      <CheckCircle2 className="h-4 w-4" /> MARK READY
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ready Column */}
          <div className="flex flex-col">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div> {getReadyTitle()} ({readyOrders.length})
            </h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar-dark space-y-4 pr-2">
              {readyOrders.map((order) => (
                <div key={order.id} className="bg-emerald-950/20 border-l-4 border-l-emerald-500 rounded-r-xl p-4 shadow-md">
                  <div className="flex justify-between items-start mb-3 border-b border-emerald-900/50 pb-2">
                    <div>
                      <span className="text-xl font-black text-emerald-400">{String(order.id).substring(0, 8).toUpperCase()}</span>
                      <span className="ml-2 text-sm font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                        {order.type?.toLowerCase() === 'dine_in' ? `Table ${order.tableNumber}` : order.type?.toLowerCase() === 'delivery' ? 'Delivery' : 'Takeaway'}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-emerald-500 animate-pulse">
                      {order.type === 'delivery' ? 'READY TO DELIVERY' : order.type === 'takeaway' ? 'READY TO TAKE AWAY' : 'READY TO DINE IN'}
                    </span>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded mb-3 text-xs text-slate-400 flex justify-between items-center">
                    <button className="text-blue-400 hover:text-blue-300 underline font-semibold cursor-pointer">KOT Details</button>
                  </div>
                  <ul className="space-y-2">
                    {order.items?.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between text-emerald-100 font-medium">
                        <span>{item.quantity}x {item.name}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => updateStatus(order.id, 'served')}
                    className="w-full mt-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <ArrowRight className="h-4 w-4" /> {order.type === 'dine_in' ? 'SEND TO WAITER DASHBOARD' : 'SEND TO CASHIER DASHBOARD'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Delayed Column */}
          <div className="flex flex-col">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Delayed ({delayedOrders.length})
            </h3>
            <div className="flex-1 overflow-y-auto custom-scrollbar-dark space-y-4 pr-2">
              {delayedOrders.map((order) => (
                <div key={order.id} className="bg-red-950/30 border-l-4 border-l-red-500 rounded-r-xl p-4 shadow-md border border-red-900/50">
                  <div className="flex justify-between items-start mb-3 border-b border-red-900/50 pb-2">
                    <div>
                      <span className="text-xl font-black text-red-500">{String(order.id).substring(0, 8).toUpperCase()}</span>
                      <span className="ml-2 text-sm font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">
                        {order.type?.toLowerCase() === 'dine_in' ? `Table ${order.tableNumber}` : order.type?.toLowerCase() === 'delivery' ? 'Delivery' : 'Takeaway'}
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="text-xs text-slate-400">Waiting:</span>
                      <span className="text-sm font-bold text-red-500">{getWaitTime(order.timestamp)}</span>
                    </div>
                  </div>
                  <div className="bg-slate-900/50 p-2 rounded mb-3 text-xs text-slate-400 flex justify-between items-center">
                    <button className="text-blue-400 hover:text-blue-300 underline font-semibold cursor-pointer">KOT Details</button>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {order.items?.map((item: any, idx: number) => (
                      <li key={idx} className="flex justify-between text-red-200 font-medium">
                        <span>{item.quantity}x {item.name}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <button onClick={() => updateStatus(order.id, 'preparing')} className="py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-colors text-xs">
                      START COOKING
                    </button>
                    <button onClick={() => updateStatus(order.id, 'ready')} className="py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors text-xs flex justify-center items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> READY
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
