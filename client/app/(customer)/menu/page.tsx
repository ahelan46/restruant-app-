"use client";

import { useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import DishCard, { Dish } from "../../components/customer/DishCard";
import { httpClient } from "../../lib/authService";

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const filters = ["All", "Veg", "Non-Veg", "Spicy", "Popular", "Under ₹300"];

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setIsLoading(true);
        const res = await httpClient.get("/api/menu/items/");
        
        const mapped = res.data.map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: parseFloat(d.base_price),
          rating: 4.5 + (Math.random() * 0.5), // Mock rating since DB doesn't have it
          isVeg: d.is_veg,
          isAvailable: d.is_active,
          description: d.description || `Delicious ${d.name} prepared with premium ingredients.`,
          image: d.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop"
        }));
        
        setDishes(mapped);
      } catch (error) {
        console.error("Failed to fetch menu:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMenu();
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 pb-24">
      {/* Search Header */}
      <div className="sticky top-0 z-40 bg-gray-950 border-b border-gray-900 pt-6 pb-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex gap-4">
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-gray-500 group-focus-within:text-amber-500 transition-colors h-5 w-5" strokeWidth={2} />
            </div>
            <input
              type="text"
              placeholder="Search for dishes, categories..."
              className="w-full bg-gray-900 border border-gray-800 rounded-2xl pl-12 pr-4 py-3.5 text-base text-gray-200 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-gray-600 shadow-inner"
            />
          </div>
          <button className="h-[52px] px-4 bg-gray-900 border border-gray-800 rounded-2xl flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500 transition-colors">
            <SlidersHorizontal className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="max-w-7xl mx-auto mt-4 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2 min-w-max">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all border ${
                  activeFilter === filter
                    ? "bg-amber-500 text-gray-950 border-amber-500 shadow-[0_0_10px_rgba(217,119,6,0.3)]"
                    : "bg-gray-900 text-gray-400 border-gray-800 hover:border-gray-600 hover:text-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="w-full px-4 md:px-8 py-8">
        <h2 className="text-2xl font-serif font-bold text-white mb-6">Our Full Menu</h2>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-800 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
