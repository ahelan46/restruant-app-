"use client";

import { Calendar, Clock, Users, Music, Utensils, PartyPopper, Check } from "lucide-react";
import ReservationWidget from "../../components/customer/premium/ReservationWidget";
import FeaturedExperiences from "../../components/customer/premium/FeaturedExperiences";

export default function DiningExperiencePage() {
  const events = [
    {
      id: 1,
      title: "Sufi Nights",
      date: "Friday, 8:00 PM",
      description: "Live Sufi music with special Mughlai dinner spread.",
      icon: Music,
    },
    {
      id: 2,
      title: "Sunday Grand Brunch",
      date: "Sunday, 11:30 AM",
      description: "Unlimited 5-course meal with complimentary beverages.",
      icon: Utensils,
    },
    {
      id: 3,
      title: "Corporate Mixer",
      date: "Wednesdays, 6:00 PM",
      description: "Networking event with crafted cocktails and tapas.",
      icon: Users,
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 pb-24">
      {/* Header */}
      <div className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/80 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Dining Experience</h1>
          <p className="text-gray-300 text-lg md:text-xl font-light">Book a table or explore our curated events.</p>
        </div>
      </div>

      <div className="-mt-16 relative z-20 max-w-7xl mx-auto px-4 md:px-8">
        <div className="bg-gray-900 rounded-3xl p-1 shadow-2xl border border-gray-800">
          <ReservationWidget />
        </div>
      </div>

      <div className="w-full mt-12 border-t border-gray-900 pt-12">
        <FeaturedExperiences />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 py-12 border-t border-gray-900">
        <h2 className="text-3xl font-serif font-bold text-white mb-8">Upcoming Events & Nights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map(event => {
            const Icon = event.icon;
            return (
              <div key={event.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-amber-500/50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center mb-4 group-hover:bg-amber-500/10 transition-colors">
                  <Icon className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-sm text-amber-400 mb-3 font-medium">
                  <Clock className="w-4 h-4" /> {event.date}
                </div>
                <p className="text-gray-400 text-sm">{event.description}</p>
                <button className="mt-6 w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-bold text-sm transition-colors border border-gray-700 hover:border-gray-600">
                  Book Spot
                </button>
              </div>
            );
          })}
        </div>
      </div>
      
    </div>
  );
}
