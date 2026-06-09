"use client";

import React, { useState } from "react";
import {
  Plus, Edit2, Trash2, Search, X, Image as ImageIcon,
  Clock, Flame, LayoutGrid, AlertCircle, Filter, List,
  MoreVertical, Heart, CheckCircle2
} from "lucide-react";

// --- MOCK DATA ---
const mockDishes = [
  { id: 1, name: "Hyderabadi Chicken Biryani", category: "Biryani", price: 220, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop" },
  { id: 2, name: "Mutton Dum Biryani", category: "Biryani", price: 350, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "25 min", img: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600&auto=format&fit=crop" },
  { id: 3, name: "Paneer Tikka Biryani", category: "Biryani", price: 200, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=600&auto=format&fit=crop" },
  { id: 4, name: "Prawn Biryani", category: "Biryani", price: 400, type: "Non-Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "30 min", img: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop" },
  { id: 5, name: "Egg Biryani", category: "Biryani", price: 180, type: "Egg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=600&auto=format&fit=crop" },

  { id: 6, name: "Crispy Masala Dosa", category: "South Indian", price: 70, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "10 min", img: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600&auto=format&fit=crop" },
  { id: 7, name: "Steamed Idli Sambar", category: "South Indian", price: 50, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1589301773012-8cb14e082878?q=80&w=600&auto=format&fit=crop" },
  { id: 8, name: "Medu Vada", category: "South Indian", price: 60, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "10 min", img: "https://images.unsplash.com/photo-1626082895617-2c638e41bf16?q=80&w=600&auto=format&fit=crop" },
  { id: 9, name: "Onion Uttapam", category: "South Indian", price: 80, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "12 min", img: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=600&auto=format&fit=crop" },
  { id: 10, name: "Mysore Bonda", category: "South Indian", price: 65, type: "Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "10 min", img: "https://images.unsplash.com/photo-1605333396914-23eb53620952?q=80&w=600&auto=format&fit=crop" },

  { id: 11, name: "Classic Margherita Pizza", category: "Pizza", price: 250, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600&auto=format&fit=crop" },
  { id: 12, name: "Pepperoni Pizza", category: "Pizza", price: 350, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=600&auto=format&fit=crop" },
  { id: 13, name: "BBQ Chicken Pizza", category: "Pizza", price: 380, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" },
  { id: 14, name: "Farmhouse Veg Pizza", category: "Pizza", price: 300, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=600&auto=format&fit=crop" },
  { id: 15, name: "Cheese Burst Pizza", category: "Pizza", price: 400, type: "Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "25 min", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop" },

  { id: 16, name: "Classic Aloo Tikki Burger", category: "Burgers", price: 90, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "10 min", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=600&auto=format&fit=crop" },
  { id: 17, name: "Chicken Zinger Burger", category: "Burgers", price: 150, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "12 min", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=600&auto=format&fit=crop" },
  { id: 18, name: "Mutton Whopper", category: "Burgers", price: 250, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=600&auto=format&fit=crop" },
  { id: 19, name: "Double Cheese Burger", category: "Burgers", price: 180, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "12 min", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=600&auto=format&fit=crop" },
  { id: 20, name: "Fish Fillet Burger", category: "Burgers", price: 200, type: "Non-Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?q=80&w=600&auto=format&fit=crop" },

  { id: 21, name: "Chilled Coca Cola", category: "Beverages", price: 40, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "2 min", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop" },
  { id: 22, name: "Fresh Lime Soda", category: "Beverages", price: 60, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop" },
  { id: 23, name: "Mango Lassi", category: "Beverages", price: 80, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?q=80&w=600&auto=format&fit=crop" },
  { id: 24, name: "Cold Coffee", category: "Beverages", price: 120, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1461023058943-0708e5f23a54?q=80&w=600&auto=format&fit=crop" },
  { id: 25, name: "Mint Mojito", category: "Beverages", price: 150, type: "Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=600&auto=format&fit=crop" },

  { id: 26, name: "Gulab Jamun", category: "Desserts", price: 60, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "2 min", img: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8dd?q=80&w=600&auto=format&fit=crop" },
  { id: 27, name: "Chocolate Brownie", category: "Desserts", price: 150, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop" },
  { id: 28, name: "Rasmalai", category: "Desserts", price: 90, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "2 min", img: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=600&auto=format&fit=crop" },
  { id: 29, name: "Vanilla Ice Cream", category: "Desserts", price: 80, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "2 min", img: "https://images.unsplash.com/photo-1556525814-b287822cb58b?q=80&w=600&auto=format&fit=crop" },
  { id: 30, name: "Tiramisu", category: "Desserts", price: 220, type: "Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600&auto=format&fit=crop" },

  { id: 31, name: "Spicy Tandoori Chicken", category: "Starters", price: 350, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "25 min", img: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=600&auto=format&fit=crop" },
  { id: 32, name: "Paneer Tikka", category: "Starters", price: 240, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop" },
  { id: 33, name: "Chicken 65", category: "Starters", price: 220, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1626804475297-41609ea004bc?q=80&w=600&auto=format&fit=crop" },
  { id: 34, name: "Gobi Manchurian", category: "Starters", price: 160, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop" },
  { id: 35, name: "Chilli Fish", category: "Starters", price: 280, type: "Non-Veg", status: "Out of Stock", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=600&auto=format&fit=crop" },

  { id: 36, name: "Butter Chicken", category: "Main Course", price: 320, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600&auto=format&fit=crop" },
  { id: 37, name: "Palak Paneer", category: "Main Course", price: 240, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "15 min", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop" },
  { id: 38, name: "Mutton Rogan Josh", category: "Main Course", price: 400, type: "Non-Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "25 min", img: "https://images.unsplash.com/photo-1582576163090-09d3b6f8a969?q=80&w=600&auto=format&fit=crop" },
  { id: 39, name: "Dal Makhani", category: "Main Course", price: 180, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "20 min", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop" },
  { id: 40, name: "Garlic Butter Naan", category: "Main Course", price: 50, type: "Veg", status: "Available", stock: "$2" === "Available" ? 50 : 0, prepTime: "5 min", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=600&auto=format&fit=crop" },
];

export default function DishesPage() {
  const [dishes, setDishes] = useState<any[]>(mockDishes);
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem("adminDishes_v2");
    if (saved) {
      setDishes(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("adminDishes_v2", JSON.stringify(dishes));
      window.dispatchEvent(new Event("adminDishes_updated"));
    }
  }, [dishes, isLoaded]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState("");
  const [showOutOfStockOnly, setShowOutOfStockOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [editingDishId, setEditingDishId] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "", category: "", price: "", description: "", prepTime: "", gst: "5", stock: "50",
    foodType: "Veg", spiceLevel: "Medium", department: "Main Kitchen", isAvailable: true,
    startTime: "00:00", endTime: "23:59"
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files?.[0];
    if (file && (file.type === "image/png" || file.type === "image/jpeg")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setEditingDishId(null);
    setImagePreview(null);
    setFormData({
      name: "", category: "", price: "", description: "", prepTime: "", gst: "5", stock: "50",
      foodType: "Veg", spiceLevel: "Medium", department: "Main Kitchen", isAvailable: true,
      startTime: "00:00", endTime: "23:59"
    });
  };

  const handleEdit = (dish: any) => {
    setEditingDishId(dish.id);
    setFormData({
      name: dish.name,
      category: dish.category,
      price: dish.price.toString(),
      description: "",
      prepTime: dish.prepTime, stock: dish.stock?.toString() || "50",
      gst: "5",
      foodType: dish.type,
      spiceLevel: "Medium",
      department: "Main Kitchen",
      isAvailable: dish.status === "Available",
      startTime: "00:00",
      endTime: "23:59"
    });
    setImagePreview(dish.img);
    setIsDrawerOpen(true);
  };

  const handleDelete = (id: number) => {
    setDishes(dishes.filter(d => d.id !== id));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDishId) {
      setDishes(dishes.map(d => d.id === editingDishId ? {
        ...d,
        name: formData.name,
        category: formData.category || "Uncategorized",
        price: parseFloat(formData.price) || 0,
        type: formData.foodType, stock: parseInt(formData.stock) || 0,
        status: (parseInt(formData.stock) || 0) <= 0 ? "Out of Stock" : formData.isAvailable ? "Available" : "Out of Stock",
        prepTime: formData.prepTime || "15 min",
        img: imagePreview || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop"
      } : d));
    } else {
      const newDish = {
        id: Date.now(),
        name: formData.name,
        category: formData.category || "Uncategorized",
        price: parseFloat(formData.price) || 0,
        type: formData.foodType, stock: parseInt(formData.stock) || 0,
        status: (parseInt(formData.stock) || 0) <= 0 ? "Out of Stock" : formData.isAvailable ? "Available" : "Out of Stock",
        prepTime: formData.prepTime || "15 min",
        img: imagePreview || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop"
      };
      setDishes([newDish, ...dishes]);
    }
    closeDrawer();
  };

  const getFoodTypeBadge = (type: string) => {
    if (type === 'Veg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-green-600 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-green-600"></span></span>;
    if (type === 'Non-Veg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-red-600 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-red-600"></span></span>;
    if (type === 'Egg') return <span className="flex items-center justify-center w-5 h-5 border-[1.5px] border-yellow-500 rounded-md bg-white shadow-sm"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span></span>;
    return null;
  };

  const filteredDishes = dishes.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStock = !showOutOfStockOnly || d.status === "Out of Stock" || d.stock <= 0;
    const matchCategory = categoryFilter === "All" || d.category === categoryFilter;
    const matchType = typeFilter === "All" || d.type === typeFilter;
    return matchSearch && matchStock && matchCategory && matchType;
  });

  return (
    <div className="flex flex-col h-full animate-fade-in relative z-0">

      {/* Decorative Background Blur */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10 pointer-events-none"></div>

      {/* Header & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Menu Dishes</h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Curate and manage your restaurant's culinary offerings.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">

          {/* View Toggles */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <List size={18} />
            </button>
          </div>

          <div className="relative group">
            <Search className="absolute left-3 top-3 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none w-64 text-sm font-medium transition-all shadow-sm"
            />
          </div>
          <button onClick={() => setShowOutOfStockOnly(!showOutOfStockOnly)} className={`border px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm ${showOutOfStockOnly ? 'bg-red-50 text-red-700 border-red-200' : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'}`}><Filter size={18} /> {showOutOfStockOnly ? 'Showing Out of Stock' : 'Show Out of Stock'}</button>
          
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
            >
              <Filter size={18} /> Filters {(categoryFilter !== "All" || typeFilter !== "All") && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
            </button>
            {isFilterOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 z-50 p-4">
                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Category</label>
                  <select 
                    value={categoryFilter} 
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="All">All Categories</option>
                    {Array.from(new Set(dishes.map(d => d.category))).map(cat => (
                      <option key={cat as string} value={cat as string}>{cat as string}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Type</label>
                  <select 
                    value={typeFilter} 
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-sm focus:outline-none focus:border-blue-500"
                  >
                    <option value="All">All Types</option>
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="Egg">Egg</option>
                  </select>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus size={18} strokeWidth={3} /> Add Dish
          </button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
          {filteredDishes.map((dish) => (
            <div key={dish.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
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
                  <span className="flex items-center gap-1.5"><Clock size={16} className="text-blue-500" /> {dish.prepTime}</span>
                  <span className={`flex items-center gap-1.5 font-bold ${dish.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>Stock: {dish.stock}</span>
                  <span className="flex items-center gap-1.5"><Flame size={16} className="text-orange-500" /> {dish.type === 'Veg' ? 'Mild' : 'Spicy'}</span>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                  <span className="text-2xl font-black text-slate-900 tracking-tight">₹{dish.price}</span>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(dish)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={18} /></button>
                    <button onClick={() => handleDelete(dish.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider font-bold">
                <th className="p-5 w-16 text-center">Type</th>
                <th className="p-5">Dish Details</th>
                <th className="p-5">Category</th>
                <th className="p-5">Price</th>
                <th className="p-5">Stock</th>
                <th className="p-5">Status</th>
                <th className="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDishes.map((dish) => (
                <tr key={dish.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors group">
                  <td className="p-5">
                    <div className="flex justify-center">{getFoodTypeBadge(dish.type)}</div>
                  </td>
                  <td className="p-5 flex items-center gap-4">
                    <img src={dish.img} alt={dish.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200 shadow-sm" />
                    <div>
                      <div className="font-extrabold text-slate-800 text-base">{dish.name}</div>
                      <div className="text-xs text-slate-500 font-medium flex items-center gap-1 mt-0.5"><Clock size={12} /> {dish.prepTime} prep</div>
                    </div>
                  </td>
                  <td className="p-5">
                    <span className="font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg text-xs">{dish.category}</span>
                  </td>
                  <td className="p-5 font-black text-slate-800 text-lg tracking-tight">₹{dish.price}</td>
                  <td className={`p-5 font-bold ${dish.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>{dish.stock} left</td>
                  <td className="p-5">
                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${dish.status === 'Available' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                      {dish.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(dish)} className="text-slate-400 hover:text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-colors"><Edit2 size={18} /></button>
                      <button onClick={() => handleDelete(dish.id)} className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add Dish Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-white h-full shadow-2xl animate-slide-in-right flex flex-col rounded-l-3xl overflow-hidden">

            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white relative z-10 shadow-sm">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">{editingDishId ? "Edit Dish" : "Add New Dish"}</h2>
                <p className="text-sm text-slate-500 font-medium mt-1">Fill out the details to add to your menu.</p>
              </div>
              <button onClick={closeDrawer} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors bg-slate-50 border border-slate-200">
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-50/50">
              <form id="dishForm" onSubmit={handleSave} className="space-y-8">

                {/* Image Upload */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <label
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-all cursor-pointer group w-full relative overflow-hidden min-h-[200px] ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 text-slate-500 hover:bg-blue-50 hover:border-blue-400'
                      }`}
                  >
                    <input type="file" accept="image/png, image/jpeg" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <>
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 shadow-sm ${isDragging ? 'bg-blue-200 scale-110' : 'bg-blue-100/50 group-hover:scale-110 group-hover:bg-blue-100'
                          }`}>
                          <ImageIcon size={32} className="text-blue-600" />
                        </div>
                        <p className="font-bold text-slate-700 text-lg">
                          {isDragging ? 'Drop Image Here' : 'Upload or Drag Dish Photo'}
                        </p>
                        <p className="text-sm font-medium text-slate-400 mt-1">PNG, JPG up to 5MB</p>
                      </>
                    )}
                  </label>
                </div>

                {/* Basic Info Section */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><LayoutGrid size={16} className="text-blue-500" /> Core Details</h3>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="col-span-2">
                      <label className="block text-sm font-bold text-slate-700 mb-2">Dish Name *</label>
                      <input required type="text" placeholder="e.g. Garlic Butter Naan" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-medium transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Category *</label>
                      <select required value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-medium transition-all appearance-none cursor-pointer">
                        <option value="">Select Category...</option>
                        <option value="Biryani">Biryani</option>
                        <option value="South Indian">South Indian</option>
                        <option value="Starters">Starters</option>
                        <option value="Beverages">Beverages</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Price (₹) *</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3 text-slate-500 font-bold">₹</span>
                        <input required type="number" placeholder="0.00" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-bold text-slate-900 transition-all" />
                      </div>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                      <textarea rows={3} placeholder="A short, appetizing description..." value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-medium transition-all resize-none"></textarea>
                    </div>
                  </div>
                </div>

                {/* Characteristics */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><Flame size={16} className="text-orange-500" /> Attributes & Preparation</h3>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">Food Type</label>
                      <div className="flex flex-wrap gap-3">
                        {['Veg', 'Non-Veg', 'Egg'].map(type => (
                          <button key={type} type="button" onClick={() => setFormData({ ...formData, foodType: type })} className={`flex-1 py-2.5 border rounded-xl text-sm font-bold transition-all shadow-sm ${formData.foodType === type ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3">Spice Level</label>
                      <div className="flex flex-wrap gap-3">
                        {['Mild', 'Medium', 'Spicy'].map(type => (
                          <button key={type} type="button" onClick={() => setFormData({ ...formData, spiceLevel: type })} className={`flex-1 py-2.5 border rounded-xl text-sm font-bold transition-all shadow-sm ${formData.spiceLevel === type ? 'border-red-500 bg-red-500 text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 bg-white'}`}>
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Stock Quantity</label>
                      <input required type="number" placeholder="0" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-bold text-slate-900 transition-all mb-4" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Preparation Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-3.5 text-slate-400" size={16} />
                        <input type="text" placeholder="e.g. 20 min" value={formData.prepTime} onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-medium transition-all" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Kitchen Routing</label>
                      <select value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none font-medium transition-all cursor-pointer">
                        <option>Main Kitchen</option>
                        <option>Bar</option>
                        <option>Bakery</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Availability Settings */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500" /> Availability</h3>

                  <label className="flex items-center justify-between cursor-pointer bg-slate-50 p-4 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors">
                    <div>
                      <span className="font-extrabold text-slate-800 block">Available for Ordering</span>
                      <span className="text-sm text-slate-500 font-medium">Turn off to mark as Out of Stock immediately.</span>
                    </div>
                    <div className="relative">
                      <input type="checkbox" className="sr-only peer" checked={formData.isAvailable} onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })} />
                      <div className="w-12 h-6 bg-slate-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500 shadow-inner"></div>
                    </div>
                  </label>
                </div>

              </form>
            </div>

            {/* Drawer Footer */}
            <div className="p-6 border-t border-slate-100 bg-white flex gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] relative z-10">
              <button type="button" onClick={closeDrawer} className="flex-1 py-3.5 px-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="dishForm" className="flex-1 py-3.5 px-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                {editingDishId ? "Save Changes" : "Publish Dish"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
