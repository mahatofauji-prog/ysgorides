import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MessageCircle, X, CheckCircle, AlertCircle, Info, Sparkles } from 'lucide-react';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { CustomerAccountPage } from './pages/CustomerAccountPage';
import { WishlistPage } from './pages/WishlistPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import {
  ShippingPolicyPage,
  ReturnPolicyPage,
  PrivacyPolicyPage,
  TermsPage,
  FaqPage,
} from './pages/PolicyPages';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { InvoiceView } from './components/invoice/InvoiceView';

// Modals
import { QuickBuyModal } from './components/common/QuickBuyModal';
import { AuthModal } from './components/common/AuthModal';
import { Product } from './types';

const MainAppContent: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('home');
  const [pageMeta, setPageMeta] = useState<any>({});

  // Quick Buy modal state
  const [quickBuyProduct, setQuickBuyProduct] = useState<Product | null>(null);
  const [quickBuyVariantId, setQuickBuyVariantId] = useState<string | undefined>(undefined);
  const [quickBuyOpen, setQuickBuyOpen] = useState(false);

  // Auth Modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const { products, orders, toasts, removeToast, settings } = useStore();

  const handleNavigate = (page: string, meta?: any) => {
    setActivePage(page);
    setPageMeta(meta || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProduct = (slug: string) => {
    handleNavigate('product-detail', { slug });
  };

  const handleQuickBuy = (product: Product, variantId?: string) => {
    setQuickBuyProduct(product);
    setQuickBuyVariantId(variantId || product.variants[0]?.id);
    setQuickBuyOpen(true);
  };

  const handleViewInvoice = (orderId: string) => {
    handleNavigate('invoice', { orderId });
  };

  // WhatsApp click handler
  const waUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    settings.whatsappDefaultMsg ||
      'Hello YS GoRides! I would like to inquire about 4T bike engine oils and delivery in Bihar/PAN India.'
  )}`;

  // Find order for invoice view
  const currentInvoiceOrder =
    pageMeta?.orderId ? orders.find((o) => o.id === pageMeta.orderId) : orders[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-red-600 selection:text-white relative">
      {/* Top Site Announcement Bar */}
      <AnnouncementBar />

      {/* Main Header & Navbar */}
      <Navbar activePage={activePage} setActivePage={handleNavigate} />

      {/* Main Dynamic Viewport */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
            onQuickBuy={handleQuickBuy}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            initialCategory={pageMeta?.category}
            onOpenProduct={handleOpenProduct}
            onQuickBuy={handleQuickBuy}
          />
        )}

        {activePage === 'product-detail' && (
          <ProductDetailPage
            slug={pageMeta?.slug || products[0]?.slug}
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
            onQuickBuy={handleQuickBuy}
          />
        )}

        {activePage === 'cart' && (
          <CartPage
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            setActivePage={handleNavigate}
            onOrderCompleted={(orderId) =>
              handleNavigate('order-success', { orderId })
            }
          />
        )}

        {activePage === 'order-success' && (
          <OrderSuccessPage
            orderId={pageMeta?.orderId}
            setActivePage={handleNavigate}
            onViewInvoice={handleViewInvoice}
          />
        )}

        {activePage === 'track-order' && (
          <TrackOrderPage
            initialOrderNumber={pageMeta?.orderNumber}
            onViewInvoice={handleViewInvoice}
          />
        )}

        {activePage === 'account' && (
          <CustomerAccountPage
            initialTab={pageMeta?.tab}
            setActivePage={handleNavigate}
            onViewInvoice={handleViewInvoice}
            onOpenProduct={handleOpenProduct}
          />
        )}

        {activePage === 'wishlist' && (
          <WishlistPage
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
            onQuickBuy={handleQuickBuy}
          />
        )}

        {activePage === 'categories' && (
          <CategoriesPage
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
          />
        )}

        {activePage === 'search' && (
          <SearchResultsPage
            query={pageMeta?.query || ''}
            setActivePage={handleNavigate}
            onOpenProduct={handleOpenProduct}
            onQuickBuy={handleQuickBuy}
          />
        )}

        {activePage === 'about' && (
          <AboutPage setActivePage={handleNavigate} />
        )}

        {activePage === 'contact' && (
          <ContactPage />
        )}

        {activePage === 'shipping-policy' && (
          <ShippingPolicyPage setActivePage={handleNavigate} />
        )}

        {activePage === 'return-policy' && (
          <ReturnPolicyPage setActivePage={handleNavigate} />
        )}

        {activePage === 'privacy-policy' && (
          <PrivacyPolicyPage setActivePage={handleNavigate} />
        )}

        {activePage === 'terms' && (
          <TermsPage setActivePage={handleNavigate} />
        )}

        {activePage === 'faq' && (
          <FaqPage setActivePage={handleNavigate} />
        )}

        {activePage === 'invoice' && currentInvoiceOrder && (
          <InvoiceView
            order={currentInvoiceOrder}
            onBack={() => handleNavigate('account', { tab: 'orders' })}
          />
        )}

        {activePage === 'admin' && (
          <AdminDashboardPage
            onViewInvoice={handleViewInvoice}
            onOpenProduct={handleOpenProduct}
          />
        )}
      </main>

      {/* Footer */}
      <Footer setActivePage={handleNavigate} />

      {/* Floating WhatsApp Rider Support */}
      <aside
        aria-label="Rider support"
        className="fixed bottom-6 right-6 z-40 flex items-center group"
      >
        <div className="hidden md:flex items-center mr-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 text-white text-xs px-3.5 py-2 rounded-2xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <span className="font-semibold text-emerald-400 mr-1">Kamtaul Depot:</span> Need lubrication advice?
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white flex items-center justify-center shadow-2xl shadow-emerald-950 ring-4 ring-emerald-500/20 hover:scale-105 transition-all duration-200"
          title="Direct WhatsApp Support with Kamtaul Depot"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </aside>

      {/* Quick Buy Express Modal */}
      <QuickBuyModal
        isOpen={quickBuyOpen}
        product={quickBuyProduct}
        selectedVariantId={quickBuyVariantId}
        onClose={() => setQuickBuyOpen(false)}
        onProceedToCheckout={() => handleNavigate('checkout')}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Global Interactive Toast Notification Stack */}
      <aside
        aria-label="Notifications"
        className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 max-w-sm pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-2xl border shadow-2xl flex items-center gap-3 text-xs animate-in slide-in-from-bottom-2 duration-200 ${
              toast.type === 'success'
                ? 'bg-slate-900 border-emerald-500/40 text-white'
                : toast.type === 'error'
                ? 'bg-slate-900 border-red-500/40 text-white'
                : 'bg-slate-900 border-slate-700 text-white'
            }`}
          >
            {toast.type === 'success' && (
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            {toast.type === 'error' && (
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
            )}
            {toast.type === 'info' && (
              <Info className="w-4 h-4 text-sky-400 shrink-0" />
            )}
            <p className="flex-1 font-medium leading-snug">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-500 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </aside>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <MainAppContent />
      </StoreProvider>
    </AuthProvider>
  );
}
