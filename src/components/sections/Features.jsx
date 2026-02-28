import React from 'react';
import { Zap, Lock, BarChart3, Clock, TrendingUp, Smartphone } from 'lucide-react';

const traderFeatures = [
  { 
    title: "Lightning Fast Execution", 
    icon: <Zap className="text-orange-500" />, 
    desc: "Aapka order milliseconds mein execute hota hai. Market move hone se pehle aapki trade enter ho jayegi." 
  },
  { 
    title: "Bank-Grade Security", 
    icon: <Lock className="text-blue-500" />, 
    desc: "Aapka fund aur data advanced encryption ke saath secure hai. Be-fikar hokar trade karein." 
  },
  { 
    title: "Advanced Pro Charts", 
    icon: <BarChart3 className="text-purple-500" />, 
    desc: "TradingView charts ke saath har pattern ko identify karein. Indicators jo aapko edge dete hain." 
  },
  { 
    title: "Zero Lag Experience", 
    icon: <Clock className="text-green-500" />, 
    desc: "High traffic ke waqt bhi system crash nahi hota. Smooth experience har second." 
  },
  { 
    title: "Smart Portfolio Management", 
    icon: <TrendingUp className="text-red-500" />, 
    desc: "Apne assets ko track karein aur real-time PNL updates payein ek hi dashboard par." 
  },
  { 
    title: "Anywhere, Anytime", 
    icon: <Smartphone className="text-orange-400" />, 
    desc: "Mobile aur Desktop dono par seamless performance. Market hamesha aapki pocket mein." 
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#0d0d0f]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Traders Ke Liye Best Kyu?</h2>
          <p className="text-gray-400 text-lg">Humein pata hai ki trading mein har second ki keemat hoti hai.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {traderFeatures.map((feature, idx) => (
            <div key={idx} className="p-10 rounded-3xl border border-white/5 bg-[#121214] hover:border-orange-500/30 transition-all duration-500 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-orange-500/10 transition-all">
                {React.cloneElement(feature.icon, { size: 32 })}
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}