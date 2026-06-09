"use client";

import { CheckCircle2, Clock, MapPin, Package } from "lucide-react";

export default function LiveOrderTracker() {
  // Mock active order for demonstration
  const activeOrder = {
    id: "#1234",
    status: "preparing", // confirmed, preparing, ready, served
    time: "15-20 min",
  };

  const steps = [
    { key: "confirmed", label: "Confirmed" },
    { key: "preparing", label: "Preparing" },
    { key: "ready", label: "Ready" },
    { key: "served", label: "Served" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === activeOrder.status);

  return (
    <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-2xl p-4 border border-orange-200 shadow-sm mb-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Package className="w-24 h-24 text-orange-600" />
      </div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Order {activeOrder.id}</h3>
            <p className="text-orange-600 font-semibold text-sm flex items-center mt-1">
              <Clock className="w-4 h-4 mr-1" /> Arriving in {activeOrder.time}
            </p>
          </div>
          <button className="bg-white text-orange-600 text-xs font-bold px-3 py-1.5 rounded-full border border-orange-200 shadow-sm">
            Track
          </button>
        </div>

        <div className="relative pt-2">
          {/* Progress Line */}
          <div className="absolute top-[15px] left-2 right-2 h-1 bg-orange-200 rounded-full" />
          <div 
            className="absolute top-[15px] left-2 h-1 bg-orange-500 rounded-full transition-all duration-500" 
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          />

          <div className="flex justify-between relative">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.key} className="flex flex-col items-center">
                  <div className={`w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center z-10 transition-colors ${
                    isCompleted ? "border-orange-500" : "border-orange-200"
                  }`}>
                    {isCompleted && <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />}
                  </div>
                  <span className={`text-[10px] mt-1 font-medium ${isCurrent ? "text-orange-600 font-bold" : "text-gray-500"}`}>
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
