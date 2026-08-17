import React, { useState } from 'react';
import {
  Package,
  ShoppingBag,
  Ticket,
  Sliders,
  Star,
  Plus,
  Edit2,
  Trash2,
  Copy,
  CheckCircle2,
  Clock,
  Truck,
  Eye,
  FileText,
  Save,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Product, Order, Coupon, OrderStatus } from '../types';

interface AdminDashboardPageProps {
  onViewInvoice: (orderId: string) => void;
  onOpenProduct: (slug: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onViewInvoice,
  onOpenProduct,
}) => {
  const {
    products,
    categories,
    orders,
    coupons,
    reviews,
    settings,
    updateProduct,
    deleteProduct,
    duplicateProduct,
    updateVariantStock,
    updateOrderStatus,
    updateSettings,
    addCoupon,
    deleteCoupon,
    moderateReview,
    showToast,
  } = useStore();

  const { isAdmin } = useAuth();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'products' | 'orders' | 'coupons' | 'reviews' | 'settings'
  >('overview');

  // Stock editor state
  const [editingStock, setEditingStock] = useState<{
    productId: string;
    variantId: string;
    stock: number;
  } | null>(null);

  // Order status update modal state
  const [selectedOrderForStatus, setSelectedOrderForStatus] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<OrderStatus>('Processing');
  const [statusTracking, setStatusTracking] = useState('');
  const [statusCourier, setStatusCourier] = useState('Delhivery Express');
  const [statusNotes, setStatusNotes] = useState('');

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(settings);

  // Coupon form state
  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discountType: 'percentage' as 'percentage' | 'flat',
    discountValue: 10,
    minOrderValue: 400,
    maxDiscount: 100,
    description: '',
  });

  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalUnitsSold = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.items.reduce((iSum, i) => iSum + i.quantity, 0), 0);

  const pendingOrders = orders.filter(
    (o) => o.status === 'Pending' || o.status === 'Confirmed' || o.status === 'Processing'
  );

  const handleStockSave = (productId: string, variantId: string, stock: number) => {
    updateVariantStock(productId, variantId, stock);
    setEditingStock(null);
  };

  const handleUpdateOrderStatusSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrderForStatus) return;

    updateOrderStatus(
      selectedOrderForStatus.id,
      newStatus,
      statusTracking || undefined,
      statusCourier || undefined,
      statusNotes || undefined
    );
    setSelectedOrderForStatus(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoupon.code) return;

    const couponObj: Coupon = {
      id: `cpn-${Date.now()}`,
      code: newCoupon.code.toUpperCase().trim(),
      discountType: newCoupon.discountType,
      discountValue: Number(newCoupon.discountValue),
      minOrderValue: Number(newCoupon.minOrderValue),
      maxDiscount: newCoupon.maxDiscount ? Number(newCoupon.maxDiscount) : undefined,
      active: true,
      description: newCoupon.description || `${newCoupon.discountValue}% OFF`,
      expiryDate: '2026-12-31',
      usageCount: 0,
    };

    addCoupon(couponObj);
    setNewCoupon({
      code: '',
      discountType: 'percentage',
      discountValue: 10,
      minOrderValue: 400,
      maxDiscount: 100,
      description: '',
    });
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8 text-left">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
              Kamtaul Central Depot Admin Console
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            YS GoRides Operations & Store Manager
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-slate-900 border border-slate-700 text-xs text-slate-300 font-mono">
            Depot: Kamtaul, Darbhanga (Bihar)
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-800 gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'overview'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Dashboard Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'products'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Lubricant Catalog & Stock ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Orders & Dispatch Tracking ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'coupons'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Ticket className="w-4 h-4" />
          <span>Discount Promo Codes</span>
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'reviews'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Star className="w-4 h-4" />
          <span>Rider Reviews ({reviews.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'settings'
              ? 'bg-red-600 text-white shadow-lg shadow-red-950'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Store Settings & GST</span>
        </button>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 block mb-1">Total Sales Revenue</span>
              <p className="text-2xl font-black text-emerald-400 font-['Outfit']">
                ₹{totalRevenue.toLocaleString('en-IN')}
              </p>
              <span className="text-[11px] text-slate-500">Across {orders.length} logged orders</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 block mb-1">Pending Dispatches</span>
              <p className="text-2xl font-black text-amber-400 font-['Outfit']">
                {pendingOrders.length}
              </p>
              <span className="text-[11px] text-slate-500">Orders awaiting transit packaging</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 block mb-1">Total Bottles Dispatched</span>
              <p className="text-2xl font-black text-white font-['Outfit']">
                {totalUnitsSold} Units
              </p>
              <span className="text-[11px] text-slate-500">900ml & 1L Packs combined</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
              <span className="text-xs text-slate-400 block mb-1">Active Catalog SKUs</span>
              <p className="text-2xl font-black text-red-500 font-['Outfit']">
                {products.length} Products
              </p>
              <span className="text-[11px] text-slate-500">4T 20W40 & Specialist oils</span>
            </div>
          </div>

          {/* Recent Orders Overview */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-white">Recent Customer Orders</h3>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-red-400 hover:text-red-300"
              >
                View All Dispatches →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800">
                    <th className="pb-3 font-semibold">Order ID</th>
                    <th className="pb-3 font-semibold">Customer</th>
                    <th className="pb-3 font-semibold">Destination</th>
                    <th className="pb-3 font-semibold">Amount</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="text-slate-300">
                      <td className="py-3 font-mono font-bold text-white">{order.orderNumber}</td>
                      <td className="py-3">{order.customer.name}</td>
                      <td className="py-3">{order.shippingAddress.city}</td>
                      <td className="py-3 font-mono font-bold text-white">₹{order.totalAmount}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            order.status === 'Delivered'
                              ? 'bg-emerald-950 text-emerald-400'
                              : order.status === 'Shipped'
                              ? 'bg-sky-950 text-sky-400'
                              : 'bg-amber-950 text-amber-400'
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => onViewInvoice(order.id)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold"
                        >
                          Invoice
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. PRODUCTS & STOCK TAB */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white">Engine Oil Catalog & Inventory Levels</h3>
            <span className="text-xs text-slate-400 font-mono">
              Live Stock Synchronized with Kamtaul Depot
            </span>
          </div>

          <div className="space-y-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-slate-950 border border-slate-800 p-2 shrink-0 flex items-center justify-center">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{p.name}</h4>
                    <p className="text-xs text-slate-400">
                      Grade: <span className="font-mono text-slate-200">{p.viscosityGrade}</span> • {p.jasoStandard} • {p.category}
                    </p>
                    <div className="flex gap-2 pt-1">
                      {p.variants.map((v) => (
                        <span
                          key={v.id}
                          className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                            v.stock > 10
                              ? 'bg-emerald-950 text-emerald-400'
                              : v.stock > 0
                              ? 'bg-amber-950 text-amber-400'
                              : 'bg-red-950 text-red-400'
                          }`}
                        >
                          {v.size}: {v.stock} in stock (₹{v.price})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-end md:self-center">
                  {p.variants.map((v) => (
                    <div key={v.id} className="flex items-center gap-1 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
                      <span className="text-slate-400 font-mono">{v.size}:</span>
                      <input
                        type="number"
                        min={0}
                        defaultValue={v.stock}
                        onBlur={(e) =>
                          handleStockSave(p.id, v.id, parseInt(e.target.value) || 0)
                        }
                        className="w-14 bg-slate-900 border border-slate-700 rounded px-1.5 py-0.5 text-white font-mono text-center text-xs"
                      />
                    </div>
                  ))}

                  <button
                    onClick={() => duplicateProduct(p.id)}
                    title="Duplicate product"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    <Copy className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onOpenProduct(p.slug)}
                    title="View product page"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ORDERS & DISPATCH TRACKING TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-white">Customer Orders & AWB Dispatch Management</h3>
            <span className="text-xs text-slate-400 font-mono">
              Total {orders.length} Logged Orders
            </span>
          </div>

          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-white text-base">
                        {order.orderNumber}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-emerald-950 text-emerald-400'
                            : order.status === 'Shipped'
                            ? 'bg-sky-950 text-sky-400'
                            : 'bg-amber-950 text-amber-400'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Date: {new Date(order.createdAt).toLocaleString('en-IN')} • Customer: {order.customer.name} (+91 {order.customer.phone})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedOrderForStatus(order);
                        setNewStatus(order.status);
                        setStatusTracking(order.trackingNumber || '');
                        setStatusCourier(order.courierPartner || 'Delhivery Express');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md transition-colors"
                    >
                      Update Status / AWB
                    </button>

                    <button
                      onClick={() => onViewInvoice(order.id)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700"
                    >
                      Tax Invoice
                    </button>
                  </div>
                </div>

                {/* Logistics details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Destination</span>
                    <span className="text-white font-semibold">
                      {order.shippingAddress.city}, {order.shippingAddress.state} ({order.shippingAddress.pincode})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Courier Partner</span>
                    <span className="text-white font-semibold">{order.courierPartner}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Tracking AWB</span>
                    <span className="text-red-400 font-mono font-bold">
                      {order.trackingNumber || 'Not Generated'}
                    </span>
                  </div>
                </div>

                {/* Items */}
                <div className="text-xs space-y-1.5 pt-1">
                  <span className="text-slate-400 font-semibold block uppercase text-[10px]">
                    Items in Order:
                  </span>
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between text-slate-300">
                      <span>
                        • {it.productName} ({it.variantSize}) × {it.quantity}
                      </span>
                      <span className="font-mono text-white font-semibold">₹{it.subtotal}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                    <span>Total Amount:</span>
                    <span className="text-red-400 font-mono">₹{order.totalAmount} ({order.paymentMethod})</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. COUPONS TAB */}
      {activeTab === 'coupons' && (
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Create New Discount Coupon</h3>
            <form onSubmit={handleCreateCoupon} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Coupon Code (e.g. MONSOON20)"
                value={newCoupon.code}
                onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white uppercase font-mono"
              />
              <select
                value={newCoupon.discountType}
                onChange={(e) =>
                  setNewCoupon({ ...newCoupon, discountType: e.target.value as any })
                }
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="percentage">Percentage (%) Discount</option>
                <option value="flat">Flat Cash (₹) Discount</option>
              </select>
              <input
                type="number"
                required
                placeholder="Discount Value"
                value={newCoupon.discountValue}
                onChange={(e) =>
                  setNewCoupon({ ...newCoupon, discountValue: Number(e.target.value) })
                }
                className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
              <button
                type="submit"
                className="py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
              >
                Create Coupon
              </button>
            </form>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">Active Promotional Coupons</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div
                  key={c.id}
                  className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-2 relative"
                >
                  <div className="flex justify-between items-center">
                    <span className="px-2.5 py-1 bg-red-950 border border-red-500/40 text-red-400 font-mono font-bold text-xs rounded-lg">
                      {c.code}
                    </span>
                    <button
                      onClick={() => deleteCoupon(c.id)}
                      className="text-slate-500 hover:text-red-400 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-300 font-semibold">{c.description}</p>
                  <p className="text-[11px] text-slate-400">
                    Min Order: ₹{c.minOrderValue} • {c.discountType === 'percentage' ? `${c.discountValue}% OFF` : `₹${c.discountValue} Flat OFF`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. REVIEWS MODERATION TAB */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Customer Reviews Moderation</h3>
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row justify-between gap-4"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white">{rev.userName}</span>
                    <span className="text-amber-400">{'★'.repeat(rev.rating)}</span>
                    <span className="text-slate-500">({rev.date})</span>
                  </div>
                  <p className="font-semibold text-slate-200">"{rev.title}"</p>
                  <p className="text-slate-400">{rev.comment}</p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-center">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      rev.status === 'approved'
                        ? 'bg-emerald-950 text-emerald-400'
                        : 'bg-red-950 text-red-400'
                    }`}
                  >
                    {rev.status}
                  </span>
                  {rev.status !== 'approved' && (
                    <button
                      onClick={() => moderateReview(rev.id, 'approved')}
                      className="px-2.5 py-1 rounded bg-emerald-600 text-white font-bold text-[11px]"
                    >
                      Approve
                    </button>
                  )}
                  {rev.status !== 'rejected' && (
                    <button
                      onClick={() => moderateReview(rev.id, 'rejected')}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-red-900 text-slate-300 text-[11px]"
                    >
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. SETTINGS TAB */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-bold text-white">Kamtaul Depot & Store Business Information</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={settingsForm.storeName}
                onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Support Phone Number
              </label>
              <input
                type="text"
                value={settingsForm.phone}
                onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={settingsForm.email}
                onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Depot Address & Pincode
              </label>
              <input
                type="text"
                value={`${settingsForm.address}, ${settingsForm.city}, Bihar - ${settingsForm.pincode}`}
                onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Free Shipping Cart Threshold (₹)
              </label>
              <input
                type="number"
                value={settingsForm.freeShippingThreshold}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    freeShippingThreshold: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Flat Shipping Charge (₹)
              </label>
              <input
                type="number"
                value={settingsForm.shippingFee}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, shippingFee: Number(e.target.value) })
                }
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-950 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </form>
      )}

      {/* Update Order Status Modal */}
      {selectedOrderForStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-base font-bold text-white">
              Update Status: {selectedOrderForStatus.orderNumber}
            </h3>

            <form onSubmit={handleUpdateOrderStatusSubmit} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Order Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing / Packaging</option>
                  <option value="Shipped">Shipped / In Transit</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Courier Partner</label>
                <input
                  type="text"
                  value={statusCourier}
                  onChange={(e) => setStatusCourier(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">AWB Tracking Number</label>
                <input
                  type="text"
                  placeholder="e.g. YS-AWB-983719"
                  value={statusTracking}
                  onChange={(e) => setStatusTracking(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Transit Milestone Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Dispatched from Kamtaul central logistics bay"
                  value={statusNotes}
                  onChange={(e) => setStatusNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrderForStatus(null)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                >
                  Save Status
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
