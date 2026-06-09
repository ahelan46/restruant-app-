"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function QuickCategories() {
  const defaultCategories = [
    { id: "1", name: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=150&auto=format&fit=crop" },
    { id: "2", name: "South Indian", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=150&auto=format&fit=crop" },
    { id: "3", name: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=150&auto=format&fit=crop" },
    { id: "4", name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop" },
    { id: "5", name: "Beverages", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=150&auto=format&fit=crop" },
    { id: "6", name: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=150&auto=format&fit=crop" },
    { id: "7", name: "Starters", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=150&auto=format&fit=crop" },
    { id: "8", name: "Main Course", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=150&auto=format&fit=crop" },
  ];

  const [categories, setCategories] = useState(defaultCategories);

  useEffect(() => {
    const saved = localStorage.getItem("adminCategories_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      const mapped = parsed.map((cat: any) => {
        const found = defaultCategories.find(d => d.name === cat.name);
        return {
          id: cat.id,
          name: cat.name,
          image: found ? found.image : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=150&auto=format&fit=crop"
        };
      });
      setCategories(mapped);
    }
  }, []);

  return (
    <div className="w-full px-4 md:px-8 py-8 border-b border-gray-900">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-serif font-bold text-gray-200">What's on your mind?</h2>
      </div>
      <div className="w-full overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex gap-6 min-w-max pb-4">
          {categories.map((cat) => (
            <Link href={`/category/${cat.name.toLowerCase().replace(/\s+/g, '-')}`} key={cat.id} className="flex flex-col items-center gap-3 cursor-pointer group w-24">
              <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg group-hover:shadow-[0_0_15px_rgba(217,119,6,0.3)] transition-all ring-2 ring-gray-800 group-hover:ring-amber-500 relative">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gray-950/20 group-hover:bg-transparent transition-colors" />
              </div>
              <span className="text-sm font-medium text-gray-400 text-center leading-tight group-hover:text-amber-500 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
