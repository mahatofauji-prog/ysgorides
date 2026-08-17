import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  Building,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { settings, showToast } = useStore();

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      showToast('success', 'Message sent successfully! Our Kamtaul support desk will respond shortly.');
      setContactForm({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      });
      setIsSubmitting(false);
    }, 600);
  };

  const waUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello YS GoRides, I am contacting you regarding engine oil purchase and dealership inquiries in Bihar.'
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-red-500 uppercase tracking-widest font-mono">
          Reach Our Depot Team
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Contact YS GoRides Central Depot
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Have queries regarding oil compatibility, order tracking, bulk mechanic rates, or dealership? Get in touch with our team in Kamtaul.
        </p>
      </div>

      {/* Main Grid: Contact Details & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Info & Location Card (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Main Info Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
              Factory Depot Information
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Central Distribution Depot</strong>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">
                    {settings.address}, {settings.city}, {settings.state}, {settings.country} - {settings.pincode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Direct Phone Line</strong>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-red-400 hover:text-red-300 font-mono font-bold block mt-0.5 text-sm"
                  >
                    +91 {settings.phone}
                  </a>
                  <span className="text-[11px] text-slate-500">Available Mon-Sat 9AM-8PM</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Official Email</strong>
                  <a
                    href={`mailto:${settings.email}`}
                    className="text-red-400 hover:text-red-300 font-mono block mt-0.5"
                  >
                    {settings.email}
                  </a>
                  <span className="text-[11px] text-slate-500">For dealer queries & invoices</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white text-sm block">Operating Hours</strong>
                  <p className="text-slate-400 mt-0.5">{settings.businessHours}</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action */}
            <div className="pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-950 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 {settings.whatsappNumber})</span>
              </a>
            </div>
          </div>

          {/* Depot Location visual guide */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Building className="w-4 h-4 text-red-500" />
              <span>Darbhanga & Bihar Regional Logistics Hub</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Located in Kamtaul, our central facility coordinates fast dispatches across Darbhanga, Madhubani, Samastipur, Muzaffarpur, Sitamarhi, Patna, and nationwide through premier surface logistics partners.
            </p>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex items-center gap-2 font-mono">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Express dispatches with Delhivery, DTDC, & Trackon</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact & Dealership Form (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-400 mt-1">
              Fill out the form below and our technical or distribution team will contact you within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="e.g. Anand Kumar"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="e.g. anand@example.com"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Topic / Purpose *
                </label>
                <select
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500"
                >
                  <option value="General Inquiry">General Product Inquiry</option>
                  <option value="Workshop Wholesale">Workshop / Garage Wholesale Supply</option>
                  <option value="Dealership Application">Dealership & Distribution</option>
                  <option value="Order Tracking Help">Order Tracking & Consignment</option>
                  <option value="Technical Question">Engine Oil Viscosity / Spec Question</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Your Message / Requirement *
              </label>
              <textarea
                required
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                placeholder="Please describe your query, bike model, or bulk order quantity..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-xs shadow-xl shadow-red-950 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Sending Message...' : 'Submit Message to Kamtaul Depot'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
