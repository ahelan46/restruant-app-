"use client";

import React, { useState, useEffect } from "react";
import { ChevronLeft, Star, Heart, Share2, Plus, Minus, Info } from "lucide-react";
import Link from "next/link";
import { useCart } from "../../../components/dashboard/CartContext";
import toast from "react-hot-toast";
import { httpClient } from "../../../lib/authService";

export default function DishDetailsPage({ params }: { params: Promise<{ id: string }> | { id: string } }) {
  const unwrappedParams: any = params instanceof Promise ? React.use(params) : params;
  const dishId = unwrappedParams.id;

  const { addToCart, cartItems } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [dish, setDish] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const cartItem = cartItems.find((i: any) => i.id === String(dishId));
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const displayStock = dish && dish.stock !== undefined ? dish.stock - cartQuantity : undefined;
  const isAvailable = dish && dish.isAvailable !== false && (displayStock === undefined || displayStock > 0);

  useEffect(() => {
    const fetchDishDetails = async () => {
      try {
        // Fetch base dish from local storage
        const saved = localStorage.getItem("adminDishes_v3");
        let foundDish: any = null;
        if (saved) {
          const parsed = JSON.parse(saved);
          foundDish = parsed.find((d: any) => String(d.id) === dishId);
        }

        if (!foundDish) {
          setLoading(false);
          return;
        }

        // Fetch modifiers
        const res = await httpClient.get("/api/menu/modifier-groups/");
        const groups = res.data || [];

        // Find modifier options that apply to this dish
        const applicableAddons: any[] = [];
        groups.forEach((group: any) => {
          if (group.attached_dish_ids && group.attached_dish_ids.map(String).includes(dishId)) {
            // Include this group's options as addons
            group.options.forEach((opt: any) => {
              if (opt.is_available) {
                applicableAddons.push({
                  id: String(opt.id),
                  name: opt.name,
                  price: parseFloat(opt.price) || 0
                });
              }
            });
          }
        });

        setDish({
          id: foundDish.id,
          name: foundDish.name,
          price: foundDish.price,
          isAvailable: foundDish.status !== "Out of Stock" && (foundDish.stock === undefined || foundDish.stock > 0),
          stock: foundDish.stock,
          rating: parseFloat((4.0 + (Math.random() * 1.0)).toFixed(1)),
          reviews: Math.floor(Math.random() * 200) + 50, // Mock review count
          isVeg: foundDish.type === "Veg" || foundDish.type === "Egg",
          prepTime: foundDish.prepTime || "15 mins",
          image: foundDish.img,
          description: foundDish.description || `Delicious ${foundDish.name} prepared with premium ingredients.`,
          nutrition: { calories: 450, protein: "20g", carbs: "60g", fats: "15g" }, // Mock
          allergens: ["Contains Dairy", "Contains Nuts"], // Mock
          addons: applicableAddons,
          customerReviews: [
            { id: 1, user: "Rahul T.", rating: 5, comment: "Absolutely amazing taste. Highly recommended." },
            { id: 2, user: "Sneha M.", rating: 4, comment: "Great portions, but could be a bit more spicy." }
          ]
        });
        setLoading(false);
      } catch (err) {
        console.error("Error loading dish details", err);
        setLoading(false);
      }
    };

    fetchDishDetails();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "adminDishes_v3") fetchDishDetails();
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener("adminDishes_updated", fetchDishDetails);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("adminDishes_updated", fetchDishDetails);
    };
  }, [dishId]);

  if (loading) {
    return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Loading...</div>;
  }

  if (!dish) {
    return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Dish not found</div>;
  }

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = dish.addons.find((a: any) => a.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const finalPrice = (dish.price + addonTotal) * quantity;

  const handleAddToCart = () => {
    setIsAdding(true);
    const selectedAddonNames = selectedAddons.map(id => dish.addons.find((a: any) => a.id === id)?.name).filter(Boolean);

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: String(dish.id),
        name: dish.name,
        price: dish.price + addonTotal, // Include addon price
      });
    }

    // Reset quantity after adding
    setQuantity(1);
    
    setTimeout(() => setIsAdding(false), 300);
  };

  return (
    <div className="min-h-screen bg-gray-950 pb-28">
      {/* Header Image */}
      <div className="h-64 md:h-80 w-full relative">
        <img src={dish.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop"} alt={dish.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
          <Link href="/" className="w-10 h-10 rounded-full bg-gray-950/50 backdrop-blur flex items-center justify-center text-white hover:bg-gray-800 transition">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-gray-950/50 backdrop-blur flex items-center justify-center text-white hover:bg-gray-800 transition">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-950/50 backdrop-blur flex items-center justify-center text-white hover:bg-gray-800 transition">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        {/* Main Details */}
        <div className="bg-gray-900 rounded-3xl p-6 shadow-2xl border border-gray-800 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className={`w-5 h-5 flex items-center justify-center rounded-[4px] border-2 ${dish.isVeg ? 'border-green-500' : 'border-red-500'}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${dish.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
            </div>
            <span className="flex items-center text-sm font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
              {dish.rating} <Star className="w-3.5 h-3.5 ml-1 fill-current" />
            </span>
            <span className="text-gray-400 text-sm">({dish.reviews} ratings)</span>
            <span className="text-gray-400 text-sm ml-auto">{dish.prepTime}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">{dish.name}</h1>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xl font-bold text-amber-400">₹{dish.price}</p>
            {displayStock !== undefined && displayStock > 0 && (
              <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-sm font-bold rounded-full border border-amber-500/20">
                Only {displayStock} left
              </span>
            )}
          </div>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light">{dish.description}</p>
        </div>

        {/* Nutrition & Allergens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Info className="w-5 h-5 text-amber-500" /> Nutritional Info
            </h3>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-gray-950 p-2 rounded-lg border border-gray-800">
                <div className="text-xs text-gray-500 mb-1">Cals</div>
                <div className="font-bold text-white">{dish.nutrition.calories}</div>
              </div>
              <div className="bg-gray-950 p-2 rounded-lg border border-gray-800">
                <div className="text-xs text-gray-500 mb-1">Protein</div>
                <div className="font-bold text-white">{dish.nutrition.protein}</div>
              </div>
              <div className="bg-gray-950 p-2 rounded-lg border border-gray-800">
                <div className="text-xs text-gray-500 mb-1">Carbs</div>
                <div className="font-bold text-white">{dish.nutrition.carbs}</div>
              </div>
              <div className="bg-gray-950 p-2 rounded-lg border border-gray-800">
                <div className="text-xs text-gray-500 mb-1">Fats</div>
                <div className="font-bold text-white">{dish.nutrition.fats}</div>
              </div>
            </div>
          </div>
          <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-3">Allergens</h3>
            <div className="flex flex-wrap gap-2">
              {dish.allergens.map((allergen: string) => (
                <span key={allergen} className="px-3 py-1.5 bg-red-500/10 text-red-400 text-sm font-semibold rounded-full border border-red-500/20 shadow-sm">
                  {allergen}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Add-ons */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 mb-6">
          <h3 className="text-xl font-serif font-bold text-white mb-4">Add-ons</h3>
          <div className="space-y-3">
            {dish.addons.map((addon: any) => {
              const isSelected = selectedAddons.includes(addon.id);
              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${isSelected ? 'border-amber-500 bg-amber-500/5' : 'border-gray-800 bg-gray-950 hover:border-gray-700'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${isSelected ? 'bg-amber-500 border-amber-500' : 'border-gray-600'
                      }`}>
                      {isSelected && <Star className="w-3 h-3 text-gray-950 fill-current" />}
                    </div>
                    <span className="text-gray-300">{addon.name}</span>
                  </div>
                  <span className="text-gray-400 font-medium">+₹{addon.price}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
          <h3 className="text-xl font-serif font-bold text-white mb-4">Customer Reviews</h3>
          <div className="space-y-4">
            {dish.customerReviews.map((review: any) => (
              <div key={review.id} className="border-b border-gray-800 pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-gray-200">{review.user}</span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-gray-700'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-gray-400 italic">"{review.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-950 border-t border-gray-900 p-4 z-50">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <div className="flex items-center gap-4 bg-gray-900 border border-gray-800 rounded-full px-4 py-2">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-white"><Minus className="w-5 h-5" /></button>
            <span className="font-bold text-lg w-6 text-center text-white">{quantity}</span>
            <button onClick={() => setQuantity(displayStock !== undefined ? Math.min(displayStock, quantity + 1) : quantity + 1)} className="text-amber-500 hover:text-amber-400"><Plus className="w-5 h-5" /></button>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding || !isAvailable || quantity > (displayStock ?? Infinity) || quantity === 0}
            className={`flex-1 ${!isAvailable || quantity === 0 ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-amber-600 hover:bg-amber-500 text-gray-950'} rounded-full py-3.5 font-bold text-lg transition-colors flex items-center justify-between px-6`}
          >
            <span>{!isAvailable ? "Sold Out" : isAdding ? "Adding..." : "Add to Cart"}</span>
            <span>₹{finalPrice}</span>
          </button>
        </div>
      </div>

    </div>
  );
}
