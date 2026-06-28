import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialProducts = [
  { id: 1, name: 'Mobile Cover', price: 100, originalPrice: 150, discount: 33, img: 'https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&q=80&w=300', category: 'Accessories', stock: 50, reviews: [{user: 'Bablu Kumar', rating: 5, comment: 'Great fit and very fast service!'}] },
  { id: 2, name: 'Screen Guard', price: 100, originalPrice: 100, discount: 0, img: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&q=80&w=300', category: 'Accessories', stock: 30, reviews: [] },
  { id: 3, name: 'Charger', price: 100, originalPrice: 200, discount: 50, img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=300', category: 'Accessories', stock: 20, reviews: [] },
  { id: 4, name: 'Earphones', price: 100, originalPrice: 150, discount: 33, img: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&q=80&w=300', category: 'Accessories', stock: 15, reviews: [] },
  { id: 5, name: 'Data Cable', price: 100, originalPrice: 120, discount: 16, img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=300', category: 'Accessories', stock: 100, reviews: [] },
];

const initialRepairServices = [
  { id: 1, name: 'Mobile Screen Replacement', img: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?auto=format&fit=crop&q=80&w=300' },
  { id: 2, name: 'Battery Replacement', img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=300' },
  { id: 3, name: 'Water Damage Repair', img: 'https://images.unsplash.com/photo-1601524909162-ae8725290836?auto=format&fit=crop&q=80&w=300' },
  { id: 4, name: 'Charging Port Repair', img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&q=80&w=300' },
  { id: 5, name: 'Speaker Repair', img: 'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?auto=format&fit=crop&q=80&w=300' },
];

const initialApplianceServices = [
  { id: 6, name: 'Fan Repair', img: 'https://images.unsplash.com/photo-1618625983796-0ab212390f77?auto=format&fit=crop&q=80&w=400' },
  { id: 7, name: 'Switch & Wiring Repair', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400' },
  { id: 8, name: 'Cooler Repair', img: 'https://images.unsplash.com/photo-1558227691-41ea78d1f631?auto=format&fit=crop&q=80&w=400' },
  { id: 9, name: 'AC Repair & Gas Filling', img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400' },
];

const mockAdmin = { id: 'admin1', name: 'Admin', email: 'admin@fixkaro.com', password: 'admin', role: 'admin', phone: '9999999999', addresses: [] };

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // In-Memory Global State
  const [state, setState] = useState({
    users: [mockAdmin],
    currentUser: null,
    products: initialProducts,
    repairServices: initialRepairServices,
    applianceServices: initialApplianceServices,
    cart: [],
    wishlist: [],
    orders: [],
    serviceRequests: []
  });

  // Actions
  const register = (data) => {
    if (state.users.find(u => u.email === data.email)) return { error: 'Email already exists' };
    const newUser = { ...data, id: Date.now().toString(), role: 'user', addresses: [] };
    setState(prev => ({ ...prev, users: [...prev.users, newUser], currentUser: newUser }));
    return { success: true };
  };

  const addUser = (data) => {
    if (!data.email || !data.name) return;
    const newUser = { ...data, id: Date.now().toString(), addresses: [] };
    setState(prev => ({ ...prev, users: [...prev.users, newUser] }));
  };

  const deleteUser = (id) => {
    setState(prev => ({ ...prev, users: prev.users.filter(u => u.id !== id) }));
  };

  const login = (email, password) => {
    const user = state.users.find(u => u.email === email && u.password === password);
    if (!user) return { error: 'Invalid email or password' };
    setState(prev => ({ ...prev, currentUser: user }));
    return { success: true, role: user.role };
  };

  const logout = () => setState(prev => ({ ...prev, currentUser: null, cart: [], wishlist: [] }));

  const addToCart = (product) => {
    setState(prev => {
      const existing = prev.cart.find(item => item.id === product.id);
      if (existing) return { ...prev, cart: prev.cart.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) };
      return { ...prev, cart: [...prev.cart, { ...product, qty: 1 }] };
    });
  };

  const updateCartQty = (id, delta) => {
    setState(prev => ({
      ...prev,
      cart: prev.cart.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    }));
  };

  const removeFromCart = (id) => setState(prev => ({ ...prev, cart: prev.cart.filter(i => i.id !== id) }));

  const toggleWishlist = (product) => {
    setState(prev => {
      const exists = prev.wishlist.find(i => i.id === product.id);
      if (exists) return { ...prev, wishlist: prev.wishlist.filter(i => i.id !== product.id) };
      return { ...prev, wishlist: [...prev.wishlist, product] };
    });
  };

  const placeOrder = (address, method, total) => {
    const order = {
      id: Math.floor(Math.random() * 100000).toString(),
      userId: state.currentUser.id,
      items: [...state.cart],
      address,
      paymentMethod: method,
      total,
      date: new Date().toLocaleDateString(),
      status: 'Processing'
    };
    setState(prev => ({ ...prev, orders: [...prev.orders, order], cart: [] }));
  };

  // User profile actions
  const updateUserProfile = (data) => setState(prev => ({ ...prev, currentUser: { ...prev.currentUser, ...data } }));
  const addAddress = (addr) => setState(prev => ({ ...prev, currentUser: { ...prev.currentUser, addresses: [...(prev.currentUser.addresses || []), addr] } }));
  const deleteAddress = (index) => setState(prev => {
    const newAddrs = [...(prev.currentUser.addresses || [])];
    newAddrs.splice(index, 1);
    return { ...prev, currentUser: { ...prev.currentUser, addresses: newAddrs } };
  });

  const bookService = (data) => {
    const newService = {
      id: Math.floor(Math.random() * 100000).toString(),
      userId: state.currentUser.id,
      status: 'Pending',
      ...data
    };
    setState(prev => ({ ...prev, serviceRequests: [...prev.serviceRequests, newService] }));
  };

  const addReview = (productId, review) => {
    setState(prev => ({
      ...prev,
      products: prev.products.map(p => p.id === productId ? { ...p, reviews: [...(p.reviews || []), review] } : p)
    }));
  };

  // Admin actions
  const updateOrderStatus = (id, status) => setState(prev => ({ ...prev, orders: prev.orders.map(o => o.id === id ? { ...o, status } : o) }));
  const updateServiceStatus = (id, status) => setState(prev => ({ ...prev, serviceRequests: prev.serviceRequests.map(s => s.id === id ? { ...s, status } : s) }));
  const updateProductStock = (id, stock) => setState(prev => ({ ...prev, products: prev.products.map(p => p.id === id ? { ...p, stock } : p) }));

  const addProduct = (data) => {
    if (!data.name || !data.price) return;
    setState(prev => ({ ...prev, products: [...prev.products, { ...data, id: Date.now(), discount: 0, originalPrice: data.price, stock: parseInt(data.stock) || 0, reviews: [] }] }));
  };
  const deleteProduct = (id) => setState(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) }));
  const updateProductDiscount = (id, discount) => setState(prev => ({
    ...prev, products: prev.products.map(p => {
      if (p.id !== id) return p;
      const newPrice = p.originalPrice - (p.originalPrice * (discount / 100));
      return { ...p, discount, price: Math.round(newPrice) };
    })
  }));

  const addCatalogService = (data) => {
    if (!data.name) return;
    const newService = { id: Date.now(), name: data.name, img: data.img || 'https://via.placeholder.com/300' };
    if (data.category === 'repair') setState(prev => ({ ...prev, repairServices: [...prev.repairServices, newService] }));
    else setState(prev => ({ ...prev, applianceServices: [...prev.applianceServices, newService] }));
  };

  const deleteCatalogService = (category, id) => {
    if (category === 'repair') setState(prev => ({ ...prev, repairServices: prev.repairServices.filter(s => s.id !== id) }));
    else setState(prev => ({ ...prev, applianceServices: prev.applianceServices.filter(s => s.id !== id) }));
  };

  const contextValue = {
    state, register, login, logout, addToCart, updateCartQty, removeFromCart, toggleWishlist,
    searchQuery, setSearchQuery, placeOrder, updateUserProfile, addAddress, deleteAddress,
    updateOrderStatus, addProduct, deleteProduct, updateProductDiscount, updateProductStock, addReview,
    bookService, updateServiceStatus, theme, toggleTheme,
    addUser, deleteUser, addCatalogService, deleteCatalogService
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};
