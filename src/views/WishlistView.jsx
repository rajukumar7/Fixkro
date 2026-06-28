import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const WishlistView = () => {
  const { state, addToCart, toggleWishlist } = useContext(AppContext);

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 min-h-[60vh] text-gray-900 dark:text-white">
      <h2 className="text-3xl font-bold text-[#0b2c4d] dark:text-blue-400 mb-8">My Wishlist</h2>
      {state.wishlist.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {state.wishlist.map(p => (
            <div key={p.id} className="border dark:border-slate-700 rounded-lg p-4 bg-white dark:bg-slate-800 shadow-sm flex flex-col">
              <img src={p.img} className="w-full h-32 object-cover rounded mb-3" />
              <h3 className="font-bold text-sm">{p.name}</h3>
              <p className="font-bold text-[#0b2c4d] dark:text-blue-400 mt-1 mb-3">₹{p.price}</p>
              <button onClick={() => addToCart(p)} className="mt-auto bg-[#fbbd06] text-[#0b2c4d] text-xs font-bold py-2 rounded hover:bg-yellow-500 transition-colors">Add to Cart</button>
              <button onClick={() => toggleWishlist(p)} className="mt-2 text-xs text-red-500 dark:text-red-400 hover:underline">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistView;
