"use client";

import { useState, useEffect } from "react";

export default function CategoriesRow() {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    const fallbackCategories = [
      { id: 1, name: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=150&auto=format&fit=crop" },
      { id: 2, name: "South Indian", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=150&auto=format&fit=crop" },
      { id: 3, name: "Pizza", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=150&auto=format&fit=crop" },
      { id: 4, name: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150&auto=format&fit=crop" },
      { id: 5, name: "Beverages", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=150&auto=format&fit=crop" },
      { id: 6, name: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=150&auto=format&fit=crop" },
      { id: 7, name: "North Indian", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=150&auto=format&fit=crop" },
    ];

    const saved = localStorage.getItem("adminCategories_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      const active = parsed.filter((c: any) => c.is_active !== false);
      const mapped = active.map((cat: any, index: number) => ({
        id: cat.id,
        name: cat.name,
        image: cat.image || fallbackCategories[index % fallbackCategories.length]?.image || fallbackCategories[0].image,
      }));
      setCategories(mapped);
    } else {
      setCategories(fallbackCategories);
    }
  }, []);

  return (
    <div className="my-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">What's on your mind?</h2>
      </div>
      <div className="w-full overflow-x-auto hide-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
        <div className="flex gap-4 min-w-max pb-2">
          {categories.map((cat) => (
            <div key={cat.id} className="flex flex-col items-center gap-2 cursor-pointer group w-20">
              <div className="w-20 h-20 rounded-full overflow-hidden shadow-sm group-hover:shadow-md transition-shadow ring-2 ring-transparent group-hover:ring-orange-100 relative">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center leading-tight group-hover:text-orange-600 transition-colors">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
