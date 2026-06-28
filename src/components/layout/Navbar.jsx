import React, { useContext, useState } from 'react';
import { 
  Search, Globe, Heart, ShoppingCart, User, 
  Settings, Sun, Moon, ChevronRight, LogOut, Menu, X 
} from 'lucide-react';
import { AppContext } from '../../context/AppContext';

export const Navbar = ({ setView }) => {
  const { state, logout, searchQuery, setSearchQuery, theme, toggleTheme } = useContext(AppContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  
  return (
    <>
      <nav className="bg-white dark:bg-slate-900 py-4 px-6 md:px-12 flex items-center justify-between shadow-sm sticky top-0 z-50 transition-colors duration-300">
        <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setView('home')}>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-[#0b2c4d] dark:text-blue-400 font-bold text-2xl tracking-tight">
              <span className="text-[#fbbd06]">FIX</span>KAR<Settings className="w-5 h-5 ml-0.5 text-[#0b2c4d] dark:text-blue-400" />
            </div>
            <span className="text-[8px] text-gray-500 dark:text-gray-400 uppercase tracking-widest mt-1">Mobile & Electrical Service</span>
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-sm mx-8 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setView('home');
            }}
            placeholder="Search......." 
            className="w-full border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#fbbd06] transition-colors"
          />
        </div>

        <div className="hidden lg:flex items-center gap-8 text-gray-700 dark:text-gray-300 text-sm font-medium mr-4">
          <button onClick={() => setView('about')} className="hover:text-[#fbbd06] transition-colors cursor-pointer">About Us</button>
          <button onClick={() => setView('services')} className="hover:text-[#fbbd06] transition-colors cursor-pointer">Services</button>
          <button onClick={() => setView('faq')} className="hover:text-[#fbbd06] transition-colors cursor-pointer">FAQ</button>
          <button onClick={() => setView('contact')} className="hover:text-[#fbbd06] transition-colors cursor-pointer">Contact Us</button>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden md:flex items-center gap-1 border border-gray-200 dark:border-slate-700 px-3 py-1.5 rounded-md text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
            <Globe className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-gray-700 dark:text-gray-300">English</span>
            <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
          </div>

          <button onClick={toggleTheme} className="p-1.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <div className="relative cursor-pointer" onClick={() => setView('wishlist')}>
            <Heart className="w-5 h-5 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] transition-colors" />
            {state.wishlist.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">{state.wishlist.length}</span>}
          </div>
          <div className="relative cursor-pointer" onClick={() => setView('cart')}>
            <ShoppingCart className="w-5 h-5 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] transition-colors" />
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-[#fbbd06] text-[#0b2c4d] font-bold text-[10px] w-4 h-4 flex items-center justify-center rounded-full">{cartCount}</span>}
          </div>
          
          {state.currentUser ? (
            <div className="flex items-center gap-3 ml-2">
              <div 
                className="flex items-center gap-1 cursor-pointer bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
                onClick={() => setView(state.currentUser.role === 'admin' ? 'admin' : 'profile')}
              >
                <User className="w-4 h-4 text-[#0b2c4d] dark:text-blue-400" />
                <span className="text-sm font-medium text-[#0b2c4d] dark:text-blue-400 hidden sm:block">
                  {state.currentUser.name.split(' ')[0]}
                </span>
              </div>
              <LogOut className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-600" onClick={() => { logout(); setView('home'); }} />
            </div>
          ) : (
            <User className="w-5 h-5 text-gray-700 dark:text-gray-300 cursor-pointer hover:text-[#fbbd06] ml-2" onClick={() => setView('login')} />
          )}

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="lg:hidden p-1.5 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800 px-6 py-4 flex flex-col gap-4 shadow-md transition-all duration-350 sticky top-[72px] z-40">
          {/* Mobile Search */}
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setView('home');
              }}
              placeholder="Search......." 
              className="w-full border border-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-[#fbbd06] transition-colors"
            />
          </div>
          {/* Navigation Links */}
          <button 
            onClick={() => { setView('about'); setIsMobileMenuOpen(false); }} 
            className="text-left py-2 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] dark:hover:text-[#fbbd06] font-medium border-b border-gray-100 dark:border-slate-800 transition-colors cursor-pointer"
          >
            About Us
          </button>
          <button 
            onClick={() => { setView('services'); setIsMobileMenuOpen(false); }} 
            className="text-left py-2 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] dark:hover:text-[#fbbd06] font-medium border-b border-gray-100 dark:border-slate-800 transition-colors cursor-pointer"
          >
            Services
          </button>
          <button 
            onClick={() => { setView('faq'); setIsMobileMenuOpen(false); }} 
            className="text-left py-2 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] dark:hover:text-[#fbbd06] font-medium border-b border-gray-100 dark:border-slate-800 transition-colors cursor-pointer"
          >
            FAQ
          </button>
          <button 
            onClick={() => { setView('contact'); setIsMobileMenuOpen(false); }} 
            className="text-left py-2 text-gray-700 dark:text-gray-300 hover:text-[#fbbd06] dark:hover:text-[#fbbd06] font-medium transition-colors cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
