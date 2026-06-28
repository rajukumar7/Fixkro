import React, { useState, useEffect } from 'react';
import { Award, ArrowRight, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

export const Hero = ({ setView }) => {
  const [currentImg, setCurrentImg] = useState(0);
  const heroImages = [
    "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800"
  ];

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % heroImages.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + heroImages.length) % heroImages.length);

  // Auto slide effect (every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      nextImg();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-[#112133] min-h-[500px] overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#2a3c53 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between">
        <AnimatedSection className="w-full md:w-1/2 pr-0 md:pr-8">
          <div className="inline-flex items-center gap-2 border border-[#fbbd06] rounded-full px-4 py-1.5 mb-6">
            <Award className="w-4 h-4 text-[#fbbd06]" />
            <span className="text-[#fbbd06] text-sm">Trusted Repair & Accessories Store</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Fast <span className="text-[#fbbd06]">Mobile &</span><br/>
            <span className="text-[#fbbd06]">Electrical Repair</span><br/>
            Near You
          </h1>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-md mb-8">
            Mobile screen repair, battery replacement, AC & cooler repair, and original mobile accessories — all available in one place.
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => {
                document.getElementById('accessories-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-[#fbbd06] hover:bg-yellow-500 text-[#112133] font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 transition cursor-pointer"
            >
              Shop Now <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => {
                window.open('https://wa.me/919508710026', '_blank');
              }}
              className="border border-gray-500 hover:border-[#fbbd06] text-white px-6 py-2.5 rounded-lg flex items-center gap-2 transition cursor-pointer"
            >
              Chat Us 
              <span className="bg-green-500 p-1 rounded-full"><Phone className="w-3 h-3 text-white" /></span>
            </button>
          </div>
        </AnimatedSection>
        <AnimatedSection className="w-full md:w-1/2 mt-12 md:mt-0 relative flex justify-end">
          <div className="relative w-full max-w-lg h-[400px] rounded-lg shadow-2xl overflow-hidden group">
            <img 
              src={heroImages[currentImg]} 
              alt="Repair service" 
              className="w-full h-full object-cover transition-transform duration-500"
            />
            <button onClick={prevImg} className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition cursor-pointer">
              <ChevronLeft className="w-5 h-5 text-gray-800" />
            </button>
            <button onClick={nextImg} className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg opacity-0 group-hover:opacity-100 transition cursor-pointer">
              <ChevronRight className="w-5 h-5 text-gray-800" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default Hero;
