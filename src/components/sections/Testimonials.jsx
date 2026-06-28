import React from 'react';
import { ChevronLeft, ArrowRight, Star } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

export const Testimonials = () => {
  return (
    <AnimatedSection className="py-16 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">What Our Customers Say</h2>
        <div className="flex gap-2">
          <button className="p-2 border border-gray-300 dark:border-slate-700 rounded-full hover:bg-gray-50 dark:hover:bg-slate-800">
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="p-2 bg-[#0b2c4d] dark:bg-slate-800 text-white rounded-full">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2].map((item) => (
          <div key={item} className="border-2 border-[#0b2c4d] dark:border-slate-700 rounded-xl p-8 bg-white dark:bg-slate-800 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl font-bold text-gray-900 dark:text-white">4.9</span>
              <div className="flex text-[#fbbd06]">
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
                <Star className="w-5 h-5 fill-current" />
              </div>
            </div>
            <p className="text-gray-800 dark:text-gray-200 text-lg mb-6 leading-relaxed">
              Very fast mobile repair service. Good quality accessories.
            </p>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150" alt="User" className="w-12 h-12 rounded-full object-cover bg-gray-200 dark:bg-slate-700" />
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white">Bablu Kumar</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">Village: Inarvabhar</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Testimonials;
