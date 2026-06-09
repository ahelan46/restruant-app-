"use client";

import { Calendar, Users, Clock } from "lucide-react";

export default function PremiumHero() {
  return (
    <div className="relative w-full h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/80 to-gray-950/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <h3 className="text-amber-500 font-serif italic text-xl md:text-2xl mb-4 tracking-wider">
          Pinesphere Restaurant
        </h3>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-serif">
          Crafted Dining <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600">
            Experiences
          </span>
        </h1>
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light tracking-wide">
          Premium South Indian & Multi-Cuisine, prepared with passion and served with elegance.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-500 text-gray-950 font-bold rounded-full transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(217,119,6,0.4)]">
            Explore Menu
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-transparent border border-amber-500/50 hover:border-amber-400 text-amber-400 hover:text-amber-300 font-bold rounded-full transition-all duration-300 backdrop-blur-sm hover:bg-amber-500/10">
            Reserve Table
          </button>
        </div>
      </div>

      {/* Floating Bottom Info (Optional decorative element) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-12 text-gray-400 text-sm font-medium backdrop-blur-md bg-gray-950/50 px-8 py-4 rounded-full border border-gray-800/50">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-500" />
          <span>Open Today: 11 AM - 11 PM</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-amber-500" />
          <span>Booking Available</span>
        </div>
      </div>
    </div>
  );
}
