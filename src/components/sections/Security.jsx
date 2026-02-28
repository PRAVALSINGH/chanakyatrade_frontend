import { ShieldCheck, Lock } from 'lucide-react';

export default function Security() {
  return (
    <section id="security" className="py-24">
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-br from-orange-500 to-orange-700 rounded-[40px] p-10 md:p-20 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <div className="w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-xl">
              <ShieldCheck size={40} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Aapki Security <br />Hamari Zimmedari</h2>
            <p className="text-orange-100 text-lg mb-8 opacity-90">
              Multilayer encryption aur 2FA protection ke saath hum ye ensure karte hain ki aapka account hamesha safe rahe.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-black/20 rounded-lg text-sm font-bold flex items-center gap-2"><ShieldCheck size={16}/> ISO Certified</div>
              <div className="px-4 py-2 bg-black/20 rounded-lg text-sm font-bold flex items-center gap-2"><Lock size={16}/> End-to-End Encrypted</div>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4 w-full">
            {[
              { val: "99.9%", label: "System Uptime" },
              { val: "Instant", label: "Withdrawals", shift: true },
              { val: "24/7", label: "Live Support" },
              { val: "Pro", label: "Trading Tools", shift: true }
            ].map((stat, i) => (
              <div key={i} className={`bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 ${stat.shift ? 'translate-y-6' : ''}`}>
                <h4 className="text-4xl font-black mb-2">{stat.val}</h4>
                <p className="text-orange-100 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}