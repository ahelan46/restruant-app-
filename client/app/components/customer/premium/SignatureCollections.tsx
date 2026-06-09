"use client";

import { ChevronRight } from "lucide-react";
import DishCard from "../DishCard";

export default function SignatureCollections() {
  const collections = [
    {
      title: "Premium Biryani Collection",
      subtitle: "Authentic dum biryanis slow-cooked to perfection",
      dishes: [
        { id: 101, name: "Hyderabadi Dum Biryani", price: 299, rating: 4.9, isVeg: false, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=300&auto=format&fit=crop", description: "Slow-cooked fragrant basmati rice with tender chicken." },
        { id: 102, name: "Mutton Awadhi Biryani", price: 349, rating: 4.8, isVeg: false, image: "https://images.unsplash.com/photo-1589302168068-964664d93cb0?q=80&w=300&auto=format&fit=crop", description: "Rich, aromatic mutton biryani cooked in Nawabi style." },
        { id: 103, name: "Saffron Veg Biryani", price: 249, rating: 4.7, isVeg: true, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc0?q=80&w=300&auto=format&fit=crop", description: "Vegetables slow cooked with saffron infused rice." },
      ]
    },
    {
      title: "House Specials",
      subtitle: "Our chef's most proud creations",
      dishes: [
        { id: 201, name: "Tandoori Lobster", price: 899, rating: 4.9, isVeg: false, image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=300&auto=format&fit=crop", description: "Whole lobster marinated in secret spices and charcoal grilled." },
        { id: 202, name: "Truffle Naan", price: 149, rating: 4.8, isVeg: true, image: "https://images.unsplash.com/photo-1606499876798-1e4ce7dbdcf6?q=80&w=300&auto=format&fit=crop", description: "Soft butter naan drizzled with premium truffle oil." },
        { id: 203, name: "Gold Leaf Kebabs", price: 599, rating: 5.0, isVeg: false, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=300&auto=format&fit=crop", description: "Melt-in-mouth lamb kebabs adorned with edible gold leaf." },
      ]
    }
  ];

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
              {collection.dishes.map(dish => (
                <DishCard key={dish.id} dish={dish} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
