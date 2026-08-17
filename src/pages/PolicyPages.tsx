import React, { useState } from 'react';
import {
  Truck,
  RotateCcw,
  ShieldCheck,
  FileText,
  HelpCircle,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface PolicyWrapperProps {
  initialTab?: 'shipping' | 'return' | 'privacy' | 'terms' | 'faq';
  setActivePage?: (page: string) => void;
}

export const PolicyPages: React.FC<PolicyWrapperProps> = ({
  initialTab = 'shipping',
}) => {
  const [activeTab, setActiveTab] = useState<'shipping' | 'return' | 'privacy' | 'terms' | 'faq'>(
    initialTab
  );
  const { settings } = useStore();

  const tabs = [
    { id: 'shipping', label: 'Shipping & Delivery', icon: Truck },
    { id: 'return', label: 'Returns & Refunds', icon: RotateCcw },
    { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
    { id: 'terms', label: 'Terms & Conditions', icon: FileText },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-left">
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
          Official Guidelines & Info
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight">
          YS GoRides Store & Legal Policies
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Transparent operational standards for our valued riders and workshop partners in Bihar & PAN India.
        </p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex justify-center border-b border-slate-800 gap-2 overflow-x-auto pb-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                isActive
                  ? 'bg-red-600 text-white shadow-lg shadow-red-950'
                  : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed shadow-2xl">
        {/* 1. SHIPPING & DELIVERY */}
        {activeTab === 'shipping' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-red-500" />
              <span>Shipping & Consignment Dispatch Policy</span>
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">1. Dispatch Origin & Packaging</h3>
                <p>
                  All YS GoRides engine lubricant orders are packed and dispatched directly from our central warehouse depot located in <strong>Kamtaul, Darbhanga, Bihar - {settings.pincode}</strong>. Products are shipped in tamper-proof reinforced boxes with security tape to prevent any leakage or transit damage.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">2. Delivery Timelines</h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-400">
                  <li><strong>Bihar & Neighbouring Districts:</strong> 2 to 4 business days.</li>
                  <li><strong>North & Central India:</strong> 3 to 6 business days.</li>
                  <li><strong>South, East & Western India:</strong> 4 to 7 business days.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">3. Shipping Rates & Free Delivery</h3>
                <p>
                  Orders with a total cart value equal to or exceeding <strong>₹{settings.freeShippingThreshold}</strong> qualify for <strong>100% FREE Delivery</strong> across India. For orders below this threshold, a flat delivery fee of <strong>₹{settings.shippingFee}</strong> applies.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">4. Tracking & Courier Partners</h3>
                <p>
                  We partner with premier Indian logistics carriers including Delhivery, DTDC, and Blue Dart. Once your parcel leaves the Kamtaul depot, an Air Waybill (AWB) number is generated and sent via SMS/WhatsApp for live tracking on our Track Order page.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 2. RETURNS & REFUNDS */}
        {activeTab === 'return' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-red-500" />
              <span>7-Day Return, Replacement & Refund Policy</span>
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">1. 7-Day Replacement Window</h3>
                <p>
                  We offer a <strong>7-day replacement guarantee</strong> for any item that arrives damaged, leaking, defective, or incorrect. Because engine oils are performance automotive fluids, products are only eligible for return or replacement if the tamper-evident cap seal is intact and unopened.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">2. Conditions for Return</h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-400">
                  <li>The bottle cap security seal must NOT be broken or tampered with.</li>
                  <li>The product must be in its original packaging with all labels intact.</li>
                  <li>Proof of purchase (invoice or order ID) is required.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">3. Refund Processing</h3>
                <p>
                  Once our Kamtaul inspection team receives and verifies the returned package, approved refunds are initiated within <strong>24 to 48 hours</strong> back to the original payment source (UPI / Bank Account / Card).
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-400">
                  Need assistance with a damaged transit package? Contact our direct support line at <strong>+91 {settings.phone}</strong> or email <strong>{settings.email}</strong> with photos of the package.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 3. PRIVACY POLICY */}
        {activeTab === 'privacy' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-red-500" />
              <span>Privacy & Data Protection Policy</span>
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">1. Information We Collect</h3>
                <p>
                  When you place an order or create an account with YS GoRides, we collect your name, delivery address, mobile number, and email. This data is strictly utilized to process your order, generate your GST tax invoice, and communicate tracking milestones.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">2. Payment Security</h3>
                <p>
                  YS GoRides does not store or process sensitive credit/debit card numbers or UPI PINs on our servers. All transactions are securely routed through PCI-DSS Level-1 certified Indian payment gateways utilizing 256-bit SSL encryption.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">3. Zero Spam Guarantee</h3>
                <p>
                  We will never sell, rent, or lease your personal contact details to third-party marketing companies. You will only receive messages directly related to your lubricants order and occasional verified promotional offers.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 4. TERMS & CONDITIONS */}
        {activeTab === 'terms' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-red-500" />
              <span>Terms & Conditions of Service</span>
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-white mb-1">1. Product Usage & Engine Compatibility</h3>
                <p>
                  Customers are responsible for ensuring that the chosen lubricant viscosity (e.g. SAE 20W-40) and performance specification (JASO MA2 / API SM) complies with their vehicle manufacturer's recommended service manual.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">2. Pricing & GST Compliance</h3>
                <p>
                  All listed prices on the YS GoRides store are quoted in Indian Rupees (INR) and are inclusive of 18% Goods and Services Tax (GST). Tax invoices with GSTIN will be provided for all shipments.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white mb-1">3. Jurisdiction</h3>
                <p>
                  Any legal dispute or claim arising from purchase on this website shall be subject to the exclusive jurisdiction of the competent courts in Darbhanga, Bihar, India.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* 5. FAQ */}
        {activeTab === 'faq' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-red-500" />
              <span>Frequently Asked Questions</span>
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                <h3 className="text-sm font-bold text-white">What does 20W40 mean for my motorcycle?</h3>
                <p className="text-slate-400">
                  20W40 indicates multigrade viscosity. "20W" represents the cold flow property for easy morning startups, and "40" represents the protective high-temperature viscosity in Indian summer traffic.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                <h3 className="text-sm font-bold text-white">How often should I change YS GoRides 4T Engine Oil?</h3>
                <p className="text-slate-400">
                  For optimal engine cleanliness and smooth clutch engagement, we recommend changing the engine oil every 2,500 to 3,000 km or every 4 months, whichever comes first.
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-1.5">
                <h3 className="text-sm font-bold text-white">Can I buy in bulk for my auto workshop in Bihar?</h3>
                <p className="text-slate-400">
                  Yes! We supply retail packs and bulk cartons directly from our Kamtaul Central Depot. Contact us via WhatsApp or email info@ysgorides.com for dealer and mechanic wholesale pricing.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ShippingPolicyPage: React.FC<{ setActivePage?: (p: string) => void }> = ({
  setActivePage,
}) => <PolicyPages initialTab="shipping" setActivePage={setActivePage} />;

export const ReturnPolicyPage: React.FC<{ setActivePage?: (p: string) => void }> = ({
  setActivePage,
}) => <PolicyPages initialTab="return" setActivePage={setActivePage} />;

export const PrivacyPolicyPage: React.FC<{ setActivePage?: (p: string) => void }> = ({
  setActivePage,
}) => <PolicyPages initialTab="privacy" setActivePage={setActivePage} />;

export const TermsPage: React.FC<{ setActivePage?: (p: string) => void }> = ({
  setActivePage,
}) => <PolicyPages initialTab="terms" setActivePage={setActivePage} />;

export const FaqPage: React.FC<{ setActivePage?: (p: string) => void }> = ({
  setActivePage,
}) => <PolicyPages initialTab="faq" setActivePage={setActivePage} />;
