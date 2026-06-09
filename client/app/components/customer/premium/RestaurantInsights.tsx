"use client";

import { Star, UtensilsCrossed, ChefHat, Trophy, MapPin } from "lucide-react";

export default function RestaurantInsights() {
  const insights = [
    { icon: Star, label: "4.8 Rating", sub: "10k+ Reviews" },
    { icon: UtensilsCrossed, label: "250+ Dishes", sub: "Signature Menu" },
    { icon: ChefHat, label: "Expert Chefs", sub: "Culinary Masters" },
    { icon: Trophy, label: "Since 2015", sub: "Award Winning" },
    { icon: MapPin, label: "Erode", sub: "Flagship Location" },
  ];

  return (
    <div className="w-full bg-gray-950 py-10 px-4 md:px-8 border-y border-gray-900 shadow-2xl relative z-20 -mt-10 mx-auto rounded-2xl">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-800">
        {insights.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className={`flex flex-col items-center justify-center text-center ${i > 0 ? "pt-6 md:pt-0" : ""}`}>
              <div className="w-12 h-12 rounded-full bg-gray-900 border border-gray-800 flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(217,119,6,0.1)]">
                <Icon className="w-6 h-6 text-amber-500" strokeWidth={1.5} />
              </div>
              <h4 className="text-gray-200 font-bold text-sm md:text-base tracking-wide">{item.label}</h4>
              <p className="text-gray-500 text-xs mt-1 font-medium tracking-wider uppercase">{item.sub}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
