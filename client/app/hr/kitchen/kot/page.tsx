"use client";

import React, { useState, useEffect } from "react";
import { Clock, Printer, Flame, CheckCircle2, Search, ArrowRight, X, LayoutGrid, List } from "lucide-react";

export default function KOTPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'card'>('table');

  useEffect(() => {
    // Load orders
    const loadOrders = () => {
      const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
      // Filter for orders that are pending or preparing (need kitchen attention)
      const kotOrders = liveOrders.filter((o: any) => o.status === 'pending' || o.status === 'preparing');
      setOrders(kotOrders);
    };

    loadOrders();
    
    // Auto refresh every 5 seconds
    const interval = setInterval(() => {
      loadOrders();
      setCurrentTime(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Auto-select first order if none selected
  useEffect(() => {
    if (viewMode === 'table') {
      if (!selectedOrderId && orders.length > 0) {
        setSelectedOrderId(orders[0].id);
      } else if (orders.length > 0 && !orders.find(o => o.id === selectedOrderId)) {
        setSelectedOrderId(orders[0].id);
      }
    }
  }, [orders, selectedOrderId, viewMode]);

  const getElapsedTime = (timestamp: string) => {
    const diff = Math.floor((currentTime.getTime() - new Date(timestamp).getTime()) / 60000);
    return diff;
  };

  const markAsPreparing = (orderId: string) => {
    const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
    const updated = liveOrders.map((o: any) => {
      if (o.id === orderId) {
        return { ...o, status: 'preparing' };
      }
      return o;
    });
    localStorage.setItem('restaurant_live_orders', JSON.stringify(updated));
    setOrders(updated.filter((o: any) => o.status === 'pending' || o.status === 'preparing'));
  };

  const markAsReady = (orderId: string) => {
    const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
    const updated = liveOrders.map((o: any) => {
      if (o.id === orderId) {
        return { ...o, status: 'ready' };
      }
      return o;
    });
    localStorage.setItem('restaurant_live_orders', JSON.stringify(updated));
    setOrders(updated.filter((o: any) => o.status === 'pending' || o.status === 'preparing'));
  };

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || null;

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-6">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Flame className="text-red-500" /> Kitchen Order Tickets
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">Manage incoming orders and print KOT receipts.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200">
            <button 
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-bold transition-all ${viewMode === 'table' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <List className="w-4 h-4" /> Table
            </button>
            <button 
              onClick={() => setViewMode('card')}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-bold transition-all ${viewMode === 'card' ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <LayoutGrid className="w-4 h-4" /> Card
            </button>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-gray-200 shadow-sm">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-bold text-gray-700">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 overflow-hidden">
        {viewMode === 'table' ? (
          <>
            {/* Left Side: Data Table */}
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
                <h2 className="font-bold text-gray-800">Active Orders ({orders.length})</h2>
              </div>
              
              <div className="flex-1 overflow-auto">
                {orders.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <CheckCircle2 className="w-12 h-12 mb-3 text-gray-300" />
                    <p className="font-medium text-gray-500">No active orders</p>
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
                      <tr>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Order ID</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Time Elapsed</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map((order) => {
                        const elapsed = getElapsedTime(order.timestamp);
                        const isUrgent = elapsed > 15;
                        const isSelected = selectedOrderId === order.id;

                        return (
                          <tr 
                            key={order.id} 
                            onClick={() => setSelectedOrderId(order.id)}
                            className={`cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50 hover:bg-blue-50' : 'hover:bg-gray-50'} ${isUrgent && !isSelected ? 'bg-red-50/30' : ''}`}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`font-bold ${isSelected ? 'text-blue-600' : 'text-gray-900'}`}>
                                #{order.id.split('-')[2] || order.id}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1 font-bold ${isUrgent ? 'text-red-600 animate-pulse' : 'text-gray-600'}`}>
                                <Clock className="w-3.5 h-3.5" />
                                {elapsed} min
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="font-medium text-gray-700 capitalize">
                                {order.type.replace('_', ' ')}
                                {order.tableNumber && ` (T${order.tableNumber})`}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                order.status === 'pending' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right">
                              {order.status === 'pending' ? (
                                <button 
                                  onClick={(e) => { e.stopPropagation(); markAsPreparing(order.id); }}
                                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded shadow-sm transition-colors"
                                >
                                  Start Preparing
                                </button>
                              ) : (
                                <button 
                                  onClick={(e) => { e.stopPropagation(); markAsReady(order.id); }}
                                  className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-bold rounded shadow-sm transition-colors"
                                >
                                  Mark Ready
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* Right Side: Bill Preview */}
            <div className="w-full lg:w-[400px] shrink-0 bg-white border border-gray-200 rounded-2xl shadow-sm flex flex-col overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50 flex items-center justify-between">
                <h2 className="font-bold text-gray-800">Ticket Preview</h2>
                <button className="p-1.5 text-gray-500 hover:bg-gray-200 rounded transition-colors" onClick={() => window.print()} title="Print Ticket">
                  <Printer className="w-4 h-4" />
                </button>
              </div>
              
              <div className="flex-1 overflow-auto bg-gray-100 p-6 flex justify-center custom-scrollbar">
                {selectedOrder ? (
                  <div className="bg-[#fffdf0] w-full max-w-[320px] shadow-md border-x border-b border-gray-300 relative pb-10 min-h-[400px] shrink-0">
                    {/* Receipt jagged top */}
                    <div className="absolute top-0 left-0 right-0 h-3" style={{ background: 'linear-gradient(135deg, #fffdf0 25%, transparent 25%) -6px 0, linear-gradient(225deg, #fffdf0 25%, transparent 25%) -6px 0, linear-gradient(315deg, #fffdf0 25%, transparent 25%), linear-gradient(45deg, #fffdf0 25%, transparent 25%)', backgroundSize: '12px 12px' }}></div>
                    
                    <div className="px-5 pt-8 font-mono text-sm">
                      <div className="text-center mb-6">
                        <h3 className="font-black text-xl mb-1">PINESPHERE</h3>
                        <p className="text-xs text-gray-500 font-bold uppercase">Kitchen Order Ticket</p>
                      </div>
                      
                      <div className="border-y border-dashed border-gray-400 py-3 mb-4 space-y-1">
                        <div className="flex justify-between font-bold">
                          <span>Order No:</span>
                          <span>#{selectedOrder.id.split('-')[2] || selectedOrder.id}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Date:</span>
                          <span>{new Date(selectedOrder.timestamp).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Time:</span>
                          <span>{new Date(selectedOrder.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span>Type:</span>
                          <span className="uppercase">{selectedOrder.type.replace('_', ' ')}</span>
                        </div>
                        {selectedOrder.tableNumber && (
                          <div className="flex justify-between text-xs">
                            <span>Table:</span>
                            <span className="font-bold text-lg">T{selectedOrder.tableNumber}</span>
                          </div>
                        )}
                      </div>

                      <table className="w-full mb-6">
                        <thead>
                          <tr className="border-b border-dashed border-gray-400 text-left">
                            <th className="pb-2 font-bold w-8">Qty</th>
                            <th className="pb-2 font-bold">Item</th>
                          </tr>
                        </thead>
                        <tbody className="align-top">
                          {selectedOrder.items.map((item: any, idx: number) => (
                            <tr key={idx}>
                              <td className="py-2 font-bold">{item.quantity}</td>
                              <td className="py-2">
                                <span className="font-bold block">{item.name}</span>
                                {item.modifiers && item.modifiers.length > 0 && (
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    {item.modifiers.map((m: any, i: number) => (
                                      <div key={i}>- {m.name}</div>
                                    ))}
                                  </div>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>

                      {selectedOrder.instructions && (
                        <div className="border-t border-dashed border-gray-400 pt-4 mb-4">
                          <p className="font-bold uppercase text-xs mb-1 text-gray-500">Instructions:</p>
                          <p className="font-bold whitespace-pre-wrap">{selectedOrder.instructions}</p>
                        </div>
                      )}
                      
                      <div className="text-center mt-8 text-xs text-gray-500 font-bold uppercase">
                        *** End of Ticket ***
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400 font-medium">
                    Select an order to view ticket
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* Card View Grid */
          <div className="flex-1 overflow-auto pr-2 custom-scrollbar">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 bg-white border border-gray-200 rounded-2xl shadow-sm">
                <CheckCircle2 className="w-12 h-12 mb-3 text-gray-300" />
                <p className="font-medium text-gray-500">No active orders</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {orders.map((order) => {
                  const elapsed = getElapsedTime(order.timestamp);
                  const isUrgent = elapsed > 15;

                  return (
                    <div key={order.id} className={`bg-[#fffdf0] rounded-xl shadow-md border relative overflow-hidden flex flex-col min-h-[350px] ${isUrgent ? 'border-red-300' : 'border-gray-300'}`}>
                      {/* Receipt jagged top */}
                      <div className="absolute top-0 left-0 right-0 h-2" style={{ background: 'linear-gradient(135deg, #fffdf0 25%, transparent 25%) -4px 0, linear-gradient(225deg, #fffdf0 25%, transparent 25%) -4px 0, linear-gradient(315deg, #fffdf0 25%, transparent 25%), linear-gradient(45deg, #fffdf0 25%, transparent 25%)', backgroundSize: '8px 8px' }}></div>
                      
                      <div className="px-5 pt-6 pb-4 font-mono text-sm border-b border-dashed border-gray-400">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="font-black text-lg block leading-none mb-1">#{order.id.split('-')[2] || order.id}</span>
                            <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              order.status === 'pending' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div className={`flex flex-col items-end ${isUrgent ? 'text-red-600 animate-pulse' : 'text-gray-600'}`}>
                            <span className="font-bold flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {elapsed}m</span>
                            <span className="text-[10px] uppercase font-bold text-gray-500">{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-xs font-bold uppercase text-gray-600">
                          <span>{order.type.replace('_', ' ')}</span>
                          {order.tableNumber && <span className="bg-gray-200 px-2 py-1 rounded">T{order.tableNumber}</span>}
                        </div>
                      </div>

                      <div className="flex-1 px-5 py-4 font-mono text-sm overflow-auto">
                        <table className="w-full">
                          <tbody className="align-top">
                            {order.items.map((item: any, idx: number) => (
                              <tr key={idx} className="border-b border-gray-200/50 last:border-0">
                                <td className="py-2 font-bold w-6">{item.quantity}x</td>
                                <td className="py-2">
                                  <span className="font-bold block">{item.name}</span>
                                  {item.modifiers && item.modifiers.length > 0 && (
                                    <div className="text-xs text-gray-500 mt-0.5">
                                      {item.modifiers.map((m: any, i: number) => (
                                        <div key={i}>- {m.name}</div>
                                      ))}
                                    </div>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        
                        {order.instructions && (
                          <div className="mt-4 pt-3 border-t border-dashed border-gray-400">
                            <p className="font-bold uppercase text-[10px] text-gray-500 mb-1">Notes:</p>
                            <p className="font-bold text-xs whitespace-pre-wrap">{order.instructions}</p>
                          </div>
                        )}
                      </div>

                      <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
                        {order.status === 'pending' ? (
                          <button 
                            onClick={(e) => { e.stopPropagation(); markAsPreparing(order.id); }}
                            className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-bold rounded-lg shadow transition-colors uppercase tracking-wider"
                          >
                            Start Preparing
                          </button>
                        ) : (
                          <button 
                            onClick={(e) => { e.stopPropagation(); markAsReady(order.id); }}
                            className="w-full py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-bold rounded-lg shadow transition-colors uppercase tracking-wider"
                          >
                            Mark Ready
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
