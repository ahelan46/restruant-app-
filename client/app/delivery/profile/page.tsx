"use client";

import React from "react";
import { 
  User, 
  Phone, 
  CarFront, 
  Building2, 
  FileText, 
  Star,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Settings
} from "lucide-react";
import Link from "next/link";

export default function DeliveryProfile() {
  return (
    <div className="flex flex-col h-full bg-slate-100 dark:bg-slate-900/50 animate-fade-in-up pb-24">
      
      {/* Profile Header */}
      <div className="bg-slate-50 dark:bg-slate-900 pt-12 pb-8 px-6 rounded-b-3xl shadow-sm mb-4">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-[#10b981]/10 border-4 border-[var(--color-bg-primary)] shadow-md flex items-center justify-center overflow-hidden mb-3">
              <User className="h-10 w-10 text-[#10b981]" />
            </div>
            <div className="absolute bottom-4 right-0 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <ShieldCheck className="h-3 w-3 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-50">Arjun Kumar</h1>
          <p className="text-slate-600 dark:text-slate-400 font-medium mb-4">+91 98765 43210</p>
          
          <div className="flex items-center gap-4 bg-white dark:bg-slate-800 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              <span className="font-bold text-slate-900 dark:text-slate-50">4.8</span>
            </div>
            <div className="w-px h-4 bg-[var(--color-border)]"></div>
            <span className="font-bold text-slate-600 dark:text-slate-400">Level 3 Partner</span>
          </div>
        </div>
      </div>

      <div className="px-5 space-y-4">
        
        {/* Menu Groups */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700">
          
          <button className="w-full p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 hover:bg-white dark:bg-slate-800 transition-colors active:bg-slate-100 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                <CarFront className="h-5 w-5 text-blue-500" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-slate-900 dark:text-slate-50 text-sm">Vehicle Details</span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">Honda Activa • TN-33-AB-1234</span>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 hover:bg-white dark:bg-slate-800 transition-colors active:bg-slate-100 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-emerald-500" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-slate-900 dark:text-slate-50 text-sm">Bank Account</span>
                <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">HDFC Bank • •••• 1234</span>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          </button>

          <button className="w-full p-4 flex items-center justify-between hover:bg-white dark:bg-slate-800 transition-colors active:bg-slate-100 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center">
                <FileText className="h-5 w-5 text-amber-500" />
              </div>
              <div className="text-left">
                <span className="block font-bold text-slate-900 dark:text-slate-50 text-sm">Documents</span>
                <span className="block text-xs font-medium text-emerald-600">All Verified</span>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          </button>

        </div>

        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700">
          <button className="w-full p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-700 hover:bg-white dark:bg-slate-800 transition-colors active:bg-slate-100 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                <Settings className="h-5 w-5 text-gray-500" />
              </div>
              <span className="font-bold text-slate-900 dark:text-slate-50 text-sm">App Settings</span>
            </div>
            <ChevronRight className="h-5 w-5 text-slate-500 dark:text-slate-400" />
          </button>
        </div>

        <button className="w-full p-4 mt-6 flex items-center justify-center gap-2 bg-red-50 text-red-600 rounded-2xl font-bold border border-red-100 hover:bg-red-100 transition-colors">
          <LogOut className="h-5 w-5" /> Logout
        </button>

        <p className="text-center text-xs font-medium text-slate-500 dark:text-slate-400 mt-6 pb-6">
          Pinesphere Delivery Partner App v1.0.0
        </p>

      </div>
    </div>
  );
}
