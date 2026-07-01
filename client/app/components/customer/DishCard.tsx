"use client";

import { Star, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "../dashboard/CartContext";
import toast from "react-hot-toast";
import Link from "next/link";

export interface Dish {
  id: string | number;
  name: string;
  price: number;
  rating?: number;
  isAvailable?: boolean;
  stock?: number;
  image?: string;
  isVeg?: boolean;
  description?: string;
}

interface DishCardProps {
  dish: Dish;
}

export default function DishCard({ dish }: DishCardProps) {
  const { addToCart, cartItems } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const cartItem = cartItems.find((i) => i.id === String(dish.id));
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const displayStock = dish.stock !== undefined ? dish.stock - cartQuantity : undefined;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart({
      id: String(dish.id),
      name: dish.name,
      price: dish.price,
    });
    // Remove individual toast to avoid spam when clicking multiple times, CartContext already toasts.
    setTimeout(() => setIsAdding(false), 300);
  };

  const imageSrc = dish.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=300&auto=format&fit=crop";
  const isAvailable = dish.isAvailable !== false && (displayStock === undefined || displayStock > 0);

  return (
    <Link href={`/dish/${dish.id}`} className="flex bg-gray-900 rounded-2xl p-3 shadow-md border border-gray-800 gap-4 hover:shadow-[0_0_15px_rgba(217,119,6,0.15)] hover:border-amber-500/30 transition-all relative">
      <div className="flex-1 flex flex-col justify-center py-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-1">
          {dish.isVeg !== undefined && (
            <div className={`w-4 h-4 flex items-center justify-center rounded-[3px] border ${dish.isVeg ? 'border-green-500' : 'border-red-500'}`}>
              <div className={`w-2 h-2 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>
          )}
          {dish.rating && (
            <span className="flex items-center text-xs font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
              {dish.rating} <Star className="w-3 h-3 ml-0.5 fill-current" />
            </span>
          )}
        </div>
        
        <h3 className="font-serif text-white text-base leading-tight mb-1 truncate">{dish.name}</h3>
        <p className="font-semibold text-amber-400 text-sm mb-2">₹{dish.price}</p>
        
        {dish.description && (
          <p className="text-xs text-gray-400 line-clamp-2 mt-auto font-light">
            {dish.description}
          </p>
        )}
      </div>

      <div className="w-32 h-32 flex-shrink-0 relative">
        <div className="w-full h-28 rounded-xl overflow-hidden bg-gray-800 border border-gray-800 relative">
          <img src={imageSrc} alt={dish.name} className="w-full h-full object-cover" />
          {displayStock !== undefined && displayStock >= 0 && dish.stock !== undefined && dish.stock > 0 && (
            <div className="absolute top-1.5 right-1.5 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-lg border border-white/10">
              {displayStock} Left
            </div>
          )}
        </div>
        
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24">
          <button
            onClick={handleAdd}
            disabled={!isAvailable || isAdding}
            className={`w-full h-9 rounded-lg shadow-lg border flex items-center justify-center font-bold text-sm transition-all uppercase tracking-widest ${
              isAvailable 
                ? "bg-gray-950 text-amber-500 border-amber-500/50 hover:bg-amber-600 hover:text-gray-950 hover:border-amber-600 active:scale-95" 
                : "bg-gray-800 text-gray-500 border-gray-700 cursor-not-allowed"
            }`}
          >
            {isAdding ? "ADDED" : isAvailable ? "ADD" : "SOLD OUT"}
            {isAvailable && !isAdding && <Plus className="w-4 h-4 ml-1" strokeWidth={3} />}
          </button>
        </div>
      </div>
    </Link>
  );
}
