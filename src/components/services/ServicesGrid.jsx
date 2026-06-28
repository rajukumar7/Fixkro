import React from 'react';
import SectionHeader from '../common/SectionHeader';
import AnimatedSection from '../common/AnimatedSection';

export const ServicesGrid = ({ title, actionText, items, onActionClick }) => (
  <AnimatedSection className="py-10 px-6 md:px-12 max-w-7xl mx-auto">
    <SectionHeader title={title} actionText={actionText} onActionClick={onActionClick} />
    <div className={`grid grid-cols-2 md:grid-cols-3 ${items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'} gap-4 md:gap-6`}>
      {items.map((item, idx) => (
        <div key={idx} className="group cursor-pointer">
          <div className="h-32 md:h-48 rounded-xl overflow-hidden mb-3 bg-gray-100 dark:bg-slate-800">
            <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
          </div>
          <h3 className="text-xs md:text-sm font-medium text-gray-800 dark:text-gray-200">{item.name}</h3>
        </div>
      ))}
    </div>
  </AnimatedSection>
);

export default ServicesGrid;
