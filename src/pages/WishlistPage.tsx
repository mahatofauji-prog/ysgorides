import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';

interface WishlistPageProps {
  setActivePage: (page: string, meta?: any) => void;
  onOpenProduct: (slug: string) => void;
  onQuickBuy: (product: any, variantId: string) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({
  setActivePage,
  onOpenProduct,
  onQuickBuy,
}) => {
  const { wishlist, products } = useStore();

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-4">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
          Saved Lubricants
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight">
          My Wishlist ({wishlistedProducts.length})
        </h1>
      </div>

      {wishlistedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistedProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onOpenProduct={onOpenProduct}
              onQuickBuy={onQuickBuy}
            />
          ))}
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-16 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-white">Your Wishlist is Empty</h2>
          <p className="text-xs text-slate-400">
            Save your favorite engine oils to check back for special price drops and bundle offers.
          </p>
          <button
            onClick={() => setActivePage('shop')}
            className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-950 inline-flex items-center gap-2"
          >
            <span>Explore All Lubricants</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
