import { X, MapPin, Clock, Star, Check, XCircle, CalendarCheck } from 'lucide-react';
import SafeImage from './SafeImage';

export default function PackageModal({ pkg, onClose, onBook }) {
  if (!pkg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
        {/* Header Image */}
        <div className="relative h-56 shrink-0 sm:h-64">
          <SafeImage src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/60 text-white backdrop-blur-md hover:bg-slate-900 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-teal-600 px-3 py-1 font-bold">{pkg.state}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                <Clock className="h-3.5 w-3.5" />
                {pkg.duration}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              {pkg.title}
            </h2>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Pickup Cities */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <MapPin className="h-4 w-4 text-teal-600" />
            <span className="font-semibold text-slate-800">Available Pickups:</span>
            {pkg.pickupCities.map((city) => (
              <span key={city} className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                {city}
              </span>
            ))}
          </div>

          {/* Highlights */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Trip Highlights</h3>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pkg.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Day-by-Day Itinerary */}
          <div>
            <h3 className="font-display text-base font-bold text-slate-900">Day-by-Day Itinerary</h3>
            <div className="mt-3 space-y-3">
              {pkg.itinerary.map((step) => (
                <div
                  key={step.day}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-lg bg-teal-600 px-2.5 py-0.5 text-xs font-bold text-white">
                      {step.day}
                    </span>
                    <h4 className="font-display text-sm font-bold text-slate-900">{step.title}</h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-teal-50/60 p-4 ring-1 ring-teal-100">
              <h4 className="font-display text-sm font-bold text-teal-900">What’s Included</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {pkg.inclusions.map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-rose-50/50 p-4 ring-1 ring-rose-100">
              <h4 className="font-display text-sm font-bold text-rose-900">Not Included</h4>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {pkg.exclusions.map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="flex flex-col gap-3 border-t border-slate-100 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs text-slate-400 line-through">
              ₹{pkg.originalPrice.toLocaleString('en-IN')}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-extrabold text-slate-900">
                ₹{pkg.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-500">per person (25% advance to reserve)</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onBook(pkg)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-rose-500/25 hover:bg-rose-600 transition cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book & Reserve Now</span>
          </button>
        </div>
      </div>
    </div>
  );
}
