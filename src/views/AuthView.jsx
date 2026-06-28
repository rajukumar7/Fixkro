import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const AuthView = ({ setView, mode }) => {
  const { register, login } = useContext(AppContext);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'register') {
      const res = register(formData);
      if (res.error) setError(res.error);
      else setView('profile');
    } else {
      const res = login(formData.email, formData.password);
      if (res.error) setError(res.error);
      else setView(res.role === 'admin' ? 'admin' : 'home');
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50 dark:bg-slate-900 py-12 px-4 text-gray-900 dark:text-white">
      <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-[#0b2c4d] dark:text-blue-400 mb-6">
          {mode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h2>
        {error && <div className="bg-red-50 text-red-500 p-3 rounded-md text-sm mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === 'register' && (
            <>
              <input required type="text" placeholder="Full Name" className="border dark:border-slate-700 dark:bg-slate-900 dark:text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#fbbd06]" 
                onChange={e => setFormData({...formData, name: e.target.value})} />
              <input required type="tel" placeholder="Mobile Number" className="border dark:border-slate-700 dark:bg-slate-900 dark:text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#fbbd06]"
                onChange={e => setFormData({...formData, phone: e.target.value})} />
            </>
          )}
          <input required type="email" placeholder="Email Address" className="border dark:border-slate-700 dark:bg-slate-900 dark:text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#fbbd06]"
            onChange={e => setFormData({...formData, email: e.target.value})} />
          <input required type="password" placeholder="Password" className="border dark:border-slate-700 dark:bg-slate-900 dark:text-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#fbbd06]"
            onChange={e => setFormData({...formData, password: e.target.value})} />
          
          <button type="submit" className="bg-[#0b2c4d] dark:bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-[#112133] dark:hover:bg-blue-700 transition mt-2">
            {mode === 'login' ? 'Log In' : 'Sign Up'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <span className="text-[#fbbd06] font-bold cursor-pointer hover:underline" onClick={() => setView(mode === 'login' ? 'register' : 'login')}>
            {mode === 'login' ? 'Register here' : 'Login here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthView;
