import React from 'react';
import {
  ShieldCheck,
  Award,
  Zap,
  CheckCircle2,
  MapPin,
  Flame,
  Gauge,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from '../components/common/BrandLogo';
import { ASSET_IMAGES } from '../assets/images';

interface AboutPageProps {
  setActivePage: (page: string, meta?: any) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ setActivePage }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-16">
      {/* Brand Hero Story */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center mb-2">
          <BrandLogo size="lg" />
        </div>
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
          Our Heritage & Engineering
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Pioneering High-Performance Engine Lubrication in Bihar & Beyond
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          YS GoRides was founded to solve a critical issue faced by daily motorcycle riders and mechanics in India: premature oil breakdown under high thermal stress and stop-and-go commuting traffic.
        </p>
      </div>

      {/* Origin & Depot Story */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-12">
        <div className="lg:col-span-6 space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-bold font-mono">
            <MapPin className="w-3.5 h-3.5" />
            <span>Central Warehouse & Depot: Kamtaul, Darbhanga</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Rooted in Bihar, Engineered for Indian Roads
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Headquartered in <strong>Kamtaul, Darbhanga (Bihar)</strong>, YS GoRides operates a dedicated central packaging and distribution hub. Every single bottle of YS GoRides engine oil is filled under strict batch-testing protocols to ensure precise kinematic viscosity and zero contamination.
          </p>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            By supplying directly from our depot to workshops, retail counters, and individual motorcycle enthusiasts, we eliminate counterfeit risks and guarantee authentic, sealed lubricants at transparent prices.
          </p>

          <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-bold text-white">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>100% Genuine Sealed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Direct Factory Dispatch</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>GST Verified Invoices</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Direct Mechanic Support</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div className="rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 p-4">
            <img
              src={ASSET_IMAGES.engineDetail}
              alt="YS GoRides Engine Lubrication Film Testing"
              referrerPolicy="no-referrer"
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Technical Standards Grid */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
            Scientific Quality Formulation
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Adherence to Global Automotive Standards
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">JASO MA2 Certified</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Formulated specifically for motorcycle wet-clutch systems. Guarantees optimal friction without clutch slippage, even under rapid aggressive acceleration.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">API SM Performance Grade</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Provides exceptional resistance to high-temperature piston deposits, improved sludge control, and enhanced wear protection for catalytic converters.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-500">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">232°C High Flash Point</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Engineered with advanced shear-stable polymers that resist thermal degradation in extreme summer heat and heavy stop-and-go commuting.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-slate-900 border border-red-500/40 rounded-3xl p-8 sm:p-12 text-center space-y-6">
        <h3 className="text-2xl sm:text-3xl font-black text-white">
          Experience the YS GoRides Performance Difference
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
          Upgrade your motorcycle engine oil today. Order authentic 900ml or 1L packs with fast depot dispatch.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setActivePage('shop')}
            className="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-950 transition-all flex items-center gap-2"
          >
            <span>Browse Lubricants</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setActivePage('contact')}
            className="px-6 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-colors"
          >
            <span>Contact Kamtaul Depot</span>
          </button>
        </div>
      </div>
    </div>
  );
};
