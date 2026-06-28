import React, { useState, useContext } from 'react';
import { X } from 'lucide-react';
import { AppContext } from './context/AppContext';

// Layout components
import TopBar from './components/layout/TopBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Section components
import Hero from './components/sections/Hero';
import Categories from './components/sections/Categories';
import Features from './components/sections/Features';
import PromoBanner from './components/sections/PromoBanner';
import Testimonials from './components/sections/Testimonials';
import ContactSection from './components/sections/ContactSection';
import ServicesGrid from './components/services/ServicesGrid';

// Views
import Products from './views/Products';
import AuthView from './views/AuthView';
import CartView from './views/CartView';
import CheckoutView from './views/CheckoutView';
import UserProfileView from './views/UserProfileView';
import AdminDashboard from './views/AdminDashboard';
import WishlistView from './views/WishlistView';
import AboutView from './views/AboutView';
import FAQView from './views/FAQView';

function App() {
  const [view, setView] = useState('home'); // home, login, register, profile, admin, cart, checkout, wishlist, about, services, faq, contact
  const [bookingType, setBookingType] = useState(null); // 'Repair Service' | 'Electrical Service' | null

  const { state, bookService, theme } = useContext(AppContext);

  const handleBookClick = (type) => {
    if (!state.currentUser) {
      alert("Please login to book a service.");
      setView('login');
    } else {
      setBookingType(type);
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${theme === 'dark' ? 'dark bg-slate-900 text-white' : 'bg-white text-gray-900'} overflow-x-hidden`}>
      <TopBar />
      <Navbar setView={setView} />
      
      {view === 'home' && (
        <>
          <Hero setView={setView} />
          <Categories />
          <Products />
          <ServicesGrid 
            title="Our Repair Services" 
            actionText="Book Repair Service" 
            items={state.repairServices} 
            onActionClick={() => handleBookClick('Mobile & Electronic Repair')}
          />
          <ServicesGrid 
            title="Home Appliance Repair" 
            actionText="Book Electrical Service" 
            items={state.applianceServices} 
            onActionClick={() => handleBookClick('Home Appliance Repair')}
          />
          <Features />
          <PromoBanner />
          <Testimonials />
          <ContactSection />
        </>
      )}

      {view === 'services' && (
        <div className="py-12">
          <ServicesGrid 
            title="Our Repair Services" 
            actionText="Book Repair Service" 
            items={state.repairServices} 
            onActionClick={() => handleBookClick('Mobile & Electronic Repair')}
          />
          <ServicesGrid 
            title="Home Appliance Repair" 
            actionText="Book Electrical Service" 
            items={state.applianceServices} 
            onActionClick={() => handleBookClick('Home Appliance Repair')}
          />
        </div>
      )}

      {view === 'about' && <AboutView />}
      {view === 'faq' && <FAQView />}
      {view === 'contact' && <div className="py-12"><ContactSection /></div>}

      {view === 'login' && <AuthView setView={setView} mode="login" />}
      {view === 'register' && <AuthView setView={setView} mode="register" />}
      {view === 'cart' && <CartView setView={setView} />}
      {view === 'checkout' && <CheckoutView setView={setView} />}
      {view === 'profile' && <UserProfileView />}
      {view === 'admin' && <AdminDashboard />}
      {view === 'wishlist' && <WishlistView />}

      {/* Global Service Booking Modal */}
      {bookingType && (
        <div className="fixed inset-0 bg-black/60 z-[70] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-lg w-full p-6 md:p-8 relative shadow-2xl text-gray-900 dark:text-white">
            <button onClick={() => setBookingType(null)} className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white bg-gray-100 dark:bg-slate-700 rounded-full p-1"><X className="w-5 h-5"/></button>
            <h2 className="text-2xl font-bold text-[#0b2c4d] dark:text-blue-400 mb-2">Book a Service</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Service Category: <strong className="text-gray-900 dark:text-white">{bookingType}</strong></p>
            
            {(!state.currentUser?.addresses || state.currentUser.addresses.length === 0) ? (
              <div className="bg-yellow-50 dark:bg-yellow-950/20 text-yellow-800 dark:text-yellow-400 p-4 rounded-lg text-sm mb-4">
                You need to add a service address in your profile first.
                <button onClick={() => { setBookingType(null); setView('profile'); }} className="ml-2 font-bold underline">Go to Profile</button>
              </div>
            ) : (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.target);
                  bookService({
                    type: bookingType,
                    device: fd.get('device'),
                    issue: fd.get('issue'),
                    date: fd.get('date'),
                    address: state.currentUser.addresses[fd.get('addressIndex')]
                  });
                  alert("Service booked successfully! Check your Profile for status.");
                  setBookingType(null);
                  setView('profile');
                }}
                className="flex flex-col gap-4"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Select Service Address</label>
                  <select name="addressIndex" required className="w-full border dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#0b2c4d] cursor-pointer">
                    {state.currentUser.addresses.map((addr, idx) => (
                      <option key={idx} value={idx} className="bg-white dark:bg-slate-700 text-gray-900 dark:text-white">{addr.type} - {addr.street}, {addr.city}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Device / Appliance Model</label>
                  <input type="text" name="device" required placeholder="e.g. iPhone 13 Pro or LG AC 1.5 Ton" className="w-full border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#0b2c4d]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Issue Description</label>
                  <textarea name="issue" required rows="3" placeholder="Briefly describe the problem..." className="w-full border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#0b2c4d] resize-none"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Preferred Date</label>
                  <input type="date" name="date" required min={new Date().toISOString().split('T')[0]} className="w-full border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2.5 rounded-lg text-sm focus:outline-none focus:border-[#0b2c4d]" />
                </div>
                <button type="submit" className="w-full bg-[#fbbd06] text-[#0b2c4d] font-bold text-lg py-3 rounded-lg mt-2 hover:bg-yellow-500 transition">
                  Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer setView={setView} />
    </div>
  );
}

export default App;
