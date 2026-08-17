import React from 'react';
import { Phone, Shield, Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { settings } = useStore();

  return (
    <div className="bg-slate-950 border-b border-red-900/30 text-xs text-slate-300 py-1.5 px-4 overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Free delivery badge */}
        <div className="hidden md:flex items-center gap-2 text-slate-400">
          <Truck className="w-3.5 h-3.5 text-red-500" />
          <span>
            Free Shipping on Orders above ₹{settings.freeShippingThreshold}
          </span>
        </div>

        {/* Center: Dynamic Announcement */}
        <div className="flex-1 text-center font-medium text-slate-200 truncate">
          <span className="inline-flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="tracking-wide">
              {settings.announcementText}
            </span>
          </span>
        </div>

        {/* Right: Phone & Support */}
        <div className="hidden sm:flex items-center gap-4 text-slate-400 text-xs">
          <a
            href={`tel:${settings.phone}`}
            className="flex items-center gap-1.5 hover:text-red-400 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-red-500" />
            <span>Support: +91 {settings.phone}</span>
          </a>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400">Kamtaul, Bihar</span>
        </div>
      </div>
    </div>
  );
};
