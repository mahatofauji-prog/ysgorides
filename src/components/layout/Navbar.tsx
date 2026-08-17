import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User as UserIcon,
  Menu,
  X,
  ShieldAlert,
  ChevronDown,
  LogOut,
  Package,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string, meta?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const { cartCount, wishlistCount, products, searchTerm, setSearchTerm } = useStore();
  const { user, isAdmin, toggleAdminMode, logout } = useAuth();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOverlayOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOverlayOpen]);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop Engine Oils' },
    { id: 'categories', label: 'Categories' },
    { id: 'track-order', label: 'Track Order' },
    { id: 'about', label: 'About YS' },
    { id: 'contact', label: 'Contact & Depot' },
  ];

  const handleNav = (pageId: string, meta?: any) => {
    setActivePage(pageId, meta);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setSearchOverlayOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live search recommendations
  const filteredSearchProducts = searchTerm.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.viscosity.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.jasoRating.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.apiRating.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      handleNav('search', { query: searchTerm });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-slate-950/95 backdrop-blur-md border-red-900/30 py-2.5 shadow-2xl shadow-black/80'
            : 'bg-slate-950 border-slate-900 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => handleNav('home')}
            className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-lg"
          >
            <BrandLogo size={isScrolled ? 'sm' : 'md'} />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'text-white bg-red-600/20 text-red-400 border border-red-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/80'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger Button */}
            <button
              onClick={() => setSearchOverlayOpen(true)}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 px-3 py-2 rounded-xl transition-colors"
              title="Search engine oils by viscosity, 20W40, 4T, bike model"
            >
              <Search className="w-4 h-4 text-red-500" />
              <span className="hidden md:inline">Search Oils (e.g. 20W40)...</span>
            </button>

            {/* Admin Switch Quick Badge */}
            <button
              onClick={() => handleNav('admin')}
              className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-all ${
                isAdmin || activePage === 'admin'
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:border-slate-700'
              }`}
              title="Open Admin Portal"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin</span>
            </button>

            {/* Wishlist Icon */}
            <button
              onClick={() => handleNav('wishlist')}
              className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-slate-950">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={() => handleNav('cart')}
              className="relative p-2 rounded-xl bg-gradient-to-r from-red-600/20 to-red-700/20 border border-red-500/30 text-white hover:bg-red-600 hover:text-white transition-all group"
              title="View Cart"
            >
              <ShoppingCart className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[11px] font-bold px-1.5 h-4 min-w-[16px] rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-1.5 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
                title="Account Menu"
              >
                <div className="w-6 h-6 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-[10px] font-bold text-red-400">
                  {user ? user.name.charAt(0) : <UserIcon className="w-3.5 h-3.5" />}
                </div>
                <ChevronDown className="w-3 h-3 text-slate-500 hidden sm:block" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95">
                  <div className="px-4 py-2.5 border-b border-slate-800">
                    <p className="text-xs font-semibold text-white truncate">
                      {user ? user.name : 'Welcome, Guest Rider'}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {user ? user.email : 'Log in to track orders'}
                    </p>
                  </div>

                  <div className="py-1">
                    <button
                      onClick={() => handleNav('account')}
                      className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 flex items-center gap-2.5"
                    >
                      <UserIcon className="w-3.5 h-3.5 text-red-400" />
                      <span>My Account Dashboard</span>
                    </button>
                    <button
                      onClick={() => handleNav('account', { tab: 'orders' })}
                      className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 flex items-center gap-2.5"
                    >
                      <Package className="w-3.5 h-3.5 text-red-400" />
                      <span>Order History</span>
                    </button>
                    <button
                      onClick={() => handleNav('track-order')}
                      className="w-full text-left px-4 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800/80 flex items-center gap-2.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-red-400" />
                      <span>Track Consignment</span>
                    </button>
                    <button
                      onClick={() => handleNav('admin')}
                      className="w-full text-left px-4 py-2 text-xs text-amber-400 hover:text-amber-300 hover:bg-amber-950/40 flex items-center gap-2.5"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Admin Management Portal</span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-slate-800">
                    {user ? (
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-slate-800/80 flex items-center gap-2.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleNav('account')}
                        className="w-full text-left px-4 py-2 text-xs text-emerald-400 hover:bg-slate-800/80 flex items-center gap-2.5"
                      >
                        <UserIcon className="w-3.5 h-3.5" />
                        <span>Customer Login / Register</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-900 bg-slate-950/98 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
            {/* Mobile Search input */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search 20W40, 4T, 900ml, bike oil..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            </form>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`text-left px-3 py-2.5 rounded-xl text-xs font-medium ${
                    activePage === link.id
                      ? 'bg-red-600 text-white font-semibold'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-xs">
              <button
                onClick={() => handleNav('admin')}
                className="flex items-center gap-1.5 text-amber-400 font-semibold px-3 py-2 rounded-xl bg-amber-950/30 border border-amber-500/30"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Admin Portal</span>
              </button>
              <button
                onClick={() => handleNav('account')}
                className="text-slate-300 hover:text-white px-3 py-2 rounded-xl bg-slate-900 border border-slate-800"
              >
                {user ? `Hi, ${user.name.split(' ')[0]}` : 'Account Login'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Global Interactive Search Modal Overlay */}
      {searchOverlayOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            {/* Search Input Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 p-4 border-b border-slate-800 bg-slate-950/60"
            >
              <Search className="w-5 h-5 text-red-500 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search engine oil by viscosity (e.g., 20W40, 10W40), brand, 4T..."
                className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder-slate-500 focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded-md"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOverlayOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {/* Popular Search Suggestions */}
            <div className="p-4 bg-slate-900 border-b border-slate-800/80">
              <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Popular Automotive Searches:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  '20W40',
                  'GoRides Super 4T',
                  'Fully Synthetic',
                  'JASO MA2',
                  '900 ml',
                  '1 Litre',
                  '10W40 Sports',
                  'Scooter 10W30',
                ].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchTerm(tag);
                      handleNav('search', { query: tag });
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-red-600 hover:text-white border border-slate-700/60 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Matches List */}
            <div className="max-h-80 overflow-y-auto p-4 divide-y divide-slate-800/60">
              {filteredSearchProducts.length > 0 ? (
                <div>
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Matching Products ({filteredSearchProducts.length})
                  </p>
                  {filteredSearchProducts.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => handleNav('product-detail', { slug: prod.slug })}
                      className="w-full text-left py-3 flex items-center justify-between gap-4 hover:bg-slate-800/50 px-2 rounded-xl transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={prod.images[0]}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-contain bg-white/5 p-1 border border-slate-800"
                        />
                        <div>
                          <p className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                            {prod.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {prod.viscosity} • {prod.productType} • {prod.jasoRating}
                          </p>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-sm font-bold text-red-400">
                          ₹{prod.variants[0]?.price}
                        </span>
                        <span className="text-xs text-slate-500 line-through ml-2">
                          ₹{prod.variants[0]?.mrp}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : searchTerm.trim() ? (
                <div className="py-8 text-center">
                  <p className="text-sm text-slate-300">
                    No lubricants found matching "{searchTerm}"
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Try searching for "20W40", "Super 4T", or "Synthetic".
                  </p>
                </div>
              ) : (
                <div className="py-6 text-center text-xs text-slate-500">
                  Type a product name, viscosity grade, or bike model to find lubricants.
                </div>
              )}
            </div>

            {/* Footer */}
            {filteredSearchProducts.length > 0 && (
              <div className="p-3 bg-slate-950 text-center border-t border-slate-800">
                <button
                  onClick={handleSearchSubmit}
                  className="text-xs font-bold text-red-400 hover:text-red-300 uppercase tracking-wider"
                >
                  View All Search Results →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
