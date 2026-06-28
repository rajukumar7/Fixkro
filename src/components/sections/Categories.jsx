import React from 'react';
import AnimatedSection from '../common/AnimatedSection';

export const Categories = () => {
  const categories = [
    { name: 'Mobile Repair', img: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?auto=format&fit=crop&q=80&w=200' },
    { name: 'Mobile Accessories', img: 'https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&q=80&w=200' },
    { name: 'Cooler Repair', img: 'https://images.unsplash.com/photo-1618625983796-0ab212390f77?auto=format&fit=crop&q=80&w=200' },
    { name: 'Electrical Repair', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=200' },
    { name: 'AC Repair', img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=200' },
  ];

  return (
    <AnimatedSection className="py-16 bg-white dark:bg-slate-900 text-center">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Shop by Category</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-10">Everything you need to make your brand stand out</p>
      <div className="flex flex-wrap justify-center gap-8 px-6 max-w-6xl mx-auto">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center gap-4 cursor-pointer group">
            <div className="w-40 h-40 rounded-full overflow-hidden bg-gray-100 dark:bg-slate-800 flex items-center justify-center transition transform group-hover:scale-105">
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-gray-800 dark:text-gray-200 font-medium">{cat.name}</span>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

export default Categories;
