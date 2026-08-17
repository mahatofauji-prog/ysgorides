import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Gauge,
  Flame,
  Award,
  ChevronDown,
  MapPin,
  Send,
  Sliders,
  TrendingUp,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { RatingStars } from '../components/common/RatingStars';

interface HomePageProps {
  setActivePage: (page: string, meta?: any) => void;
  onOpenProduct: (slug: string) => void;
  onQuickBuy: (product: any, variantId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActivePage,
  onOpenProduct,
  onQuickBuy,
}) => {
  const { products, categories, reviews, settings, showToast } = useStore();
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [dealerForm, setDealerForm] = useState({
    name: '',
    phone: '',
    city: '',
    volume: '50-100 Litres/month',
  });

  const featuredProducts = products.filter((p) => p.featured && p.active);
  const bestSellers = products.filter((p) => p.bestSeller && p.active);
  const mainHeroProduct = products.find((p) => p.slug === 'gorides-super-4t-20w40') || products[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast('success', 'Subscribed to YS GoRides exclusive lubricant offers and rider tips!');
      setNewsletterEmail('');
    }
  };

  const handleDealerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dealerForm.name && dealerForm.phone) {
      showToast('success', 'Dealer application received! Our Kamtaul distribution team will call you within 24 hours.');
      setDealerForm({ name: '', phone: '', city: '', volume: '50-100 Litres/month' });
    }
  };

  const faqs = [
    {
      q: 'Why should I choose YS GoRides Super 4T 20W40 for my motorcycle?',
      a: 'YS GoRides Super 4T 20W40 is specifically engineered for Indian climate and commuting conditions. Formulated with high shear-stable synthetic polymers, it complies with JASO MA2 and API SM standards, guaranteeing zero wet-clutch slippage, rapid oil circulation during cold starts, and minimal oil evaporation during high-heat traffic.',
    },
    {
      q: 'What is the difference between 900 ml and 1 Litre pack sizes?',
      a: 'Different motorcycle engines require specific oil capacities. Most commuter bikes (100cc to 125cc like Hero Splendor, Honda Shine, TVS Star City) require 900 ml, while 150cc to 220cc bikes (Bajaj Pulsar, TVS Apache, Yamaha FZ) typically need 1 Litre. You can select your required pack size directly before ordering.',
    },
    {
      q: 'Are YS GoRides products shipped directly from the factory depot in Kamtaul, Bihar?',
      a: 'Yes, every bottle is packaged and dispatched directly with tamper-proof security seals from our central warehouse in Kamtaul, Darbhanga. We provide quick surface and air courier delivery across Bihar and all Indian states with real-time tracking.',
    },
    {
      q: 'Is YS GoRides Super 4T compatible with BS6 and fuel-injected motorcycles?',
      a: 'Absolutely. It is fully compatible with both BS4 and modern BS6 fuel-injected (FI) 4-stroke motorcycle engines requiring API SL/SM/SN and JASO MA2 lubricants.',
    },
  ];

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* 1. CINEMATIC AUTOMOTIVE HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 border-b border-slate-900 pt-8 pb-16 sm:py-24">
        {/* Ambient background glow & grid */}
        <div className="absolute inset-0 bg-carbon-pattern opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-950/70 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-950/40">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>Next-Gen Motorcycle Engine Lubrication</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
                Power Your Ride. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-amber-400">
                  Protect Your Engine.
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                {settings.heroSubheadline}
              </p>

              {/* Key Specs Pills */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-200">
                  ⚡ 20W-40 Grade
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-200">
                  🏆 JASO MA2 Certified
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-200">
                  🛡️ API SM Standard
                </span>
                <span className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-200">
                  📦 900ml & 1L Packs
                </span>
              </div>

              {/* CTA Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenProduct('gorides-super-4t-20w40')}
                  className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 via-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm shadow-xl shadow-red-950/80 hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Shop GoRides Super 4T</span>
                </button>

                <button
                  onClick={() => setActivePage('shop')}
                  className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 text-slate-200 hover:text-white font-bold text-sm transition-all flex items-center gap-2"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Verified Trust stats */}
              <div className="pt-6 border-t border-slate-900/80 grid grid-cols-3 gap-4 text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white font-['Outfit']">4.9/5</p>
                  <p className="text-xs text-slate-400">Rider Rating</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white font-['Outfit']">100%</p>
                  <p className="text-xs text-slate-400">Factory Sealed</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-white font-['Outfit']">Kamtaul</p>
                  <p className="text-xs text-slate-400">Bihar Central Depot</p>
                </div>
              </div>
            </div>

            {/* Hero Right Visual (Product & Motorcycle Dynamics) */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border border-red-900/40 p-6 flex flex-col items-center justify-center shadow-2xl shadow-red-950/50 group">
                {/* Floating Discount Tag */}
                <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-amber-500 to-red-600 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow-lg">
                  Special Launch Price ₹360
                </div>

                {/* Floating Variant Badge */}
                <div className="absolute top-4 left-4 z-20 bg-slate-900/90 border border-slate-700 text-slate-300 text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md">
                  SAE 20W-40 4T
                </div>

                {/* Main Product Render */}
                <div className="relative w-4/5 h-4/5 flex items-center justify-center">
                  <img
                    src="/src/assets/images/gorides_product_bottle_1786963319643.jpg"
                    alt="YS GoRides Super 4T 20W40 Motorcycle Engine Oil"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.9)] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Bottom Quick Bar */}
                <div className="w-full pt-3 flex items-center justify-between border-t border-slate-800/80 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Available In</span>
                    <span className="text-white font-bold">900 ml & 1 Litre</span>
                  </div>
                  <button
                    onClick={() => onOpenProduct('gorides-super-4t-20w40')}
                    className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center gap-1 shadow transition-colors"
                  >
                    View Specs <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST FEATURES STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Engine Protection</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Designed for dependable engine protection against heat, wear, and deposits.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Gauge className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Smooth Performance</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Helps maintain smooth throttle response and non-slip wet-clutch operation.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Quality Focused</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Formulated strictly to verified API SM and JASO MA2 international standards.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Secure Shopping</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Safe Indian UPI, Card & Cash on Delivery ordering directly from factory depot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED ENGINE OILS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
              Engine Lubricants
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Featured Engine Oils
            </h2>
          </div>

          <button
            onClick={() => setActivePage('shop')}
            className="text-xs font-bold text-red-400 hover:text-red-300 flex items-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>View All Lubricants</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onOpenProduct={onOpenProduct}
              onQuickBuy={onQuickBuy}
            />
          ))}
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
            Product Categories
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Explore Lubricants by Application
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Engineered lubricants formulated to protect diverse transmission systems and high-stress engine components.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setActivePage('shop', { category: cat.name })}
              className="group relative bg-slate-900 border border-slate-800 hover:border-red-500/50 rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-red-950/40 flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-video rounded-xl bg-slate-950 overflow-hidden mb-4 border border-slate-800">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <span className="absolute bottom-2.5 left-2.5 text-[11px] font-bold text-red-400 bg-slate-950/80 px-2 py-0.5 rounded backdrop-blur-md">
                  {cat.productCount} Products
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors mb-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {cat.description}
                </p>
              </div>

              <div className="flex items-center text-xs font-bold text-red-400 group-hover:text-white transition-colors">
                <span>Browse Category</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TECHNICAL PERFORMANCE & SPECIFICATIONS BREAKDOWN */}
      <section className="bg-gradient-to-b from-slate-900/60 to-slate-950 border-y border-slate-800 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Visual Left */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative">
              <img
                src="/src/assets/images/gorides_engine_detail_1786963346090.jpg"
                alt="Motorcycle Engine Gear & Lubrication Film"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-md">
                <p className="text-xs font-bold text-white mb-1">
                  Synthetic Molecular Strength
                </p>
                <p className="text-[11px] text-slate-400">
                  Resists mechanical shear forces inside high-RPM motorcycle gearboxes.
                </p>
              </div>
            </div>
          </div>

          {/* Text Right */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
                Engineering & Chemistry
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                Formulated for Severe Indian Operating Conditions
              </h2>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Motorcycle engines in India endure extreme conditions: high ambient summer temperatures, heavy stop-and-go city traffic, and continuous high-load riding. YS GoRides engine oils utilize optimized synthetic base stocks and tailored additive chemistries.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white mb-1.5">
                  <Flame className="w-4 h-4 text-red-500" />
                  <span>Thermal Degradation Resistance</span>
                </div>
                <p className="text-xs text-slate-400">
                  High flash point (232°C) prevents premature oil burn-off and vaporization in air-cooled engines.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white mb-1.5">
                  <Sliders className="w-4 h-4 text-amber-500" />
                  <span>JASO MA2 Wet Clutch Grip</span>
                </div>
                <p className="text-xs text-slate-400">
                  Precise dynamic friction coefficient prevents clutch slip while delivering smooth gear shifting.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white mb-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>Shear-Stable Viscosity Index</span>
                </div>
                <p className="text-xs text-slate-400">
                  Maintains SAE 20W40 protective oil film thickness throughout the entire drain interval.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center gap-2.5 text-sm font-bold text-white mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-sky-500" />
                  <span>Active Detergent Chemistry</span>
                </div>
                <p className="text-xs text-slate-400">
                  Neutralizes combustion acids and suspends soot particles to keep piston rings deposit-free.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onOpenProduct('gorides-super-4t-20w40')}
                className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow-lg shadow-red-950"
              >
                Read GoRides Super 4T Technical Specifications →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROMOTIONAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl bg-gradient-to-r from-red-900 via-slate-900 to-slate-950 border border-red-500/40 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-500 via-transparent to-transparent" />

          <div className="relative z-10 max-w-xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider">
              Limited Time Welcome Offer
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-white">
              Get Flat ₹50 OFF Your First GoRides Engine Oil Order
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Use promo code <strong className="text-white font-mono bg-slate-950 px-2 py-1 rounded border border-slate-700">WELCOME50</strong> at checkout on orders above ₹400. Free shipping included!
            </p>
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onOpenProduct('gorides-super-4t-20w40')}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-xs shadow transition-all"
              >
                Claim Offer Now
              </button>
              <span className="text-xs text-slate-400">Direct Delivery across India</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono block mb-1">
              Top Rated by Riders
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Best Selling Lubricants
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestSellers.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onOpenProduct={onOpenProduct}
              onQuickBuy={onQuickBuy}
            />
          ))}
        </div>
      </section>

      {/* 8. VERIFIED CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
            Rider Feedback
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Trusted by Daily Riders & Mechanics
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real feedback from motorcycle owners across Bihar and India riding with YS GoRides Super 4T.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-lg"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <RatingStars rating={rev.rating} size="sm" />
                  <span className="text-[10px] text-slate-500 font-mono">
                    {rev.date}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">"{rev.title}"</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white">{rev.userName}</p>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified Buyer
                  </p>
                </div>
                <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded">
                  GoRides 4T
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-white hover:text-red-400"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-red-500' : 'text-slate-500'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. DEALERSHIP / BULK INQUIRY & KAMTAUL DEPOT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10">
          {/* Depot Location Info */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
              Factory Depot & Distribution
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              YS GoRides Central Depot, Kamtaul
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We supply authorized mechanics, local motorcycle workshops, retail lubricant shops, and individual riders across Darbhanga, Madhubani, Samastipur, Muzaffarpur, Patna, and PAN India.
            </p>

            <div className="space-y-2.5 text-xs text-slate-300 pt-2">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                <span>
                  <strong>Location:</strong> {settings.address}, {settings.city}, {settings.state}, India - {settings.pincode}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 text-center font-bold text-red-500">📞</span>
                <span>
                  <strong>Direct Order Desk:</strong> +91 {settings.phone}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 text-center font-bold text-red-500">✉️</span>
                <span>
                  <strong>Email:</strong> {settings.email}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => setActivePage('contact')}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 transition-colors"
              >
                Contact Information
              </button>
            </div>
          </div>

          {/* Dealership Quick Inquiry Form */}
          <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800">
            <h4 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
              <Package className="w-4 h-4 text-red-500" />
              <span>Workshop & Dealer Wholesale Inquiry</span>
            </h4>
            <p className="text-xs text-slate-400 mb-4">
              Get bulk dealership pricing & direct Kamtaul depot dispatch rates.
            </p>

            <form onSubmit={handleDealerSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={dealerForm.name}
                  onChange={(e) => setDealerForm({ ...dealerForm, name: e.target.value })}
                  placeholder="Workshop / Dealer Name"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
                <input
                  type="tel"
                  required
                  value={dealerForm.phone}
                  onChange={(e) => setDealerForm({ ...dealerForm, phone: e.target.value })}
                  placeholder="Mobile Number (10 digits)"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={dealerForm.city}
                  onChange={(e) => setDealerForm({ ...dealerForm, city: e.target.value })}
                  placeholder="City / District (e.g. Darbhanga)"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
                <select
                  value={dealerForm.volume}
                  onChange={(e) => setDealerForm({ ...dealerForm, volume: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500"
                >
                  <option value="20-50 Litres/month">20-50 Litres/month</option>
                  <option value="50-100 Litres/month">50-100 Litres/month</option>
                  <option value="100-500 Litres/month">100-500 Litres/month</option>
                  <option value="500+ Litres (Distributor)">500+ Litres (Distributor)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-md shadow-red-950 transition-colors"
              >
                Submit Wholesale Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <h3 className="text-xl sm:text-2xl font-black text-white">
          Stay Updated with Motorcycle Maintenance & Offers
        </h3>
        <p className="text-xs text-slate-400 max-w-lg mx-auto">
          Get engine care guides, oil drain interval calculators, and new product launch notices from YS GoRides engineers.
        </p>

        <form onSubmit={handleNewsletterSubmit} className="flex max-w-md mx-auto gap-2">
          <input
            type="email"
            required
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Enter your email address..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors flex items-center gap-1.5 shadow"
          >
            <span>Subscribe</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </section>
    </div>
  );
};
