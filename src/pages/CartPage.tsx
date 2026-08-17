import React, { useState } from 'react';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  ShoppingBag,
  Truck,
  CheckCircle2,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CartPageProps {
  setActivePage: (page: string, meta?: any) => void;
  onOpenProduct: (slug: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ setActivePage, onOpenProduct }) => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotal,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
    shippingFee,
    taxAmount,
    settings,
  } = useStore();

  const [couponCodeInput, setCouponCodeInput] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCodeInput.trim()) {
      applyCoupon(couponCodeInput.trim());
      setCouponCodeInput('');
    }
  };

  const freeShippingThreshold = settings.freeShippingThreshold;
  const freeShippingRemaining = Math.max(0, freeShippingThreshold - cartSubtotal);

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-white">Your Shopping Cart is Empty</h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto">
            Explore our range of premium synthetic and 4T motorcycle lubricants engineered for performance.
          </p>
        </div>
        <button
          onClick={() => setActivePage('shop')}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold shadow-lg shadow-red-950 transition-all inline-flex items-center gap-2"
        >
          <span>Explore Engine Oils</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
          Review Order
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight">
          Shopping Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </h1>
      </div>

      {/* Free shipping progress bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="flex items-center gap-1.5 text-slate-300 font-medium">
            <Truck className="w-4 h-4 text-red-500" />
            {freeShippingRemaining === 0 ? (
              <strong className="text-emerald-400">
                You have qualified for Free Express Depot Delivery!
              </strong>
            ) : (
              <span>
                Add <strong>₹{freeShippingRemaining}</strong> more to qualify for <strong>FREE Delivery</strong>
              </span>
            )}
          </span>
          <span className="text-slate-400 font-mono">Threshold: ₹{freeShippingThreshold}</span>
        </div>
        <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-500"
            style={{
              width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`,
            }}
          />
        </div>
      </div>

      {/* Main Cart Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.variantId}`}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Product Visual & Info */}
              <div
                onClick={() => onOpenProduct(item.slug)}
                className="flex items-center gap-4 cursor-pointer flex-1"
              >
                <div className="w-20 h-20 rounded-xl bg-slate-950 border border-slate-800 p-2 shrink-0 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.productName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-red-400 uppercase font-mono">
                    {item.viscosity} • {item.variantSize}
                  </span>
                  <h3 className="text-sm font-bold text-white hover:text-red-400 transition-colors line-clamp-1">
                    {item.productName}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-black text-white font-['Outfit']">
                      ₹{item.price}
                    </span>
                    {item.mrp > item.price && (
                      <span className="text-xs text-slate-500 line-through">₹{item.mrp}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Quantity Controls & Line Total */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-slate-800 pt-3 sm:pt-0">
                {/* Quantity */}
                <div className="flex items-center border border-slate-700 bg-slate-950 rounded-xl overflow-hidden">
                  <button
                    onClick={() =>
                      updateQuantity(item.productId, item.variantId, item.quantity - 1)
                    }
                    className="px-2.5 py-1.5 text-slate-400 hover:text-white"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 py-1.5 text-xs font-bold text-white min-w-[32px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.productId, item.variantId, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.stock}
                    className="px-2.5 py-1.5 text-slate-400 hover:text-white disabled:opacity-30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Subtotal */}
                <div className="text-right min-w-[70px]">
                  <span className="text-sm font-black text-white font-['Outfit'] block">
                    ₹{item.price * item.quantity}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => removeFromCart(item.productId, item.variantId)}
                  className="text-slate-500 hover:text-red-400 p-2 rounded-lg transition-colors"
                  title="Remove from Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Continue Shopping button */}
          <div className="pt-2">
            <button
              onClick={() => setActivePage('shop')}
              className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-1.5"
            >
              <span>← Continue Shopping for Lubricants</span>
            </button>
          </div>
        </div>

        {/* Right: Order Summary Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-5">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
              Order Summary
            </h3>

            {/* Coupon Application Box */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Promotional Coupon Code
              </label>

              {appliedCoupon ? (
                <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <div>
                      <span className="text-xs font-bold text-white font-mono">
                        {appliedCoupon.code}
                      </span>
                      <span className="text-[10px] text-emerald-300 block">
                        Saved ₹{discountAmount}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-slate-400 hover:text-white p-1"
                    title="Remove Coupon"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value.toUpperCase())}
                      placeholder="e.g. WELCOME50"
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-white uppercase font-mono placeholder-slate-500 focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => applyCoupon('WELCOME50')}
                  className="text-[10px] font-mono font-bold bg-slate-950 hover:bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-800"
                >
                  WELCOME50 (₹50 OFF)
                </button>
                <button
                  type="button"
                  onClick={() => applyCoupon('GORIDES10')}
                  className="text-[10px] font-mono font-bold bg-slate-950 hover:bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-800"
                >
                  GORIDES10 (10% OFF)
                </button>
              </div>
            </div>

            {/* Price Calculations */}
            <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-white font-bold">₹{cartSubtotal}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon Discount</span>
                  <span className="font-mono font-bold">-₹{discountAmount}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>GST (18% Included)</span>
                <span className="font-mono text-slate-400">₹{taxAmount}</span>
              </div>

              <div className="flex justify-between">
                <span>Express Depot Shipping</span>
                <span className="font-mono font-bold">
                  {shippingFee === 0 ? (
                    <span className="text-emerald-400">FREE</span>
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

            {/* Checkout Button */}
            <button
              onClick={() => setActivePage('checkout')}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-extrabold shadow-xl shadow-red-950 flex items-center justify-center gap-2 transition-all"
            >
              <span>Proceed to Secure Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Trust Assurance */}
            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Tamper-proof sealed Kamtaul Depot dispatch</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
