"use client";

import { ArrowLeft, Clock, Search, UtensilsCrossed, Trash2, CheckCircle2, User, Receipt, Plus, Minus, ShoppingCart } from "lucide-react";
import React, { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePOS, OrderItem } from "../../../components/shared/POSContext";
import toast from "react-hot-toast";
import { httpClient } from "../../../lib/authService";

export default function TableMenuPage() {
  const params = useParams();
  const router = useRouter();
  const { placeOrder } = usePOS();
  const tableId = params.id as string;

  const [menu, setMenu] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedItems, setSelectedItems] = useState<(OrderItem & { quantity: number })[]>([]);
  
  const [tableReservation, setTableReservation] = useState<any>(null);
  const [cartOrders, setCartOrders] = useState<any[]>([]);

  useEffect(() => {
    // 1. Fetch real menu
    const savedMenu = localStorage.getItem("adminDishes_v3");
    if (savedMenu) {
      try {
        const parsed = JSON.parse(savedMenu);
        const mapped = parsed.map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: d.price,
          category: d.category || "Uncategorized",
          image: d.img || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop",
          isVeg: d.type === "Veg" || d.type === "Egg",
          stock: d.stock
        }));
        setMenu(mapped);
        
        const uniqueCategories = Array.from(new Set(mapped.map((item: any) => item.category))) as string[];
        setCategories(["All", ...uniqueCategories]);
      } catch (e) {
        console.error("Error parsing menu", e);
      }
    }

    // 2. Fetch Reservation
    const fetchRes = async () => {
      try {
        const res = await httpClient.get("/api/reservations/");
        const reservations = res.data?.results || res.data || [];
        const matchingRes = reservations.find(
          (r: any) => r.status === "pending" && String(r.table_number) === tableId
        );
        if (matchingRes) {
          setTableReservation(matchingRes);
        }
      } catch (err) {
        console.error("Failed to fetch reservation for table", err);
      }
    };
    fetchRes();

    // 3. Fetch Pre-orders from Cart (localStorage)
    const liveOrders = JSON.parse(localStorage.getItem('restaurant_live_orders') || '[]');
    const matchingOrders = liveOrders.filter((o: any) => String(o.tableNumber) === tableId && o.status === "pending");
    setCartOrders(matchingOrders);
  }, [tableId]);

  const filteredMenu = useMemo(() => {
    return menu.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [menu, activeCategory, searchQuery]);

  const handleRequestBill = async () => {
    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";
      const response = await fetch(`${API_BASE}/api/tables/${tableId}/mark_billing_pending/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        toast.success(`Bill requested for Table ${tableId}!`, { duration: 4000, icon: '🧾' });
        router.push("/waiter/orders");
      } else {
        toast.error("Failed to request bill.");
      }
    } catch (error) {
      toast.error("Failed to request bill.");
      console.error(error);
    }
  };

  const addItemToTicket = (dish: any) => {
    setSelectedItems(prev => {
      const existing = prev.find(item => item.id === dish.id);
      if (existing) {
        return prev.map(item => item.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: dish.id, name: dish.name, price: dish.price, quantity: 1 }];
    });
  };

  const removeItemFromTicket = (id: string) => {
    setSelectedItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.id !== id);
    });
  };

  const handlePlaceOrder = () => {
    if (selectedItems.length === 0) {
      toast.error("Ticket is empty.");
      return;
    }
    
    // POS Context expects an array of { id, name, price } per item
    // So if quantity is 2, we should push it twice (based on how old logic worked)
    // Or adjust the old logic to support quantity natively. The old context doesn't have quantity.
    const flatItems: OrderItem[] = [];
    selectedItems.forEach(item => {
      for (let i = 0; i < item.quantity; i++) {
        flatItems.push({ id: item.id, name: item.name, price: item.price });
      }
    });

    placeOrder(tableId, flatItems);
    toast.success("Order sent to Kitchen!");
    setSelectedItems([]);
  };

  const totalAmount = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="flex h-[calc(100vh-4rem)] -m-4 md:-m-6 bg-slate-950 text-gray-200">
      
      {/* LEFT PANEL: Menu Catalog */}
      <div className="flex-1 flex flex-col min-w-0 border-r border-slate-800 bg-slate-950">
        
        {/* Header & Search */}
        <div className="p-4 md:p-6 border-b border-slate-800 bg-slate-900/50 sticky top-0 z-10 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => router.back()} className="p-2 bg-slate-800 rounded-xl text-gray-400 hover:text-white transition-colors">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white leading-tight">Table {tableId}</h2>
                <p className="text-sm text-gray-400">Order Entry</p>
              </div>
            </div>
            <div className="relative w-48 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-sm rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-amber-500 text-white placeholder-gray-500"
              />
            </div>
          </div>
          
          {/* Categories Tab */}
          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar-light pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-semibold transition-colors border ${
                  activeCategory === cat 
                  ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' 
                  : 'bg-slate-800 text-gray-400 border-slate-700 hover:bg-slate-700 hover:text-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 align-content-start">
          {filteredMenu.map(dish => (
            <button 
              key={dish.id} 
              onClick={() => addItemToTicket(dish)}
              className="group flex flex-col text-left bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-amber-500/50 hover:bg-slate-800 transition-all active:scale-95"
            >
              <div className="w-full h-28 relative bg-slate-950 overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
                {dish.isVeg !== undefined && (
                  <div className={`absolute top-2 left-2 w-4 h-4 bg-slate-900 rounded-[3px] flex items-center justify-center border ${dish.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                    <div className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                  </div>
                )}
                {dish.stock !== undefined && dish.stock <= 5 && (
                  <span className="absolute top-2 right-2 bg-red-500/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow">
                    Only {dish.stock}
                  </span>
                )}
              </div>
              <div className="p-3">
                <h3 className="font-bold text-white text-sm line-clamp-2 leading-tight mb-1 group-hover:text-amber-500">{dish.name}</h3>
                <p className="text-amber-500 font-semibold text-sm">₹{dish.price}</p>
              </div>
            </button>
          ))}
          
          {filteredMenu.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-gray-500">
              <UtensilsCrossed size={48} className="mb-4 opacity-20" />
              <p>No items found.</p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Current Ticket */}
      <div className="w-80 md:w-96 flex flex-col bg-slate-900 border-l border-slate-800 shrink-0">
        
        {/* Ticket Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-900">
          <h3 className="font-bold text-white text-lg flex items-center justify-between">
            Current Ticket
            <span className="text-xs bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full border border-emerald-500/20">Active</span>
          </h3>
          
          {tableReservation && (
            <div className="mt-3 bg-slate-800 rounded-lg p-2.5 text-xs text-gray-300 border border-slate-700">
              <div className="flex items-center gap-1.5 mb-1"><User size={12} className="text-amber-500"/> <span className="font-bold text-white">{tableReservation.customer_name || 'Guest'}</span></div>
              <p>Guests: {tableReservation.pax} | {tableReservation.occasion || 'Dining'}</p>
            </div>
          )}
        </div>

        {/* Ticket Items */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {selectedItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
              <ShoppingCart size={40} className="mb-3 mx-auto" />
              <p className="text-sm font-semibold">Ticket is empty</p>
              <p className="text-xs mt-1">Tap items on the left to add</p>
            </div>
          ) : (
            selectedItems.map((item) => (
              <div key={item.id} className="flex gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 items-center">
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                  <p className="text-xs text-gray-400">₹{item.price}</p>
                </div>
                
                <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700">
                  <button onClick={() => removeItemFromTicket(item.id)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white rounded-l-lg hover:bg-slate-700">
                    <Minus size={14} strokeWidth={3} />
                  </button>
                  <span className="w-6 text-center text-sm font-bold text-white">{item.quantity}</span>
                  <button onClick={() => addItemToTicket(item as any)} className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white rounded-r-lg hover:bg-slate-700">
                    <Plus size={14} strokeWidth={3} />
                  </button>
                </div>
                
                <div className="w-14 text-right font-bold text-sm text-amber-500">
                  ₹{item.price * item.quantity}
                </div>
              </div>
            ))
          )}
          
          {/* Pre-ordered items display */}
          {cartOrders.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-800">
              <h4 className="font-bold text-gray-400 text-xs uppercase tracking-wider mb-3">Kitchen Pre-Orders</h4>
              {cartOrders.map((order: any, i: number) => (
                <div key={i} className="mb-3 bg-slate-800/50 border border-slate-700/50 p-3 rounded-xl">
                  {order.items?.map((item: any, idx: number) => (
                    <div key={idx} className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>{item.quantity}x {item.name}</span>
                      <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="mt-2 text-right text-xs font-bold text-gray-300">
                    Total: ₹{order.total?.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900">
          <div className="flex justify-between items-center mb-4 px-1">
            <span className="text-gray-400 font-semibold text-sm">Subtotal</span>
            <span className="text-white font-bold text-xl">₹{totalAmount.toFixed(2)}</span>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={handleRequestBill}
              className="py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 active:scale-95"
            >
              <Receipt size={16} /> Bill
            </button>
            <button 
              onClick={handlePlaceOrder}
              disabled={selectedItems.length === 0}
              className={`py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 active:scale-95 ${
                selectedItems.length === 0 
                ? 'bg-slate-800 text-gray-600 cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-900'
              }`}
            >
              <UtensilsCrossed size={16} /> Send KOT
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
}
