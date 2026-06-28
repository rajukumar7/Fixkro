import React from 'react';
import { Clock, DollarSign, CheckCircle2, Settings, HeadphonesIcon, ShieldCheck } from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

export const Features = () => (
  <AnimatedSection className="py-16 overflow-hidden relative">
    <div className="text-center mb-12 relative z-10">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Why Choose Our Service</h2>
      <p className="text-gray-500 dark:text-gray-400">Everything you need to make your brand stand out</p>
    </div>
    <div className="max-w-5xl mx-auto relative h-[600px] flex items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-blue-50 dark:border-slate-800"></div>
        <div className="absolute w-[450px] h-[450px] rounded-full border border-blue-100 dark:border-slate-800"></div>
        <div className="absolute w-[300px] h-[300px] rounded-full border border-blue-200 dark:border-slate-800"></div>
      </div>
      <div className="w-64 h-80 md:w-80 md:h-[450px] rounded-2xl overflow-hidden z-10 relative shadow-xl">
        <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" alt="Customer service representative" className="w-full h-full object-cover"/>
      </div>
      <div className="hidden md:block">
        <div className="absolute top-[15%] left-[5%] bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <Clock className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Same Day Repair</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Fast and reliable repair service on the same day.</p>
          </div>
        </div>
        <div className="absolute top-[45%] left-0 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <DollarSign className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Affordable Price</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">High-quality service at budget-friendly prices.</p>
          </div>
        </div>
        <div className="absolute bottom-[15%] left-[5%] bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <CheckCircle2 className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Fast Service</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Quick service so your device works again fast.</p>
          </div>
        </div>
        <div className="absolute top-[25%] right-[5%] bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <Settings className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Experienced Technicians</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Skilled technicians with years of repair experience.</p>
          </div>
        </div>
        <div className="absolute top-[50%] right-0 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <HeadphonesIcon className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Customer Support</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Friendly support to help you anytime.</p>
          </div>
        </div>
        <div className="absolute bottom-[20%] right-[5%] bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 flex items-start gap-3 w-64 z-20">
          <ShieldCheck className="w-6 h-6 text-[#112133] dark:text-blue-400 mt-1" />
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">Genuine Accessories</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">We sell only original and trusted mobile accessories.</p>
          </div>
        </div>
      </div>
    </div>
  </AnimatedSection>
);

export default Features;
