import React, { useState, useContext } from 'react';
import { CreditCard, MonitorSmartphone, CheckCircle2, Check } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const CheckoutView = ({ setView }) => {
  const { state, placeOrder } = useContext(AppContext);
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(state.currentUser?.addresses?.[0] || null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handlePlaceOrder = () => {
    if (!selectedAddress) return alert("Please select or add an address in your profile.");
    placeOrder(selectedAddress, paymentMethod, total);
    setStep(3); // Success step
    setTimeout(() => setView('profile'), 3000);
  };

  if (step === 3) return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 text-gray-900 dark:text-white">
      <div className="w-20 h-20 bg-green-100 dark:bg-green-950/30 rounded-full flex items-center justify-center mb-6">
        <Check className="w-10 h-10 text-green-500" />
      </div>
      <h2 className="text-3xl font-bold text-[#0b2c4d] dark:text-blue-400 mb-2">Order Placed Successfully!</h2>
      <p className="text-gray-500 dark:text-gray-400">Redirecting to your orders...</p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 text-gray-900 dark:text-white">
      <h2 className="text-2xl font-bold mb-8">Checkout</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-lg font-bold mb-4">1. Delivery Address</h3>
          {(!state.currentUser?.addresses || state.currentUser.addresses.length === 0) ? (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 text-yellow-800 dark:text-yellow-400 rounded-lg text-sm mb-6">
              You don't have any saved addresses. Please add one in your profile first.
              <button onClick={() => setView('profile')} className="ml-2 underline font-bold">Go to Profile</button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 mb-8">
              {state.currentUser.addresses.map((addr, i) => (
                <div key={i} onClick={() => setSelectedAddress(addr)} className={`p-4 border rounded-xl cursor-pointer ${selectedAddress === addr ? 'border-[#fbbd06] bg-yellow-50 dark:bg-yellow-950/20' : 'border-gray-200 dark:border-slate-700'}`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-sm">{addr.type} <span className="font-normal text-gray-500 dark:text-gray-400 ml-2">{addr.phone}</span></p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{addr.street}, {addr.city}, {addr.zip}</p>
                    </div>
                    {selectedAddress === addr && <CheckCircle2 className="w-5 h-5 text-[#fbbd06]" />}
                  </div>
                </div>
              ))}
            </div>
          )}

          <h3 className="text-lg font-bold mb-4">2. Payment Method</h3>
          <div className="flex flex-col gap-3">
            <label className={`p-4 border rounded-xl cursor-pointer flex items-center gap-3 ${paymentMethod === 'card' ? 'border-[#0b2c4d] dark:border-blue-500 bg-blue-50 dark:bg-slate-800' : 'border-gray-200 dark:border-slate-700'}`}>
              <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-4 h-4 text-[#0b2c4d]" />
              <CreditCard className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium">Credit / Debit Card</span>
            </label>
            <label className={`p-4 border rounded-xl cursor-pointer flex items-center gap-3 ${paymentMethod === 'upi' ? 'border-[#0b2c4d] dark:border-blue-500 bg-blue-50 dark:bg-slate-800' : 'border-gray-200 dark:border-slate-700'}`}>
              <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="w-4 h-4 text-[#0b2c4d]" />
              <MonitorSmartphone className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium">UPI / QR</span>
            </label>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 h-fit">
          <h3 className="text-xl font-bold mb-4 border-b dark:border-slate-700 pb-4">Payable Amount</h3>
          <div className="flex justify-between font-bold text-2xl mb-8"><span>Total</span><span>₹{total}</span></div>
          <button 
            disabled={!selectedAddress}
            onClick={handlePlaceOrder}
            className="w-full bg-[#fbbd06] text-[#0b2c4d] py-3 rounded-lg font-bold text-lg hover:bg-yellow-500 transition disabled:opacity-50"
          >
            Pay ₹{total} & Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutView;
