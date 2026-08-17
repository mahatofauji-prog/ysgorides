import React, { useState } from 'react';
import { X, Zap, ShieldCheck, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

interface QuickBuyModalProps {
  product: Product | null;
  selectedVariantId?: string;
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const QuickBuyModal: React.FC<QuickBuyModalProps> = ({
  product,
  selectedVariantId,
  isOpen,
  onClose,
  onProceedToCheckout,
}) => {
  const { addToCart, clearCart, showToast } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<string>(
    selectedVariantId || product?.variants[0]?.id || ''
  );
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  const currentVariant =
    product.variants.find((v) => v.id === selectedVariant) || product.variants[0];

  const handleInstantCheckout = () => {
    // Clear cart and add this single product variant for immediate checkout flow
    clearCart();
    addToCart(product, currentVariant.id, quantity);
    onClose();
    onProceedToCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-left">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-400 text-xs font-bold font-mono flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-red-400" />
            <span>Instant Express Checkout</span>
          </span>
        </div>

        {/* Product Snapshot */}
        <div className="flex gap-4 items-center bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <div className="w-20 h-20 rounded-xl bg-slate-900 border border-slate-800 p-2 shrink-0 flex items-center justify-center">
            <img
              src={currentVariant.image || product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="space-y-1 flex-1">
            <h3 className="text-sm font-bold text-white leading-tight">{product.name}</h3>
            <p className="text-xs text-slate-400">
              Grade: <span className="text-slate-200 font-mono">{product.viscosityGrade}</span> • {product.jasoStandard}
            </p>
            <div className="flex items-baseline gap-2 pt-0.5">
              <span className="text-lg font-black text-red-500 font-['Outfit']">
                ₹{currentVariant.price}
              </span>
              <span className="text-xs text-slate-500 line-through">
                ₹{currentVariant.mrp}
              </span>
            </div>
          </div>
        </div>

        {/* Variant Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-300 block">
            Select Pack Volume:
          </label>
          <div className="grid grid-cols-2 gap-3">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v.id)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  selectedVariant === v.id
                    ? 'border-red-500 bg-red-950/30 text-white shadow-md'
                    : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center text-xs font-bold">
                  <span>{v.size}</span>
                  <span className="text-red-400">₹{v.price}</span>
                </div>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  Stock: {v.stock > 0 ? `${v.stock} bottles left` : 'Out of Stock'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
          <span className="text-xs font-bold text-slate-300">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 flex items-center justify-center"
            >
              -
            </button>
            <span className="font-mono text-sm font-bold text-white w-6 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => Math.min(currentVariant.stock, q + 1))}
              className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold text-sm hover:bg-slate-700 flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* Total & Action */}
        <div className="pt-2 border-t border-slate-800 space-y-3">
          <div className="flex justify-between items-baseline">
            <span className="text-xs text-slate-400">Total Payable:</span>
            <span className="text-2xl font-black text-white font-['Outfit']">
              ₹{currentVariant.price * quantity}
            </span>
          </div>

          <button
            onClick={handleInstantCheckout}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-xl shadow-red-950 transition-all flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 fill-white" />
            <span>Proceed to Instant Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
