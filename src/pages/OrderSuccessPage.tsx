import React from 'react';
import {
  CheckCircle2,
  Package,
  Truck,
  FileText,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface OrderSuccessPageProps {
  orderId: string;
  setActivePage: (page: string, meta?: any) => void;
  onViewInvoice: (orderId: string) => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({
  orderId,
  setActivePage,
  onViewInvoice,
}) => {
  const { orders, settings } = useStore();

  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-white">Order not found</h2>
        <button
          onClick={() => setActivePage('home')}
          className="mt-4 px-5 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Confirmation Header */}
      <div className="bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-emerald-500/40 rounded-3xl p-8 text-center space-y-4 shadow-2xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto shadow-lg">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
            Order Confirmed & Logged
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Thank You For Choosing YS GoRides!
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Your engine oil order has been received and scheduled for tamper-proof packaging at our Kamtaul Central Depot.
          </p>
        </div>

        <div className="inline-flex items-center gap-3 bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          <span className="text-slate-400">Order Reference:</span>
          <strong className="text-red-400 text-sm">{order.orderNumber}</strong>
        </div>
      </div>

      {/* Order Snapshot & Logistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Delivery Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>Shipping Destination</span>
          </h3>

          <div className="text-xs text-slate-300 space-y-1">
            <p className="font-bold text-white text-sm">{order.customer.name}</p>
            <p>{order.shippingAddress.street}</p>
            {order.shippingAddress.landmark && (
              <p>Landmark: {order.shippingAddress.landmark}</p>
            )}
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.state} -{' '}
              <strong className="font-mono text-white">
                {order.shippingAddress.pincode}
              </strong>
            </p>
            <p className="pt-2 text-slate-400">
              Contact: <strong>+91 {order.customer.phone}</strong>
            </p>
          </div>
        </div>

        {/* Dispatch & Courier Info */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Truck className="w-4 h-4 text-red-500" />
            <span>Dispatch & Logistics</span>
          </h3>

          <div className="text-xs text-slate-300 space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Courier Partner:</span>
              <span className="font-bold text-white">{order.courierPartner}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Payment Status:</span>
              <span className="font-bold text-emerald-400">
                {order.paymentStatus} ({order.paymentMethod})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Estimated Delivery:</span>
              <span className="font-bold text-white font-mono">
                {order.estimatedDelivery}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Origin Depot:</span>
              <span className="font-bold text-white">Kamtaul, Darbhanga (Bihar)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ordered Items Summary */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider">
          Ordered Products ({order.items.length})
        </h3>

        <div className="divide-y divide-slate-800">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 p-1 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.productName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-bold text-white">{item.productName}</p>
                  <p className="text-[11px] text-slate-400">
                    {item.variantSize} • Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <span className="font-mono text-white font-bold text-sm">
                ₹{item.subtotal}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-3 flex justify-between items-baseline text-white">
          <span className="font-bold text-xs uppercase">Grand Total (GST Incl.)</span>
          <span className="text-xl font-black text-red-500 font-['Outfit']">
            ₹{order.totalAmount}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <button
          onClick={() => onViewInvoice(order.id)}
          className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors flex items-center gap-2"
        >
          <FileText className="w-4 h-4 text-red-400" />
          <span>View & Download Tax Invoice</span>
        </button>

        <button
          onClick={() => setActivePage('track-order', { orderNumber: order.orderNumber })}
          className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-950 transition-all flex items-center gap-2"
        >
          <Truck className="w-4 h-4" />
          <span>Track Live Shipment</span>
        </button>

        <button
          onClick={() => setActivePage('shop')}
          className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs border border-slate-800 transition-colors"
        >
          <span>Continue Shopping</span>
        </button>
      </div>
    </div>
  );
};
