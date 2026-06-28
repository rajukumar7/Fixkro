import React, { useState, useContext } from 'react';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import SectionHeader from '../components/common/SectionHeader';
import AnimatedSection from '../components/common/AnimatedSection';

export const Products = () => {
  const { state, addToCart, toggleWishlist, searchQuery, updateCartQty, addReview } = useContext(AppContext);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  
  const filteredProducts = state.products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!state.currentUser) return alert('Please login to review');
    const newReview = { user: state.currentUser.name, rating: reviewRating, comment: reviewText };
    addReview(selectedProduct.id, newReview);
    setReviewText('');
    setSelectedProduct({ ...selectedProduct, reviews: [...(selectedProduct.reviews || []), newReview] });
  };

  return (
    <AnimatedSection id="accessories-section" className="py-10 px-6 md:px-12 max-w-7xl mx-auto relative">
      <SectionHeader title="Popular Mobile Accessories" actionText="View All Accessories" />
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredProducts.map((p, idx) => {
            const cartItem = state.cart.find(i => i.id === p.id);
            return (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition border border-gray-100 dark:border-slate-700 relative group flex flex-col">
                {p.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded z-10">
                    {p.discount}% OFF
                  </span>
                )}
                <button 
                  onClick={() => toggleWishlist(p)}
                  className="absolute top-2 right-2 p-1.5 bg-white dark:bg-slate-700 rounded-full shadow z-10 opacity-0 group-hover:opacity-100 transition"
                >
                  <Heart className={`w-4 h-4 ${state.wishlist.find(w => w.id === p.id) ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-gray-300'}`} />
                </button>
                
                <div className="h-40 bg-gray-50 dark:bg-slate-700 p-2 relative cursor-pointer" onClick={() => setSelectedProduct(p)}>
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover rounded-lg" />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="text-sm font-medium text-gray-800 dark:text-gray-100 line-clamp-1 cursor-pointer hover:text-[#fbbd06]" onClick={() => setSelectedProduct(p)}>{p.name}</h3>
                  <div className="flex items-center gap-1 mt-1 cursor-pointer" onClick={() => setSelectedProduct(p)}>
                    <Star className="w-3 h-3 fill-[#fbbd06] text-[#fbbd06]" />
                    <span className="text-xs text-gray-500 dark:text-gray-400 hover:underline">{(p.reviews?.length || 0)} Reviews</span>
                  </div>
                  <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-gray-900 dark:text-white text-sm md:text-base">₹{p.price}</span>
                      {p.originalPrice > p.price && (
                        <span className="text-xs text-gray-400 dark:text-gray-500 line-through ml-1">₹{p.originalPrice}</span>
                      )}
                    </div>
                    {cartItem ? (
                      <div className="flex items-center gap-1 sm:gap-2 bg-gray-50 dark:bg-slate-700 border border-[#fbbd06] rounded-md px-1 py-0.5 whitespace-nowrap">
                        <button onClick={() => updateCartQty(p.id, -1)} className="px-1 sm:px-2 text-gray-600 dark:text-gray-300 font-bold hover:text-black dark:hover:text-white">-</button>
                        <span className="text-xs font-bold w-3 sm:w-4 text-center dark:text-white">{cartItem.qty}</span>
                        <button onClick={() => updateCartQty(p.id, 1)} className="px-1 sm:px-2 text-gray-600 dark:text-gray-300 font-bold hover:text-black dark:hover:text-white" disabled={cartItem.qty >= (p.stock || 0)}>+</button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(p)}
                        disabled={(p.stock || 0) <= 0}
                        className={`border px-2 py-1 rounded-md text-xs flex items-center gap-1 transition whitespace-nowrap ${p.stock > 0 ? 'border-[#fbbd06] text-gray-700 dark:text-gray-200 hover:bg-[#fbbd06] dark:hover:bg-[#fbbd06] hover:text-white' : 'border-gray-200 dark:border-slate-700 text-gray-400 bg-gray-50 dark:bg-slate-900 cursor-not-allowed'}`}
                      >
                        {p.stock > 0 ? <>Add <ShoppingCart className="w-3 h-3 hidden sm:block" /></> : 'Out of Stock'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Reviews Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative text-gray-900 dark:text-white">
            <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white font-bold text-xl">&times;</button>
            <div className="flex flex-col md:flex-row gap-6 mb-8 border-b dark:border-slate-700 pb-6">
              <img src={selectedProduct.img} className="w-full md:w-40 h-40 object-cover rounded-xl bg-gray-50 dark:bg-slate-700" />
              <div>
                <h2 className="text-xl md:text-2xl font-bold">{selectedProduct.name}</h2>
                <p className="text-xl font-bold text-[#0b2c4d] dark:text-blue-400 mt-2">₹{selectedProduct.price}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Stock: {selectedProduct.stock > 0 ? <span className="text-green-600 dark:text-green-400 font-bold">{selectedProduct.stock} Available</span> : <span className="text-red-500">Out of stock</span>}</p>
              </div>
            </div>
            
            <h3 className="font-bold text-lg mb-4">Customer Reviews</h3>
            <div className="space-y-4 mb-8">
              {(!selectedProduct.reviews || selectedProduct.reviews.length === 0) ? (
                <p className="text-gray-500 dark:text-gray-400 text-sm">No reviews yet. Be the first to review!</p>
              ) : (
                selectedProduct.reviews.map((r, i) => (
                  <div key={i} className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-sm">{r.user}</span>
                      <div className="flex">
                        {[...Array(5)].map((_, idx) => <Star key={idx} className={`w-3 h-3 ${idx < r.rating ? 'fill-[#fbbd06] text-[#fbbd06]' : 'text-gray-300 dark:text-gray-500'}`} />)}
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-xl border dark:border-slate-600">
              <h4 className="font-bold mb-3">Write a Review</h4>
              <form onSubmit={handleAddReview} className="flex flex-col gap-3">
                <select value={reviewRating} onChange={e => setReviewRating(Number(e.target.value))} className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded text-sm max-w-[150px]">
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Good</option>
                  <option value="3">3 Stars - Average</option>
                  <option value="2">2 Stars - Poor</option>
                  <option value="1">1 Star - Terrible</option>
                </select>
                <textarea required placeholder="Your review..." value={reviewText} onChange={e => setReviewText(e.target.value)} className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded text-sm w-full" rows="3"></textarea>
                <button type="submit" className="bg-[#0b2c4d] dark:bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold w-max hover:bg-[#112133] dark:hover:bg-blue-700">Submit Review</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </AnimatedSection>
  );
};

export default Products;
