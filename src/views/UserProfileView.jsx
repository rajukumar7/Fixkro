import React, { useState, useContext } from 'react';
import { 
  Check, Edit, Plus, Trash2, Package, FileText, Wrench, Calendar, MapPin 
} from 'lucide-react';
import { AppContext } from '../context/AppContext';

export const UserProfileView = () => {
  const { state, updateUserProfile, addAddress, deleteAddress } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('profile');
  const user = state.currentUser;

  if (!user) return <div className="p-8 text-center">Please login to view profile.</div>;

  const handlePrintInvoice = (order) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html><head><title>Invoice #${order.id}</title><style>body{font-family:sans-serif;padding:40px;line-height:1.6}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border:1px solid #ddd;padding:12px;text-align:left}</style></head>
      <body>
        <h2>FIXKARO Invoice</h2><p>Order ID: ${order.id}<br/>Date: ${order.date}<br/>Status: ${order.status}</p>
        <hr/>
        <table><tr><th>Item</th><th>Qty</th><th>Price</th></tr>
        ${order.items.map(i => `<tr><td>${i.name}</td><td>${i.qty}</td><td>Rs. ${i.price}</td></tr>`).join('')}
        <tr><td colspan="2" style="text-align:right;font-weight:bold">Total</td><td>Rs. ${order.total}</td></tr></table>
        <p style="margin-top:40px">Thank you for shopping with us!</p>
      </body></html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const ProfileTab = () => {
    const [edit, setEdit] = useState(false);
    const [data, setData] = useState({ name: user.name, phone: user.phone });
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <h3 className="font-bold text-lg mb-4 flex justify-between dark:text-white">
          Personal Info 
          <button onClick={() => { if (edit) updateUserProfile(data); setEdit(!edit) }} className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-1">
            {edit ? <Check className="w-4 h-4" /> : <Edit className="w-4 h-4" />} {edit ? 'Save' : 'Edit'}
          </button>
        </h3>
        <div className="grid gap-4 max-w-sm">
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400">Full Name</label>
            {edit ? <input className="w-full border dark:border-slate-600 dark:bg-slate-700 p-2 rounded dark:text-white" value={data.name} onChange={e => setData({ ...data, name: e.target.value })} /> : <p className="font-medium dark:text-white">{user.name}</p>}
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400">Email Address</label>
            <p className="font-medium text-gray-600 dark:text-gray-300">{user.email} (Cannot change)</p>
          </div>
          <div>
            <label className="text-xs text-gray-500 dark:text-gray-400">Mobile Number</label>
            {edit ? <input className="w-full border dark:border-slate-600 dark:bg-slate-700 p-2 rounded dark:text-white" value={data.phone} onChange={e => setData({ ...data, phone: e.target.value })} /> : <p className="font-medium dark:text-white">{user.phone || 'Not added'}</p>}
          </div>
        </div>
      </div>
    );
  };

  const AddressTab = () => {
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({ type: 'Home', street: '', city: '', zip: '', phone: '' });
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-lg dark:text-white">My Addresses</h3>
          <button onClick={() => setShowForm(!showForm)} className="bg-[#0b2c4d] dark:bg-blue-600 text-white px-3 py-1.5 rounded text-sm flex items-center gap-1"><Plus className="w-4 h-4" /> Add New</button>
        </div>
        {showForm && (
          <div className="bg-gray-50 dark:bg-slate-700 p-4 rounded-lg mb-6 grid gap-4 grid-cols-2">
            <input placeholder="Label (e.g. Home, Office)" className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded dark:text-white" onChange={e => setForm({ ...form, type: e.target.value })} />
            <input placeholder="Phone Number" className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded dark:text-white" onChange={e => setForm({ ...form, phone: e.target.value })} />
            <input placeholder="Street Address" className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded col-span-2 dark:text-white" onChange={e => setForm({ ...form, street: e.target.value })} />
            <input placeholder="City" className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded dark:text-white" onChange={e => setForm({ ...form, city: e.target.value })} />
            <input placeholder="PIN Code" className="border dark:border-slate-600 dark:bg-slate-800 p-2 rounded dark:text-white" onChange={e => setForm({ ...form, zip: e.target.value })} />
            <button onClick={() => { addAddress(form); setShowForm(false) }} className="bg-green-600 dark:bg-green-500 text-white p-2 rounded col-span-2 font-bold">Save Address</button>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          {user.addresses?.map((addr, i) => (
            <div key={i} className="border dark:border-slate-700 p-4 rounded-lg relative bg-white dark:bg-slate-800">
              <button onClick={() => deleteAddress(i)} className="absolute top-4 right-4 text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
              <span className="bg-gray-200 dark:bg-slate-700 dark:text-gray-200 text-xs px-2 py-1 rounded font-bold">{addr.type}</span>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{addr.street}<br />{addr.city} - {addr.zip}<br />Phone: {addr.phone}</p>
            </div>
          ))}
          {(!user.addresses || user.addresses.length === 0) && !showForm && <p className="text-gray-500 dark:text-gray-400 text-sm">No addresses found.</p>}
        </div>
      </div>
    );
  };

  const OrdersTab = () => {
    const orders = state.orders.filter(o => o.userId === user.id);
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <h3 className="font-bold text-lg mb-6 dark:text-white">Order History</h3>
        {orders.length === 0 ? <p className="text-gray-500 dark:text-gray-400">No orders placed yet.</p> : (
          <div className="flex flex-col gap-4">
            {orders.slice().reverse().map(order => (
              <div key={order.id} className="border border-gray-100 dark:border-slate-700 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50 dark:bg-slate-900/50">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Package className="w-5 h-5 text-[#0b2c4d] dark:text-blue-400" />
                    <span className="font-bold dark:text-white">Order #{order.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${order.status === 'Delivered' ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400' : order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400'}`}>{order.status}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Placed on: {order.date}</p>
                  <p className="text-sm mt-2 dark:text-gray-300">{order.items.length} items • ₹{order.total} • via {order.paymentMethod.toUpperCase()}</p>
                </div>
                <button onClick={() => handlePrintInvoice(order)} className="flex items-center gap-2 border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white px-3 py-1.5 rounded text-sm hover:bg-gray-100 dark:hover:bg-slate-700"><FileText className="w-4 h-4" /> Download Invoice</button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const ServicesTab = () => {
    const services = state.serviceRequests.filter(s => s.userId === user.id);
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border dark:border-slate-700">
        <h3 className="font-bold text-lg mb-6 dark:text-white">My Booked Services</h3>
        {services.length === 0 ? <p className="text-gray-500 dark:text-gray-400">No services booked yet.</p> : (
          <div className="flex flex-col gap-4">
            {services.slice().reverse().map(srv => (
              <div key={srv.id} className="border border-gray-100 dark:border-slate-700 p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-50 dark:bg-slate-900/50">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Wrench className="w-5 h-5 text-[#0b2c4d] dark:text-blue-400" />
                    <span className="font-bold dark:text-white">Booking #{srv.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${srv.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400' : srv.status === 'Approved' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400' : srv.status === 'Cancelled' ? 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400'}`}>{srv.status}</span>
                  </div>
                  <p className="text-sm font-medium mt-1 dark:text-white">{srv.type} - {srv.device}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Issue: {srv.issue}</p>
                  <div className="flex items-center gap-4 mt-2 text-gray-600 dark:text-gray-400">
                    <span className="text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> {srv.date}</span>
                    <span className="text-xs flex items-center gap-1"><MapPin className="w-3 h-3" /> {srv.address?.type || 'Address'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6 min-h-[70vh] flex flex-col md:flex-row gap-8 text-gray-900 dark:text-white">
      <div className="w-full md:w-64 shrink-0">
        <div className="bg-[#0b2c4d] dark:bg-slate-800 text-white p-6 rounded-xl mb-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold mb-4">{user.name[0]}</div>
          <h2 className="font-bold text-xl">{user.name}</h2>
          <p className="text-sm opacity-80">{user.email}</p>
        </div>
        <div className="flex flex-col gap-2">
          {['profile', 'addresses', 'orders', 'services'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`text-left px-4 py-3 rounded-lg font-medium capitalize transition ${activeTab === tab ? 'bg-[#fbbd06] text-[#0b2c4d]' : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'}`}>
              My {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1">
        {activeTab === 'profile' && <ProfileTab />}
        {activeTab === 'addresses' && <AddressTab />}
        {activeTab === 'orders' && <OrdersTab />}
        {activeTab === 'services' && <ServicesTab />}
      </div>
    </div>
  );
};

export default UserProfileView;
