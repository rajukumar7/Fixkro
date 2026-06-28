import React, { useState } from 'react';
import { X } from 'lucide-react';

export const TopBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#0b2c4d] text-white text-sm py-2 px-8 text-center w-full relative flex items-center justify-center">
      <span>Screen Guard + Back Cover Combo par 30% Discount ||</span>
      <button 
        onClick={() => setIsVisible(false)} 
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/80 hover:text-white transition-colors cursor-pointer p-1"
        aria-label="Close discount banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default TopBar;
