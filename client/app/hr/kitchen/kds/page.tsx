"use client";

import React, { useState, useEffect } from "react";
import { Monitor, Clock, CheckCircle2, ChefHat, ArrowRight } from "lucide-react";
import { toast } from "react-hot-toast";

export default function KDSPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const loadOrders = () => {
      const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
      // Filter out completed/archived orders to keep board clean
      const activeOrders = liveOrders.filter((o: any) => o.status !== 'completed');
      setOrders(activeOrders);
    };

    loadOrders();
    
    // Auto refresh every 5 seconds to get new orders
    const interval = setInterval(() => {
      loadOrders();
      setCurrentTime(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getElapsedTime = (timestamp: string) => {
    const diff = Math.floor((currentTime.getTime() - new Date(timestamp).getTime()) / 60000);
    return diff;
  };

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
    const updated = liveOrders.map((o: any) => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    localStorage.setItem('restaurant_live_orders', JSON.stringify(updated));
    setOrders(updated.filter((o: any) => o.status !== 'completed'));
    
    if (newStatus === 'ready') toast.success(`Order #${orderId.split('-')[2]} is ready!`);
    if (newStatus === 'completed') toast.success(`Order cleared from board.`);
  };

  // Group orders by status
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const preparingOrders = orders.filter(o => o.status === 'preparing');
  const readyOrders = orders.filter(o => o.status === 'ready');

  const renderOrderCard = (order: any, currentStatus: string) => {
    const minutesElapsed = getElapsedTime(order.timestamp);
    const isUrgent = currentStatus !== 'ready' && minutesElapsed > 15;

    return (
      <div key={order.id} className={`bg-white rounded-xl shadow-sm border p-4 transition-all hover:shadow-md ${isUrgent ? 'border-red-300 ring-1 ring-red-300' : 'border-gray-200'}`}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-black text-gray-900 text-lg">#{order.id.split('-')[2]}</h3>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{order.type.replace('_', ' ')}</span>
          </div>
          <div className={`flex items-center gap-1 text-sm font-bold px-2 py-1 rounded-md ${isUrgent ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
            <Clock className="w-3.5 h-3.5" />
            {minutesElapsed}m
          </div>
        </div>

        {order.type === 'dine_in' && order.tableNumber && (
          <div className="mb-3 px-3 py-1.5 bg-blue-50 text-blue-700 font-bold rounded-lg text-sm inline-block">
            Table {order.tableNumber}
          </div>
        )}

        <div className="space-y-2 mb-4">
          {order.items.map((item: any, idx: number) => (
            <div key={idx} className="flex gap-2 text-sm">
              <span className="font-bold text-gray-900 bg-gray-100 px-1.5 rounded">{item.quantity}</span>
              <span className="font-medium text-gray-700">{item.name}</span>
            </div>
          ))}
        </div>

        {order.instructions && (
          <div className="mb-4 p-2 bg-red-50 rounded-lg text-xs font-bold text-red-700 border border-red-100">
            ⚠️ {order.instructions}
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-gray-100">
          {currentStatus === 'pending' && (
            <button 
              onClick={() => updateOrderStatus(order.id, 'preparing')}
              className="w-full flex items-center justify-center gap-2 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-colors text-sm"
            >
              Start Preparing <ArrowRight className="w-4 h-4" />
            </button>
          )}
          {currentStatus === 'preparing' && (
            <button 
              onClick={() => updateOrderStatus(order.id, 'ready')}
              className="w-full flex items-center justify-center gap-2 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors text-sm"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark as Ready
            </button>
          )}
          {currentStatus === 'ready' && (
            <button 
              onClick={() => updateOrderStatus(order.id, 'completed')}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition-colors text-sm"
            >
              Clear from Board
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Monitor className="text-blue-500" /> Kitchen Display System (KDS)
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">Interactive board to manage order fulfillment stages.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-bold text-gray-700">
            {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* KDS Board */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        
        {/* Pending Column */}
        <div className="flex flex-col bg-gray-100/50 rounded-2xl border border-gray-200 overflow-hidden">
          <div className="p-4 bg-gray-100 border-b border-gray-200 flex justify-between items-center shrink-0">
            <h2 className="font-black text-gray-700 uppercase tracking-widest flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-500" /> Pending
            </h2>
            <span className="bg-white text-gray-700 font-bold px-2 py-1 rounded-md text-xs border border-gray-200">
              {pendingOrders.length}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {pendingOrders.map(order => renderOrderCard(order, 'pending'))}
            {pendingOrders.length === 0 && (
              <div className="text-center py-10 text-gray-400 font-medium text-sm">No pending orders</div>
            )}
          </div>
        </div>

        {/* Preparing Column */}
        <div className="flex flex-col bg-amber-50/50 rounded-2xl border border-amber-200 overflow-hidden">
          <div className="p-4 bg-amber-100/50 border-b border-amber-200 flex justify-between items-center shrink-0">
            <h2 className="font-black text-amber-800 uppercase tracking-widest flex items-center gap-2">
              <ChefHat className="w-5 h-5 text-amber-600" /> Preparing
            </h2>
            <span className="bg-white text-amber-700 font-bold px-2 py-1 rounded-md text-xs border border-amber-200">
              {preparingOrders.length}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {preparingOrders.map(order => renderOrderCard(order, 'preparing'))}
            {preparingOrders.length === 0 && (
              <div className="text-center py-10 text-amber-400/70 font-medium text-sm">Nothing is being prepared</div>
            )}
          </div>
        </div>

        {/* Ready Column */}
        <div className="flex flex-col bg-green-50/50 rounded-2xl border border-green-200 overflow-hidden">
          <div className="p-4 bg-green-100/50 border-b border-green-200 flex justify-between items-center shrink-0">
            <h2 className="font-black text-green-800 uppercase tracking-widest flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" /> Ready
            </h2>
            <span className="bg-white text-green-700 font-bold px-2 py-1 rounded-md text-xs border border-green-200">
              {readyOrders.length}
            </span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {readyOrders.map(order => renderOrderCard(order, 'ready'))}
            {readyOrders.length === 0 && (
              <div className="text-center py-10 text-green-400/70 font-medium text-sm">No orders ready for pickup</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
