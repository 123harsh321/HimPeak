import { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Calendar, Users, MapPin, Sparkles, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

const TIER_ADDONS = {
  Standard: 0,
  Deluxe: 2500,
  Luxury: 5500,
};

const TODAY_ISO = new Date().toISOString().split('T')[0];
const DEFAULT_START_DATE = new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0];

export default function BookingModal({ pkg, initialDate, initialGuests, onClose, onConfirmBooking }) {
  const defaultDate = initialDate || DEFAULT_START_DATE;

  const [travelDate, setTravelDate] = useState(defaultDate);
  const [adults, setAdults] = useState(initialGuests || 2);
  const [children, setChildren] = useState(0);
  const [pickupCity, setPickupCity] = useState(pkg?.pickupCities?.[0] || 'Delhi');
  const [stayTier, setStayTier] = useState('Deluxe');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRecord, setConfirmedRecord] = useState(null);

  if (!pkg) return null;

  const perPersonPrice = pkg.price + TIER_ADDONS[stayTier];
  const childPrice = Math.round(perPersonPrice * 0.6);
  const totalAmount = adults * perPersonPrice + children * childPrice;
  const advanceAmount = Math.round(totalAmount * 0.25);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const bookingId = `HVP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    if (supabase) {
      const { error } = await supabase.from('bookings').insert([
        {
          booking_id: bookingId,
          package_id: pkg.id,
          package_title: pkg.title,
          state: pkg.state,
          duration: pkg.duration,
          travel_date: travelDate,
          adults,
          children,
          pickup_city: pickupCity,
          stay_tier: stayTier,
          full_name: fullName,
          phone,
          email,
          notes,
          total_amount: totalAmount,
          advance_amount: advanceAmount,
          status: 'Confirmed',
        },
      ]);

      if (error) {
        setSubmitting(false);
        setErrorMsg('Could not save your reservation. Please try again.');
        return;
      }
    }

    const record = {
      bookingId,
      packageId: pkg.id,
      packageTitle: pkg.title,
      state: pkg.state,
      duration: pkg.duration,
      travelDate,
      adults,
      children,
      pickupCity,
      stayTier,
      fullName,
      phone,
      email,
      notes,
      totalAmount,
      advanceAmount,
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setSubmitting(false);
    setConfirmedRecord(record);
    onConfirmBooking(record);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmedRecord ? (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <span className="mt-4 inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
              Reservation Confirmed
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
              Pack Your Bags, {confirmedRecord.fullName}!
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Your trip reservation has been locked in. Our Shimla trip coordinator will reach out on{' '}
              <span className="font-semibold text-slate-800">{confirmedRecord.phone}</span> with your stay & driver voucher.
            </p>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left text-sm space-y-2.5">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Booking Reference</span>
                <span className="font-display font-extrabold text-teal-700">
                  {confirmedRecord.bookingId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Package</span>
                <span className="font-semibold text-slate-900 text-right max-w-xs">
                  {confirmedRecord.packageTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Departure Date</span>
                <span className="font-semibold text-slate-900">{confirmedRecord.travelDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pickup & Tier</span>
                <span className="font-semibold text-slate-900">
                  {confirmedRecord.pickupCity} • {confirmedRecord.stayTier} Stay
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Travellers</span>
                <span className="font-semibold text-slate-900">
                  {confirmedRecord.adults} Adults
                  {confirmedRecord.children > 0 ? `, ${confirmedRecord.children} Children` : ''}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="font-semibold text-slate-700">25% Reservation Advance</span>
                <span className="font-display text-base font-extrabold text-rose-600">
                  ₹{confirmedRecord.advanceAmount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Total Package Value</span>
                <span>₹{confirmedRecord.totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-teal-700 py-3 text-sm font-bold text-white hover:bg-teal-800 transition cursor-pointer"
            >
              Done & View My Bookings
            </button>
          </div>
        ) : (
          <>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Reserve Your Mountain Trip
              </span>
              <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900 sm:text-2xl pr-8">
                {pkg.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {pkg.state} • {pkg.duration}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Trip Details Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Calendar className="h-3.5 w-3.5 text-teal-600" />
                    Preferred Start Date
                  </label>
                  <input
                    type="date"
                    required
                    min={TODAY_ISO}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" />
                    Pickup City
                  </label>
                  <select
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  >
                    {pkg.pickupCities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Travellers & Stay Tier */}
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Users className="h-3.5 w-3.5 text-teal-600" />
                    Adults (12+)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={adults}
                    onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Children (5–11)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
                    <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                    Stay Category
                  </label>
                  <select
                    value={stayTier}
                    onChange={(e) => setStayTier(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  >
                    <option value="Standard">Standard (Base)</option>
                    <option value="Deluxe">Deluxe (+₹2,500/p)</option>
                    <option value="Luxury">Luxury (+₹5,500/p)</option>
                  </select>
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ananya Verma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    WhatsApp / Phone Number *
                  </label>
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
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ananya@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Special Requests (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Innova Crysta upgrade, honeymoon cake, Jain food"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
                />
              </div>

              {/* Price Summary */}
              <div className="rounded-2xl bg-teal-50/70 p-4 ring-1 ring-teal-200/70">
                <div className="flex items-center justify-between text-sm text-slate-700">
                  <span>
                    Total Package ({adults} Adult{adults > 1 ? 's' : ''}
                    {children > 0 ? `, ${children} Child` : ''})
                  </span>
                  <span className="font-bold text-slate-900">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-teal-800">Payable to Reserve (25% Advance)</span>
                  <span className="font-display text-lg font-extrabold text-rose-600">
                    ₹{advanceAmount.toLocaleString('en-IN')}
                  </span>
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-teal-800">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Free date rescheduling up to 7 days before departure. Zero hidden taxes.</span>
                </p>
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25 hover:bg-rose-600 disabled:opacity-60 transition cursor-pointer"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {submitting
                    ? 'Saving Reservation...'
                    : `Confirm Reservation • ₹${advanceAmount.toLocaleString('en-IN')} Advance`}
                </span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
