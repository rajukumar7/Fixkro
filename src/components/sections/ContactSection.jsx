import React from 'react';
import { 
  Phone, Mail, MapPin, Facebook, Instagram, 
  Linkedin, ChevronRight, ArrowRight 
} from 'lucide-react';
import AnimatedSection from '../common/AnimatedSection';

export const ContactSection = () => {
  return (
    <AnimatedSection className="bg-[#eef2f6] dark:bg-slate-800/50 py-16 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 border border-blue-200 dark:border-slate-800 rounded-full translate-x-1/2 -translate-y-1/2 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 border border-blue-200 dark:border-slate-800 rounded-full -translate-x-1/2 translate-y-1/2 opacity-50"></div>
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">Visit Our Shop</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#dce3e9] dark:bg-slate-800 rounded-2xl p-8 md:p-10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-8">Talk to Our Team</h3>
            <div className="flex flex-col gap-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#0b2c4d] dark:bg-blue-600 p-3 rounded-full shrink-0"><Phone className="w-5 h-5 text-white" /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Call</p><p className="font-bold text-gray-900 dark:text-white">+91 9508710026</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-[#0b2c4d] dark:bg-blue-600 p-3 rounded-full shrink-0"><Mail className="w-5 h-5 text-white" /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Email</p><p className="font-bold text-gray-900 dark:text-white">sales@gmail.com</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-[#0b2c4d] dark:bg-blue-600 p-3 rounded-full shrink-0"><MapPin className="w-5 h-5 text-white" /></div>
                <div><p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Find Us</p><p className="font-bold text-gray-900 dark:text-white">Vill :- Inarvabhar......</p></div>
              </div>
            </div>
            <div className="flex gap-3 mt-10 ml-16">
              <a href="#" className="bg-[#0b2c4d] dark:bg-slate-700 p-2 rounded-md"><Facebook className="w-5 h-5 text-white" /></a>
              <a href="#" className="bg-[#0b2c4d] dark:bg-slate-700 p-2 rounded-md"><Instagram className="w-5 h-5 text-white" /></a>
              <a href="#" className="bg-[#0b2c4d] dark:bg-slate-700 p-2 rounded-md"><div className="w-5 h-5 text-white font-bold text-center leading-none flex items-center justify-center">X</div></a>
              <a href="#" className="bg-[#0b2c4d] dark:bg-slate-700 p-2 rounded-md"><Linkedin className="w-5 h-5 text-white" /></a>
            </div>
          </div>
          <div className="bg-[#dce3e9] dark:bg-slate-800 rounded-2xl p-8 md:p-10">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Get In Touch With WIX</h3>
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="bg-white dark:bg-slate-900 border border-slate-350 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#0b2c4d] dark:focus:border-blue-500 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-colors" 
                />
                <input 
                  type="text" 
                  placeholder="Write Your number" 
                  className="bg-white dark:bg-slate-900 border border-slate-350 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#0b2c4d] dark:focus:border-blue-500 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-colors" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Location" 
                  className="bg-white dark:bg-slate-900 border border-slate-350 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#0b2c4d] dark:focus:border-blue-500 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 transition-colors" 
                />
                <div className="relative">
                  <select className="w-full bg-white dark:bg-slate-900 border border-slate-350 dark:border-slate-700 rounded-lg px-4 py-3 text-sm appearance-none focus:outline-none focus:border-[#0b2c4d] dark:focus:border-blue-500 text-slate-800 dark:text-white cursor-pointer transition-colors">
                    <option value="" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">Device Type</option>
                    <option value="mobile" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">Mobile</option>
                    <option value="appliance" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">Appliance</option>
                  </select>
                  <ChevronRight className="absolute right-4 top-1/2 transform -translate-y-1/2 rotate-90 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
              <textarea 
                placeholder="Problem Description" 
                rows={4} 
                className="bg-white dark:bg-slate-900 border border-slate-350 dark:border-slate-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#0b2c4d] dark:focus:border-blue-500 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 resize-none transition-colors"
              ></textarea>
              <button type="button" className="bg-[#0b2c4d] dark:bg-blue-600 text-white w-max px-6 py-3 rounded-full flex items-center gap-3 mt-2 hover:bg-[#112133] dark:hover:bg-blue-700 transition cursor-pointer">
                Send Message
                <span className="bg-white rounded-full p-1"><ArrowRight className="w-4 h-4 text-[#0b2c4d]" /></span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ContactSection;
