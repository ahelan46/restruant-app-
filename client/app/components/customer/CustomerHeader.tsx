"use client";

import { ChevronDown, MapPin, Search, ShoppingCart, User, ClipboardList, Bell } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import authService, { getUserAvatarUrl } from "../../lib/authService";
import { useCart } from "../dashboard/CartContext";

export default function CustomerHeader() {
  const { cartCount } = useCart();
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    setAuthed(authService.isAuthenticated());
    setUser(authService.getCurrentUser());

    const checkNotifications = () => {
      const ordersRaw = localStorage.getItem("restaurant_live_orders");
      const notifiedRaw = localStorage.getItem("notified_orders");
      const notified = notifiedRaw ? JSON.parse(notifiedRaw) : [];
      let unread = 0;
      let shouldRedirect = false;

      if (ordersRaw) {
        const orders = JSON.parse(ordersRaw);
        orders.forEach((order: any) => {
          if (order.status === "delivered" && !notified.includes(order.id)) {
            unread++;
            shouldRedirect = true;
            notified.push(order.id);
          }
        });
      }

      setUnreadNotifications(unread);
      if (shouldRedirect) {
        localStorage.setItem("notified_orders", JSON.stringify(notified));
        if (window.location.pathname !== "/notifications") {
          router.push("/notifications");
        }
      }
    };

    checkNotifications();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "restaurant_live_orders") {
        checkNotifications();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("restaurant_live_orders_updated", checkNotifications);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("restaurant_live_orders_updated", checkNotifications);
    };
  }, [router]);

  const avatarUrl = getUserAvatarUrl(user);
  const initial = (user?.name?.[0] || user?.email?.[0] || "U").toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full bg-gray-950 border-b border-gray-800 shadow-sm">
      <div className="w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left: Location Details */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="text-amber-500">
            <MapPin className="h-6 w-6" strokeWidth={2} fill="rgba(217, 119, 6, 0.2)" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-bold text-gray-200 group-hover:text-amber-500 transition-colors font-serif">Pinesphere Restaurant</span>
              <ChevronDown className="h-4 w-4 text-amber-500" strokeWidth={2.5} />
            </div>
            <span className="text-xs text-gray-500 truncate w-32 sm:w-auto uppercase tracking-widest font-bold">Erode Branch</span>
          </div>
        </div>

        {/* Center: Search (Hidden on small mobile, visible on sm+) */}
        <div className="hidden sm:flex flex-1 max-w-lg mx-4">
          <div className="relative w-full group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="text-gray-500 group-focus-within:text-amber-500 transition-colors h-4 w-4" strokeWidth={2} />
            </div>
            <input
              type="text"
              placeholder="Search for dishes..."
              className="w-full bg-gray-900 border border-gray-800 rounded-full pl-10 pr-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-gray-600"
            />
          </div>
        </div>

        {/* Right: Cart + Profile */}
        <div className="flex items-center gap-4">
          
          {/* Mobile Search Icon */}
          <button className="sm:hidden text-gray-400 hover:text-gray-200 p-1">
            <Search className="h-6 w-6" strokeWidth={1.5} />
          </button>

          {/* Orders Icon */}
          <Link 
            href="/orders"
            className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-500 hover:bg-gray-800 transition-colors"
            title="My Orders"
          >
            <ClipboardList className="h-5 w-5" strokeWidth={1.5} />
          </Link>

          {/* Notifications Icon */}
          <Link 
            href="/notifications"
            className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-300 hover:text-amber-500 hover:bg-gray-800 transition-colors relative"
            title="Notifications"
          >
            <Bell className="h-5 w-5" strokeWidth={1.5} />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm border border-gray-950">
                {unreadNotifications}
              </span>
            )}
          </Link>

          {/* Cart Icon */}
          <Link 
            href="/cart"
            className="w-10 h-10 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-300 relative hover:bg-gray-800 transition-colors p-1"
          >
            <ShoppingCart className="h-6 w-6" strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-gray-950 shadow-sm border border-gray-950">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Profile */}
          {authed ? (
            <Link href="/account" className="flex items-center">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="h-8 w-8 rounded-full object-cover border border-gray-800" />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/10 text-sm font-bold text-amber-500 border border-amber-500/30">
                  {initial}
                </span>
              )}
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden sm:flex h-9 items-center justify-center rounded-full bg-amber-600 px-5 text-sm font-bold text-gray-950 hover:bg-amber-500 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
