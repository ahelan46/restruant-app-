"use client";

import { useState, useEffect } from "react";
import DishCard, { Dish } from "../DishCard";
import { httpClient } from "../../../lib/authService";

export default function PopularNearYou() {
  const [popularDishes, setPopularDishes] = useState<Dish[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setIsLoading(true);
        const res = await httpClient.get("/api/menu/items/");
        
        // Take the first 6 items for "Popular Near You"
        const popular = res.data.slice(0, 6).map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: parseFloat(d.base_price),
          rating: 4.5 + (Math.random() * 0.5), // Mock rating since DB doesn't have it
          isVeg: d.is_veg,
          isAvailable: d.is_active,
          stock: undefined, // Backend doesn't have inventory tightly coupled to menu yet
          description: d.description || `Delicious ${d.name} prepared with premium ingredients.`,
          image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop" // Professional generic fallback
        }));
        
        setPopularDishes(popular);
      } catch (error) {
        console.error("Failed to fetch popular dishes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDishes();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full px-4 md:px-8 py-8 border-b border-gray-900">
        <h2 className="text-2xl font-serif font-bold text-gray-200 mb-6">Popular Near You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-800 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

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
