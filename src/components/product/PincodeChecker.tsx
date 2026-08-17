import React, { useState } from 'react';
import { MapPin, CheckCircle2, Truck, Clock, ShieldCheck } from 'lucide-react';

export const PincodeChecker: React.FC = () => {
  const [pincode, setPincode] = useState('');
  const [result, setResult] = useState<{
    valid: boolean;
    city?: string;
    state?: string;
    days?: string;
    codAvailable?: boolean;
    freeEligible?: boolean;
    message?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setResult({
        valid: false,
        message: 'Please enter a valid 6-digit Indian postal pincode.',
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const pinNum = parseInt(pincode.trim(), 10);

      // Bihar Pincodes (800000 - 859999)
      if (pinNum >= 800000 && pinNum <= 859999) {
        const isKamtaulDarbhanga = pinNum >= 846000 && pinNum <= 847999;
        setResult({
          valid: true,
          city: isKamtaulDarbhanga ? 'Darbhanga / Kamtaul Region' : 'Bihar Region',
          state: 'Bihar',
          days: isKamtaulDarbhanga ? '1 - 2 Business Days (Local Express)' : '2 - 3 Business Days',
          codAvailable: true,
          freeEligible: true,
          message: isKamtaulDarbhanga
            ? 'Super-fast dispatch from our Kamtaul Central Warehouse.'
            : 'Direct express surface transit across Bihar.',
        });
      } else if (pinNum >= 110000 && pinNum <= 119999) {
        setResult({
          valid: true,
          city: 'Delhi NCR',
          state: 'Delhi',
          days: '3 - 4 Business Days',
          codAvailable: true,
          freeEligible: true,
          message: 'Direct air/express road transit.',
        });
      } else {
        setResult({
          valid: true,
          city: 'PAN India Pincode',
          state: 'India',
          days: '3 - 5 Business Days',
          codAvailable: true,
          freeEligible: true,
          message: 'Delivered via Delhivery / Ekart logistics network.',
        });
      }
    }, 400);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
        <MapPin className="w-4 h-4 text-red-500" />
        <span>Check Delivery Estimate & COD Availability</span>
      </div>

      <form onSubmit={checkPincode} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            maxLength={6}
            value={pincode}
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, ''));
              setResult(null);
            }}
            placeholder="Enter 6-digit Pincode (e.g. 847304)"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading || pincode.length !== 6}
          className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-bold transition-colors"
        >
          {loading ? 'Checking...' : 'Verify'}
        </button>
      </form>

      {result && (
        <div
          className={`p-3 rounded-xl border text-xs animate-in fade-in duration-200 ${
            result.valid
              ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
              : 'bg-red-950/40 border-red-500/40 text-red-300'
          }`}
        >
          {result.valid ? (
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-white">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Serviceable Area: {result.city} ({result.state})</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Estimated Delivery: <strong>{result.days}</strong></span>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-300 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Cash on Delivery (COD) Available
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3 h-3 text-sky-400" /> Fast Depot Dispatch
                </span>
              </div>
            </div>
          ) : (
            <p>{result.message}</p>
          )}
        </div>
      )}

      <p className="text-[11px] text-slate-500">
        Dispatched directly with tamper-proof seal from YS GoRides Kamtaul Central Depot.
      </p>
    </div>
  );
};
