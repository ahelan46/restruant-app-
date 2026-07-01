"use client";

import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import DishCard, { Dish } from "../DishCard";
import { httpClient } from "../../../lib/authService";

export default function SignatureCollections() {
  const [collections, setCollections] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setIsLoading(true);
        const res = await httpClient.get("/api/menu/items/");
        
        // Sort items by price descending to find "Premium" items
        const allItems = res.data.map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: parseFloat(d.base_price),
          rating: 4.8 + (Math.random() * 0.2), // Mock high rating for premium
          isVeg: d.is_veg,
          isAvailable: d.is_active,
          description: d.description || `Signature ${d.name} prepared with secret spices.`,
          image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=300&auto=format&fit=crop"
        })).sort((a: any, b: any) => b.price - a.price);

        // Group into collections
        const premiumDishes = allItems.slice(0, 3);
        const houseSpecials = allItems.slice(3, 6);

        const dynamicCollections = [];
        
        if (premiumDishes.length > 0) {
           dynamicCollections.push({
             title: "Premium Collection",
             subtitle: "Our highest quality and most sought-after creations",
             dishes: premiumDishes
           });
        }
        
        if (houseSpecials.length > 0) {
           dynamicCollections.push({
             title: "House Specials",
             subtitle: "Our chef's most proud signature dishes",
             dishes: houseSpecials
           });
        }

        setCollections(dynamicCollections);
      } catch (error) {
        console.error("Failed to fetch collections:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCollections();
  }, []);

  if (isLoading) {
    return (
      <div className="w-full px-4 md:px-8 py-12">
        <div className="space-y-16">
          <div>
             <div className="flex items-end justify-between mb-8 border-b border-gray-900 pb-4">
               <div>
                 <div className="w-48 h-8 bg-gray-800 rounded animate-pulse mb-2"></div>
                 <div className="w-64 h-4 bg-gray-800 rounded animate-pulse"></div>
               </div>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {[...Array(3)].map((_, i) => (
                 <div key={i} className="h-48 bg-gray-800 rounded-xl animate-pulse" />
               ))}
             </div>
          </div>
        </div>
      </div>
    );
  }

  if (collections.length === 0) return null;

  return (
    <div className="w-full px-4 md:px-8 py-12">
      <div className="space-y-16">
        {collections.map((collection, index) => (
          <div key={index}>
            <div className="flex items-end justify-between mb-8 border-b border-gray-900 pb-4">
              <div>
                <h2 className="text-3xl font-serif text-white mb-1">{collection.title}</h2>
                <p className="text-gray-400 font-light">{collection.subtitle}</p>
              </div>
              <button className="hidden sm:flex items-center text-amber-500 hover:text-amber-400 font-bold text-sm tracking-widest transition-colors">
                VIEW ALL <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collection.dishes.map((dish: Dish) => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
