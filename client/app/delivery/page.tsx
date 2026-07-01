"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePolling } from "../hooks/usePolling";
import { httpClient, authService } from "../lib/authService";
import { useEffect } from "react";
import { 
  MapPin, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Star, 
  Bike,
  Navigation,
  Power
} from "lucide-react";

export default function DeliveryHome() {
  const [isOnline, setIsOnline] = useState(false);
  const { data: allOrders } = usePolling<any[]>('/api/orders/', 5000);
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({ earnings: 0, completed_deliveries: 0, online_time: '0h 0m' });

  useEffect(() => {
    const savedStatus = localStorage.getItem('rider_is_online');
    if (savedStatus === 'true') {
      setIsOnline(true);
    }
  }, []);

  const toggleOnline = () => {
    const nextState = !isOnline;
    setIsOnline(nextState);
    localStorage.setItem('rider_is_online', String(nextState));
  };

  useEffect(() => {
    setUser(authService.getCurrentUser());
    const fetchStats = async () => {
      try {
        const res = await httpClient.get('/api/delivery/rider/stats/');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    if (isOnline) {
      fetchStats();
    }
  }, [isOnline]);

  const availableOrders = (allOrders || []).filter(o => 
    (o.order_type === 'delivery' || o.order_type === 'DELIVERY') && 
    o.status === 'DELIVERED' &&
    !o.staff // Only show unassigned orders
  );

  return (
    <div className="flex flex-col h-[100dvh] bg-slate-50 dark:bg-slate-900 overflow-hidden">
      
      {/* Map Background (Full Screen behind sheet) */}
      <div className="absolute inset-0 bg-[#e5e3df] dark:bg-slate-900 z-0">
        <div 
          className="absolute inset-0 opacity-40 dark:opacity-20 mix-blend-multiply dark:mix-blend-overlay" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 50% 50%, #94a3b8 2px, transparent 2px)', 
            backgroundSize: '30px 30px' 
          }}
        ></div>
        
        {/* Fake Map Roads/Features */}
        <div className="absolute top-[20%] left-[10%] w-full h-8 bg-white dark:bg-slate-800 rotate-12 opacity-50"></div>
        <div className="absolute top-[40%] left-[-10%] w-full h-12 bg-white dark:bg-slate-800 -rotate-6 opacity-50"></div>
        <div className="absolute top-[30%] left-[40%] w-12 h-full bg-white dark:bg-slate-800 -rotate-12 opacity-50"></div>

        {/* Rider Icon on Map */}
        {isOnline && (
          <div className="absolute top-[35%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-10 animate-pulse">
            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full border-4 border-white dark:border-slate-800 shadow-xl flex items-center justify-center">
                <Bike className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top Header Over Map */}
      <div className="relative z-10 p-5 flex justify-between items-start pt-10">
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-black/5 dark:border-white/5">
          <div className="w-8 h-8 bg-[#10b981] rounded-full flex items-center justify-center text-white font-bold text-xs">
            {user?.first_name ? user.first_name.charAt(0).toUpperCase() : 'R'}
          </div>
          <div>
            <p className="text-[10px] text-slate-600 dark:text-slate-400 font-bold uppercase tracking-wider leading-none">{user?.first_name || 'Rider'}</p>
            <p className="text-sm font-black text-slate-900 dark:text-slate-50 leading-none mt-1">#{user?.id || '---'}</p>
          </div>
        </div>

        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md px-3 py-2 rounded-2xl shadow-lg border border-black/5 dark:border-white/5 flex flex-col items-center">
          <Star className="h-5 w-5 text-amber-500 fill-amber-500 mb-0.5" />
          <span className="font-black text-slate-900 dark:text-slate-50 text-sm">4.8</span>
        </div>
      </div>

      {/* Go Online Button / Floating Action */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pointer-events-none">
        <button 
          onClick={toggleOnline}
          className={`pointer-events-auto transition-all duration-500 flex flex-col items-center justify-center rounded-full shadow-2xl ${
            isOnline 
              ? "w-20 h-20 bg-red-500 hover:bg-red-600 translate-y-[20vh] scale-75" 
              : "w-32 h-32 bg-emerald-500 hover:bg-emerald-600 ring-8 ring-emerald-500/30 animate-bounce-slow"
          }`}
        >
          <Power className={`h-10 w-10 text-white mb-1 ${isOnline ? "h-8 w-8" : ""}`} />
          <span className="text-white font-black text-sm tracking-wider uppercase">
            {isOnline ? "Offline" : "Go"}
          </span>
        </button>
      </div>

      {/* Bottom Sheet UI */}
      <div className="relative z-20 bg-white dark:bg-[#1a1c23] rounded-t-[32px] transition-all duration-500 ease-in-out shadow-[0_-10px_40px_rgba(0,0,0,0.15)] flex flex-col h-auto max-h-[80vh] pt-2 pb-6">
        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto my-3 shrink-0"></div>

        <div className={`px-6 overflow-y-auto custom-scrollbar-light flex-1 ${isOnline ? "pb-24" : "pb-20"}`}>
          
          {!isOnline ? (
            <div className="text-center mt-4">
              <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50 mb-2">You're Offline</h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium">Go online to start receiving orders & earning!</p>
              
              <div className="mt-6 flex justify-center gap-6 border-t border-slate-200 dark:border-slate-700 pt-6">
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">Today's Earnings</p>
                  <p className="text-xl font-black text-slate-900 dark:text-slate-50">₹{stats.earnings}</p>
                </div>
                <div className="w-px bg-[var(--color-border)]"></div>
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-1">Deliveries</p>
                  <p className="text-xl font-black text-slate-900 dark:text-slate-50">{stats.completed_deliveries}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in-up">
              
              <div className="flex justify-between items-center mb-6 mt-2">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50">Online</h2>
                  <p className="text-emerald-500 font-bold text-sm flex items-center gap-1.5 mt-0.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    Searching for orders...
                  </p>
                </div>
                
                <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-2xl text-right border border-slate-200 dark:border-slate-700">
                  <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Today</p>
                  <p className="text-lg font-black text-[#10b981]">₹{stats.earnings}</p>
                </div>
              </div>

              {/* Order Request Cards */}
              {availableOrders.length === 0 ? (
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center mt-6">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bike className="h-8 w-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-1">No Orders Yet</h3>
                  <p className="text-sm text-slate-500">Waiting for the restaurant to dispatch orders.</p>
                </div>
              ) : (
                availableOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-[#252830] border-2 border-emerald-500 rounded-[28px] p-1 shadow-xl shadow-emerald-500/10 mb-6 relative overflow-hidden">
                    {/* Ping animation behind card */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl"></div>
                    
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-[24px] p-5 relative z-10">
                      <div className="flex justify-between items-center mb-4 border-b border-emerald-200 dark:border-emerald-800/50 pb-4">
                        <div className="bg-emerald-500 text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                          Order {String(order.id).substring(0, 8).toUpperCase()}
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-0.5">Estimated Pay</span>
                          <span className="block text-3xl font-black text-emerald-600 dark:text-emerald-400 leading-none">₹{order.delivery_fee || Math.floor(order.grand_total * 0.15 + 30)}</span>
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center mt-1">
                            <div className="w-4 h-4 rounded-full border-4 border-emerald-500 bg-white z-10"></div>
                            <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 my-0.5"></div>
                            <MapPin className="h-5 w-5 text-red-500 z-10" />
                          </div>
                          <div className="flex-1">
                            <div className="mb-3">
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-0.5">Pickup</p>
                              <p className="font-black text-lg text-slate-900 dark:text-slate-50 leading-tight">Pinesphere Restaurant</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase mb-0.5">Drop</p>
                              <p className="font-bold text-slate-900 dark:text-slate-50 leading-tight">{order.delivery_address || 'Tiruchirappalli, Tamil Nadu'}</p>
                              <p className="text-sm text-slate-600 dark:text-slate-400">
                                {order.items?.map((i: any) => `${i.quantity}x ${i.name}`).join(', ') || 'Items details unavailable'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Swipe to Accept style button */}
                      <div className="relative h-16 bg-emerald-600 rounded-2xl overflow-hidden shadow-inner group cursor-pointer">
                        <Link href={`/delivery/orders?id=${order.id}`} className="absolute inset-0 flex items-center justify-center z-10 text-white font-black text-lg tracking-wide group-hover:scale-105 transition-transform">
                          VIEW ORDER
                        </Link>
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        
                        {/* Animated shine effect */}
                        <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] animate-[shine_3s_infinite]"></div>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Stats row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Completed</p>
                    <p className="font-black text-xl text-slate-900 dark:text-slate-50">12</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase">Online Time</p>
                    <p className="font-black text-xl text-slate-900 dark:text-slate-50">4h 20m</p>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}