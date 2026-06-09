"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DishCard, { Dish } from "../../../components/customer/DishCard";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categoryName, setCategoryName] = useState<string>("");

  useEffect(() => {
    // Decode and format the category name
    const rawName = typeof params.categoryName === 'string' ? params.categoryName : "";
    // e.g. "south-indian" -> "South Indian"
    const formattedName = rawName.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    setCategoryName(formattedName);

    const loadDishes = () => {
      const saved = localStorage.getItem("adminDishes_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        // Filter by the requested category (case insensitive)
        const categoryDishes = parsed.filter((d: any) => d.category.toLowerCase() === formattedName.toLowerCase());
        
        const mapped = categoryDishes.map((d: any) => ({
          id: String(d.id),
          name: d.name,
          price: d.price,
          rating: parseFloat((4.0 + (Math.random() * 1.0)).toFixed(1)), // Mock rating 4.0 - 5.0
          isAvailable: d.status !== "Out of Stock" && (d.stock === undefined || d.stock > 0),
          stock: d.stock,
          isVeg: d.type === "Veg" || d.type === "Egg",
          description: d.description || `Delicious ${d.name} prepared with premium ingredients.`,
          image: d.img
        }));
        setDishes(mapped);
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
  }, [params.categoryName]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur-md border-b border-gray-900 px-4 py-4 flex items-center gap-4">
        <button 
          onClick={() => router.back()}
          className="p-2 rounded-full hover:bg-gray-800 transition-colors"
        >
          <ArrowLeft size={24} className="text-gray-300" />
        </button>
        <h1 className="text-2xl font-serif font-bold text-amber-500 capitalize">{categoryName}</h1>
      </div>

      {/* Content */}
      <div className="px-4 md:px-8 py-8">
        {dishes.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-xl font-bold text-gray-500 mb-2">No dishes found</h2>
            <p className="text-gray-600 text-sm">There are no dishes currently available in the {categoryName} category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
