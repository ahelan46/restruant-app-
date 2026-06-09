"use client";

import { Sparkles, ArrowRight } from "lucide-react";
import DishCard from "../DishCard";

export default function AIRecommendations() {
  const recommendations = [
    { id: 301, name: "Chicken Biryani", price: 220, rating: 4.8, isVeg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop", description: "Your favorite order from last week." },
    { id: 302, name: "Butter Naan", price: 60, rating: 4.9, isVeg: true, image: "https://images.unsplash.com/photo-1606499876798-1e4ce7dbdcf6?q=80&w=300&auto=format&fit=crop", description: "Pairs perfectly with your usual curries." },
    { id: 303, name: "Cold Coffee", price: 120, rating: 4.5, isVeg: true, image: "https://images.unsplash.com/photo-1461023058943-0708f5299c66?q=80&w=300&auto=format&fit=crop", description: "A refreshing finish to your meal." },
  ];

  return (
    <div className="w-full px-4 md:px-8 py-12 border-t border-gray-900 mt-12 bg-gradient-to-b from-transparent to-gray-950/50">
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2 text-amber-500">
            <Sparkles className="w-5 h-5" />
            <span className="text-sm font-bold tracking-widest uppercase">For You</span>
          </div>
          <h2 className="text-3xl font-serif text-white mb-2">Curated Suggestions</h2>
          <p className="text-gray-400 font-light text-sm md:text-base">
            Based on your previous visits and culinary preferences
          </p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map(dish => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
