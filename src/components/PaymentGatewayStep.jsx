import { useState } from 'react';
import {
  Smartphone,
  CreditCard,
  Landmark,
  Lock,
  ArrowLeft,
  QrCode,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

const UPI_APPS = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI'];
const BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra'];

export default function PaymentGatewayStep({
  amount,
  packageTitle,
  customerName,
  customerEmail,
  customerPhone,
  onBack,
  onSuccess,
  submitting,
  errorMsg,
}) {
  const [method, setMethod] = useState('UPI');
  const [upiMode, setUpiMode] = useState('id'); // 'id' | 'qr'
  const [upiApp, setUpiApp] = useState('Google Pay');
  const [upiId, setUpiId] = useState('');

  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState(customerName || '');

  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [localError, setLocalError] = useState('');
  const [processing, setProcessing] = useState(false);

  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const handleRazorpayLive = () => {
    if (!window.Razorpay || !razorpayKey) return false;
    const options = {
      key: razorpayKey,
      amount: amount * 100,
      currency: 'INR',
      name: 'HimPeak Travels',
      description: `25% Advance — ${packageTitle}`,
      prefill: {
        name: customerName,
        email: customerEmail,
        contact: customerPhone,
      },
      theme: { color: '#0f766e' },
      handler: (response) => {
        onSuccess({
          paymentMethod: 'Razorpay',
          paymentReference: response.razorpay_payment_id || `RZP-${Date.now()}`,
        });
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
    return true;
  };

  const handlePaySubmit = (e) => {
    e.preventDefault();
    setLocalError('');

    if (razorpayKey && window.Razorpay) {
      handleRazorpayLive();
      return;
    }

    if (method === 'UPI' && upiMode === 'id') {
      if (!upiId.trim() || !upiId.includes('@')) {
        setLocalError('Please enter a valid UPI ID (e.g. name@okhdfcbank) or scan the QR code.');
        return;
      }
    }

    if (method === 'Card') {
      const cleanCard = cardNumber.replace(/\s/g, '');
      if (cleanCard.length < 16) {
        setLocalError('Please enter a valid 16-digit card number.');
        return;
      }
      if (cardExpiry.length < 5 || cardCvv.length < 3) {
        setLocalError('Please enter a valid expiry date (MM/YY) and 3-digit CVV.');
        return;
      }
    }

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const txRef = `PAY-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      const methodLabel =
        method === 'UPI'
          ? `UPI (${upiMode === 'qr' ? 'QR Scan' : upiApp})`
          : method === 'Card'
            ? `Card (•••• ${cardNumber.replace(/\s/g, '').slice(-4)})`
            : `NetBanking (${selectedBank})`;

      onSuccess({
        paymentMethod: methodLabel,
        paymentReference: txRef,
      });
    }, 1200);
  };

  const isBusy = processing || submitting;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isBusy}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Edit Trip Details</span>
        </button>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-700">
          <Lock className="h-3 w-3" />
          256-Bit SSL Checkout
        </span>
      </div>

      {/* Amount Banner */}
      <div className="flex items-center justify-between rounded-2xl bg-slate-900 px-5 py-4 text-white">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-teal-300 font-semibold">
            25% Reservation Advance
          </p>
          <p className="mt-0.5 text-xs text-slate-300 line-clamp-1">{packageTitle}</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-extrabold text-white">
            ₹{amount.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Method Tabs */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: 'UPI', label: 'UPI / QR', icon: Smartphone },
          { id: 'Card', label: 'Card', icon: CreditCard },
          { id: 'NetBanking', label: 'NetBanking', icon: Landmark },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = method === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMethod(tab.id);
                setLocalError('');
              }}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border py-3 text-xs font-bold transition cursor-pointer ${
                active
                  ? 'border-teal-600 bg-teal-50/70 text-teal-800 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? 'text-teal-600' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Payment Form */}
      <form onSubmit={handlePaySubmit} className="space-y-4">
        {method === 'UPI' && (
          <div className="rounded-2xl border border-slate-200 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUpiMode('id')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    upiMode === 'id' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  Enter UPI ID
                </button>
                <button
                  type="button"
                  onClick={() => setUpiMode('qr')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    upiMode === 'qr' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <QrCode className="h-3.5 w-3.5" />
                  Scan QR Code
                </button>
              </div>
            </div>

            {upiMode === 'id' ? (
              <>
                <div className="flex flex-wrap gap-2">
                  {UPI_APPS.map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setUpiApp(app)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition cursor-pointer ${
                        upiApp === app
                          ? 'border-teal-600 bg-teal-50 text-teal-800'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Your {upiApp} UPI ID *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ananya@okhdfcbank or 9876543210@ybl"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center rounded-xl bg-slate-50 p-4 text-center">
                <div className="flex h-32 w-32 items-center justify-center rounded-2xl border-2 border-dashed border-teal-500 bg-white p-3 shadow-sm">
                  <QrCode className="h-24 w-24 text-slate-800" />
                </div>
                <p className="mt-3 text-xs font-bold text-slate-800">
                  Scan with Google Pay, PhonePe, Paytm or BHIM
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Merchant UPI: <span className="font-semibold text-teal-700">himpeak@icici</span> • Amount: ₹{amount.toLocaleString('en-IN')}
                </p>
              </div>
            )}
          </div>
        )}

        {method === 'Card' && (
          <div className="rounded-2xl border border-slate-200 p-4 space-y-3.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>Credit / Debit Card</span>
              <span>Visa • Mastercard • RuPay</span>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Card Number *</label>
              <input
                type="text"
                inputMode="numeric"
                placeholder="4532 XXXX XXXX 1234"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-teal-600 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Expiry (MM/YY) *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="08/28"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">CVV *</label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="•••"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Name on Card *</label>
              <input
                type="text"
                placeholder="ANANYA VERMA"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>
        )}

        {method === 'NetBanking' && (
          <div className="rounded-2xl border border-slate-200 p-4 space-y-3">
            <label className="block text-xs font-bold text-slate-700">Select Your Bank</label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {BANKS.map((bank) => (
                <button
                  key={bank}
                  type="button"
                  onClick={() => setSelectedBank(bank)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    selectedBank === bank
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{bank}</span>
                  {selectedBank === bank && <CheckCircle2 className="h-4 w-4 text-teal-600" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {(localError || errorMsg) && (
          <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
            {localError || errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={isBusy}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25 hover:bg-rose-600 disabled:opacity-60 transition cursor-pointer"
        >
          {isBusy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{processing ? 'Processing Payment...' : 'Confirming Booking...'}</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4" />
              <span>Pay ₹{amount.toLocaleString('en-IN')} Securely</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
