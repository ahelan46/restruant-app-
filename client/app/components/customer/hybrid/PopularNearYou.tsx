"use client";

import { useState, useEffect } from "react";
import DishCard, { Dish } from "../DishCard";

export default function PopularNearYou() {
  const [popularDishes, setPopularDishes] = useState<Dish[]>([]);

  useEffect(() => {
    const loadDishes = () => {
      const saved = localStorage.getItem("adminDishes_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Take the first 6 items or random ones for "Popular Near You"
        const popular = parsed.slice(0, 6).map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: d.price,
          rating: 4.5 + (Math.random() * 0.5), // Mock rating
          isVeg: d.type === "Veg" || d.type === "Egg",
          isAvailable: d.status !== "Out of Stock" && (d.stock === undefined || d.stock > 0),
          stock: d.stock,
          description: d.description || `Delicious ${d.name} prepared with premium ingredients.`,
          image: d.img
        }));
        setPopularDishes(popular);
      } else {
        // Fallback
        setPopularDishes([
          {
            id: "pop-1",
            name: "Chicken Biryani",
            price: 220,
            rating: 4.8,
            isVeg: false,
            description: "Authentic Hyderabadi style biryani prepared with premium basmati rice.",
            image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop"
          }
        ]);
      }
    };

    loadDishes();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "adminDishes_v2") loadDishes();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("adminDishes_updated", loadDishes);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("adminDishes_updated", loadDishes);
    };
  }, []);

  if (popularDishes.length === 0) return null;

  return (
    <div className="w-full px-4 md:px-8 py-8 border-b border-gray-900">
      <h2 className="text-2xl font-serif font-bold text-gray-200 mb-6">Popular Near You</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularDishes.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
