"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function PromotionalBanner() {
  const offers = [
    {
      id: 1,
      title: "20% OFF on Biryani",
      subtitle: "Use code BIRYANI20",
      bgColor: "bg-gradient-to-r from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Free Coke",
      subtitle: "on orders above ₹499",
      bgColor: "bg-gradient-to-r from-blue-500 to-indigo-600",
      image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Weekend Combo",
      subtitle: "Save up to 30%",
      bgColor: "bg-gradient-to-r from-green-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1544025162-811114b9a736?q=80&w=200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="w-full overflow-x-auto hide-scrollbar py-4 -mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex gap-4 min-w-max">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`relative overflow-hidden rounded-2xl ${offer.bgColor} w-72 h-36 flex-shrink-0 shadow-sm cursor-pointer group`}
          >
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
            <div className="p-4 flex flex-col justify-center h-full relative z-20 w-2/3">
              <h3 className="text-white font-bold text-lg leading-tight mb-1">{offer.title}</h3>
              <p className="text-white/90 text-xs font-medium mb-3">{offer.subtitle}</p>
              <button className="bg-white text-gray-900 text-[10px] font-bold px-3 py-1.5 rounded-full w-fit flex items-center gap-1 hover:bg-gray-50 transition-colors">
                Order Now <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full overflow-hidden border-4 border-white/20 z-10 shadow-inner">
              <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
