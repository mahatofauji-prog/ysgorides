import React, { useState } from 'react';
import {
  Lock,
  MapPin,
  User,
  Phone,
  Mail,
  ShieldCheck,
  CreditCard,
  Building,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { PaymentGatewayModal } from '../components/checkout/PaymentGatewayModal';

interface CheckoutPageProps {
  setActivePage: (page: string, meta?: any) => void;
  onOrderCompleted: (orderId: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  setActivePage,
  onOrderCompleted,
}) => {
  const {
    cart,
    cartSubtotal,
    cartTotal,
    discountAmount,
    appliedCoupon,
    shippingFee,
    taxAmount,
    createOrder,
    showToast,
  } = useStore();
  const { user, addresses } = useAuth();

  const [customerInfo, setCustomerInfo] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [shippingAddress, setShippingAddress] = useState({
    street: defaultAddr?.street || '',
    landmark: defaultAddr?.landmark || '',
    city: defaultAddr?.city || 'Darbhanga',
    state: defaultAddr?.state || 'Bihar',
    pincode: defaultAddr?.pincode || '847304',
  });

  const [paymentMethod, setPaymentMethod] = useState<
    'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD'
  >('UPI');
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Your cart is empty</h2>
        <button
          onClick={() => setActivePage('shop')}
          className="px-5 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
        >
          Return to Store
        </button>
      </div>
    );
  }

  const validateForm = () => {
    if (!customerInfo.name.trim()) {
      showToast('error', 'Please enter your full name.');
      return false;
    }
    if (!customerInfo.phone.trim() || customerInfo.phone.length < 10) {
      showToast('error', 'Please enter a valid 10-digit mobile number.');
      return false;
    }
    if (!shippingAddress.street.trim()) {
      showToast('error', 'Please enter your complete delivery street address.');
      return false;
    }
    if (!/^\d{6}$/.test(shippingAddress.pincode.trim())) {
      showToast('error', 'Please enter a valid 6-digit Indian postal pincode.');
      return false;
    }
    return true;
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setShowPaymentGateway(true);
  };

  const handlePaymentSuccess = (
    method: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD',
    txnId?: string
  ) => {
    const orderData = {
      customer: {
        name: customerInfo.name,
        email: customerInfo.email || `${customerInfo.phone}@ysgorides-customer.in`,
        phone: customerInfo.phone,
      },
      shippingAddress: {
        street: shippingAddress.street,
        landmark: shippingAddress.landmark,
        city: shippingAddress.city,
        state: shippingAddress.state,
        pincode: shippingAddress.pincode,
      },
      paymentMethod: method,
      paymentStatus: method === 'COD' ? ('Pending' as const) : ('Paid' as const),
      transactionId: txnId,
    };

    const newOrder = createOrder(orderData);
    setShowPaymentGateway(false);
    showToast('success', `Order ${newOrder.orderNumber} placed successfully!`);
    onOrderCompleted(newOrder.id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Checkout Title */}
      <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
            Express Checkout
          </span>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Shipping & Payment Details
          </h1>
        </div>
        <div className="flex items-center gap-1 text-xs text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-xl">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit Encrypted</span>
        </div>
      </div>

      <form onSubmit={handleProceedToPayment}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Contact Information */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <User className="w-4 h-4 text-red-500" />
                <span>1. Contact & Dispatch Notification</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.name}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, name: e.target.value })
                    }
                    placeholder="e.g. Rameshwar Kumar"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    WhatsApp / Mobile Number * (For SMS & Tracking Updates)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={customerInfo.phone}
                      onChange={(e) =>
                        setCustomerInfo({
                          ...customerInfo,
                          phone: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder="9876543210"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-12 pr-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[11px] text-slate-400 block mb-1">
                    Email Address (For Tax Invoice PDF)
                  </label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, email: e.target.value })
                    }
                    placeholder="rameshwar@example.com"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Address */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>2. Delivery Address</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">
                    Street Address / House No / Road / Workshop Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingAddress.street}
                    onChange={(e) =>
                      setShippingAddress({
                        ...shippingAddress,
                        street: e.target.value,
                      })
                    }
                    placeholder="e.g. Near Kamtaul High School, Station Road"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.landmark}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          landmark: e.target.value,
                        })
                      }
                      placeholder="e.g. Opposite Durga Mandir"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">
                      6-Digit Postal Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={shippingAddress.pincode}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          pincode: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder="847304"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">
                      City / District *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.city}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          city: e.target.value,
                        })
                      }
                      placeholder="Darbhanga"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">State *</label>
                    <input
                      type="text"
                      required
                      value={shippingAddress.state}
                      onChange={(e) =>
                        setShippingAddress({
                          ...shippingAddress,
                          state: e.target.value,
                        })
                      }
                      placeholder="Bihar"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Payment Method Preference */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-red-500" />
                <span>3. Select Payment Preference</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: 'UPI',
                    name: 'UPI / QR Scan',
                    desc: 'Instant zero-fee payment via GPay, PhonePe, Paytm, BHIM',
                    tag: 'Recommended',
                  },
                  {
                    id: 'Card',
                    name: 'Debit / Credit Card',
                    desc: 'Visa, MasterCard, RuPay, Maestro with OTP security',
                  },
                  {
                    id: 'NetBanking',
                    name: 'Net Banking',
                    desc: 'HDFC, SBI, ICICI, Axis, PNB & 50+ Indian banks',
                  },
                  {
                    id: 'COD',
                    name: 'Cash on Delivery (COD)',
                    desc: 'Pay cash or UPI directly when your oil bottle is delivered',
                  },
                ].map((m) => {
                  const isSelected = paymentMethod === m.id;
                  return (
                    <div
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-red-500 bg-red-950/20 ring-2 ring-red-500/20'
                          : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="paymentMethodRadio"
                            checked={isSelected}
                            onChange={() => setPaymentMethod(m.id as any)}
                            className="accent-red-600"
                          />
                          <span className="text-xs font-bold text-white">{m.name}</span>
                        </div>
                        {m.tag && (
                          <span className="text-[9px] font-bold uppercase bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                            {m.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 pl-5">{m.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Summary Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5 sticky top-24">
              <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
                Items in Order ({cart.length})
              </h3>

              {/* Items Mini List */}
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId}`}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-slate-800 p-1 shrink-0 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.productName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-white line-clamp-1">
                          {item.productName}
                        </p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          {item.variantSize} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-white font-bold">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Breakdown */}
              <div className="border-t border-slate-800 pt-4 space-y-2 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-white font-bold">₹{cartSubtotal}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span className="font-mono font-bold">-₹{discountAmount}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>GST (18% Included)</span>
                  <span className="font-mono text-slate-400">₹{taxAmount}</span>
                </div>

                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-mono font-bold">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-400">FREE Express</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-baseline pt-3 border-t border-slate-800 text-white">
                  <span className="font-bold text-sm">Total Payable</span>
                  <span className="text-2xl font-black text-red-500 font-['Outfit']">
                    ₹{cartTotal}
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-extrabold shadow-xl shadow-red-950 flex items-center justify-center gap-2 transition-all"
              >
                <span>Proceed to Pay ₹{cartTotal}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="pt-2 text-center text-[10px] text-slate-500 space-y-1">
                <p>Protected by YS GoRides Customer Satisfaction Guarantee</p>
                <p>Dispatched with invoice from Kamtaul Central Depot</p>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Payment Gateway Modal */}
      {showPaymentGateway && (
        <PaymentGatewayModal
          amount={cartTotal}
          customerName={customerInfo.name}
          customerPhone={customerInfo.phone}
          customerEmail={customerInfo.email}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setShowPaymentGateway(false)}
        />
      )}
    </div>
  );
};
