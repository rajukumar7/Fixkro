import React from 'react';
import { Settings, Facebook, Instagram } from 'lucide-react';

export const Footer = ({ setView }) => (
  <footer className="bg-white dark:bg-slate-900 pt-16 border-t border-gray-100 dark:border-slate-800 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
      <div>
        <div className="flex flex-col items-start mb-4">
          <div className="flex items-center text-[#0b2c4d] dark:text-blue-400 font-bold text-2xl tracking-tight">
            <span className="text-[#fbbd06]">FIX</span>KAR<Settings className="w-5 h-5 ml-0.5 text-[#0b2c4d] dark:text-blue-400" />
          </div>
          <span className="text-[8px] text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">Mobile & Electrical Service</span>
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">Creative digital solutions to grow your brand and achieve lasting success.</p>
        <div className="flex gap-3">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-[#0b2c4d] dark:bg-slate-800 hover:bg-[#112133] dark:hover:bg-slate-700 p-2 rounded-full transition-colors"><Facebook className="w-4 h-4 text-white" /></a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-[#0b2c4d] dark:bg-slate-800 hover:bg-[#112133] dark:hover:bg-slate-700 p-2 rounded-full transition-colors"><Instagram className="w-4 h-4 text-white" /></a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="bg-[#0b2c4d] dark:bg-slate-800 hover:bg-[#112133] dark:hover:bg-slate-700 p-2 rounded-full transition-colors"><div className="w-4 h-4 text-white font-bold text-center leading-none flex items-center justify-center text-xs">X</div></a>
        </div>
      </div>
      <div>
        <h4 className="font-bold text-[#0b2c4d] dark:text-blue-400 text-lg mb-6">Quick Links</h4>
        <ul className="flex flex-col gap-3 text-gray-600 dark:text-gray-400 text-sm">
          <li><button onClick={() => setView('home')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Home</button></li>
          <li><button onClick={() => setView('about')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">About Us</button></li>
          <li><button onClick={() => setView('contact')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Contact</button></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-[#0b2c4d] dark:text-blue-400 text-lg mb-6">Our Services</h4>
        <ul className="flex flex-col gap-3 text-gray-600 dark:text-gray-400 text-sm">
          <li><button onClick={() => setView('services')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Our Repair Services</button></li>
          <li><button onClick={() => { setView('home'); setTimeout(() => document.getElementById('accessories-section')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Mobile Accessories</button></li>
          <li><button onClick={() => setView('services')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Home Appliance Repair</button></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-[#0b2c4d] dark:text-blue-400 text-lg mb-6">Support</h4>
        <ul className="flex flex-col gap-3 text-gray-600 dark:text-gray-400 text-sm">
          <li><button onClick={() => setView('faq')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">FAQ</button></li>
          <li><button onClick={() => setView('faq')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Terms & Conditions</button></li>
          <li><button onClick={() => setView('faq')} className="hover:text-[#fbbd06] transition-colors cursor-pointer text-left">Privacy Policy</button></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-gray-200 dark:border-slate-800 py-6 text-center text-gray-800 dark:text-gray-400 text-sm font-medium transition-colors">
      Privacy And Cookie Policy || Terms And Conditions || Legal Notice || Created By Nitu
    </div>
  </footer>
);

export default Footer;
