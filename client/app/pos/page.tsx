"use client";

import React, { useState, useEffect } from "react";
import { 
  Search, Grid, List as ListIcon, User, Clock, Wifi, 
  Trash2, Plus, Minus, CreditCard, Printer, 
  Coffee, Pizza, Utensils, UtensilsCrossed, Settings, LogOut,
  Tag, FileText, ChevronRight
} from "lucide-react";

// Types
type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  color: string;
  isVeg: boolean;
};

type CartItem = {
  id: string; // unique instance id
  menuItem: MenuItem;
  quantity: number;
  notes: string;
};

// Mock Data
const MOCK_CATEGORIES = ["All", "Starters", "Mains", "Breads", "Desserts", "Beverages"];
const MOCK_MENU: MenuItem[] = [
  { id: "1", name: "Paneer Tikka", price: 250, category: "Starters", color: "bg-red-50", isVeg: true },
  { id: "2", name: "Chicken Wings", price: 320, category: "Starters", color: "bg-orange-50", isVeg: false },
  { id: "3", name: "Butter Chicken", price: 450, category: "Mains", color: "bg-orange-100", isVeg: false },
  { id: "4", name: "Dal Makhani", price: 280, category: "Mains", color: "bg-yellow-50", isVeg: true },
  { id: "5", name: "Garlic Naan", price: 60, category: "Breads", color: "bg-stone-50", isVeg: true },
  { id: "6", name: "Tandoori Roti", price: 30, category: "Breads", color: "bg-stone-100", isVeg: true },
  { id: "7", name: "Chocolate Brownie", price: 180, category: "Desserts", color: "bg-amber-50", isVeg: true },
  { id: "8", name: "Cold Coffee", price: 150, category: "Beverages", color: "bg-amber-100", isVeg: true },
  { id: "9", name: "Mojito", price: 190, category: "Beverages", color: "bg-emerald-50", isVeg: true },
];

