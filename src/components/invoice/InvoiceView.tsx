import React from 'react';
import { Printer, Download, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Order } from '../../types';
import { useStore } from '../../context/StoreContext';
import { BrandLogo } from '../common/BrandLogo';

interface InvoiceViewProps {
  order: Order;
  onBack?: () => void;
}

export const InvoiceView: React.FC<InvoiceViewProps> = ({ order, onBack }) => {
  const { settings } = useStore();

  const handlePrint = () => {
    window.print();
  };

  const invoiceNumber = `INV-${order.orderNumber.replace('YS-', '')}`;
  const isBiharCustomer = order.shippingAddress.state?.toLowerCase().includes('bihar');
  const cgstAmount = isBiharCustomer ? order.taxAmount / 2 : 0;
  const sgstAmount = isBiharCustomer ? order.taxAmount / 2 : 0;
  const igstAmount = !isBiharCustomer ? order.taxAmount : 0;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6">
      {/* Top Action Bar (hidden on print) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-2 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          )}
          <div>
            <h3 className="text-sm font-bold text-white">
              Official Tax Invoice: {invoiceNumber}
            </h3>
            <p className="text-xs text-slate-400">Order ID: {order.orderNumber}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-all shadow-lg shadow-red-950"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Invoice Sheet */}
      <div className="invoice-printable bg-white text-slate-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white font-black text-sm">
                YS
              </div>
              <span className="text-xl font-black text-slate-900 tracking-wider">
                YS GoRides
              </span>
            </div>
            <p className="text-xs text-slate-600 font-semibold">
              Automotive Lubricants & Performance Engine Oils
            </p>
            <p className="text-[11px] text-slate-500 max-w-xs">
              Factory Depot: {settings.address}, {settings.city}, {settings.state} - {settings.pincode}
              <br />
              Phone: +91 {settings.phone} | Email: {settings.email}
              <br />
              GSTIN: 10AAECY8920K1ZX
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full uppercase mb-1">
              TAX INVOICE
            </span>
            <p className="text-sm font-bold text-slate-900">Invoice No: {invoiceNumber}</p>
            <p className="text-xs text-slate-600">
              Date: {new Date(order.createdAt).toLocaleDateString('en-IN')}
            </p>
            <p className="text-xs text-slate-600">
              Payment: {order.paymentMethod} ({order.paymentStatus})
            </p>
          </div>
        </div>

        {/* Bill To / Ship To */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-slate-200 text-xs">
          <div>
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
              Billed & Shipped To:
            </h4>
            <p className="font-bold text-slate-900">{order.customer.name}</p>
            <p className="text-slate-600">{order.shippingAddress.street}</p>
            {order.shippingAddress.landmark && (
              <p className="text-slate-600">Landmark: {order.shippingAddress.landmark}</p>
            )}
            <p className="text-slate-600">
              {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
            </p>
            <p className="text-slate-600">Phone: {order.customer.phone}</p>
            <p className="text-slate-600">Email: {order.customer.email}</p>
          </div>

          <div className="sm:text-right">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] mb-1.5">
              Shipping & Order Logistics:
            </h4>
            <p className="text-slate-700">
              <strong>Order ID:</strong> {order.orderNumber}
            </p>
            <p className="text-slate-700">
              <strong>Courier Partner:</strong> {order.courierPartner || 'Delhivery Express'}
            </p>
            <p className="text-slate-700">
              <strong>AWB / Tracking:</strong> {order.trackingNumber || 'Pending Generation'}
            </p>
            <p className="text-slate-700">
              <strong>Dispatch Origin:</strong> Kamtaul Central Warehouse (Bihar)
            </p>
          </div>
        </div>

        {/* Product Items Table */}
        <div className="py-6 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-900 bg-slate-50 text-slate-900">
                <th className="py-2.5 px-3 font-bold">#</th>
                <th className="py-2.5 px-3 font-bold">Item Description</th>
                <th className="py-2.5 px-3 font-bold">Pack / SKU</th>
                <th className="py-2.5 px-3 font-bold">HSN Code</th>
                <th className="py-2.5 px-3 font-bold text-center">Qty</th>
                <th className="py-2.5 px-3 font-bold text-right">Unit Price (₹)</th>
                <th className="py-2.5 px-3 font-bold text-right">Total (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {order.items.map((item, index) => (
                <tr key={index} className="text-slate-700">
                  <td className="py-3 px-3">{index + 1}</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    {item.productName}
                  </td>
                  <td className="py-3 px-3 font-mono">{item.variantSize} ({item.sku})</td>
                  <td className="py-3 px-3 font-mono">27101980</td>
                  <td className="py-3 px-3 text-center font-bold">{item.quantity}</td>
                  <td className="py-3 px-3 text-right">₹{item.price}</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900">
                    ₹{item.subtotal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Calculation Breakdown */}
        <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row justify-between gap-6 text-xs">
          <div className="max-w-xs space-y-2">
            <p className="font-bold text-slate-900">Tax Summary (GST 18%):</p>
            {isBiharCustomer ? (
              <div className="space-y-1 text-slate-600">
                <p>CGST (9%): ₹{cgstAmount.toFixed(2)}</p>
                <p>SGST (9%): ₹{sgstAmount.toFixed(2)}</p>
              </div>
            ) : (
              <p className="text-slate-600">IGST (18%): ₹{igstAmount.toFixed(2)}</p>
            )}
            <p className="text-[10px] text-slate-500 pt-2">
              *Prices are inclusive of applicable Goods and Services Tax under Indian Automotive Lubricant schedule.
            </p>
          </div>

          <div className="w-full sm:w-64 space-y-2 text-right">
            <div className="flex justify-between text-slate-600">
              <span>Item Subtotal:</span>
              <span className="font-semibold">₹{order.subtotal}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Coupon Discount ({order.couponCode}):</span>
                <span>-₹{order.discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Shipping / Logistics:</span>
              <span>{order.shippingFee === 0 ? 'FREE' : `₹${order.shippingFee}`}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-black text-sm pt-2 border-t border-slate-300">
              <span>Grand Total:</span>
              <span className="text-red-700">₹{order.totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Footer & Authorized Signatory */}
        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-end justify-between gap-6 text-xs text-slate-500">
          <div>
            <p className="font-bold text-slate-800">Thank you for choosing YS GoRides!</p>
            <p>For lubricant support or queries: info@ysgorides.com | +91 7013901595</p>
          </div>

          <div className="text-center sm:text-right">
            <div className="w-36 border-b border-slate-400 mb-1 mx-auto sm:ml-auto" />
            <p className="font-bold text-slate-900">YS GoRides Authorised Signatory</p>
            <p className="text-[10px] text-slate-400">Kamtaul, Darbhanga (Bihar)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
