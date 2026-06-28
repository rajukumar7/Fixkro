import React from 'react';
import AnimatedSection from '../common/AnimatedSection';

export const PromoBanner = () => (
  <AnimatedSection className="bg-[#0b2c4d] py-10 mt-20 md:mt-0 text-center w-full">
    <h2 className="text-[#fbbd06] text-3xl font-bold mb-2">Special Offer Today</h2>
    <p className="text-white text-xl">Get Free Delivery on Orders <span className="text-[#fbbd06] font-bold">Above ₹500</span></p>
  </AnimatedSection>
);

export default PromoBanner;
