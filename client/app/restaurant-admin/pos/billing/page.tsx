"use client";

import React, { useState } from "react";
import { 
  Search, Plus, Minus, Trash2, CreditCard, Banknote, 
  Smartphone, Wallet, SplitSquareHorizontal, CheckCircle2,
  X, ArrowLeft, Printer, Percent, Tag, PauseCircle, ShoppingCart, ArrowRight
} from "lucide-react";
import Link from "next/link";

// --- MOCK DATA ---
const categories = ["All", "Biryani", "South Indian", "Pizza", "Beverages", "Desserts", "Starters", "Tandoori"];

const menuItems = [
  { id: 1, name: "Chicken Biryani", price: 220, category: "Biryani", type: "non-veg" },
  { id: 2, name: "Mutton Biryani", price: 280, category: "Biryani", type: "non-veg" },
  { id: 3, name: "Veg Biryani", price: 180, category: "Biryani", type: "veg" },
  { id: 4, name: "Masala Dosa", price: 80, category: "South Indian", type: "veg" },
  { id: 5, name: "Idli Sambar", price: 50, category: "South Indian", type: "veg" },
  { id: 6, name: "Margherita Pizza", price: 250, category: "Pizza", type: "veg" },
  { id: 7, name: "Coke", price: 40, category: "Beverages", type: "veg" },
  { id: 8, name: "Cold Coffee", price: 90, category: "Beverages", type: "veg" },
  { id: 9, name: "Brownie Ice Cream", price: 150, category: "Desserts", type: "veg" },
  { id: 10, name: "Gulab Jamun", price: 60, category: "Desserts", type: "veg" },
  { id: 11, name: "Chicken 65", price: 200, category: "Starters", type: "non-veg" },
  { id: 12, name: "Paneer Tikka", price: 180, category: "Starters", type: "veg" },
];

