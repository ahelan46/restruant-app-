"use client";

import { CheckCircle2, Clock } from "lucide-react";

export default function PremiumOrderTracker() {
  const activeOrder = {
    id: "#8049",
    status: "Being Prepared", // Order Confirmed, Being Prepared, Quality Check, Ready For Service, Completed
    time: "20 min",
  };

  const steps = [
    { key: "Order Confirmed", label: "Order Confirmed" },
    { key: "Being Prepared", label: "Being Prepared" },
    { key: "Quality Check", label: "Quality Check" },
    { key: "Ready For Service", label: "Ready For Service" },
    { key: "Completed", label: "Completed" },
  ];

  const currentStepIndex = steps.findIndex((s) => s.key === activeOrder.status);

  return (
    <div className="w-full px-4 md:px-8 mt-8">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-lg relative overflow-hidden">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-serif text-white text-xl">Order {activeOrder.id}</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold border border-amber-500/20">
                Active
              </span>
            </div>
            <p className="text-gray-400 font-light text-sm">
              Estimated presentation in <span className="text-white font-medium">{activeOrder.time}</span>
            </p>
          </div>
          <button className="self-start md:self-auto text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-amber-400 transition-colors">
            View Details
          </button>
        </div>

        <div className="relative">
          {/* Progress Line */}
          <div className="absolute top-[11px] left-0 right-0 h-[2px] bg-gray-800 rounded-full" />
          <div 
            className="absolute top-[11px] left-0 h-[2px] bg-amber-500 rounded-full transition-all duration-1000 ease-in-out" 
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          />

          <div className="flex justify-between relative z-10">
            {steps.map((step, index) => {
              const isCompleted = index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.key} className="flex flex-col items-center group">
                  <div className={`w-6 h-6 rounded-full border-[3px] flex items-center justify-center transition-all duration-500 bg-gray-900 ${
                    isCompleted ? "border-amber-500" : "border-gray-800"
                  }`}>
                    {isCompleted && (
                      <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                    )}
                  </div>
                  <span className={`text-[10px] md:text-xs mt-3 font-medium text-center max-w-[80px] transition-colors ${
                    isCurrent ? "text-amber-500" : isCompleted ? "text-gray-300" : "text-gray-600"
                  }`}>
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
