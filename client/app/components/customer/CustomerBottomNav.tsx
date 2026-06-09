"use client";

import { Home, MenuSquare, ShoppingCart, ClipboardList, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../dashboard/CartContext";

export default function CustomerBottomNav() {
  const pathname = usePathname();
  const { cartCount } = useCart();

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Menu", href: "/menu", icon: MenuSquare },
    { label: "Cart", href: "/cart", icon: ShoppingCart, count: cartCount },
    { label: "Orders", href: "/orders", icon: ClipboardList },
    { label: "Profile", href: "/account", icon: User },
  ];

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-900 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] z-50 pb-safe">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
          
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 relative transition-colors ${
                isActive ? "text-amber-500" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <div className="relative">
                <Icon className="h-6 w-6" strokeWidth={isActive ? 2 : 1.5} />
                {item.count ? (
                  <span className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-gray-950 shadow-sm border border-gray-950">
                    {item.count}
                  </span>
                ) : null}
              </div>
              <span className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
