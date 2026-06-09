"use client";

import React, { useState } from "react";
import { 
  UtensilsCrossed, LayoutGrid, CheckCircle2, XCircle, AlertTriangle, 
  TrendingUp, Plus, Image as ImageIcon, IndianRupee, Ban, Eye, Edit, ChevronRight, X, Clock, Flame
} from "lucide-react";

export default function MenuManagementDashboard() {
  const [selectedDish, setSelectedDish] = useState<string | null>(null);

  const categories = [
    { name: "Biryani", dishes: 15, status: "Active" },
    { name: "South Indian", dishes: 20, status: "Active" },
    { name: "Beverages", dishes: 12, status: "Active" },
    { name: "Desserts", dishes: 8, status: "Active" },
    { name: "Starters", dishes: 5, status: "Hidden" },
  ];

  const dishes = [
    { name: "Hyderabadi Chicken Biryani", category: "Biryani", price: "₹220", status: "Available", prepTime: "20 Min", type: "Non-Veg", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
    { name: "Crispy Masala Dosa", category: "South Indian", price: "₹70", status: "Available", prepTime: "10 Min", type: "Veg", img: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600&auto=format&fit=crop" },
    { name: "Steamed Idli Sambar", category: "South Indian", price: "₹50", status: "Available", prepTime: "5 Min", type: "Veg", img: "https://images.unsplash.com/photo-1589301773012-8cb14e082878?q=80&w=600&auto=format&fit=crop" },
    { name: "Classic Margherita Pizza", category: "Pizza", price: "₹250", status: "Available", prepTime: "15 Min", type: "Veg", img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
    { name: "Chilled Coca Cola", category: "Beverages", price: "₹40", status: "Out Of Stock", prepTime: "2 Min", type: "Veg", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop" },
    { name: "Spicy Tandoori Chicken", category: "Starters", price: "₹350", status: "Available", prepTime: "25 Min", type: "Non-Veg", img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=600&auto=format&fit=crop" },
  ];

  const getFoodTypeBadge = (type: string) => {
    if(type === 'Veg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-green-600 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-green-600"></span></span>;
    if(type === 'Non-Veg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-red-600 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-red-600"></span></span>;
    if(type === 'Egg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-yellow-500 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span></span>;
    return null;
  };

  const modifiers = [
    { group: "Biryani Add-ons", items: [
      { name: "Extra Egg", price: "₹15", enabled: true },
      { name: "Extra Chicken", price: "₹50", enabled: true },
      { name: "Extra Raita", price: "₹20", enabled: true }
    ]},
    { group: "Pizza Toppings", items: [
      { name: "Extra Cheese", price: "₹30", enabled: true },
      { name: "Olives", price: "₹20", enabled: false },
      { name: "Mushrooms", price: "₹25", enabled: true }
    ]}
  ];

  const getDish = (name: string) => dishes.find(d => d.name === name);

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Menu Command Center</h1>
          <p className="text-gray-500 mt-1 font-medium">Control categories, dishes, and availability in real-time.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Plus size={16} /> Add Dish
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <ImageIcon size={16} /> Upload Image
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <IndianRupee size={16} /> Update Price
          </button>
          <button className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Ban size={16} /> Mark Out Of Stock
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Categories</p>
            <p className="text-2xl font-black text-gray-800">12</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600"><LayoutGrid size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Dishes</p>
            <p className="text-2xl font-black text-indigo-600">150</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600"><UtensilsCrossed size={20}/></div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Available</p>
            <p className="text-2xl font-black text-green-600">135</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600"><CheckCircle2 size={20}/></div>
        </div>
        <div className="bg-red-50 rounded-2xl p-5 shadow-sm border border-red-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1">Out Of Stock</p>
            <p className="text-2xl font-black text-red-600">15</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600"><XCircle size={20}/></div>
        </div>
      </div>

      {/* Row 1: Alerts & Popular Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Selling Dishes */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <TrendingUp size={18} className="text-blue-600"/>
            <h3 className="font-bold text-gray-800">Top Selling Dishes</h3>
          </div>
          <div className="p-4 space-y-3">
             <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800"><span className="text-gray-400 mr-2">1.</span>Chicken Biryani</span>
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">#1 Best</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800"><span className="text-gray-400 mr-2">2.</span>Dosa</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800"><span className="text-gray-400 mr-2">3.</span>Fried Rice</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800"><span className="text-gray-400 mr-2">4.</span>Coffee</span>
             </div>
             <div className="flex justify-between items-center">
                <span className="font-bold text-gray-800"><span className="text-gray-400 mr-2">5.</span>Ice Cream</span>
             </div>
          </div>
        </div>

        {/* Most Ordered Categories */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
           <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <LayoutGrid size={18} className="text-indigo-600"/>
            <h3 className="font-bold text-gray-800">Most Ordered Categories</h3>
          </div>
          <div className="p-4 space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700">🍛 Biryani</span>
                <span className="font-bold text-indigo-600">35%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-500 h-2 rounded-full" style={{width: '35%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700">🥘 South Indian</span>
                <span className="font-bold text-indigo-600">25%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-400 h-2 rounded-full" style={{width: '25%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700">🥤 Beverages</span>
                <span className="font-bold text-indigo-600">20%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-300 h-2 rounded-full" style={{width: '20%'}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-bold text-gray-700">🍰 Desserts</span>
                <span className="font-bold text-indigo-600">10%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-indigo-200 h-2 rounded-full" style={{width: '10%'}}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Out of Stock Alert */}
        <div className="bg-red-50 rounded-2xl shadow-sm border border-red-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-red-100 flex items-center gap-2">
            <AlertTriangle size={18} className="text-red-600 animate-pulse"/>
            <h3 className="font-bold text-red-800">Out Of Stock Alerts</h3>
          </div>
          <div className="p-4 flex-1 overflow-auto space-y-2">
             <div className="bg-white p-3 border border-red-100 rounded-lg shadow-sm flex items-center gap-2">
                <span className="text-red-500 font-bold">⚠</span>
                <span className="font-bold text-gray-800 text-sm">Mutton Biryani</span>
             </div>
             <div className="bg-white p-3 border border-red-100 rounded-lg shadow-sm flex items-center gap-2">
                <span className="text-red-500 font-bold">⚠</span>
                <span className="font-bold text-gray-800 text-sm">Paneer Butter Masala</span>
             </div>
             <div className="bg-white p-3 border border-red-100 rounded-lg shadow-sm flex items-center gap-2">
                <span className="text-red-500 font-bold">⚠</span>
                <span className="font-bold text-gray-800 text-sm">Fresh Lime Soda</span>
             </div>
          </div>
        </div>

      </div>

      {/* Row 2: Categories & Dishes */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Categories Section */}
        <div id="categories" className="xl:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
           <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <LayoutGrid size={18} className="text-gray-600"/> Categories
            </h3>
            <span className="text-xs font-bold text-blue-600 cursor-pointer hover:underline">Add Category</span>
          </div>
          
          <div className="p-4 flex-1 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-gray-400 font-bold uppercase tracking-wider text-[10px] border-b border-gray-100">
                  <th className="pb-2">Category</th>
                  <th className="pb-2 text-center">Dishes</th>
                  <th className="pb-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categories.map((cat, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 group cursor-pointer">
                    <td className="py-3 font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{cat.name}</td>
                    <td className="py-3 font-black text-gray-500 text-center">{cat.dishes}</td>
                    <td className="py-3 text-right">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${cat.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {cat.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dishes Section */}
        <div id="dishes" className="xl:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col relative mt-2">
           <div className="p-6 border-b border-gray-100 bg-white flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <UtensilsCrossed size={18} className="text-gray-600"/> Dish List
            </h3>
            <div className="flex items-center gap-3">
              <input type="text" placeholder="Search dishes..." className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-400" />
            </div>
          </div>
          
          <div className="p-6 bg-slate-50/50">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {dishes.map((dish, idx) => (
                <div key={idx} onClick={() => setSelectedDish(dish.name)} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer">
                  {/* Image Header */}
                  <div className="relative h-48 overflow-hidden bg-slate-100">
                    <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-black/40 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/10">
                        {dish.category}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 bg-white p-1.5 rounded-lg shadow-sm">
                      {getFoodTypeBadge(dish.type)}
                    </div>
                    {dish.status !== 'Available' && (
                      <div className="absolute inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center">
                        <span className="bg-red-500 text-white font-extrabold px-4 py-2 rounded-xl shadow-lg transform -rotate-6">OUT OF STOCK</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-extrabold text-slate-800 text-lg leading-tight line-clamp-2">{dish.name}</h3>
                    </div>
                    
                    <div className="flex items-center gap-4 text-slate-500 text-sm font-medium mb-4 mt-auto pt-2">
                      <span className="flex items-center gap-1.5"><Clock size={16} className="text-blue-500"/> {dish.prepTime}</span>
                      <span className="flex items-center gap-1.5"><Flame size={16} className="text-orange-500"/> {dish.type === 'Veg' ? 'Mild' : 'Spicy'}</span>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                      <span className="text-2xl font-black text-slate-900 tracking-tight">{dish.price}</span>
                      <div className="flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={18}/></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dish Details Drawer */}
          {selectedDish && getDish(selectedDish) && (
            <div className="absolute inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-100 z-10 animate-slide-in-right flex flex-col">
              <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
                <div>
                  <h2 className="text-2xl font-black text-gray-800 leading-tight">{selectedDish}</h2>
                  <p className="text-gray-500 font-bold text-sm mt-1">{getDish(selectedDish)?.category}</p>
                </div>
                <button onClick={() => setSelectedDish(null)} className="p-2 bg-white border border-gray-200 rounded-full text-gray-500 hover:text-gray-800"><X size={16}/></button>
              </div>

              <div className="p-6 space-y-4 flex-1 overflow-y-auto">
                <div className="flex gap-4">
                   <div className="flex-1 bg-blue-50 p-4 rounded-xl border border-blue-100">
                     <p className="text-xs font-bold text-blue-400 uppercase tracking-wider">Price</p>
                     <p className="text-2xl font-black text-blue-700">{getDish(selectedDish)?.price}</p>
                   </div>
                   <div className="flex-1 bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col items-center justify-center gap-1">
                     <Clock size={20} className="text-gray-400"/>
                     <span className="font-bold text-gray-700">{getDish(selectedDish)?.prepTime}</span>
                   </div>
                </div>

                <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mt-6">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Availability Control</p>
                  
                  <div className="space-y-3">
                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${getDish(selectedDish)?.status === 'Available' ? 'bg-green-50 border-green-400' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="status" className="w-5 h-5 text-green-600" defaultChecked={getDish(selectedDish)?.status === 'Available'} />
                      <span className={`font-bold text-base ${getDish(selectedDish)?.status === 'Available' ? 'text-green-800' : 'text-gray-600'}`}>Available</span>
                    </label>
                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${getDish(selectedDish)?.status === 'Out Of Stock' ? 'bg-red-50 border-red-400' : 'bg-white border-gray-200 hover:bg-gray-50'}`}>
                      <input type="radio" name="status" className="w-5 h-5 text-red-600" defaultChecked={getDish(selectedDish)?.status === 'Out Of Stock'} />
                      <div className="flex flex-col">
                        <span className={`font-bold text-base ${getDish(selectedDish)?.status === 'Out Of Stock' ? 'text-red-800' : 'text-gray-600'}`}>Out Of Stock</span>
                        <span className="text-xs text-gray-500 font-semibold mt-1">Hides from POS & QR Menu</span>
                      </div>
                    </label>
                    <label className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors bg-white border-gray-200 hover:bg-gray-50`}>
                      <input type="radio" name="status" className="w-5 h-5 text-gray-600" />
                      <span className="font-bold text-base text-gray-600">Hidden</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 bg-white">
                <button className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 transition-colors text-white text-sm font-bold rounded-xl shadow-sm">Save Changes</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Row 3: Modifiers */}
      <div id="modifiers" className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <Plus size={18} className="text-gray-600"/> Modifiers & Add-ons
          </h3>
          <button className="text-xs font-bold bg-white border border-gray-200 px-3 py-1 rounded shadow-sm hover:bg-gray-50">Add Modifier Group</button>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modifiers.map((group, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-3 bg-white border-b border-gray-200 flex justify-between items-center">
                 <h4 className="font-bold text-gray-800 text-sm">{group.group}</h4>
                 <Edit size={14} className="text-gray-400 cursor-pointer hover:text-gray-700"/>
              </div>
              <div className="p-3 space-y-3">
                {group.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-center bg-white p-2 border border-gray-100 rounded-lg">
                    <div>
                      <p className={`font-bold text-sm ${item.enabled ? 'text-gray-800' : 'text-gray-400 line-through'}`}>{item.name}</p>
                      <p className="text-xs font-bold text-blue-600">{item.price}</p>
                    </div>
                    {/* Toggle Switch styling */}
                    <div className={`w-8 h-4 rounded-full flex items-center cursor-pointer p-0.5 ${item.enabled ? 'bg-green-500 justify-end' : 'bg-gray-300 justify-start'}`}>
                       <div className="w-3 h-3 bg-white rounded-full shadow-sm"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
