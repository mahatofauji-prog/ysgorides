import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  ShoppingCart,
  Heart,
  Share2,
  CheckCircle2,
  Truck,
  RotateCcw,
  Sparkles,
  Info,
  ChevronRight,
  MessageCircle,
  Star,
  Layers,
  Fuel,
  Gauge,
  Bike,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductGallery } from '../components/product/ProductGallery';
import { PincodeChecker } from '../components/product/PincodeChecker';
import { RatingStars } from '../components/common/RatingStars';
import { ProductCard } from '../components/product/ProductCard';

interface ProductDetailPageProps {
  slug: string;
  setActivePage: (page: string, meta?: any) => void;
  onOpenProduct: (slug: string) => void;
  onQuickBuy: (product: any, variantId: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  setActivePage,
  onOpenProduct,
  onQuickBuy,
}) => {
  const {
    products,
    addToCart,
    toggleWishlist,
    isInWishlist,
    getProductReviews,
    addReview,
    showToast,
    settings,
  } = useStore();

  const product = products.find((p) => p.slug === slug) || products[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product?.variants[0]?.id || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'benefits' | 'compatibility' | 'reviews'>('specs');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    email: '',
    rating: 5,
    title: '',
    comment: '',
  });

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Product Not Found</h2>
        <button
          onClick={() => setActivePage('shop')}
          className="px-5 py-2.5 rounded-xl bg-red-600 text-white font-bold text-xs"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const inWishlist = isInWishlist(product.id);
  const productReviews = getProductReviews(product.id);

  const discountPercent =
    selectedVariant && selectedVariant.mrp > selectedVariant.price
      ? Math.round(
          ((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100
        )
      : 0;

  const isOutOfStock = selectedVariant?.stock <= 0;

  const handleAddToCart = () => {
    addToCart(product, selectedVariant?.id, quantity);
  };

  const handleBuyNow = () => {
    if (onQuickBuy && selectedVariant) {
      onQuickBuy(product, selectedVariant.id);
    } else {
      addToCart(product, selectedVariant?.id, quantity);
      setActivePage('checkout');
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} - YS GoRides`,
        text: `Check out ${product.name} (${product.viscosity} ${product.jasoRating}) on YS GoRides!`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('success', 'Product link copied to clipboard!');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      showToast('error', 'Please fill all required review fields.');
      return;
    }
    addReview({
      productId: product.id,
      userName: newReview.name,
      userEmail: newReview.email,
      rating: newReview.rating,
      title: newReview.title || 'Great product!',
      comment: newReview.comment,
      verifiedPurchase: true,
    });
    setShowReviewModal(false);
    setNewReview({ name: '', email: '', rating: 5, title: '', comment: '' });
  };

  // WhatsApp consultation
  const waUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello YS GoRides, I am interested in ${product.name} (${selectedVariant?.size || '1L'}). Please share technical compatibility and pricing.`
  )}`;

  // Related products
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.active)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <button onClick={() => setActivePage('home')} className="hover:text-white">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <button onClick={() => setActivePage('shop')} className="hover:text-white">
          Engine Oils
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-white font-semibold truncate">{product.name}</span>
      </div>

      {/* Main Product Presentation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Gallery (5 cols) */}
        <div className="lg:col-span-6">
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right Details & Configuration (7 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Header & Badges */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white uppercase tracking-wider font-mono">
                {product.viscosity}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 font-mono">
                {product.jasoRating}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 font-mono">
                {product.apiRating}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-red-950/60 border border-red-500/30 text-red-400">
                {product.productType}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
              {product.name}
            </h1>

            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              {product.tagline}
            </p>
          </div>

          {/* Rating Summary */}
          <div className="flex items-center gap-4 py-2 border-y border-slate-800/80">
            <div className="flex items-center gap-2">
              <RatingStars rating={product.rating} size="sm" />
              <span className="text-sm font-bold text-white">{product.rating}</span>
            </div>
            <span className="text-slate-600">|</span>
            <button
              onClick={() => setActiveTab('reviews')}
              className="text-xs text-slate-400 hover:text-red-400 transition-colors"
            >
              {productReviews.length} Verified Reviews
            </button>
            <span className="text-slate-600">|</span>
            <span className="text-xs text-emerald-400 flex items-center gap-1 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Genuine Sealed
            </span>
          </div>

          {/* Pricing Box */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-white font-['Outfit']">
                  ₹{selectedVariant?.price}
                </span>
                {selectedVariant && selectedVariant.mrp > selectedVariant.price && (
                  <span className="text-base text-slate-500 line-through">
                    ₹{selectedVariant.mrp}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-500 text-slate-950">
                    Save {discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Inclusive of all applicable Indian GST (18%). Direct dispatch from Kamtaul Depot.
              </p>
            </div>

            <div className="text-right">
              {isOutOfStock ? (
                <span className="text-xs font-bold text-red-400 bg-red-950 px-2.5 py-1 rounded-lg">
                  Out of Stock
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-lg">
                  In Stock ({selectedVariant?.stock} available)
                </span>
              )}
              <span className="block text-[10px] text-slate-500 mt-1 font-mono">
                SKU: {selectedVariant?.sku}
              </span>
            </div>
          </div>

          {/* Variant Selector (900 ml vs 1 Litre) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-white uppercase tracking-wider">
                Select Pack Size / Capacity:
              </label>
              <span className="text-slate-400">
                Selected: <strong>{selectedVariant?.size}</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {product.variants.map((v) => {
                const isSelected = v.id === selectedVariant?.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                      isSelected
                        ? 'border-red-500 bg-red-950/30 ring-2 ring-red-500/20'
                        : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-black text-white">{v.size}</span>
                      <span className="text-xs font-extrabold text-red-400">₹{v.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-mono">MRP ₹{v.mrp}</span>
                      <span>Stock: {v.stock}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Quantity Counter */}
              <div className="flex items-center border border-slate-700 bg-slate-900 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={quantity <= 1 || isOutOfStock}
                  className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30"
                >
                  -
                </button>
                <span className="px-4 py-2 text-xs font-bold text-white min-w-[36px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(selectedVariant?.stock || 10, prev + 1)
                    )
                  }
                  disabled={quantity >= (selectedVariant?.stock || 1) || isOutOfStock}
                  className="px-3 py-2 text-slate-400 hover:text-white disabled:opacity-30"
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-4 h-4 text-red-400" />
                <span>Add to Cart</span>
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                disabled={isOutOfStock}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-xs shadow-lg shadow-red-950 transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 fill-white" />
                <span>Buy Now</span>
              </button>

              {/* Wishlist */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 rounded-xl border transition-all ${
                  inWishlist
                    ? 'bg-red-600 border-red-600 text-white'
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${inWishlist ? 'fill-white' : ''}`} />
              </button>

              {/* Share */}
              <button
                onClick={handleShare}
                className="p-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition-colors"
                title="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Direct WhatsApp Consultation button */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-950/60 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask Engine Oil Compatibility on WhatsApp</span>
            </a>
          </div>

          {/* Pincode & Delivery Checker */}
          <PincodeChecker />
        </div>
      </div>

      {/* Tabs Section: Specifications, Benefits, Compatibility, Reviews */}
      <div className="space-y-6 pt-6 border-t border-slate-800">
        <div className="flex border-b border-slate-800 overflow-x-auto scrollbar-none gap-2">
          {[
            { id: 'specs', label: 'Technical Specifications' },
            { id: 'benefits', label: 'Performance Benefits' },
            { id: 'compatibility', label: 'Bike Compatibility' },
            { id: 'reviews', label: `Reviews (${productReviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-3 text-xs sm:text-sm font-bold whitespace-nowrap transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-red-500 text-red-400 bg-red-950/20'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: Specifications */}
        {activeTab === 'specs' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-4">
                YS GoRides Super 4T Specification Matrix
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.specifications.map((spec, i) => (
                  <div
                    key={i}
                    className="flex justify-between py-2.5 px-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs"
                  >
                    <span className="text-slate-400 font-medium">{spec.label}</span>
                    <span className="text-white font-bold font-mono">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
              <p className="font-bold text-white flex items-center gap-2">
                <Info className="w-4 h-4 text-red-500" />
                <span>Quality & Compliance Note</span>
              </p>
              <p>
                YS GoRides products adhere to stringent Indian Bureau of Standards guidelines and international API SM / JASO MA2 performance parameters. All batch testing is logged at Kamtaul Central Depot.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Benefits */}
        {activeTab === 'benefits' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-white">
                Engineered Performance Advantages
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.keyBenefits.map((benefit, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded-lg bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                      <Zap className="w-4 h-4" />
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Compatibility */}
        {activeTab === 'compatibility' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-white font-bold text-lg">
                <Bike className="w-5 h-5 text-red-500" />
                <h3>Verified Bike Models & Engine Compatibility</h3>
              </div>
              <p className="text-xs text-slate-400">
                Recommended for all 4-stroke commuter, touring, and performance motorcycles requiring 20W40 viscosity:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {product.compatibility.map((model, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{model}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
              <div>
                <h3 className="text-lg font-bold text-white">Customer Reviews & Ratings</h3>
                <div className="flex items-center gap-3 mt-1">
                  <RatingStars rating={product.rating} size="md" />
                  <span className="text-sm font-bold text-white">
                    {product.rating} out of 5.0
                  </span>
                  <span className="text-xs text-slate-400">
                    ({productReviews.length} total reviews)
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowReviewModal(true)}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow transition-colors"
              >
                Write a Verified Review
              </button>
            </div>

            {/* Review Cards */}
            <div className="space-y-4">
              {productReviews.length > 0 ? (
                productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RatingStars rating={rev.rating} size="xs" />
                        <span className="text-xs font-bold text-white">{rev.title}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">{rev.date}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                      <span className="font-semibold text-white">{rev.userName}</span>
                      <span>•</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-slate-900 rounded-2xl border border-slate-800 text-slate-400 text-xs">
                  No reviews submitted yet. Be the first to share your experience with this engine oil!
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Review Submission Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-6 space-y-4 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="text-sm font-bold text-white">Write a Review for {product.name}</h4>
              <button
                onClick={() => setShowReviewModal(false)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Your Rating</label>
                <div className="flex items-center gap-2">
                  <RatingStars
                    rating={newReview.rating}
                    size="md"
                    interactive
                    onRatingChange={(r) => setNewReview({ ...newReview, rating: r })}
                  />
                  <span className="text-xs font-bold text-amber-400">
                    {newReview.rating} Stars
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  placeholder="e.g. Rameshwar Jha"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={newReview.email}
                  onChange={(e) => setNewReview({ ...newReview, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Review Headline</label>
                <input
                  type="text"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  placeholder="e.g. Smooth gear shifts on my Pulsar 150"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 block mb-1">Your Detailed Experience</label>
                <textarea
                  required
                  rows={3}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  placeholder="Share feedback on engine smoothness, oil change performance, bike model used, and delivery..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow"
                >
                  Submit Verified Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-white">Recommended Engine Lubricants</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpenProduct={onOpenProduct}
                onQuickBuy={onQuickBuy}
              />
            ))}
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 border-t border-slate-800 p-3.5 backdrop-blur-md flex items-center justify-between gap-3 shadow-2xl">
        <div>
          <span className="text-[10px] text-slate-400 uppercase block font-medium">
            {selectedVariant?.size}
          </span>
          <span className="text-lg font-black text-white font-['Outfit']">
            ₹{selectedVariant?.price}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700"
          >
            Add
          </button>
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold shadow-lg shadow-red-950"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};
