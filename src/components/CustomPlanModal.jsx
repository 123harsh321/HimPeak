import { useState } from 'react';
import { X, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function CustomPlanModal({ isOpen, onClose }) {
  const [region, setRegion] = useState('Both Himachal & Uttarakhand');
  const [days, setDays] = useState('5–6 Days');
  const [travellers, setTravellers] = useState('2–4 People');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    if (supabase) {
      const { error } = await supabase.from('custom_inquiries').insert([
        {
          region,
          duration: days,
          group_size: travellers,
          full_name: name,
          phone,
          message,
        },
      ]);

      if (error) {
        setSubmitting(false);
        setErrorMsg('Could not submit your inquiry. Please try again.');
        return;
      }
    }

    setSubmitting(false);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-teal-600" />
            <h3 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
              Custom Trip Request Received!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you, <span className="font-semibold text-slate-800">{name}</span>. Our Shimla travel specialist will call or WhatsApp you on{' '}
              <span className="font-semibold text-slate-800">{phone}</span> within 30 minutes with a tailored itinerary.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 w-full rounded-xl bg-teal-700 py-3 text-sm font-bold text-white hover:bg-teal-800 cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Custom Itinerary
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900">
              Plan Your Custom Mountain Trip
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Tell us your preferences and our Himachal experts will craft a personalized quote.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Preferred Region</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                >
                  <option>Himachal Pradesh (Shimla, Manali, Spiti, Kasol)</option>
                  <option>Uttarakhand (Nainital, Rishikesh, Mussoorie, Auli)</option>
                  <option>Both Himachal & Uttarakhand</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Duration</label>
                  <select
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  >
                    <option>3–4 Days</option>
                    <option>5–6 Days</option>
                    <option>7–9 Days</option>
                    <option>10+ Days</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Group Size</label>
                  <select
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  >
                    <option>2 People (Couple)</option>
                    <option>2–4 People</option>
                    <option>5–8 People (Family)</option>
                    <option>9+ People (Group)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kabir Malhotra"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Mention travel month, pickup city, or places you want to include..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/20 hover:bg-rose-600 disabled:opacity-60 transition cursor-pointer"
              >
                {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>{submitting ? 'Sending Inquiry...' : 'Get Free Custom Quote'}</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
