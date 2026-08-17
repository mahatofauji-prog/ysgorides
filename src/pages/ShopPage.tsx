import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, ArrowUpDown, X, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';

interface ShopPageProps {
  initialCategory?: string;
  onOpenProduct: (slug: string) => void;
  onQuickBuy: (product: any, variantId: string) => void;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory,
  onOpenProduct,
  onQuickBuy,
}) => {
  const { products, categories } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedViscosity, setSelectedViscosity] = useState<string>('all');
  const [selectedEngineType, setSelectedEngineType] = useState<string>('all');
  const [selectedProductType, setSelectedProductType] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const viscosities = ['20W40', '10W40', '10W30', 'EP90'];
  const engineTypes = ['4T (4-Stroke)', 'Scooter / CVT', 'Universal'];
  const productTypes = ['Fully Synthetic', 'Semi Synthetic', 'Premium Mineral'];

  // Reset Filters
  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedViscosity('all');
    setSelectedEngineType('all');
    setSelectedProductType('all');
    setInStockOnly(false);
    setMaxPrice(1000);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.active)
      .filter((p) => {
        if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
        if (selectedViscosity !== 'all' && p.viscosity !== selectedViscosity) return false;
        if (selectedEngineType !== 'all' && p.engineType !== selectedEngineType) return false;
        if (selectedProductType !== 'all' && p.productType !== selectedProductType) return false;
        const lowestPrice = Math.min(...p.variants.map((v) => v.price));
        if (lowestPrice > maxPrice) return false;
        if (inStockOnly) {
          const totalStock = p.variants.reduce((acc, v) => acc + v.stock, 0);
          if (totalStock <= 0) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') {
          return a.variants[0].price - b.variants[0].price;
        }
        if (sortBy === 'price-desc') {
          return b.variants[0].price - a.variants[0].price;
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'discount') {
          const discA = a.variants[0].mrp - a.variants[0].price;
          const discB = b.variants[0].mrp - b.variants[0].price;
          return discB - discA;
        }
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [
    products,
    selectedCategory,
    selectedViscosity,
    selectedEngineType,
    selectedProductType,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedViscosity !== 'all' ? 1 : 0) +
    (selectedEngineType !== 'all' ? 1 : 0) +
    (selectedProductType !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (maxPrice < 1000 ? 1 : 0);

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Filter className="w-4 h-4 text-red-500" />
          <span>Filters</span>
        </h3>
        {activeFiltersCount > 0 && (
          <button
            onClick={resetFilters}
            className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset ({activeFiltersCount})</span>
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
          Category
        </label>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
              selectedCategory === 'all'
                ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.name)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors flex items-center justify-between ${
                selectedCategory === c.name
                  ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span>{c.name}</span>
              <span className="text-[10px] text-slate-500 font-mono">
                {products.filter((p) => p.category === c.name).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Viscosity Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
          Viscosity Grade
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedViscosity('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
              selectedViscosity === 'all'
                ? 'bg-red-600 text-white border-red-600'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
            }`}
          >
            All
          </button>
          {viscosities.map((vis) => (
            <button
              key={vis}
              onClick={() => setSelectedViscosity(vis)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold font-mono border transition-colors ${
                selectedViscosity === vis
                  ? 'bg-red-600 text-white border-red-600'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {vis}
            </button>
          ))}
        </div>
      </div>

      {/* Engine Type Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
          Engine Type
        </label>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => setSelectedEngineType('all')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
              selectedEngineType === 'all'
                ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            All Engine Types
          </button>
          {engineTypes.map((eng) => (
            <button
              key={eng}
              onClick={() => setSelectedEngineType(eng)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
                selectedEngineType === eng
                  ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {eng}
            </button>
          ))}
        </div>
      </div>

      {/* Product Type Filter */}
      <div className="space-y-2.5">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
          Oil Base Type
        </label>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => setSelectedProductType('all')}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
              selectedProductType === 'all'
                ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            All Oil Formulations
          </button>
          {productTypes.map((typ) => (
            <button
              key={typ}
              onClick={() => setSelectedProductType(typ)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg transition-colors ${
                selectedProductType === typ
                  ? 'bg-red-600/20 text-red-400 font-bold border border-red-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {typ}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div className="space-y-2.5">
        <div className="flex justify-between items-center text-xs">
          <label className="font-bold uppercase tracking-wider text-slate-400">
            Max Price
          </label>
          <span className="font-mono text-white font-bold">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={300}
          max={1000}
          step={20}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-red-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500">
          <span>₹300</span>
          <span>₹1000</span>
        </div>
      </div>

      {/* In-Stock Toggle */}
      <div className="pt-2 border-t border-slate-800">
        <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="rounded text-red-600 focus:ring-red-500 accent-red-600"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
            YS GoRides Store
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Motorcycle Engine Oils & Lubricants
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Engineered with high shear stability and thermal protection for Indian riding conditions.
          </p>
        </div>

        {/* Mobile Filter Button & Sorting */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-200"
          >
            <SlidersHorizontal className="w-4 h-4 text-red-500" />
            <span>Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}</span>
          </button>

          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="featured" className="bg-slate-900">Featured</option>
              <option value="newest" className="bg-slate-900">Newest</option>
              <option value="price-asc" className="bg-slate-900">Price: Low to High</option>
              <option value="price-desc" className="bg-slate-900">Price: High to Low</option>
              <option value="rating" className="bg-slate-900">Best Rated</option>
              <option value="discount" className="bg-slate-900">Highest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid with Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block lg:col-span-3 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sticky top-24">
          <FilterPanel />
        </div>

        {/* Products Grid */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <p>
              Showing <strong className="text-white">{filteredProducts.length}</strong> products
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenProduct={onOpenProduct}
                  onQuickBuy={onQuickBuy}
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 mx-auto">
                <Filter className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">No Lubricants Match Your Filter</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try resetting or widening your viscosity, price, or category criteria.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-xs bg-slate-900 h-full p-6 overflow-y-auto space-y-6 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="text-base font-bold text-white">Filter Products</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <FilterPanel />

            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
              >
                Show Results ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
