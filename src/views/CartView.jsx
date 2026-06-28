import React, { useContext } from 'react';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const CartView = ({ setView }) => {
  const { state, updateCartQty, removeFromCart } = useContext(AppContext);
  const total = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 min-h-[60vh] text-gray-900 dark:text-white">
      <h2 className="text-3xl font-bold text-[#0b2c4d] dark:text-blue-400 mb-8">Shopping Cart</h2>
      {state.cart.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 dark:bg-slate-800 rounded-xl">
          <ShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 mb-4">Your cart is empty</p>
          <button onClick={() => setView('home')} className="bg-[#fbbd06] text-[#0b2c4d] px-6 py-2 rounded-lg font-medium hover:bg-yellow-500 transition-colors">Continue Shopping</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 flex flex-col gap-4">
            {state.cart.map(item => (
              <div key={item.id} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-100 dark:border-slate-700 shadow-sm">
                <img src={item.img} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-[#0b2c4d] dark:text-blue-400 font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 dark:bg-slate-700 rounded-lg px-2 py-1">
                  <button onClick={() => updateCartQty(item.id, -1)} className="p-1 hover:text-[#fbbd06] font-bold">-</button>
                  <span className="w-4 text-center text-sm font-medium">{item.qty}</span>
                  <button onClick={() => updateCartQty(item.id, 1)} className="p-1 hover:text-[#fbbd06] font-bold">+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="p-2 text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full ml-2">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl border border-gray-100 dark:border-slate-700 h-fit">
            <h3 className="text-xl font-bold mb-4 border-b dark:border-slate-700 pb-4">Order Summary</h3>
            <div className="flex justify-between mb-2"><span className="text-gray-600 dark:text-gray-400">Subtotal</span><span>₹{total}</span></div>
            <div className="flex justify-between mb-4"><span className="text-gray-600 dark:text-gray-400">Delivery</span><span className="text-green-600 dark:text-green-400 font-medium">Free</span></div>
            <div className="flex justify-between font-bold text-lg border-t dark:border-slate-700 pt-4 mb-6"><span>Total</span><span>₹{total}</span></div>
            <button 
              onClick={() => {
                if (!state.currentUser) { alert('Please login to checkout'); setView('login'); }
                else setView('checkout');
              }}
              className="w-full bg-[#0b2c4d] dark:bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-[#112133] dark:hover:bg-blue-700 transition"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartView;
