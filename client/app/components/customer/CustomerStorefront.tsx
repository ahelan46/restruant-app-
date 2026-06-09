"use client";

import HeroSlider from "./hybrid/HeroSlider";
import QuickCategories from "./hybrid/QuickCategories";
import PopularNearYou from "./hybrid/PopularNearYou";
import CombosSection from "./hybrid/CombosSection";

import RestaurantInsights from "./premium/RestaurantInsights";
import SignatureCollections from "./premium/SignatureCollections";
import ReservationWidget from "./premium/ReservationWidget";
import PremiumMembership from "./premium/PremiumMembership";

export default function CustomerStorefront() {
  return (
    <div className="pb-24 sm:pb-12 bg-gray-950 min-h-screen text-gray-200">
      
      {/* 1. Hero Banner Auto-slider */}
      <HeroSlider />

      {/* 2. Restaurant Insights (Premium) */}
      <RestaurantInsights />

      {/* 3. Horizontal Categories (Swiggy style) */}
      <QuickCategories />

      {/* 4. Popular Near You (Swiggy style) */}
      <PopularNearYou />

      {/* 5. Chef Recommended & Signature Collections (Premium) */}
      <SignatureCollections />

      {/* 6. Combos Section (Swiggy style) */}
      <CombosSection />

      {/* 7. Reserve Table Module (Premium) */}
      <ReservationWidget />

      {/* 8. Membership & Rewards (Premium) */}
      <PremiumMembership />

    </div>
  );
}
