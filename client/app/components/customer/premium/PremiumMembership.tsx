"use client";

import { Crown, Sparkles, Gift } from "lucide-react";

export default function PremiumMembership() {
  return (
    <div className="w-full px-4 md:px-8 py-12">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 shadow-2xl p-8 md:p-10">
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Crown className="w-48 h-48 text-amber-500" />
        </div>
        <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold tracking-widest mb-4">
              <Sparkles className="w-3 h-3" /> PINESPHERE GOLD
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-2">Exclusive Rewards Await</h2>
            <p className="text-gray-400 font-light max-w-md">
              You are currently a Gold Tier member. Earn more points with every fine dining experience to unlock the Platinum tier.
            </p>
          </div>

          <div className="w-full md:w-auto bg-gray-950/80 backdrop-blur-md rounded-2xl p-6 border border-gray-800 flex flex-col min-w-[300px]">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Current Points</p>
                <p className="text-4xl font-serif text-amber-400">1,250</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/30">
                <Gift className="w-6 h-6 text-amber-500" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-amber-500">Gold</span>
                <span className="text-gray-500">Platinum (2000 pts)</span>
              </div>
              <div className="h-2 w-full bg-gray-900 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 w-[62.5%]"></div>
              </div>
              <p className="text-xs text-gray-400 text-center mt-2">
                Next Reward: <span className="text-white">Complimentary Chef's Dessert</span>
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
