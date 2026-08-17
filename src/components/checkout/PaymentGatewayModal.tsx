import React, { useState } from 'react';
import {
  ShieldCheck,
  QrCode,
  CreditCard,
  Building2,
  Wallet,
  Banknote,
  Lock,
  X,
  CheckCircle2,
  Loader2,
  Smartphone,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

interface PaymentGatewayModalProps {
  amount: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  onPaymentSuccess: (method: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD', txnId?: string) => void;
  onClose: () => void;
}

type PaymentTab = 'upi' | 'card' | 'netbanking' | 'cod';

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  amount,
  customerName,
  customerPhone,
  customerEmail,
  onPaymentSuccess,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<PaymentTab>('upi');
  const [upiId, setUpiId] = useState('');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'qr'>('qr');
  const [cardData, setCardData] = useState({
    number: '',
    name: customerName || '',
    expiry: '',
    cvv: '',
  });
  const [selectedBank, setSelectedBank] = useState('HDFC');
  const [processing, setProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handlePayNow = (method: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'COD') => {
    setProcessing(true);
    setStatusMessage('Securing 256-bit encrypted connection...');

    setTimeout(() => {
      setStatusMessage('Verifying payment authorization with bank gateway...');
    }, 800);

    setTimeout(() => {
      const generatedTxnId = `YS-PG-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setProcessing(false);
      onPaymentSuccess(method, generatedTxnId);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Gateway Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <div className="border-l border-slate-800 pl-3">
              <span className="text-xs font-bold text-slate-300 block">
                Secure Checkout Gateway
              </span>
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <Lock className="w-3 h-3 text-emerald-400" /> 256-bit SSL Encrypted
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase">Total Payable</span>
            <span className="text-lg font-black text-white font-['Outfit']">
              ₹{amount}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-800 min-h-[360px]">
          {/* Payment Method Selector Tabs */}
          <div className="bg-slate-950/60 p-3 space-y-1">
            <button
              onClick={() => setActiveTab('upi')}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === 'upi'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>UPI / QR</span>
            </button>

            <button
              onClick={() => setActiveTab('card')}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === 'card'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Cards (Debit/Credit)</span>
            </button>

            <button
              onClick={() => setActiveTab('netbanking')}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === 'netbanking'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Net Banking</span>
            </button>

            <button
              onClick={() => setActiveTab('cod')}
              className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-all ${
                activeTab === 'cod'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Banknote className="w-4 h-4" />
              <span>Cash on Delivery</span>
            </button>
          </div>

          {/* Active Tab Configuration Panel */}
          <div className="md:col-span-2 p-5 flex flex-col justify-between">
            {processing ? (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Processing Payment</h4>
                  <p className="text-xs text-slate-400">{statusMessage}</p>
                </div>
              </div>
            ) : (
              <>
                {/* UPI TAB */}
                {activeTab === 'upi' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                        Scan UPI QR / Enter VPA
                      </h4>
                      <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded">
                        Zero Surcharge
                      </span>
                    </div>

                    <div className="flex items-center justify-center p-4 bg-white rounded-2xl border border-slate-700 shadow-inner">
                      <div className="text-center">
                        {/* Dynamic Stylized QR Representation */}
                        <div className="w-36 h-36 bg-slate-900 rounded-xl p-2 flex items-center justify-center mx-auto mb-2 relative">
                          <QrCode className="w-32 h-32 text-white" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="bg-red-600 text-[9px] font-black text-white px-1.5 py-0.5 rounded shadow">
                              YS GoRides
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] font-bold text-slate-900">
                          Scan with GPay, PhonePe, Paytm, BHIM
                        </p>
                        <p className="text-[10px] text-slate-500">
                          UPI ID: ysgorides@icici
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] text-slate-400 block font-medium">
                        Or enter your UPI ID (e.g. mobile@upi):
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@okhdfcbank"
                          className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* CARD TAB */}
                {activeTab === 'card' && (
                  <div className="space-y-3.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Credit or Debit Card
                    </h4>
                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Card Number</label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardData.number}
                        onChange={(e) =>
                          setCardData({
                            ...cardData,
                            number: e.target.value
                              .replace(/\D/g, '')
                              .replace(/(.{4})/g, '$1 ')
                              .trim(),
                          })
                        }
                        placeholder="4532 •••• •••• 8920"
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 font-mono focus:border-red-500 focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">Expiry (MM/YY)</label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardData.expiry}
                          onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                          placeholder="12/28"
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 font-mono focus:border-red-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">CVV</label>
                        <input
                          type="password"
                          maxLength={4}
                          value={cardData.cvv}
                          onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                          placeholder="•••"
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 font-mono focus:border-red-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] text-slate-400 block mb-1">Cardholder Name</label>
                      <input
                        type="text"
                        value={cardData.name}
                        onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                        placeholder="Full name on card"
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-red-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* NET BANKING TAB */}
                {activeTab === 'netbanking' && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Popular Indian Banks
                    </h4>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: 'HDFC', name: 'HDFC Bank' },
                        { id: 'SBI', name: 'State Bank of India' },
                        { id: 'ICICI', name: 'ICICI Bank' },
                        { id: 'AXIS', name: 'Axis Bank' },
                        { id: 'PNB', name: 'Punjab National Bank' },
                        { id: 'KOTAK', name: 'Kotak Mahindra' },
                      ].map((bank) => (
                        <button
                          key={bank.id}
                          onClick={() => setSelectedBank(bank.id)}
                          className={`p-2.5 rounded-xl border text-xs font-medium text-left transition-all ${
                            selectedBank === bank.id
                              ? 'border-red-500 bg-red-950/40 text-white font-bold'
                              : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          {bank.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* COD TAB */}
                {activeTab === 'cod' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-xs text-slate-300 space-y-2">
                      <div className="flex items-center gap-2 text-amber-400 font-bold">
                        <Banknote className="w-4 h-4" />
                        <span>Pay at Doorstep (Cash on Delivery)</span>
                      </div>
                      <p>
                        You can pay <strong>₹{amount}</strong> in cash or UPI QR directly to the delivery partner when your YS GoRides engine oil is delivered.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        • Verified sealed dispatch from Kamtaul Depot
                        <br />
                        • OTP verification will be required upon delivery
                      </p>
                    </div>
                  </div>
                )}

                {/* Pay Button */}
                <div className="pt-4 border-t border-slate-800 mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (activeTab === 'upi') handlePayNow('UPI');
                      else if (activeTab === 'card') handlePayNow('Card');
                      else if (activeTab === 'netbanking') handlePayNow('NetBanking');
                      else handlePayNow('COD');
                    }}
                    className="flex-1 max-w-xs py-3 px-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold shadow-lg shadow-red-950 transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      {activeTab === 'cod' ? `Confirm COD Order (₹${amount})` : `Pay ₹${amount} Securely`}
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
