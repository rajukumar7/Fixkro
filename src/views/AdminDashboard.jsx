import React, { useState, useContext } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const AdminDashboard = () => {
  const { 
    state, updateOrderStatus, addProduct, deleteProduct, 
    updateProductDiscount, updateProductStock, updateServiceStatus,
    addUser, deleteUser, addCatalogService, deleteCatalogService 
  } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('orders');

  const OrdersTab = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700 overflow-x-auto">
      <h3 className="font-bold text-lg mb-6 dark:text-white">Manage Orders</h3>
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="py-3 px-4">Order ID</th>
            <th className="py-3 px-4">Customer ID</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4">Total</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {state.orders.map(order => (
            <tr key={order.id} className="border-b dark:border-slate-700">
              <td className="py-3 px-4 dark:text-white">#{order.id}</td>
              <td className="py-3 px-4 dark:text-gray-300">{order.userId}</td>
              <td className="py-3 px-4 dark:text-gray-300">{order.date}</td>
              <td className="py-3 px-4 font-bold dark:text-white">₹{order.total}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs ${order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400'}`}>{order.status}</span>
              </td>
              <td className="py-3 px-4">
                <select 
                  value={order.status} 
                  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                  className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded px-2 py-1 text-xs"
                >
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </td>
            </tr>
          ))}
          {state.orders.length === 0 && (
            <tr><td colSpan="6" className="py-4 text-center text-gray-500 dark:text-gray-400">No orders found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const ProductsTab = () => {
    const [form, setForm] = useState({ name: '', price: '', img: '', stock: '' });
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <h3 className="font-bold text-lg mb-4 dark:text-white">Add New Product</h3>
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input placeholder="Product Name" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:flex-1" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input type="number" placeholder="Price (₹)" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:w-24" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
          <input type="number" placeholder="Stock" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:w-24" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
          <input placeholder="Image URL" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:flex-1" value={form.img} onChange={e => setForm({ ...form, img: e.target.value })} />
          <button onClick={() => { addProduct(form); setForm({ name: '', price: '', img: '', stock: '' }); }} className="bg-[#0b2c4d] dark:bg-blue-600 text-white px-4 py-3 md:py-0 rounded font-bold flex items-center justify-center gap-1 w-full md:w-auto"><Plus className="w-4 h-4" /> Add</button>
        </div>
        <h3 className="font-bold text-lg mb-4 dark:text-white">Product Catalog & Inventory</h3>
        <div className="grid gap-3">
          {state.products.map(p => (
            <div key={p.id} className="flex items-center justify-between p-3 border dark:border-slate-700 rounded-lg bg-gray-50 dark:bg-slate-900/50 flex-wrap gap-4">
              <div className="flex items-center gap-4 min-w-[200px]">
                <img src={p.img} className="w-10 h-10 rounded object-cover bg-gray-200 dark:bg-slate-700" />
                <div><p className="font-bold text-sm dark:text-white">{p.name}</p><p className="text-xs text-gray-500 dark:text-gray-400">₹{p.price}</p></div>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Stock Qty:</span>
                  <input type="number" min="0" value={p.stock} onChange={(e) => updateProductStock(p.id, parseInt(e.target.value) || 0)} className="w-16 border dark:border-slate-600 dark:bg-slate-800 dark:text-white rounded px-2 py-1 text-sm" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Discount %:</span>
                  <input type="number" min="0" max="99" value={p.discount} onChange={(e) => updateProductDiscount(p.id, parseInt(e.target.value) || 0)} className="w-16 border dark:border-slate-600 dark:bg-slate-800 dark:text-white rounded px-2 py-1 text-sm" />
                </div>
                <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-2 rounded-full"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const ServicesTab = () => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700 overflow-x-auto">
      <h3 className="font-bold text-lg mb-6 dark:text-white">Manage Service Requests</h3>
      <table className="w-full text-sm text-left whitespace-nowrap md:whitespace-normal">
        <thead className="bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-300">
          <tr>
            <th className="py-3 px-4">Booking ID</th>
            <th className="py-3 px-4">Customer Info</th>
            <th className="py-3 px-4">Service Details</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4">Action</th>
          </tr>
        </thead>
        <tbody>
          {state.serviceRequests.map(srv => {
            const user = state.users.find(u => u.id === srv.userId);
            return (
              <tr key={srv.id} className="border-b dark:border-slate-700">
                <td className="py-3 px-4 font-medium dark:text-white">#{srv.id}</td>
                <td className="py-3 px-4">
                  <p className="font-bold dark:text-white">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user?.phone}</p>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-[#0b2c4d] dark:text-blue-400">{srv.type}</p>
                  <p className="text-xs truncate max-w-[150px] dark:text-gray-300">{srv.device} - {srv.issue}</p>
                </td>
                <td className="py-3 px-4 dark:text-gray-300">{srv.date}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${srv.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400' : srv.status === 'Approved' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400' : srv.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400'}`}>{srv.status}</span>
                </td>
                <td className="py-3 px-4">
                  <select 
                    value={srv.status} 
                    onChange={(e) => updateServiceStatus(srv.id, e.target.value)}
                    className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white rounded px-2 py-1 text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            );
          })}
          {state.serviceRequests.length === 0 && (
            <tr><td colSpan="6" className="py-4 text-center text-gray-500 dark:text-gray-400">No service requests found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );

  const CatalogTab = () => {
    const [form, setForm] = useState({ name: '', img: '', category: 'repair' });
    
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <h3 className="font-bold text-lg mb-4 dark:text-white">Add New Service to Catalog</h3>
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <select className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:w-48" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            <option value="repair">Mobile Repair</option>
            <option value="appliance">Appliance Repair</option>
          </select>
          <input placeholder="Service Name" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:flex-1" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Image URL" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-full md:flex-1" value={form.img} onChange={e => setForm({ ...form, img: e.target.value })} />
          <button onClick={() => { addCatalogService(form); setForm({ name: '', img: '', category: 'repair' }); }} className="bg-[#0b2c4d] dark:bg-blue-600 text-white px-4 py-3 md:py-0 rounded font-bold flex items-center justify-center gap-1 w-full md:w-auto"><Plus className="w-4 h-4" /> Add</button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-md mb-3 text-gray-700 dark:text-gray-300 border-b dark:border-slate-700 pb-2">Mobile Repair Catalog</h4>
            <div className="flex flex-col gap-2">
              {state.repairServices.map(s => (
                <div key={s.id} className="flex items-center justify-between p-2 border dark:border-slate-700 rounded bg-gray-50 dark:bg-slate-900/50">
                  <div className="flex items-center gap-3"><img src={s.img} className="w-8 h-8 rounded object-cover bg-gray-200 dark:bg-slate-700" /><span className="text-sm font-medium dark:text-white">{s.name}</span></div>
                  <button onClick={() => deleteCatalogService('repair', s.id)} className="text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-md mb-3 text-gray-700 dark:text-gray-300 border-b dark:border-slate-700 pb-2">Appliance Catalog</h4>
            <div className="flex flex-col gap-2">
              {state.applianceServices.map(s => (
                <div key={s.id} className="flex items-center justify-between p-2 border dark:border-slate-700 rounded bg-gray-50 dark:bg-slate-900/50">
                  <div className="flex items-center gap-3"><img src={s.img} className="w-8 h-8 rounded object-cover bg-gray-200 dark:bg-slate-700" /><span className="text-sm font-medium dark:text-white">{s.name}</span></div>
                  <button onClick={() => deleteCatalogService('appliance', s.id)} className="text-red-500 p-1 hover:bg-red-50 dark:hover:bg-red-950/20 rounded"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const UsersTab = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'user' });

    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700 overflow-x-auto">
        <h3 className="font-bold text-lg mb-4 dark:text-white">Add New User</h3>
        <div className="flex flex-wrap gap-3 mb-8 bg-gray-50 dark:bg-slate-900/30 p-4 rounded-lg border dark:border-slate-700">
          <input placeholder="Name" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded flex-1 min-w-[150px] text-sm" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" type="email" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded flex-1 min-w-[150px] text-sm" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-32 text-sm" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Password" type="password" className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded w-32 text-sm" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          <select className="border dark:border-slate-600 dark:bg-slate-700 dark:text-white p-2 rounded text-sm" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={() => { addUser(form); setForm({ name: '', email: '', phone: '', password: '', role: 'user' }); }} className="bg-[#0b2c4d] dark:bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold flex items-center gap-1"><Plus className="w-4 h-4" /> Add</button>
        </div>

        <h3 className="font-bold text-lg mb-4 dark:text-white">Registered Users</h3>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 dark:bg-slate-700 text-gray-600 dark:text-gray-300 border-b dark:border-slate-700">
            <tr>
              <th className="py-2 px-2">Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {state.users.map((u, i) => (
              <tr key={u.id || i} className="border-b dark:border-slate-700">
                <td className="py-3 px-2 font-medium dark:text-white">{u.name}</td>
                <td className="dark:text-gray-300">{u.email}</td>
                <td className="dark:text-gray-300">{u.phone || '-'}</td>
                <td><span className={`text-xs px-2 py-1 rounded font-bold ${u.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400' : 'bg-gray-100 dark:bg-slate-700 dark:text-gray-300'}`}>{u.role.toUpperCase()}</span></td>
                <td>
                  <button 
                    onClick={() => deleteUser(u.id)} 
                    disabled={u.id === state.currentUser?.id}
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded disabled:opacity-30 disabled:hover:bg-transparent"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-6 min-h-[70vh] text-gray-900 dark:text-white">
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 border-b dark:border-slate-700 pb-4 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-[#0b2c4d] dark:text-blue-400">Admin Control Panel</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage store settings, orders, users, and catalog</p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-56 flex md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0">
          {['orders', 'products', 'services', 'catalog', 'users'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`text-left px-4 py-3 rounded-lg font-medium capitalize shrink-0 transition ${activeTab === tab ? 'bg-[#0b2c4d] dark:bg-blue-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'}`}>
              Manage {tab}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-x-hidden">
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'services' && <ServicesTab />}
          {activeTab === 'catalog' && <CatalogTab />}
          {activeTab === 'users' && <UsersTab />}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
