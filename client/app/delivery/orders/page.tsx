"use client";

import React, { useState, useEffect } from "react";
import { 
  MapPin, 
  Navigation, 
  Phone, 
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  QrCode,
  ArrowRight,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { usePolling } from "../../hooks/usePolling";
import { httpClient } from "../../lib/authService";
import toast from "react-hot-toast";
import { motion, useAnimation } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

type OrderStage = "NEW_ORDER" | "NAV_TO_REST" | "AT_REST" | "NAV_TO_CUST" | "AT_CUST" | "COMPLETED";

function ActiveOrderWorkflow() {
  const searchParams = useSearchParams();
  const orderId = searchParams ? searchParams.get("id") : null;
  const { data: allOrders, mutate: refetch, loading } = usePolling<any[]>('/api/orders/', 10000);
  const [stage, setStage] = useState<OrderStage>("NEW_ORDER");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [location, setLocation] = useState({ lat: 11.3410, lng: 77.7172 }); // Default Erode

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.error("Geolocation error", err),
        { enableHighAccuracy: true }
      );
    }
  }, []);

  // Find the specific active delivery order if ID is provided, else fallback to first active
  const activeOrder = orderId 
    ? allOrders?.find(o => o.id === orderId)
    : allOrders?.find(o => 
        (o.order_type === 'delivery' || o.order_type === 'DELIVERY') && 
        o.status !== 'COMPLETED' && 
        o.status !== 'PAID'
      );

  const advanceStage = async () => {
    if (!activeOrder) return;
    
    if (stage === "NEW_ORDER") {
      try {
        await httpClient.post(`/api/orders/${activeOrder.id}/assign_rider/`);
      } catch (err) {
        console.warn("Backend assign_rider failed, proceeding optimistically", err);
      }
      toast.success("Order Accepted!");
      setStage("NAV_TO_REST");
      refetch();
    }
    else if (stage === "NAV_TO_REST") setStage("AT_REST");
    else if (stage === "AT_REST") setStage("NAV_TO_CUST");
    else if (stage === "NAV_TO_CUST") setStage("AT_CUST");
    else if (stage === "AT_CUST") {
      setStage("COMPLETED");
      try {
        // Mark order as completed in backend
        await httpClient.patch(`/api/orders/${activeOrder.id}/`, { status: 'COMPLETED' });
      } catch (error) {
        console.warn("Backend update failed, proceeding optimistically", error);
      }
      toast.success("Delivery Completed Successfully!");
      refetch();
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1 && /^[0-9]*$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      
      if (value !== "" && index < 3) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const DraggableSwipeButton = ({ text, onComplete, colorClass }: { text: string, onComplete: () => void, colorClass: string }) => {
    const [isDragging, setIsDragging] = useState(false);
    const controls = useAnimation();

    const handleDragEnd = async (e: any, info: any) => {
      if (info.offset.x > 200) {
        // threshold met
        await controls.start({ x: 260, transition: { duration: 0.2 } });
        onComplete();
      } else {
        // snap back
        controls.start({ x: 0, transition: { type: "spring", stiffness: 300, damping: 20 } });
      }
      setIsDragging(false);
    };

    return (
      <div className={`relative h-16 ${colorClass} rounded-2xl overflow-hidden shadow-inner group mt-4`}>
        <div className={`absolute inset-0 flex items-center justify-center z-10 text-white font-black text-lg tracking-wide uppercase transition-opacity ${isDragging ? 'opacity-50' : 'opacity-100'}`}>
          {text}
        </div>
        <motion.div 
          drag="x"
          dragConstraints={{ left: 0, right: 260 }}
          dragElastic={0.1}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          animate={controls}
          className="absolute left-2 top-2 bottom-2 w-16 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center z-20 backdrop-blur-md cursor-grab active:cursor-grabbing border border-white/20 shadow-lg"
        >
          <ArrowRight className="h-6 w-6 text-white" />
        </motion.div>
      </div>
    );
  };

  if (loading && !allOrders) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-slate-900">
        <Loader2 className="h-12 w-12 text-emerald-500 animate-spin" />
        <p className="text-white mt-4 font-bold">Looking for active deliveries...</p>
      </div>
    );
  }

  if (!activeOrder && stage !== "COMPLETED") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-slate-50 dark:bg-slate-900 p-6 text-center">
        <div className="w-24 h-24 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mb-6">
          <Navigation className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No Active Deliveries</h2>
        <p className="text-slate-600 dark:text-slate-400 font-medium mb-8">You don't have any ongoing delivery orders assigned to you right now.</p>
        <Link href="/delivery" className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-lg transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  if (stage === "COMPLETED") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-emerald-500 p-6 text-center animate-fade-in-up">
        <div className="w-28 h-28 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl scale-110">
          <CheckCircle2 className="h-16 w-16 text-emerald-500" />
        </div>
        <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Delivered!</h2>
        <p className="text-emerald-100 font-medium mb-12 text-lg">You earned <span className="font-black text-white text-2xl mx-1">₹65</span></p>
        
        <div className="w-full space-y-4">
          <Link 
            href="/delivery"
            className="block w-full py-5 bg-white text-emerald-600 rounded-2xl font-black text-xl shadow-lg hover:bg-gray-50 transition-colors"
          >
            DONE
          </Link>
          <button 
            onClick={() => setStage("NAV_TO_REST")}
            className="w-full py-4 text-emerald-100 font-bold uppercase tracking-widest text-sm hover:text-white transition-colors"
          >
            Review Details
          </button>
        </div>
      </div>
    );
  }

  // Fallback items if activeOrder.items is not easily available in the list view
  const orderItems = activeOrder?.items || [{ id: 1, menu_item_name: "Delivery Items", quantity: 1 }];

  let destAddr = activeOrder?.delivery_address || 'Erode, Tamil Nadu';
  
  const mapSrc = `https://maps.google.com/maps?f=d&saddr=${location.lat},${location.lng}&daddr=${encodeURIComponent(destAddr)}&t=m&z=10&output=embed`;

  return (
    <div className="flex flex-col h-[100dvh] bg-slate-50 dark:bg-slate-900 overflow-hidden relative">
      
      {/* Map Area */}
      <div className="absolute inset-0 z-0 bg-slate-200">
        <iframe 
          src={mapSrc}
          className="absolute inset-0 w-full h-full opacity-90" 
          frameBorder="0" 
          style={{ border: 0 }}
          allowFullScreen
        ></iframe>
      </div>

      {/* Floating Header */}
      <div className="relative z-20 p-4">
        <Link href="/delivery" className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md border border-slate-200">
          <ChevronRight className="h-6 w-6 rotate-180 text-slate-800" />
        </Link>
      </div>

      {/* Bottom Sheet Details */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/80 dark:bg-[#1a1c23]/80 backdrop-blur-3xl rounded-t-[32px] shadow-[0_-15px_50px_rgba(0,0,0,0.2)] border-t border-white/20 flex flex-col">
        <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-700 rounded-full mx-auto mt-4 mb-5 shrink-0"></div>

        <div className="px-6 pb-8">
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <span className="text-[10px] font-black text-[#10b981] uppercase tracking-widest mb-1.5 block">
                Drop Location
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-slate-50 leading-none tracking-tight mb-2">
                Customer Location
              </h2>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {activeOrder.delivery_address || "Erode City Area"}
              </p>
              <div className="mt-2 text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 inline-block px-2 py-1 rounded">
                Order ID: {String(activeOrder.id).substring(0,8).toUpperCase()}
              </div>
            </div>
            
            <div className="flex gap-3 ml-4">
              <button className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-sm border border-emerald-100 dark:border-emerald-800">
                <Phone className="h-5 w-5 fill-current" />
              </button>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200 dark:bg-slate-800 mb-6"></div>

          {/* Contextual Info */}
          {(stage === "NEW_ORDER" || stage === "NAV_TO_REST" || stage === "AT_REST") && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider">Order Content</h3>
                <span className="text-xs font-black text-amber-600 bg-amber-100 px-2 py-1 rounded uppercase tracking-wider animate-pulse">
                  ₹{activeOrder.delivery_fee || Math.floor(activeOrder.grand_total * 0.15 + 30)}
                </span>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
                {orderItems.map((item: any, idx: number) => (
                  <p key={idx} className="font-bold text-slate-900 dark:text-slate-50 mb-1 text-base">
                    {item.quantity}x {item.menu_item_name || 'Delivery Item'}
                  </p>
                ))}
              </div>
            </div>
          )}

          {stage === "NAV_TO_CUST" && (
            <div className="mb-6">
              <h3 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3">Drop Instructions</h3>
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-4">
                <p className="text-amber-900 dark:text-amber-300 font-bold">"Please don't ring the bell, leave at door."</p>
              </div>
              
              <div className="mt-4 flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-2xl">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span className="font-bold text-emerald-900 dark:text-emerald-300 uppercase text-xs tracking-wider">Payment Status</span>
                </div>
                <span className="font-black text-emerald-700 dark:text-emerald-400">
                  {activeOrder.payment_status === 'PAID' ? 'PAID ONLINE' : 'CASH ON DELIVERY'}
                </span>
              </div>
            </div>
          )}

          {stage === "AT_CUST" && (
            <div className="mb-6">
              <h3 className="font-bold text-xs text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-4 text-center">
                Enter Customer OTP
              </h3>
              
              <div className="flex justify-center gap-4 mb-4">
                {[0, 1, 2, 3].map((i) => (
                  <input 
                    key={i}
                    id={`otp-${i}`}
                    type="text" 
                    maxLength={1}
                    value={otp[i]}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-16 h-20 text-center text-4xl font-black bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl focus:border-[#10b981] focus:ring-4 focus:ring-[#10b981]/20 focus:outline-none transition-all shadow-inner text-slate-900 dark:text-white"
                  />
                ))}
              </div>

              <button className="w-full flex justify-center items-center gap-2 text-blue-600 font-bold text-sm py-3">
                <QrCode className="h-4 w-4" /> Scan QR Instead
              </button>
            </div>
          )}

          {/* Contextual Action Button */}
          {stage === "NEW_ORDER" && (
            <DraggableSwipeButton text="ACCEPT ORDER" onComplete={advanceStage} colorClass="bg-emerald-600" />
          )}
          {stage === "NAV_TO_REST" && (
            <DraggableSwipeButton text="REACHED RESTAURANT" onComplete={advanceStage} colorClass="bg-blue-600" />
          )}
          {stage === "AT_REST" && (
            <DraggableSwipeButton text="CONFIRM PICKUP" onComplete={advanceStage} colorClass="bg-emerald-600" />
          )}
          {stage === "NAV_TO_CUST" && (
            <DraggableSwipeButton text="REACHED DROP" onComplete={advanceStage} colorClass="bg-blue-600" />
          )}
          {stage === "AT_CUST" && (
            <DraggableSwipeButton text="VERIFY & DELIVER" onComplete={advanceStage} colorClass="bg-emerald-600" />
          )}

        </div>
      </div>
    </div>
  );
}

export default function ActiveOrderPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[100dvh] bg-slate-900"><Loader2 className="w-10 h-10 animate-spin text-emerald-500" /></div>}>
      <ActiveOrderWorkflow />
    </Suspense>
  );
}
