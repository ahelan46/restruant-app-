"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, Edit2, Trash2, Search, X, CheckSquare, Layers, 
  Settings2, AlignLeft, Tags, AlertCircle, Puzzle,
  Loader2
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

const MOCK_MODIFIERS = [
  {
    id: "m1",
    name: "Pizza Crust",
    max_selections: 1,
    options: [
      { id: "o1", name: "Thin Crust", price: 0, is_available: true },
      { id: "o2", name: "Cheese Burst", price: 99, is_available: true },
      { id: "o3", name: "Pan Tossed", price: 0, is_available: true }
    ],
    attached_count: 5
  },
  {
    id: "m2",
    name: "Extra Toppings",
    max_selections: 10,
    options: [
      { id: "o4", name: "Extra Cheese", price: 50, is_available: true },
      { id: "o5", name: "Jalapenos", price: 30, is_available: true },
      { id: "o6", name: "Black Olives", price: 40, is_available: true },
      { id: "o7", name: "Pepperoni", price: 80, is_available: true }
    ],
    attached_count: 5
  },
  {
    id: "m3",
    name: "Beverage Size",
    max_selections: 1,
    options: [
      { id: "o8", name: "Regular", price: 0, is_available: true },
      { id: "o9", name: "Large", price: 30, is_available: true }
    ],
    attached_count: 5
  },
  {
    id: "m4",
    name: "Spice Level",
    max_selections: 1,
    options: [
      { id: "o10", name: "Mild", price: 0, is_available: true },
      { id: "o11", name: "Medium", price: 0, is_available: true },
      { id: "o12", name: "Spicy", price: 0, is_available: true },
      { id: "o13", name: "Extra Spicy", price: 0, is_available: true }
    ],
    attached_count: 8
  },
  {
    id: "m5",
    name: "Meat Choice",
    max_selections: 1,
    options: [
      { id: "o14", name: "Chicken", price: 0, is_available: true },
      { id: "o15", name: "Mutton", price: 50, is_available: true },
      { id: "o16", name: "Beef", price: 40, is_available: true },
      { id: "o17", name: "Pork", price: 40, is_available: true }
    ],
    attached_count: 3
  },
  {
    id: "m6",
    name: "Side Choice",
    max_selections: 1,
    options: [
      { id: "o18", name: "Fries", price: 0, is_available: true },
      { id: "o19", name: "Onion Rings", price: 20, is_available: true },
      { id: "o20", name: "Potato Wedges", price: 20, is_available: true },
      { id: "o21", name: "Side Salad", price: 0, is_available: true }
    ],
    attached_count: 6
  },
  {
    id: "m7",
    name: "Burger Patty",
    max_selections: 1,
    options: [
      { id: "o22", name: "Single Patty", price: 0, is_available: true },
      { id: "o23", name: "Double Patty", price: 60, is_available: true },
      { id: "o24", name: "Triple Patty", price: 110, is_available: true }
    ],
    attached_count: 4
  },
  {
    id: "m8",
    name: "Cheese Type",
    max_selections: 1,
    options: [
      { id: "o25", name: "Cheddar", price: 0, is_available: true },
      { id: "o26", name: "Swiss", price: 10, is_available: true },
      { id: "o27", name: "Pepper Jack", price: 10, is_available: true },
      { id: "o28", name: "Provolone", price: 15, is_available: true }
    ],
    attached_count: 4
  },
  {
    id: "m9",
    name: "Salad Dressing",
    max_selections: 2,
    options: [
      { id: "o29", name: "Ranch", price: 0, is_available: true },
      { id: "o30", name: "Caesar", price: 0, is_available: true },
      { id: "o31", name: "Balsamic Vinaigrette", price: 0, is_available: true },
      { id: "o32", name: "Blue Cheese", price: 10, is_available: true }
    ],
    attached_count: 2
  },
  {
    id: "m10",
    name: "Dessert Flavor",
    max_selections: 1,
    options: [
      { id: "o33", name: "Vanilla", price: 0, is_available: true },
      { id: "o34", name: "Chocolate", price: 0, is_available: true },
      { id: "o35", name: "Strawberry", price: 0, is_available: true },
      { id: "o36", name: "Mango", price: 10, is_available: true }
    ],
    attached_count: 3
  },
  {
    id: "m11",
    name: "Steak Doneness",
    max_selections: 1,
    options: [
      { id: "o37", name: "Rare", price: 0, is_available: true },
      { id: "o38", name: "Medium Rare", price: 0, is_available: true },
      { id: "o39", name: "Medium", price: 0, is_available: true },
      { id: "o40", name: "Medium Well", price: 0, is_available: true },
      { id: "o41", name: "Well Done", price: 0, is_available: true }
    ],
    attached_count: 2
  },
  {
    id: "m12",
    name: "Milk Preference",
    max_selections: 1,
    options: [
      { id: "o42", name: "Whole Milk", price: 0, is_available: true },
      { id: "o43", name: "Skim Milk", price: 0, is_available: true },
      { id: "o44", name: "Soy Milk", price: 20, is_available: true },
      { id: "o45", name: "Oat Milk", price: 25, is_available: true },
      { id: "o46", name: "Almond Milk", price: 25, is_available: true }
    ],
    attached_count: 5
  },
  {
    id: "m13",
    name: "Egg Preparation",
    max_selections: 1,
    options: [
      { id: "o47", name: "Sunny Side Up", price: 0, is_available: true },
      { id: "o48", name: "Scrambled", price: 0, is_available: true },
      { id: "o49", name: "Over Easy", price: 0, is_available: true },
      { id: "o50", name: "Hard Boiled", price: 0, is_available: true }
    ],
    attached_count: 3
  },
  {
    id: "m14",
    name: "Bread Type",
    max_selections: 1,
    options: [
      { id: "o51", name: "White Bread", price: 0, is_available: true },
      { id: "o52", name: "Whole Wheat", price: 0, is_available: true },
      { id: "o53", name: "Sourdough", price: 15, is_available: true },
      { id: "o54", name: "Multigrain", price: 10, is_available: true },
      { id: "o55", name: "Rye", price: 15, is_available: true }
    ],
    attached_count: 4
  },
  {
    id: "m15",
    name: "Biryani Add-ons",
    max_selections: 5,
    options: [
      { id: "o56", name: "Extra Raita", price: 20, is_available: true },
      { id: "o57", name: "Extra Salan", price: 20, is_available: true },
      { id: "o58", name: "Boiled Egg", price: 15, is_available: true },
      { id: "o59", name: "Extra Rice", price: 40, is_available: true }
    ],
    attached_count: 7
  },
  {
    id: "m16",
    name: "Pasta Type",
    max_selections: 1,
    options: [
      { id: "o60", name: "Penne", price: 0, is_available: true },
      { id: "o61", name: "Spaghetti", price: 0, is_available: true },
      { id: "o62", name: "Fettuccine", price: 0, is_available: true },
      { id: "o63", name: "Fusilli", price: 0, is_available: true }
    ],
    attached_count: 4
  },
  {
    id: "m17",
    name: "Dosa Variety",
    max_selections: 1,
    options: [
      { id: "o64", name: "Plain", price: 0, is_available: true },
      { id: "o65", name: "Masala", price: 20, is_available: true },
      { id: "o66", name: "Onion", price: 15, is_available: true },
      { id: "o67", name: "Paper Roast", price: 25, is_available: true }
    ],
    attached_count: 2
  },
  {
    id: "m18",
    name: "Ice Cream Toppings",
    max_selections: 5,
    options: [
      { id: "o68", name: "Sprinkles", price: 10, is_available: true },
      { id: "o69", name: "Chocolate Syrup", price: 15, is_available: true },
      { id: "o70", name: "Caramel Syrup", price: 15, is_available: true },
      { id: "o71", name: "Crushed Nuts", price: 20, is_available: true },
      { id: "o72", name: "Cherry", price: 5, is_available: true }
    ],
    attached_count: 4
  },
  {
    id: "m19",
    name: "Waffle/Pancake Drizzle",
    max_selections: 2,
    options: [
      { id: "o73", name: "Maple Syrup", price: 0, is_available: true },
      { id: "o74", name: "Honey", price: 10, is_available: true },
      { id: "o75", name: "Nutella", price: 30, is_available: true },
      { id: "o76", name: "Whipped Cream", price: 20, is_available: true }
    ],
    attached_count: 3
  },
  {
    id: "m20",
    name: "Drink Sweetness",
    max_selections: 1,
    options: [
      { id: "o77", name: "No Sugar", price: 0, is_available: true },
      { id: "o78", name: "Less Sugar (25%)", price: 0, is_available: true },
      { id: "o79", name: "Half Sugar (50%)", price: 0, is_available: true },
      { id: "o80", name: "Normal Sugar (100%)", price: 0, is_available: true },
      { id: "o81", name: "Extra Sugar", price: 0, is_available: true }
    ],
    attached_count: 6
  }
];