export default function BillingPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash");

  const filteredItems = menuItems.filter(item => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (item: any) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(c => {
      if (c.id === id) {
        const newQty = c.qty + delta;
        return newQty > 0 ? { ...c, qty: newQty } : null;
      }
      return c;
    }).filter(Boolean));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const gst = subtotal * 0.05; // 5% GST mock
  const total = subtotal + gst;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* --- LEFT SIDE: MENU & SEARCH --- */}
      <div className="flex-1 flex flex-col h-full border-r border-gray-200">
        
        {/* Header bar */}
        <div className="bg-white p-4 border-b border-gray-200 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-4">
            <Link href="/restaurant-admin/pos/tables" className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="text-xl font-bold text-gray-800">POS Billing</h1>
          </div>
          
          <div className="relative w-1/2 max-w-md">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search Item (F2)" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-0 outline-none transition-colors"
            />
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="bg-white p-3 border-b border-gray-200 flex gap-2 overflow-x-auto custom-scrollbar-light shadow-sm z-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeCategory === cat 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map(item => (
              <button 
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all text-left flex flex-col justify-between h-32 relative overflow-hidden group active:scale-95"
              >
                <div className={`absolute top-0 right-0 w-8 h-8 rounded-bl-xl flex items-center justify-center ${item.type === 'veg' ? 'bg-green-100' : 'bg-red-100'}`}>
                  <div className={`w-3 h-3 rounded-full ${item.type === 'veg' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm pr-6 leading-tight">{item.name}</h3>
                <div className="mt-auto flex items-end justify-between">
                  <span className="font-bold text-lg text-blue-600">₹{item.price}</span>
                  <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-blue-50 flex items-center justify-center text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Plus size={16} />
                  </div>
                </div>
              </button>
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <Search size={48} className="mb-4 opacity-20" />
              <p>No items found matching your search.</p>
            </div>
          )}
        </div>
      </div>


      {/* --- RIGHT SIDE: CART --- */}
      <div className="w-[400px] bg-white h-full flex flex-col shadow-2xl z-20">
        <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <ShoppingCart size={18}/> Current Order
          </h2>
          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-md font-bold">Table T2</span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 opacity-60">
              <ShoppingCart size={64} className="mb-4" strokeWidth={1} />
              <p>Order is empty</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-semibold text-gray-800 text-sm leading-tight">{item.name}</h4>
                    <span className="font-semibold text-gray-800 ml-2">₹{item.price * item.qty}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">₹{item.price} / each</p>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-200 h-9">
                  <button onClick={() => updateQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-red-500"><Minus size={14}/></button>
                  <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-blue-500"><Plus size={14}/></button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals & Actions */}
        <div className="border-t border-gray-200 bg-gray-50">
          
          <div className="grid grid-cols-4 gap-1 p-2 border-b border-gray-200">
            <button className="flex flex-col items-center justify-center p-2 text-gray-500 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-colors">
              <PauseCircle size={18} className="mb-1"/> <span className="text-[10px] font-semibold">Hold Order</span>
            </button>
            <button className="flex flex-col items-center justify-center p-2 text-gray-500 hover:text-purple-500 hover:bg-purple-50 rounded-lg transition-colors">
              <Tag size={18} className="mb-1"/> <span className="text-[10px] font-semibold">Coupon</span>
            </button>
            <button className="flex flex-col items-center justify-center p-2 text-gray-500 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg transition-colors">
              <Percent size={18} className="mb-1"/> <span className="text-[10px] font-semibold">Discount</span>
            </button>
            <button className="flex flex-col items-center justify-center p-2 text-gray-500 hover:text-cyan-500 hover:bg-cyan-50 rounded-lg transition-colors">
              <SplitSquareHorizontal size={18} className="mb-1"/> <span className="text-[10px] font-semibold">Split Bill</span>
            </button>
          </div>

          <div className="p-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST (5%)</span>
              <span className="font-semibold">₹{gst.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
              <span className="text-lg font-bold text-gray-800">Total</span>
              <span className="text-2xl font-bold text-green-600">₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="p-4 pt-0 flex gap-3">
            <button className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
              <Printer size={18}/> Print
            </button>
            <button 
              disabled={cart.length === 0}
              onClick={() => setIsPaymentModalOpen(true)}
              className="flex-[2] py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors shadow-lg shadow-green-500/30 text-lg flex items-center justify-center gap-2"
            >
              Pay Now <ArrowRight size={20}/>
            </button>
          </div>
        </div>
      </div>

      {/* --- PAYMENT MODAL --- */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fade-in-up">
            
            <div className="bg-gray-50 p-6 md:w-1/3 border-r border-gray-200 flex flex-col">
              <h2 className="text-lg font-bold text-gray-800 mb-6">Payment Method</h2>
              <div className="space-y-3 flex-1">
                <button onClick={()=>setPaymentMethod("Cash")} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${paymentMethod === 'Cash' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-transparent hover:bg-gray-100 text-gray-600'}`}>
                  <Banknote size={20}/> <span className="font-semibold">Cash</span>
                </button>
                <button onClick={()=>setPaymentMethod("UPI")} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${paymentMethod === 'UPI' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-transparent hover:bg-gray-100 text-gray-600'}`}>
                  <Smartphone size={20}/> <span className="font-semibold">UPI / QR</span>
                </button>
                <button onClick={()=>setPaymentMethod("Card")} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${paymentMethod === 'Card' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-transparent hover:bg-gray-100 text-gray-600'}`}>
                  <CreditCard size={20}/> <span className="font-semibold">Card (POS)</span>
                </button>
                <button onClick={()=>setPaymentMethod("Wallet")} className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${paymentMethod === 'Wallet' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-transparent hover:bg-gray-100 text-gray-600'}`}>
                  <Wallet size={20}/> <span className="font-semibold">Wallet</span>
                </button>
              </div>
            </div>

            <div className="p-8 md:w-2/3 flex flex-col">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <p className="text-gray-500 font-medium">Total Amount Due</p>
                  <p className="text-4xl font-bold text-gray-800 mt-1">₹{total.toFixed(2)}</p>
                </div>
                <button onClick={() => setIsPaymentModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors">
                  <X size={24} />
                </button>
              </div>

              {paymentMethod === "Cash" && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600">Amount Received</label>
                    <input type="number" className="w-full text-2xl p-4 border-2 border-gray-200 rounded-xl mt-2 outline-none focus:border-blue-500 font-bold text-gray-800" placeholder="₹" defaultValue={total.toFixed(2)}/>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[500, 1000, 2000].map(val => (
                      <button key={val} className="py-2 border border-gray-200 rounded-lg font-semibold text-gray-600 hover:bg-gray-50">₹{val}</button>
                    ))}
                    <button className="py-2 border border-gray-200 rounded-lg font-semibold text-gray-600 hover:bg-gray-50">Exact</button>
                  </div>
                </div>
              )}

              {paymentMethod === "UPI" && (
                <div className="flex flex-col items-center justify-center py-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                  <div className="w-32 h-32 bg-white rounded-lg shadow-sm border border-gray-100 p-2 flex items-center justify-center mb-4">
                    <span className="text-gray-400 font-mono text-sm">QR_CODE_HERE</span>
                  </div>
                  <p className="font-semibold text-gray-700">Scan to pay ₹{total.toFixed(2)}</p>
                  <p className="text-sm text-gray-500 mt-1">Waiting for confirmation...</p>
                </div>
              )}

              <div className="mt-auto pt-8 flex gap-4">
                <button onClick={() => setIsPaymentModalOpen(false)} className="px-6 py-4 rounded-xl border-2 border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-colors">Cancel</button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg shadow-blue-500/30">
                  <CheckCircle2 size={24}/> Confirm Payment
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
