import React, { useState } from 'react';
import {
  User,
  Package,
  MapPin,
  FileText,
  Truck,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';

interface CustomerAccountPageProps {
  setActivePage: (page: string, meta?: any) => void;
  onViewInvoice: (orderId: string) => void;
}

export const CustomerAccountPage: React.FC<CustomerAccountPageProps> = ({
  setActivePage,
  onViewInvoice,
}) => {
  const { user, isAuthenticated, login, logout, addresses, addAddress, removeAddress, setDefaultAddress } =
    useAuth();
  const { orders } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'profile'>('orders');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });

  const [newAddrForm, setNewAddrForm] = useState({
    name: '',
    street: '',
    landmark: '',
    city: 'Darbhanga',
    state: 'Bihar',
    pincode: '847304',
    phone: '',
  });
  const [showAddAddr, setShowAddAddr] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(
      authForm.email || `${authForm.phone}@ysgorides-rider.in`,
      authForm.password || 'password123',
      authForm.name || 'YS GoRides Rider'
    );
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({
      name: newAddrForm.name || 'Primary Residence',
      street: newAddrForm.street,
      landmark: newAddrForm.landmark,
      city: newAddrForm.city,
      state: newAddrForm.state,
      pincode: newAddrForm.pincode,
      phone: newAddrForm.phone || user?.phone || '7013901595',
      isDefault: addresses.length === 0,
    });
    setShowAddAddr(false);
    setNewAddrForm({
      name: '',
      street: '',
      landmark: '',
      city: 'Darbhanga',
      state: 'Bihar',
      pincode: '847304',
      phone: '',
    });
  };

  // If not logged in, show Auth form
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-500 mx-auto">
            <User className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white">
            {authMode === 'login' ? 'Customer Account Login' : 'Create Rider Account'}
          </h1>
          <p className="text-xs text-slate-400">
            Access your orders, tracked deliveries, and saved Kamtaul dispatch preferences.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
          <div className="flex border-b border-slate-800 pb-3 mb-4 gap-4">
            <button
              onClick={() => setAuthMode('login')}
              className={`text-xs font-bold pb-1 transition-colors ${
                authMode === 'login'
                  ? 'text-red-400 border-b-2 border-red-500'
                  : 'text-slate-400'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`text-xs font-bold pb-1 transition-colors ${
                authMode === 'register'
                  ? 'text-red-400 border-b-2 border-red-500'
                  : 'text-slate-400'
              }`}
            >
              Register New Account
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-3">
            {authMode === 'register' && (
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  placeholder="e.g. Rameshwar Kumar"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>
            )}

            <div>
              <label className="text-[11px] text-slate-400 block mb-1">
                Mobile Number or Email
              </label>
              <input
                type="text"
                required
                value={authForm.phone || authForm.email}
                onChange={(e) =>
                  setAuthForm({
                    ...authForm,
                    phone: e.target.value,
                    email: e.target.value,
                  })
                }
                placeholder="7013901595 or rider@example.com"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-[11px] text-slate-400 block mb-1">Password</label>
              <input
                type="password"
                required
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs shadow transition-all mt-2"
            >
              {authMode === 'login' ? 'Sign In to Account' : 'Create My Account'}
            </button>
          </form>

          {/* Quick Demo Login Preset */}
          <div className="mt-4 pt-4 border-t border-slate-800 text-center">
            <button
              onClick={() => login('customer@ysgorides.com', 'password123', 'Rajesh Sharma')}
              className="text-[11px] text-red-400 hover:underline font-semibold"
            >
              ⚡ Quick Demo Rider Login (One-Click)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Account Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white font-black text-xl shadow-lg">
            {user?.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">{user?.name}</h1>
              {user?.role === 'admin' && (
                <span className="px-2 py-0.5 rounded bg-red-600 text-[10px] font-bold text-white">
                  Admin
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              {user?.email} • +91 {user?.phone}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user?.role === 'admin' && (
            <button
              onClick={() => setActivePage('admin')}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow transition-colors"
            >
              Open Admin Dashboard
            </button>
          )}
          <button
            onClick={logout}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 hover:text-white border border-slate-700 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 gap-4">
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-red-500 text-red-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>My Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'addresses'
              ? 'border-red-500 text-red-400'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Saved Addresses ({addresses.length})</span>
        </button>
      </div>

      {/* TAB 1: Orders List */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length > 0 ? (
            orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 shadow-lg"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-800 gap-3">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-mono">
                      Order Placed on {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                    </span>
                    <h3 className="text-base font-black text-white font-mono">
                      {ord.orderNumber}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        ord.status === 'Delivered'
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                          : ord.status === 'Shipped'
                          ? 'bg-sky-950 text-sky-400 border border-sky-500/40'
                          : 'bg-amber-950 text-amber-400 border border-amber-500/40'
                      }`}
                    >
                      {ord.status}
                    </span>

                    <button
                      onClick={() => onViewInvoice(ord.id)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                      title="View Tax Invoice"
                    >
                      <FileText className="w-4 h-4 text-red-400" />
                    </button>

                    <button
                      onClick={() =>
                        setActivePage('track-order', { orderNumber: ord.orderNumber })
                      }
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow transition-colors flex items-center gap-1.5"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track</span>
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-800/60">
                  {ord.items.map((item, i) => (
                    <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 p-1 shrink-0 flex items-center justify-center">
                          <img
                            src={item.image}
                            alt={item.productName}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-white">{item.productName}</p>
                          <p className="text-[11px] text-slate-400 font-mono">
                            {item.variantSize} × {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-white font-bold">₹{item.subtotal}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                  <span className="text-slate-400">
                    Payment: {ord.paymentMethod} ({ord.paymentStatus})
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-slate-400">Total:</span>
                    <span className="text-base font-black text-white font-['Outfit']">
                      ₹{ord.totalAmount}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-3xl text-slate-400 text-xs">
              No orders placed yet.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Delivery Addresses</h3>
            <button
              onClick={() => setShowAddAddr(!showAddAddr)}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Address</span>
            </button>
          </div>

          {/* Add address form */}
          {showAddAddr && (
            <form
              onSubmit={handleCreateAddress}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4 animate-in fade-in"
            >
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                New Address Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={newAddrForm.name}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, name: e.target.value })}
                  placeholder="Address Label (e.g. Home / Workshop)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="tel"
                  required
                  value={newAddrForm.phone}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, phone: e.target.value })}
                  placeholder="Contact Mobile Number"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  value={newAddrForm.street}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, street: e.target.value })}
                  placeholder="Street / House Number / Road"
                  className="sm:col-span-2 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  value={newAddrForm.landmark}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, landmark: e.target.value })}
                  placeholder="Landmark (Optional)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={newAddrForm.pincode}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, pincode: e.target.value })}
                  placeholder="6-digit Pincode (e.g. 847304)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
                />
                <input
                  type="text"
                  required
                  value={newAddrForm.city}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, city: e.target.value })}
                  placeholder="City (e.g. Darbhanga)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
                <input
                  type="text"
                  required
                  value={newAddrForm.state}
                  onChange={(e) => setNewAddrForm({ ...newAddrForm, state: e.target.value })}
                  placeholder="State (e.g. Bihar)"
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAddr(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 text-white font-bold text-xs shadow"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          {/* List of saved addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{addr.name}</span>
                  {addr.isDefault && (
                    <span className="text-[10px] bg-red-950 text-red-400 border border-red-500/30 px-2 py-0.5 rounded font-bold">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300">{addr.street}</p>
                {addr.landmark && (
                  <p className="text-xs text-slate-400">Landmark: {addr.landmark}</p>
                )}
                <p className="text-xs text-slate-300">
                  {addr.city}, {addr.state} - <strong className="font-mono text-white">{addr.pincode}</strong>
                </p>
                <p className="text-[11px] text-slate-400">Phone: {addr.phone}</p>

                <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-xs">
                  {!addr.isDefault && (
                    <button
                      onClick={() => setDefaultAddress(addr.id)}
                      className="text-red-400 hover:underline text-[11px] font-semibold"
                    >
                      Set as Default
                    </button>
                  )}
                  {addresses.length > 1 && (
                    <button
                      onClick={() => removeAddress(addr.id)}
                      className="text-slate-500 hover:text-red-400 ml-auto"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
