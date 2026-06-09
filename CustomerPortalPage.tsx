import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Package, Clock, ShieldCheck, Wallet, ChevronRight, Mail, MessageCircle,
  AlertCircle, Info, RotateCcw, Repeat, Camera, Check
} from 'lucide-react';

type Step = 'verify' | 'choose' | 'details' | 'done';

export default function CustomerPortalPage() {
  const { darkMode } = useApp();
  const [step, setStep] = useState<Step>('verify');
  const [orderId, setOrderId] = useState('');
  const [contact, setContact] = useState('');
  const [requestType, setRequestType] = useState<'return' | 'exchange' | null>(null);
  const [selectedItem, setSelectedItem] = useState(0);
  const [reason, setReason] = useState('');
  const [exchangeSize, setExchangeSize] = useState('');
  const [exchangeColor, setExchangeColor] = useState('');
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderVerified, setOrderVerified] = useState(false);

  const steps = [
    { num: 1, key: 'verify' as const, label: 'Verify' },
    { num: 2, key: 'choose' as const, label: 'Choose' },
    { num: 3, key: 'details' as const, label: 'Details' },
    { num: 4, key: 'done' as const, label: 'Done' },
  ];
  const currentStepIndex = steps.findIndex(s => s.key === step);

  const mockOrder = {
    id: 'ORD-18830',
    date: '2026-06-06',
    items: [
      { name: "Premium Men's Lycra Stretch Baggy Whisker Wash Denim L Blue (x1)", size: '32', color: 'L_blue', price: 1499, sku: 'J08AKLBLUE32' },
    ],
    total: 1499,
    status: 'Delivered',
  };

  const resetFlow = () => {
    setStep('verify');
    setOrderId('');
    setContact('');
    setRequestType(null);
    setSelectedItem(0);
    setReason('');
    setExchangeSize('');
    setExchangeColor('');
    setUploadedImages([]);
    setNotes('');
    setOrderVerified(false);
  };

  const handleVerify = () => {
    if (!orderId || !contact) return;
    setOrderVerified(true);
    setStep('choose');
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setStep('done');
    }, 1500);
  };

  const handleImageUpload = () => {
    setUploadedImages([...uploadedImages, `product_image_${uploadedImages.length + 1}.jpg`]);
  };

  const reasons = ['Size too large', 'Size too small', 'Color mismatch', 'Defective product', 'Wrong item received', 'Quality not as expected', 'Changed mind'];

  const warmBg = darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-amber-50 to-orange-50';
  const accent = darkMode ? 'bg-amber-900/30 border-amber-700/50' : 'bg-gradient-to-br from-amber-50 to-orange-100 border-amber-200';
  const goldText = darkMode ? 'text-amber-300' : 'text-amber-600';

  return (
    <div className="max-w-[780px] mx-auto space-y-6 animate-fade-in-up pb-8">
      {/* Hero Header */}
      <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-amber-200'} ${warmBg} p-6 sm:p-8 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-40 h-40 bg-orange-200/30 rounded-full blur-3xl -translate-y-10 translate-x-10" />
        <div className="relative z-10 flex items-center gap-4 mb-2">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <Package size={22} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-amber-700 dark:text-amber-400">
              AMHUK / ASHTOM CUSTOMER PORTAL
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-1">
              Easy Returns &amp; Exchanges
            </h1>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Clock, title: '7-Day Window', sub: 'From delivery date', dark: darkMode },
            { icon: ShieldCheck, title: '100% Safe', sub: 'Quality assured pickup', dark: darkMode },
            { icon: Wallet, title: 'Quick Refund', sub: 'To original payment', dark: darkMode },
          ].map((f) => (
            <div
              key={f.title}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${accent}`}
            >
              <div className="w-9 h-9 rounded-lg bg-white/80 dark:bg-gray-700/60 flex items-center justify-center shadow-sm">
                <f.icon size={18} className="text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{f.title}</p>
                <p className={`text-[11px] ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between gap-2 px-2">
        {steps.map((s, i) => {
          const active = currentStepIndex >= i;
          return (
            <div key={s.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all
                  ${active
                    ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20 dark:bg-amber-600 dark:text-white'
                    : 'bg-gray-200 text-gray-400 dark:bg-gray-700 dark:text-gray-500'}
                `}>
                  {active && i < currentStepIndex ? <Check size={16} /> : s.num}
                </div>
                <span className={`text-xs font-medium ${active ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`h-0.5 flex-1 mx-1 rounded-full ${currentStepIndex > i ? 'bg-gray-900 dark:bg-amber-600' : darkMode ? 'bg-gray-700' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* STEP 1: Verify */}
      {step === 'verify' && (
        <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-100'} ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 sm:p-8 shadow-sm`}>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Verify Your Order</h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Enter your Order ID and registered mobile number or email to begin.
            </p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Order ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={orderId}
                onChange={e => setOrderId(e.target.value)}
                placeholder="e.g. #18630"
                className={`w-full px-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                  ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
                    : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10'
                  }`}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                Mobile Number or Email <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={contact}
                onChange={e => setContact(e.target.value)}
                placeholder="9876543210 or you@example.com"
                className={`w-full px-4 py-3.5 rounded-xl border text-sm outline-none transition-all
                  ${darkMode
                    ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20'
                    : 'bg-gray-50 border-gray-200 text-gray-900 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10'
                  }`}
              />
              <p className={`text-[11px] mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                Use the contact you provided at checkout
              </p>
            </div>
          </div>

          <button
            onClick={handleVerify}
            disabled={!orderId || !contact}
            className="mt-6 w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-gray-900/10 dark:bg-amber-600 dark:hover:bg-amber-700 dark:shadow-amber-900/30"
          >
            Continue <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* STEP 2: Choose */}
      {step === 'choose' && orderVerified && (
        <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-100'} ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 sm:p-8 shadow-sm space-y-6`}>
          {/* Heading */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">What would you like to do?</h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Order #{mockOrder.id} verified successfully.
            </p>
          </div>

          {/* Order Details Box */}
          <div className={`rounded-xl border p-5 sm:p-6 ${darkMode ? 'bg-gray-700/40 border-gray-600' : 'bg-gray-50/80 border-gray-200'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Customer:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Devendra Jha</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Order:</span>
                <span className={`font-semibold font-mono ${darkMode ? 'text-white' : 'text-gray-900'}`}>#{mockOrder.id}</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>{contact}</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>+91 87963 22955</span>
              </div>
              <div className="flex gap-2 sm:col-span-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'} flex-shrink-0`}>Product:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Premium Men's Lycra Stretch Baggy Whisker Wash Denim L Blue (x1)</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>SKU:</span>
                <span className={`font-semibold font-mono ${darkMode ? 'text-white' : 'text-gray-900'}`}>{mockOrder.items[0].sku}</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Variant:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>L_blue / 32</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Payment Status:</span>
                <span className={`font-semibold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>PAID</span>
              </div>
              <div className="flex gap-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Fulfillment Status:</span>
                <span className={`font-semibold ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>FULFILLED</span>
              </div>
              <div className="flex gap-2 sm:col-span-2">
                <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Order Date:</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>06 Jun 2026, 01:51 pm</span>
              </div>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Return Card */}
            <div className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all hover:shadow-md
              ${darkMode ? 'bg-gray-700/40 border-gray-600 hover:border-red-500/50' : 'bg-white border-gray-200 hover:border-red-200'}`}>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center shadow-md mb-4">
                  <RotateCcw size={22} className="text-white" />
                </div>
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Return</h3>
                <p className={`text-sm mt-2 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Please note: A reverse shipment charge of <span className="font-semibold text-red-600 dark:text-red-400">₹200 per product</span> will be deducted from your refund amount as per our return policy.
                </p>
              </div>
              <button
                onClick={() => { setRequestType('return'); setStep('details'); }}
                className={`mt-6 flex items-center gap-1 font-semibold transition-colors self-start
                  ${darkMode ? 'text-white hover:text-red-400' : 'text-gray-900 hover:text-red-600'}`}
              >
                Start <ChevronRight size={16} />
              </button>
            </div>

            {/* Exchange Card */}
            <div className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all hover:shadow-md
              ${darkMode ? 'bg-gray-700/40 border-gray-600 hover:border-indigo-500/50' : 'bg-white border-gray-200 hover:border-indigo-200'}`}>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-md mb-4">
                  <Repeat size={22} className="text-white" />
                </div>
                <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Exchange</h3>
                <p className={`text-sm mt-2 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Exchange your product completely <span className="font-semibold text-indigo-600 dark:text-indigo-400">Free of Cost</span>. Simply select your preferred size or color.
                </p>
              </div>
              <button
                onClick={() => { setRequestType('exchange'); setStep('details'); }}
                className={`mt-6 flex items-center gap-1 font-semibold transition-colors self-start
                  ${darkMode ? 'text-white hover:text-indigo-400' : 'text-gray-900 hover:text-indigo-600'}`}
              >
                Start <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Back Link */}
          <button
            onClick={() => setStep('verify')}
            className={`flex items-center gap-1 font-semibold transition-colors
              ${darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-700 hover:text-gray-900'}`}
          >
            <ChevronRight size={16} className="rotate-180" /> Back
          </button>
        </div>
      )}

      {/* STEP 3: Details */}
      {step === 'details' && (
        <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-100'} ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 sm:p-8 shadow-sm space-y-6`}>
          {requestType === 'exchange' ? (
            <>
              {/* Exchange Form */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Exchange Request</h2>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Tell us what you want instead.
                </p>
              </div>

              {/* 2-column form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                {/* Left column - read only */}
                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Customer Name
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    Devendra Jha
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Order ID
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl font-mono text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    #{mockOrder.id}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Mobile Number
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {contact || '+91 87963 22955'}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Email
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm truncate ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {contact || 'ashtomamk@gmail.com'}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Product Name
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    <div className="font-semibold truncate">{mockOrder.items[selectedItem].name}</div>
                    <div className={`text-[11px] font-mono ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      SKU: {mockOrder.items[selectedItem].sku}
                    </div>
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Requested Size
                  </label>
                  <select
                    value={exchangeSize}
                    onChange={e => setExchangeSize(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  >
                    <option value="">Select size</option>
                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Payment Status
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm font-semibold ${darkMode ? 'bg-gray-700/50 text-emerald-400' : 'bg-gray-50 text-emerald-600'}`}>
                    PAID
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Order Date
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    06 Jun 2026, 01:51 pm
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Current Size
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {mockOrder.items[selectedItem].size}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Current Colour
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {mockOrder.items[selectedItem].color}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Requested Colour
                  </label>
                  <select
                    value={exchangeColor}
                    onChange={e => setExchangeColor(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  >
                    <option value="">Select color</option>
                    {['Black', 'White', 'Navy', 'Beige', 'Charcoal', 'Red', 'Green', 'Gold', 'Silver', 'Brown', 'Pink', 'Maroon'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Reason for Exchange
                  </label>
                  <select
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  >
                    <option value="">Select a reason</option>
                    {reasons.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Additional Comments <span className="font-normal normal-case tracking-normal text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Any additional comments about your exchange request..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all resize-none h-28
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Product Image
                  </label>
                  <div
                    onClick={handleImageUpload}
                    className={`w-full rounded-xl border-2 border-dashed p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors
                      ${darkMode
                        ? 'border-gray-600 bg-gray-700/30 hover:border-amber-500 text-gray-400'
                        : 'border-gray-300 bg-gray-50/50 hover:border-amber-500 text-gray-500'
                      }`}
                  >
                    {uploadedImages.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {uploadedImages.map((_, i) => (
                          <div key={i} className={`w-16 h-16 rounded-lg flex items-center justify-center ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                            <Camera size={20} className={darkMode ? 'text-gray-500' : 'text-gray-500'} />
                          </div>
                        ))}
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${darkMode ? 'bg-gray-600/50' : 'bg-gray-100'}`}>
                          <Camera size={18} />
                        </div>
                      </div>
                    ) : (
                      <>
                        <Camera size={24} className="text-gray-400" />
                        <p className="text-sm">Click to upload product images</p>
                        <p className="text-[11px]">JPG, PNG (Max 5MB)</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep('choose')}
                  className={`flex-1 py-3.5 rounded-xl border text-sm font-semibold transition-colors
                    ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !reason}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Submit Exchange Request <ChevronRight size={18} /></>
                  )}
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Return Form */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Return Request</h2>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Please provide the details for your return.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Customer Name
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    Devendra Jha
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Order ID
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl font-mono text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    #{mockOrder.id}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Mobile Number
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {contact || '+91 87963 22955'}
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Email
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm truncate ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    {contact || 'ashtomamk@gmail.com'}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Product
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm ${darkMode ? 'bg-gray-700/50 text-white' : 'bg-gray-50 text-gray-900'}`}>
                    <div className="font-semibold truncate">{mockOrder.items[selectedItem].name}</div>
                    <div className={`text-[11px] font-mono mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                      SKU: {mockOrder.items[selectedItem].sku} • Size: {mockOrder.items[selectedItem].size} • Color: {mockOrder.items[selectedItem].color}
                    </div>
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Payment Status
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm font-semibold ${darkMode ? 'bg-gray-700/50 text-emerald-400' : 'bg-gray-50 text-emerald-600'}`}>
                    PAID
                  </div>
                </div>

                <div>
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Refund Amount
                  </label>
                  <div className={`w-full px-4 py-3 rounded-xl text-sm font-bold ${darkMode ? 'bg-gray-700/50 text-amber-400' : 'bg-gray-50 text-amber-700'}`}>
                    ₹{(mockOrder.items[selectedItem].price - 200).toLocaleString()}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Reason for Return
                  </label>
                  <select
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  >
                    <option value="">Select a reason</option>
                    {reasons.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Additional Comments <span className="font-normal normal-case tracking-normal text-gray-400">(Optional)</span>
                  </label>
                  <textarea
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Any additional comments about your return request..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all resize-none h-28
                      ${darkMode
                        ? 'bg-gray-700/50 border-gray-600 text-white focus:border-amber-500'
                        : 'bg-white border-gray-200 text-gray-900 focus:border-amber-500'
                      }`}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={`block text-[11px] font-semibold uppercase tracking-wider mb-1.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Product Image
                  </label>
                  <div
                    onClick={handleImageUpload}
                    className={`w-full rounded-xl border-2 border-dashed p-6 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors
                      ${darkMode
                        ? 'border-gray-600 bg-gray-700/30 hover:border-amber-500 text-gray-400'
                        : 'border-gray-300 bg-gray-50/50 hover:border-amber-500 text-gray-500'
                      }`}
                  >
                    {uploadedImages.length > 0 ? (
                      <div className="flex flex-wrap gap-3">
                        {uploadedImages.map((_, i) => (
                          <div key={i} className={`w-16 h-16 rounded-lg flex items-center justify-center ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
                            <Camera size={20} className={darkMode ? 'text-gray-500' : 'text-gray-500'} />
                          </div>
                        ))}
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center ${darkMode ? 'bg-gray-600/50' : 'bg-gray-100'}`}>
                          <Camera size={18} />
                        </div>
                      </div>
                    ) : (
                      <>
                        <Camera size={24} className="text-gray-400" />
                        <p className="text-sm">Click to upload product images</p>
                        <p className="text-[11px]">JPG, PNG (Max 5MB)</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setStep('choose')}
                  className={`flex-1 py-3.5 rounded-xl border text-sm font-semibold transition-colors
                    ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={submitting || !reason}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm transition-all shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Submit Return Request <ChevronRight size={18} /></>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* STEP 4: Done */}
      {step === 'done' && (
        <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-gray-100'} ${darkMode ? 'bg-gray-800' : 'bg-white'} p-8 shadow-sm text-center`}>
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/30 mb-6">
            <Check size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Request Submitted!</h2>
          <p className={`text-sm mt-2 max-w-md mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Your {requestType === 'return' ? 'return' : 'exchange'} request has been received. A confirmation will be sent to your email and WhatsApp.
          </p>
          <div className={`mt-6 p-4 rounded-xl ${darkMode ? 'bg-gray-700/40' : 'bg-amber-50/50'} inline-block mx-auto`}>
            <p className={`text-[11px] font-semibold uppercase tracking-wider ${goldText}`}>Request ID</p>
            <p className={`text-xl font-mono font-bold mt-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              REQ-{Date.now().toString().slice(-6)}
            </p>
          </div>
          <div className="mt-6">
            <button
              onClick={resetFlow}
              className="px-8 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm transition-all dark:bg-amber-600 dark:hover:bg-amber-700 shadow-lg shadow-gray-900/10"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      )}

      {/* Policy Section */}
      <div className={`rounded-2xl border ${darkMode ? 'border-gray-700' : 'border-amber-200'} ${warmBg} p-6 sm:p-8 space-y-6`}>
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Return &amp; Refund Policy</h3>
          <p className={`text-sm mt-2 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Please review our Return and Exchange Policy carefully before initiating a request. To start a return, enter your order number along with your registered email ID or mobile number.
          </p>
        </div>

        {/* Important Notice */}
        <div className={`rounded-xl border p-5 flex items-start gap-3
          ${darkMode ? 'bg-amber-900/20 border-amber-700/50' : 'bg-amber-50/80 border-amber-200'}`}>
          <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${darkMode ? 'bg-amber-600' : 'bg-amber-100'}`}>
            <AlertCircle size={16} className={darkMode ? 'text-white' : 'text-amber-700'} />
          </div>
          <div>
            <p className={`text-sm font-bold mb-1 ${darkMode ? 'text-amber-300' : 'text-amber-800'}`}>Important Notice</p>
            <ul className={`text-sm space-y-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <li>₹200 reverse shipment charge applies per product.</li>
              <li>COD orders are refunded as Store Credit only.</li>
            </ul>
          </div>
        </div>

        {/* Need Assistance */}
        <div className="pt-4 border-t border-amber-200/50 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            Need Assistance?
          </h3>
          <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            For any return, exchange, refund or pickup-related queries, please contact our support team.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            {/* Support Email */}
            <a href="mailto:ashtomamk@gmail.com" className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md
              ${darkMode ? 'bg-gray-700/60 border-gray-600 hover:border-amber-600' : 'bg-white/80 border-amber-200 hover:border-amber-300'}`}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-white" />
              </div>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-wider ${goldText}`}>Support Email</p>
                <p className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>ashtomamk@gmail.com</p>
              </div>
            </a>

            {/* WhatsApp */}
            <a href="https://wa.me/918796322955" target="_blank" rel="noopener noreferrer" className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md
              ${darkMode ? 'bg-gray-700/60 border-gray-600 hover:border-amber-600' : 'bg-white/80 border-amber-200 hover:border-amber-300'}`}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-wider ${goldText}`}>WhatsApp Now</p>
                <p className={`text-sm font-semibold mt-0.5 ${darkMode ? 'text-white' : 'text-gray-900'}`}>+91 87963 22955</p>
              </div>
            </a>
          </div>

          {/* Response Time */}
          <div className={`mt-3 flex items-center gap-3 p-4 rounded-xl border
            ${darkMode ? 'bg-gray-700/40 border-gray-600' : 'bg-white/60 border-amber-200'}`}>
            <Info size={18} className={darkMode ? 'text-amber-400' : 'text-amber-600'} />
            <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              <span className="font-bold">Response Time:</span> Monday–Saturday | 10:00 AM – 6:00 PM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
