"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSlider() {
  const slides = [
    {
      id: 1,
      title: "20% OFF on Biryani",
      subtitle: "Taste the authentic Hyderabadi flavor today.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1000&auto=format&fit=crop",
      badge: "🔥 Hot Deal",
    },
    {
      id: 2,
      title: "Buy 1 Get 1 Pizza",
      subtitle: "Valid on all large crusts.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop",
      badge: "🍕 Weekend Special",
    },
    {
      id: 3,
      title: "Weekend Buffet",
      subtitle: "Unlimited dining experiences starting at ₹699",
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1000&auto=format&fit=crop",
      badge: "🎉 Event",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);

  return (
    <div className="relative w-full h-[40vh] min-h-[300px] overflow-hidden group">
      {/* Slides */}
      <div 
        className="flex transition-transform duration-700 ease-out h-full"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/70 to-transparent" />
            
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-6 md:px-16 w-full md:w-2/3">
              <span className="inline-block bg-amber-500 text-gray-950 text-xs font-bold px-3 py-1 rounded-full w-max mb-4 uppercase tracking-widest">
                {slide.badge}
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2 leading-tight">
                {slide.title}
              </h2>
              <p className="text-gray-300 text-sm md:text-base font-light max-w-md">
                {slide.subtitle}
              </p>
              <button className="mt-6 bg-amber-600 hover:bg-amber-500 text-gray-950 px-6 py-2.5 rounded-full font-bold text-sm w-max transition-colors">
                Order Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Nav Arrows */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-950/50 backdrop-blur-md flex items-center justify-center text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500 hover:text-gray-950 hover:border-amber-500"
      >
        <ChevronLeft className="w-6 h-6 ml-[-2px]" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-950/50 backdrop-blur-md flex items-center justify-center text-white border border-gray-700 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500 hover:text-gray-950 hover:border-amber-500"
      >
        <ChevronRight className="w-6 h-6 mr-[-2px]" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all ${current === idx ? "w-6 bg-amber-500" : "w-1.5 bg-gray-500"}`}
          />
        ))}
      </div>
    </div>
  );
}
