"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Receipt, 
  ClipboardList, 
  CreditCard, 
  Users, 
  Tag, 
  Undo2, 
  PauseCircle, 
  BarChart3, 
  Lock, 
  Clock, 
  LogOut, 
  X,
  CheckCircle2,
  Bell
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface CashierSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems: { name: string; icon: LucideIcon; path: string }[] = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/cashier" },
  { name: "Ready Orders", icon: CheckCircle2, path: "/cashier/ready-orders" },
  { name: "Billing", icon: Receipt, path: "/cashier/billing" },
  { name: "Orders", icon: ClipboardList, path: "/cashier/orders" },
  { name: "Waiter Requests", icon: Bell, path: "/cashier/requests" },
  { name: "Payments", icon: CreditCard, path: "/cashier/payments" },
  { name: "Customers", icon: Users, path: "/cashier/customers" },
  { name: "Discounts", icon: Tag, path: "/cashier/discounts" },
  { name: "Refunds", icon: Undo2, path: "/cashier/refunds" },
  { name: "Hold Orders", icon: PauseCircle, path: "/cashier/hold-orders" },
  { name: "Shift Summary", icon: BarChart3, path: "/cashier/shift-summary" },
  { name: "Day Close", icon: Lock, path: "/cashier/day-close" },
  { name: "Attendance", icon: Clock, path: "/cashier/attendance" },
];

export default function CashierSidebar({ isOpen, onClose }: CashierSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen ? (
        <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm md:hidden" onClick={onClose} />
      ) : null}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[280px] flex-col border-r border-white/10 bg-slate-900/60 backdrop-blur-2xl py-8 transition-transform duration-300 ease-out md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } shadow-[4px_0_24px_rgba(0,0,0,0.2)]`}
      >
        <button
          type="button"
          className="absolute right-4 top-6 text-slate-400 hover:text-white md:hidden transition-colors"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X className="h-6 w-6" strokeWidth={2} />
        </button>

        <div className="mb-10 px-8 text-left">
          <div className="text-2xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            Pinesphere
          </div>
          <div className="text-xs font-semibold tracking-widest text-slate-400 uppercase mt-1">
            POS Terminal
          </div>
        </div>

        <nav className="flex w-full flex-1 flex-col gap-2 overflow-y-auto px-4 custom-scrollbar-light">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.path || (pathname.startsWith("/cashier/bill/") && item.path === "/cashier");
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.path}
                onClick={() => {
                  if (window.innerWidth < 768) onClose();
                }}
                className={`relative flex w-full items-center gap-3 rounded-xl px-4 py-3.5 transition-all duration-300 group overflow-hidden ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/5 z-0" />
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-400 rounded-r-full shadow-[0_0_10px_rgba(52,211,153,0.8)] z-10" />
                  </>
                )}
                <Icon className={`h-5 w-5 z-10 transition-transform duration-300 ${isActive ? "scale-110 text-emerald-400" : "group-hover:scale-110 group-hover:text-slate-300"}`} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-sm z-10 ${isActive ? "font-bold" : "font-medium"}`}>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-6 mt-auto pt-6 border-t border-white/10">
          <Link
            href="/dashboard"
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-slate-400 transition-all duration-300 hover:bg-rose-500/10 hover:text-rose-400 group"
          >
            <LogOut className="h-5 w-5 group-hover:-translate-x-1 transition-transform" strokeWidth={2} />
            <span className="text-sm font-semibold">Exit Session</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