export default function POSBillingScreen() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<"DINE_IN" | "TAKEAWAY" | "DELIVERY">("DINE_IN");
  
  // Real-time clock
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Filtering
  const filteredMenu = MOCK_MENU.filter(item => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Cart Actions
  const addToCart = (item: MenuItem) => {
    const existing = cart.find(c => c.menuItem.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === existing.id ? { ...c, quantity: c.quantity + 1 } : c));
    } else {
      setCart([...cart, { id: Date.now().toString(), menuItem: item, quantity: 1, notes: "" }]);
    }
  };

  const updateQty = (id: string, delta: number) => {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = Math.max(1, c.quantity + delta);
        return { ...c, quantity: newQty };
      }
      return c;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(c => c.id !== id));
  };

  // Totals
  const subtotal = cart.reduce((acc, item) => acc + (item.menuItem.price * item.quantity), 0);
  const tax = subtotal * 0.05; // 5% GST
  const grandTotal = subtotal + tax;

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden text-gray-800">
      
      {/* LEFT PANEL: Menu Catalog (65%) */}
      <div className="w-[65%] flex flex-col bg-white border-r border-gray-200">
        
        {/* Top Header Bar */}
        <header className="h-16 border-b border-gray-100 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <UtensilsCrossed size={20} />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight">Manager <span className="text-blue-600">POS</span></h1>
          </div>
          
          <div className="flex-1 max-w-md mx-8 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search items by name or code..." 
              className="w-full bg-gray-100 border-none rounded-full py-2.5 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm bg-emerald-50 px-3 py-1.5 rounded-full">
              <Wifi size={16} /> Online
            </div>
            <div className="text-gray-500 font-bold text-sm flex items-center gap-2">
              <Clock size={16} />
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </header>

        {/* Categories Bar */}
        <div className="px-6 py-4 border-b border-gray-100 overflow-x-auto custom-scrollbar-light shrink-0">
          <div className="flex gap-3">
            {MOCK_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-bold transition-all
                  ${activeCategory === cat 
                    ? "bg-gray-900 text-white shadow-md scale-105" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50 custom-scrollbar-light">
          <div className="grid grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredMenu.map(item => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className={`flex flex-col h-32 rounded-2xl border border-gray-200 p-4 transition-all hover:shadow-lg hover:border-blue-400 active:scale-95 bg-white relative overflow-hidden group`}
              >
                {/* Veg/Non-Veg Indicator */}
                <div className="absolute top-3 right-3">
                  <div className={`w-4 h-4 border-2 flex items-center justify-center rounded-sm ${item.isVeg ? 'border-green-600' : 'border-red-600'}`}>
                    <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                  </div>
                </div>

                <div className={`w-10 h-10 rounded-full mb-auto flex items-center justify-center ${item.color}`}>
                  <Coffee size={20} className={item.color.includes('amber') ? "text-amber-600" : "text-gray-600"} />
                </div>
                
                <div className="text-left mt-2">
                  <h3 className="font-bold text-gray-900 text-sm leading-tight line-clamp-2">{item.name}</h3>
                  <p className="text-blue-600 font-extrabold text-sm mt-1">₹{item.price}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>


      {/* RIGHT PANEL: Live Cart (35%) */}
      <div className="w-[35%] flex flex-col bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.03)] z-10">
        
        {/* Cart Header & Order Type */}
        <div className="p-4 border-b border-gray-100 bg-white shrink-0">
          <div className="flex bg-gray-100 p-1 rounded-xl mb-4">
            {["DINE_IN", "TAKEAWAY", "DELIVERY"].map((type) => (
              <button
                key={type}
                onClick={() => setOrderType(type as any)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  orderType === type 
                    ? "bg-white text-gray-900 shadow-sm" 
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {type.replace("_", " ")}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button className="flex-1 bg-blue-50 text-blue-700 font-bold py-3 px-4 rounded-xl flex items-center justify-between hover:bg-blue-100 transition-colors">
              <span className="flex items-center gap-2"><Utensils size={16}/> Table 04</span>
              <ChevronRight size={16}/>
            </button>
            <button className="flex-1 bg-gray-50 text-gray-700 font-bold py-3 px-4 rounded-xl flex items-center justify-between hover:bg-gray-100 transition-colors border border-gray-200">
              <span className="flex items-center gap-2"><User size={16}/> Walk-in</span>
              <ChevronRight size={16}/>
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar-light bg-gray-50/30">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <FileText size={32} className="text-gray-300" />
              </div>
              <p className="font-bold">Cart is empty</p>
              <p className="text-sm">Tap items from the menu to add.</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-900 text-sm truncate">{item.menuItem.name}</h4>
                  <p className="text-blue-600 font-bold text-sm">₹{item.menuItem.price}</p>
                </div>
                
                {/* Qty Controls */}
                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200">
                  <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-blue-600">
                    <Minus size={14} strokeWidth={3} />
                  </button>
                  <span className="w-4 text-center font-bold text-sm">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-blue-600">
                    <Plus size={14} strokeWidth={3} />
                  </button>
                </div>
                
                <button onClick={() => removeFromCart(item.id)} className="w-10 h-10 flex items-center justify-center rounded-lg text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Totals & Actions Bottom Bar */}
        <div className="bg-white border-t border-gray-200 p-4 shrink-0 shadow-[0_-10px_20px_rgba(0,0,0,0.02)] z-20">
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm text-gray-500 font-semibold">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-500 font-semibold">
              <span>Tax (5% GST)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-emerald-600 font-semibold">
              <span>Discount</span>
              <span>- ₹0.00</span>
            </div>
            <div className="flex justify-between text-2xl font-black text-gray-900 pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>₹{grandTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Action Grid */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            <button className="flex flex-col items-center justify-center gap-1 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-gray-600 transition-colors">
              <Printer size={20} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Print</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-1 py-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl text-amber-700 transition-colors">
              <Clock size={20} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Hold</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-1 py-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-xl text-purple-700 transition-colors">
              <Tag size={20} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Discount</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-1 py-3 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-xl text-orange-700 transition-colors shadow-sm">
              <Utensils size={20} />
              <span className="text-[10px] font-bold uppercase tracking-wider">KOT</span>
            </button>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 shadow-lg shadow-blue-600/30 transition-all active:scale-[0.98]">
            <CreditCard size={24} /> PAY ₹{grandTotal.toFixed(2)}
          </button>
        </div>

      </div>

    </div>
  );
}
