"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import DishCard, { Dish } from "../../components/customer/DishCard";

export default function MenuPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Veg", "Non-Veg", "Spicy", "Popular", "Under ₹300"];

  const dishes: Dish[] = [
    {
      id: "m1",
      name: "Chicken Biryani",
      price: 220,
      rating: 4.8,
      isVeg: false,
      description: "Authentic Hyderabadi style biryani prepared with premium basmati rice.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "m2",
      name: "Paneer Butter Masala",
      price: 180,
      rating: 4.7,
      isVeg: true,
      description: "Rich and creamy curry made with paneer, spices, onions, tomatoes, and butter.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "m3",
      name: "Mutton Sukka",
      price: 290,
      rating: 4.9,
      isVeg: false,
      description: "Dry roasted mutton with aromatic spices and coconut.",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "m4",
      name: "Veg Fried Rice",
      price: 150,
      rating: 4.5,
      isVeg: true,
      description: "Classic wok-tossed rice with seasonal vegetables.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "m5",
      name: "Chilli Chicken",
      price: 210,
      rating: 4.6,
      isVeg: false,
      description: "Spicy, crispy chicken tossed in a fiery sauce.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "m6",
      name: "Tandoori Roti",
      price: 25,
      rating: 4.2,
      isVeg: true,
      description: "Traditional Indian flatbread baked in a tandoor.",
      image: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?q=80&w=300&auto=format&fit=crop"
    }
  ];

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </div>
  );
}
