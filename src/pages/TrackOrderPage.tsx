import React, { useState } from 'react';
import {
  Truck,
  Search,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  ExternalLink,
  Phone,
  FileText,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface TrackOrderPageProps {
  initialOrderNumber?: string;
  setActivePage: (page: string, meta?: any) => void;
  onViewInvoice: (orderId: string) => void;
}

export const TrackOrderPage: React.FC<TrackOrderPageProps> = ({
  initialOrderNumber,
  setActivePage,
  onViewInvoice,
}) => {
  const { orders } = useStore();
  const [searchInput, setSearchInput] = useState(initialOrderNumber || '');
  const [searchedOrder, setSearchedOrder] = useState<any>(
    initialOrderNumber
      ? orders.find((o) => o.orderNumber.toLowerCase() === initialOrderNumber.toLowerCase())
      : orders[0]
  );
  const [hasSearched, setHasSearched] = useState(Boolean(initialOrderNumber));

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    const term = searchInput.trim().toLowerCase();
    const found = orders.find(
      (o) =>
        o.orderNumber.toLowerCase() === term ||
        o.customer.phone.includes(term) ||
        o.trackingNumber?.toLowerCase() === term
    );

    setSearchedOrder(found || null);
    setHasSearched(true);
  };

  const getStepIndex = (status: string) => {
    switch (status) {
      case 'Processing':
        return 1;
      case 'Shipped':
        return 2;
      case 'Delivered':
        return 4;
      case 'Cancelled':
        return -1;
      default:
        return 0;
    }
  };

  const steps = [
    { title: 'Order Received', desc: 'Logged in Kamtaul Central ERP' },
    { title: 'Quality Sealed & Packed', desc: 'Tamper-evident cap verified' },
    { title: 'Dispatched via Courier', desc: 'Handed to Delhivery / Surface Partner' },
    { title: 'In Regional Transit', desc: 'Moving towards delivery hub' },
    { title: 'Delivered', desc: 'Safely handed over to customer' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
          Shipment Tracking
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Track Your Engine Oil Dispatch
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Enter your YS GoRides Order ID (e.g. <strong>YS-OD-10024</strong>) or 10-digit mobile number to check real-time courier movement.
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-md mx-auto flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Order ID (e.g. YS-OD-10024) or Mobile"
            className="w-full bg-slate-900 border border-slate-700 rounded-2xl pl-10 pr-3.5 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500 font-mono"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-950 transition-all"
        >
          Track
        </button>
      </form>

      {/* Tracking Result */}
      {hasSearched && !searchedOrder && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-3">
          <p className="text-sm font-bold text-white">No active shipment found</p>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Please verify the order ID or mobile number. If you just placed your order, it may take 5–10 minutes to sync across regional dispatch nodes.
          </p>
        </div>
      )}

      {searchedOrder && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-2xl">
          {/* Order Meta Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-medium">
                Shipment Reference
              </span>
              <h3 className="text-xl font-black text-white font-mono">
                {searchedOrder.orderNumber}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Recipient: <strong>{searchedOrder.customer.name}</strong> • Delivery to {searchedOrder.shippingAddress.city} ({searchedOrder.shippingAddress.pincode})
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  searchedOrder.status === 'Delivered'
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    : searchedOrder.status === 'Shipped'
                    ? 'bg-sky-950 text-sky-400 border border-sky-500/40'
                    : 'bg-amber-950 text-amber-400 border border-amber-500/40'
                }`}
              >
                Status: {searchedOrder.status}
              </span>

              <button
                onClick={() => onViewInvoice(searchedOrder.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-red-400" />
                <span>Tax Invoice</span>
              </button>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Live Transit Milestones
            </h4>

            <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {steps.map((step, idx) => {
                const currentStep = getStepIndex(searchedOrder.status);
                const isPassed = idx <= currentStep;
                const isCurrent = idx === currentStep;

                return (
                  <div key={idx} className="relative group">
                    {/* Bullet */}
                    <div
                      className={`absolute -left-6 sm:-left-8 top-0.5 w-4 sm:w-6 h-4 sm:h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        isPassed
                          ? 'bg-red-600 border-red-500 text-white'
                          : 'bg-slate-950 border-slate-700 text-slate-700'
                      }`}
                    >
                      {isPassed && <CheckCircle2 className="w-3 h-3 fill-white" />}
                    </div>

                    <div className="space-y-0.5">
                      <p
                        className={`text-xs font-bold ${
                          isCurrent
                            ? 'text-red-400'
                            : isPassed
                            ? 'text-white'
                            : 'text-slate-500'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="text-[11px] text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Courier Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80">
              <span className="text-slate-400 block text-[10px] uppercase">Courier Partner</span>
              <span className="font-bold text-white text-sm">{searchedOrder.courierPartner}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80">
              <span className="text-slate-400 block text-[10px] uppercase">Tracking Number (AWB)</span>
              <span className="font-bold text-red-400 text-sm font-mono">
                {searchedOrder.trackingNumber || 'YS-AWB-PENDING'}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80">
              <span className="text-slate-400 block text-[10px] uppercase">Estimated Delivery</span>
              <span className="font-bold text-emerald-400 text-sm font-mono">
                {searchedOrder.estimatedDelivery}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