export default function ModifiersPage() {
  const [modifiers, setModifiers] = useState<any[]>([]);
  const [dishes, setDishes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    groupName: "",
    type: "Multiple Choice",
  });
  
  const [options, setOptions] = useState([
    { id: "", name: "", price: "0", is_available: true }
  ]);

  const [selectedDishes, setSelectedDishes] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const savedModifiers = localStorage.getItem("adminModifiers_v2");
      if (savedModifiers && JSON.parse(savedModifiers).length >= 20) {
        setModifiers(JSON.parse(savedModifiers));
      } else {
        setModifiers(MOCK_MODIFIERS);
        localStorage.setItem("adminModifiers_v2", JSON.stringify(MOCK_MODIFIERS));
      }
      
      const savedDishes = localStorage.getItem("adminDishes_v3");
      if (savedDishes) {
        setDishes(JSON.parse(savedDishes));
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ groupName: "", type: "Multiple Choice" });
    setOptions([{ id: "", name: "", price: "0", is_available: true }]);
    setSelectedDishes([]);
  };

  const handleEdit = (mod: any) => {
    setEditingId(mod.id);
    setFormData({
      groupName: mod.name,
      type: mod.max_selections === 1 ? "Single Choice" : "Multiple Choice"
    });
    setOptions(mod.options.map((o: any) => ({
      id: o.id,
      name: o.name,
      price: o.price,
      is_available: o.is_available
    })));
    setSelectedDishes(mod.attached_dish_ids || []);
    setIsDrawerOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this modifier?")) return;
    try {
      const updated = modifiers.filter(m => m.id !== id);
      setModifiers(updated);
      localStorage.setItem("adminModifiers_v2", JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to delete modifier:", error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      
      const payload = {
        id: editingId || Date.now().toString(),
        name: formData.groupName,
        is_required: formData.type === "Single Choice",
        max_selections: formData.type === "Single Choice" ? 1 : 10,
        min_selections: formData.type === "Single Choice" ? 1 : 0,
        options: options.filter(o => o.name.trim() !== "").map(o => ({
          id: o.id || Date.now().toString() + Math.random().toString(36).substr(2, 5),
          name: o.name,
          price: parseFloat(o.price) || 0,
          is_available: o.is_available
        })),
        attached_dish_ids: selectedDishes,
        attached_count: selectedDishes.length
      };

      let updated = [...modifiers];
      if (editingId) {
        updated = updated.map(m => m.id === editingId ? payload : m);
      } else {
        updated.push(payload);
      }
      
      setModifiers(updated);
      localStorage.setItem("adminModifiers_v2", JSON.stringify(updated));
      setIsDrawerOpen(false);
      resetForm();
    } catch (error) {
      console.error("Failed to save modifier:", error);
      alert("Failed to save modifier. Please check your inputs.");
    } finally {
      setIsSaving(false);
    }
  };

  const addOption = () => {
    setOptions([...options, { id: "", name: "", price: "0", is_available: true }]);
  };

  const toggleDish = (dishId: any) => {
    const stringId = String(dishId);
    if(selectedDishes.map(String).includes(stringId)) {
      setSelectedDishes(selectedDishes.filter(d => String(d) !== stringId));
    } else {
      setSelectedDishes([...selectedDishes, stringId]);
    }
  };

  const toggleOptionAvailability = (modifierId: string, optionId: string) => {
    try {
      const updated = modifiers.map((m: any) => {
        if (m.id === modifierId) {
          return {
            ...m,
            options: m.options.map((o: any) => o.id === optionId ? { ...o, is_available: !o.is_available } : o)
          };
        }
        return m;
      });
      setModifiers(updated);
      localStorage.setItem("adminModifiers_v2", JSON.stringify(updated));
    } catch (error) {
      console.error(error);
    }
  };

  const filteredModifiers = modifiers.filter(m => m.name?.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col h-full animate-fade-in relative z-0">
      
      {/* Decorative Background Blur */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-50/50 to-transparent -z-10 pointer-events-none"></div>

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Modifiers & Add-ons</h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Create deep customizations and upsell options for your dishes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-3 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search modifiers..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none w-64 text-sm font-medium transition-all shadow-sm" 
            />
          </div>
          <button 
            onClick={() => {
              resetForm();
              setIsDrawerOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus size={18} strokeWidth={3} /> Add Modifier
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        </div>
      ) : (
        /* Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
          {filteredModifiers.map((mod) => (
            <div key={mod.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-bold text-slate-800 text-sm">{mod.name}</h3>
                <button onClick={() => handleEdit(mod)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <Edit2 size={16} />
                </button>
              </div>
              <div className="p-3 flex flex-col gap-2 flex-1">
                {mod.options?.map((opt: any, idx: number) => (
                  <div key={idx} className="flex justify-between items-center bg-white rounded-lg p-3 border border-slate-100/50 shadow-sm">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-800">{opt.name}</span>
                      <span className="text-xs font-bold text-blue-500 mt-0.5">₹{opt.price}</span>
                    </div>
                    <button 
                      onClick={() => toggleOptionAvailability(mod.id, opt.id)}
                      className={`w-10 h-5 rounded-full flex items-center p-0.5 transition-colors ${opt.is_available ? 'bg-green-500' : 'bg-slate-300'}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${opt.is_available ? 'translate-x-5' : 'translate-x-0'}`}></div>
                    </button>
                  </div>
                ))}
              </div>
              <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/50 flex flex-col">
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Linked Dishes</span>
                <div className="flex flex-wrap gap-1.5">
                  {(mod.attached_dish_ids || []).length > 0 ? (
                    mod.attached_dish_ids.map((dishId: string) => {
                      const dishName = dishes.find(d => String(d.id) === String(dishId))?.name || `Dish #${dishId}`;
                      return (
                        <span key={dishId} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-semibold text-slate-600 shadow-sm">
                          {dishName}
                        </span>
                      );
                    })
                  ) : (
                    <span className="text-xs text-slate-400 font-medium italic">No linked dishes</span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {filteredModifiers.length === 0 && !isLoading && (
            <div className="col-span-full py-12 text-center text-slate-500 font-medium border border-dashed border-slate-300 rounded-2xl">
              No modifiers found. Add your first modifier group!
            </div>
          )}
        </div>
      )}

      {/* Add Modifier Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl animate-slide-in-right flex flex-col rounded-l-3xl overflow-hidden">
            
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white relative z-10 shadow-sm">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">{editingId ? 'Edit Modifier Group' : 'Add Modifier Group'}</h2>
                <p className="text-sm text-slate-500 font-medium mt-1">Configure customization rules and options.</p>
              </div>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors bg-slate-50 border border-slate-200">
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50/50">
              <form id="modifierForm" onSubmit={handleSave} className="space-y-8">
                
                {/* Group Details */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><AlignLeft size={16} className="text-indigo-500"/> Core Details</h3>
                  <div className="grid grid-cols-1 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Group Name *</label>
                      <input required type="text" placeholder="e.g. Choose Crust" value={formData.groupName} onChange={(e) => setFormData({...formData, groupName: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:bg-white outline-none font-medium transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Selection Rule</label>
                      <div className="flex gap-3">
                        <button type="button" onClick={() => setFormData({...formData, type: "Single Choice"})} className={`flex-1 py-3 px-4 border-2 rounded-xl text-sm font-bold transition-all ${formData.type === 'Single Choice' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                          Single Choice (Radio)
                        </button>
                        <button type="button" onClick={() => setFormData({...formData, type: "Multiple Choice"})} className={`flex-1 py-3 px-4 border-2 rounded-xl text-sm font-bold transition-all ${formData.type === 'Multiple Choice' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                          Multiple Choice (Checkbox)
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-5">
                    <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><Tags size={16} className="text-indigo-500"/> Options & Pricing</h3>
                    <button type="button" onClick={addOption} className="text-xs font-extrabold text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors shadow-sm">
                      + ADD NEW
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {options.map((opt, i) => (
                      <div key={i} className="flex gap-4 items-start p-4 border border-slate-200 rounded-xl bg-slate-50 group hover:border-indigo-300 transition-colors">
                        <div className="flex-1">
                          <label className="block text-xs font-bold text-slate-500 mb-1">Option Name</label>
                          <input type="text" placeholder="e.g. Cheese Burst" value={opt.name} onChange={(e) => {
                            const newOpts = [...options]; newOpts[i].name = e.target.value; setOptions(newOpts);
                          }} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20" required />
                        </div>
                        <div className="w-32">
                          <label className="block text-xs font-bold text-slate-500 mb-1">Extra Price</label>
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-slate-400 font-bold">₹</span>
                            <input type="number" min="0" step="0.01" placeholder="0" value={opt.price} onChange={(e) => {
                              const newOpts = [...options]; newOpts[i].price = e.target.value; setOptions(newOpts);
                            }} className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg text-sm font-bold text-slate-800 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20" />
                          </div>
                        </div>
                        <button type="button" onClick={() => {
                          const newOpts = options.filter((_, idx) => idx !== i); setOptions(newOpts);
                        }} className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-transparent hover:border-red-100 rounded-lg mt-5 transition-colors">
                          <Trash2 size={16} strokeWidth={2.5} />
                        </button>
                      </div>
                    ))}
                    {options.length === 0 && (
                      <div className="text-center py-4 text-sm text-slate-500">No options added yet.</div>
                    )}
                  </div>
                </div>

                {/* Attach to Dishes */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-4"><Layers size={16} className="text-indigo-500"/> Apply to Dishes</h3>
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-inner bg-slate-50/50">
                    <div className="p-3 border-b border-slate-200 bg-white">
                      <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                        <input type="text" placeholder="Search dishes to apply..." className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 font-medium" />
                      </div>
                    </div>
                    <div className="max-h-56 overflow-y-auto p-2 custom-scrollbar space-y-1">
                      {dishes.map(dish => (
                        <label 
                          key={dish.id} 
                          className="flex items-center gap-3 p-3 hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-sm rounded-lg cursor-pointer transition-all"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleDish(dish.id);
                          }}
                        >
                          <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors border ${selectedDishes.map(String).includes(String(dish.id)) ? 'bg-indigo-600 border-indigo-600 text-white shadow-inner' : 'border-slate-300 bg-white'}`}>
                            {selectedDishes.map(String).includes(String(dish.id)) && <CheckSquare size={14} strokeWidth={3} />}
                          </div>
                          <span className="text-sm text-slate-700 font-bold">{dish.name}</span>
                        </label>
                      ))}
                      {dishes.length === 0 && (
                        <div className="text-center py-4 text-sm text-slate-500">No dishes available.</div>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-start gap-2 text-indigo-700 bg-indigo-50 p-3 rounded-lg border border-indigo-100">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" />
                    <p className="text-xs font-medium leading-relaxed">Selecting a dish will automatically present these options to the customer when they add the dish to their cart.</p>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-slate-100 bg-white shadow-[0_-4px_15px_-5px_rgba(0,0,0,0.05)] flex gap-4 z-10">
              <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-3 px-4 bg-slate-50 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-100 transition-colors">
                Cancel
              </button>
              <button disabled={isSaving} type="submit" form="modifierForm" className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2">
                {isSaving ? <Loader2 size={18} className="animate-spin" /> : null}
                {editingId ? 'Update Modifier' : 'Publish Modifier'}
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
