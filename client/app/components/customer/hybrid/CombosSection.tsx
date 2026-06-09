"use client";

import DishCard, { Dish } from "../DishCard";

export default function CombosSection() {
  const combos: Dish[] = [
    {
      id: "combo-1",
      name: "Family Combo",
      price: 599,
      rating: 4.9,
      isVeg: false,
      description: "2 Chicken Biryani + 2 Coke + 1 Dessert",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "combo-2",
      name: "Weekend Couple Pack",
      price: 399,
      rating: 4.8,
      isVeg: true,
      description: "2 Paneer Butter Masala + 4 Naan + 2 Coke",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=300&auto=format&fit=crop"
    }
  ];

  return (
    <div className="w-full px-4 md:px-8 py-8 border-b border-gray-900">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-serif font-bold text-gray-200">Combos & Offers</h2>
          <p className="text-sm text-gray-400 mt-1">Best value for your money</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {combos.map((dish) => (
          <DishCard key={dish.id} dish={dish} />
        ))}
      </div>
    </div>
  );
}
