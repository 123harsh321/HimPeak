import { X, Calendar, MapPin, Users, Trash2, Briefcase } from 'lucide-react';

export default function MyBookingsModal({ isOpen, bookings, onClose, onCancelBooking }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-teal-600" />
            <h2 className="font-display text-lg font-extrabold text-slate-900">
              My Trip Reservations ({bookings.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {bookings.length === 0 ? (
            <div className="py-12 text-center">
              <Briefcase className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-3 font-display text-base font-bold text-slate-900">
                No reservations yet
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Explore our Himachal & Uttarakhand packages and reserve your dates in seconds.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((b) => (
                <div
                  key={b.bookingId}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-bold text-teal-800">
                        {b.bookingId} • {b.status}
                      </span>
                      <h3 className="mt-1.5 font-display text-base font-bold text-slate-900">
                        {b.packageTitle}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelBooking(b.bookingId)}
                      title="Cancel reservation"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-teal-600" />
                      {b.travelDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-teal-600" />
                      Pickup: {b.pickupCity}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-teal-600" />
                      {b.adults} Adults{b.children > 0 ? `, ${b.children} Child` : ''}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {b.stayTier} Stay
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5 text-xs">
                    <span className="text-slate-500">
                      Total: <strong className="text-slate-900">₹{b.totalAmount.toLocaleString('en-IN')}</strong>
                    </span>
                    <span className="font-bold text-teal-700">
                      Paid: ₹{b.advanceAmount.toLocaleString('en-IN')}
                      {b.paymentMethod ? ` (${b.paymentMethod})` : ''}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
