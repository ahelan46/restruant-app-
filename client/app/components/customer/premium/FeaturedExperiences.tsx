"use client";

import { ArrowRight } from "lucide-react";

export default function FeaturedExperiences() {
  const experiences = [
    {
      title: "Chef's Specials",
      desc: "Curated seasonal delicacies",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop",
      colSpan: "col-span-1 md:col-span-2",
      height: "h-64",
    },
    {
      title: "Family Feast",
      desc: "Perfect for sharing",
      image: "https://images.unsplash.com/photo-1544025162-811114b9a736?q=80&w=600&auto=format&fit=crop",
      colSpan: "col-span-1",
      height: "h-64",
    },
    {
      title: "Premium Dining",
      desc: "An unforgettable evening",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop",
      colSpan: "col-span-1",
      height: "h-48 md:h-64",
    },
    {
      title: "Corporate Lunch",
      desc: "Executive multi-course meals",
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop",
      colSpan: "col-span-1 md:col-span-2",
      height: "h-48 md:h-64",
    },
  ];

  return (
    <div className="py-12 px-4 md:px-8 w-full">
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl font-serif text-white mb-2">Featured Experiences</h2>
        <p className="text-gray-400 font-light">Elevate your dining with our curated collections</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {experiences.map((exp, i) => (
          <div 
            key={i} 
            className={`relative overflow-hidden rounded-2xl group cursor-pointer ${exp.colSpan} ${exp.height}`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url('${exp.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />
            
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="text-2xl font-serif text-white mb-1 group-hover:text-amber-400 transition-colors">{exp.title}</h3>
              <p className="text-gray-300 text-sm font-light mb-4">{exp.desc}</p>
              
              <div className="flex items-center gap-2 text-amber-500 text-sm font-bold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                EXPLORE <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
