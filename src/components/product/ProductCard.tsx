import React, { useState } from 'react';
import { ShoppingCart, Zap, Heart, Check, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { RatingStars } from '../common/RatingStars';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (slug: string) => void;
  onQuickBuy?: (product: Product, variantId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenProduct,
  onQuickBuy,
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id || ''
  );
  const [isHovered, setIsHovered] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const inWishlist = isInWishlist(product.id);

  const discountPercent =
    selectedVariant && selectedVariant.mrp > selectedVariant.price
      ? Math.round(
          ((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100
        )
      : 0;

  const isOutOfStock = selectedVariant?.stock <= 0;
  const isLowStock = selectedVariant?.stock > 0 && selectedVariant?.stock <= 10;

  const displayImage = selectedVariant?.image || product.images[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, selectedVariant?.id, 1);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onQuickBuy && selectedVariant) {
      onQuickBuy(product, selectedVariant.id);
    } else {
      addToCart(product, selectedVariant?.id, 1);
      onOpenProduct(product.slug);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      onClick={() => onOpenProduct(product.slug)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-red-500/50 rounded-2xl p-4 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:shadow-2xl hover:shadow-red-950/40"
    >
      {/* Top Badges */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex flex-wrap gap-1.5 pointer-events-auto">
          {/* Viscosity Tag */}
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-red-600 text-white shadow-md shadow-red-950">
            {product.viscosity}
          </span>
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
              {discountPercent}% OFF
            </span>
          )}
          {product.bestSeller && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" /> Best Seller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`pointer-events-auto p-2 rounded-xl backdrop-blur-md transition-all ${
            inWishlist
              ? 'bg-red-600 text-white'
              : 'bg-slate-950/70 text-slate-400 hover:text-white hover:bg-slate-950'
          }`}
          title={inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
        </button>
      </div>

      {/* Product Image Area */}
      <div className="relative w-full aspect-square bg-gradient-to-b from-slate-950/50 to-slate-950/90 rounded-xl overflow-hidden mb-3.5 flex items-center justify-center p-3">
        <img
          src={displayImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain filter drop-shadow-[0_10px_15px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500"
        />

        {/* Stock status overlay if out of stock */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-red-950 border border-red-500/50 text-red-400 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="space-y-2">
        {/* Brand & Standards */}
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-semibold uppercase tracking-wider text-red-400 font-mono">
            {product.brand}
          </span>
          <span className="bg-slate-800/80 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono">
            {product.jasoRating} • {product.apiRating}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="text-sm font-bold text-white group-hover:text-red-400 transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Rating & Reviews */}
        <div className="flex items-center justify-between">
          <RatingStars
            rating={product.rating}
            showValue
            reviewCount={product.reviewCount}
            size="xs"
          />
          {product.productType && (
            <span className="text-[10px] text-slate-400 font-medium truncate max-w-[120px]">
              {product.productType}
            </span>
          )}
        </div>

        {/* Variants Selector */}
        {product.variants.length > 1 && (
          <div
            className="pt-1 flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[10px] text-slate-400 mr-1">Pack:</span>
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant?.id;
              return (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border transition-all ${
                    isSelected
                      ? 'bg-red-600/20 text-red-400 border-red-500 font-bold'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  {variant.size}
                </button>
              );
            })}
          </div>
        )}

        {/* Pricing & Stock Information */}
        <div className="pt-2 flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-black text-white font-['Outfit']">
              ₹{selectedVariant?.price}
            </span>
            {selectedVariant && selectedVariant.mrp > selectedVariant.price && (
              <span className="text-xs text-slate-500 line-through">
                ₹{selectedVariant.mrp}
              </span>
            )}
          </div>

          <div className="text-[10px]">
            {isOutOfStock ? (
              <span className="text-red-400 font-semibold">Sold Out</span>
            ) : isLowStock ? (
              <span className="text-amber-400 font-semibold animate-pulse">
                Only {selectedVariant.stock} left
              </span>
            ) : (
              <span className="text-emerald-400 font-semibold flex items-center gap-0.5">
                <Check className="w-3 h-3" /> In Stock
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 grid grid-cols-2 gap-2 mt-auto">
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-semibold border border-slate-700 transition-colors"
          title="Add to Shopping Cart"
        >
          <ShoppingCart className="w-3.5 h-3.5 text-red-400" />
          <span>Add</span>
        </button>

        <button
          onClick={handleBuyNow}
          disabled={isOutOfStock}
          className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-red-950 transition-all"
        >
          <Zap className="w-3.5 h-3.5 fill-white" />
          <span>Buy Now</span>
        </button>
      </div>
    </div>
  );
};
