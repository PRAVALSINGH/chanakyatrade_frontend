"use client";
import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-orange-500/10 blur-[120px] rounded-full opacity-40 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-500 text-xs font-bold mb-8 tracking-widest uppercase">
            Trusted by 10k+ Active Traders
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tight leading-none">
          Trade Fast. <br />
          <span className="text-orange-500">Trade Smart.</span>
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-2xl text-gray-400 mb-12 leading-relaxed max-w-3xl mx-auto">
          ChanakyaTrade aapko deta hai duniya ka sabse fast trading experience. 
          Instant execution aur real-time data ke saath apne har trade ko profit mein badlein.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <button className="group bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-orange-500 hover:text-white transition-all duration-300">
            Account Banayein <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/5 border border-white/10 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
              Demo Try Karein
          </button>
        </div>

        {/* Platform Dashboard Preview */}
        <div className="mt-24 relative max-w-6xl mx-auto rounded-3xl border border-white/10 bg-[#121214] p-3 shadow-2xl group">
           <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-blue-500/20 rounded-3xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
           
           <div className="relative bg-[#0a0a0b] rounded-[22px] overflow-hidden">
              {/* Browser Top Bar Mock */}
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                 <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/40"></div>
                 </div>
                 <div className="text-xs text-gray-500 font-medium">ChanakyaTrade Pro Dashboard</div>
                 <div className="w-12"></div>
              </div>

              {/* Dashboard Content Mock */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                 <div className="md:col-span-3 space-y-6">
                    <div className="h-[300px] w-full bg-white/5 rounded-xl border border-white/5 relative overflow-hidden flex items-end p-4">
                       <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent"></div>
                       {/* SVG Chart Wave */}
                       <svg className="w-full h-full opacity-50" viewBox="0 0 400 100">
                          <path 
                            d="M0 80 Q 50 20 100 50 T 200 30 T 300 70 T 400 10" 
                            fill="none" 
                            stroke="#f97316" 
                            strokeWidth="3" 
                            className="dash-draw"
                          />
                       </svg>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                       {[1,2,3].map(i => (
                         <div key={i} className="h-20 bg-white/5 rounded-xl border border-white/5 animate-pulse"></div>
                       ))}
                    </div>
                 </div>

                 {/* Sidebar Stats */}
                 <div className="md:col-span-1 space-y-4">
                    <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                       <div className="text-[10px] text-orange-500 font-bold uppercase mb-1">Buy Order</div>
                       <div className="text-xl font-bold">1.24 BTC</div>
                       <div className="text-xs text-gray-500 mt-2">Executed in 0.8ms</div>
                    </div>
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl">
                       <div className="text-[10px] text-gray-400 font-bold uppercase mb-1">Recent Trades</div>
                       <div className="space-y-2 mt-3">
                          <div className="h-2 w-full bg-green-500/20 rounded-full"></div>
                          <div className="h-2 w-4/5 bg-red-500/20 rounded-full"></div>
                          <div className="h-2 w-full bg-green-500/20 rounded-full"></div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}