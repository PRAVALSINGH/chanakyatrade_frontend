"use client";
import { useLenis } from "@/hooks/useLenis";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero"; // Hero ko bhi alag file mein move kar sakte hain
import Features from "@/components/sections/Features";
import Security from "@/components/sections/Security";
import Footer from "@/components/layout/Footer";

export default function Home() {
  useLenis(); // Smooth scrolling hook

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white selection:bg-orange-500/30">
      <Navbar />
      <Hero />
      <Features />
       <Security />
      
      {/* Final CTA Section */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Taiyaar Hain Next Level Ke Liye?</h2>
          <button className="bg-white text-black px-12 py-6 rounded-2xl font-black text-xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105">
              Get Started Now — It's Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}