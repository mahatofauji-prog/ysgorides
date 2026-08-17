import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface WhatsAppButtonProps {
  currentProductName?: string;
  variantSize?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  currentProductName,
  variantSize,
}) => {
  const { settings } = useStore();
  const [showTooltip, setShowTooltip] = useState(false);

  const cleanNumber = settings.whatsappNumber.replace(/[^0-9]/g, '');

  let defaultMsg = settings.whatsappDefaultMsg;
  if (currentProductName) {
    defaultMsg = `Hello YS GoRides, I am interested in ${currentProductName}${variantSize ? ` (${variantSize})` : ''}. Please share price, availability and delivery details to my location.`;
  }

  const waUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
      {/* Dynamic Popover / Tooltip */}
      {showTooltip && (
        <div className="relative bg-slate-900 border border-emerald-500/30 rounded-2xl p-3.5 shadow-2xl max-w-xs text-xs text-slate-200 hidden sm:block animate-in fade-in zoom-in-95">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-2 right-2 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <p className="font-bold text-white uppercase tracking-wider text-[10px]">
              YS GoRides Support
            </p>
          </div>
          <p className="text-slate-300 text-xs">
            Need help selecting the right viscosity or bulk order inquiry? Chat with our lubricant engineers in Kamtaul!
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-xl shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all border-2 border-emerald-400/40"
        title="Chat with YS GoRides on WhatsApp"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400"></span>
        </span>
        <MessageCircle className="w-7 h-7 fill-white/10 group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
};
