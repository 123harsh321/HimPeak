import { Star, Clock, MapPin, Check, ArrowUpDown, SearchX } from 'lucide-react';
import SafeImage from './SafeImage';

const STATE_TABS = ['All', 'Himachal Pradesh', 'Uttarakhand'];
const STYLE_TABS = [
  'All',
  'Family Vacation',
  'Adventure & Treks',
  'Honeymoon & Couple',
  'Workation & Slow Travel',
];

export default function PackagesExplorer({
  packages,
  selectedState,
  onChangeState,
  selectedCategory,
  onChangeCategory,
  selectedDestination,
  onResetFilters,
  sortBy,
  onChangeSort,
  onSelectPackage,
  onBookPackage,
}) {
  return (
    <section id="packages" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Curated Tour Packages
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Explore Himachal & Uttarakhand
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Choose from ready-to-book mountain itineraries with verified stays, local Himachal drivers, and instant reservation confirmation.
            </p>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <ArrowUpDown className="h-4 w-4 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm focus:border-teal-500 focus:outline-none cursor-pointer"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="days-asc">Duration: Short to Long</option>
            </select>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 lg:flex-row lg:items-center lg:justify-between">
          {/* State Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {STATE_TABS.map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => onChangeState(state)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                  selectedState === state
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {state === 'All' ? 'All States' : state}
              </button>
            ))}
          </div>

          {/* Style Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {STYLE_TABS.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => onChangeCategory(style)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === style
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-500 hover:text-teal-700'
                }`}
              >
                {style === 'All' ? 'All Styles' : style}
              </button>
            ))}
          </div>
        </div>

        {/* Active destination filter chip */}
        {selectedDestination !== 'All Destinations' && (
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
            <span>Filtered by destination:</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
              {selectedDestination}
              <button
                type="button"
                onClick={onResetFilters}
                className="ml-1 text-teal-700 hover:text-teal-950 font-extrabold cursor-pointer"
              >
                ×
              </button>
            </span>
          </div>
        )}

        {/* Package Grid */}
        {packages.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200">
            <SearchX className="h-12 w-12 text-slate-300" />
            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
              No packages match those filters
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try resetting your destination or travel style filter to view all Himachal & Uttarakhand tours.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition cursor-pointer"
            >
              Show All Packages
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div
                  onClick={() => onSelectPackage(pkg)}
                  className="relative h-52 cursor-pointer overflow-hidden"
                >
                  <SafeImage
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-800 backdrop-blur-sm">
                      {pkg.state}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white">
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <MapPin className="h-3.5 w-3.5 text-teal-300" />
                      {pkg.destination}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/70 px-2.5 py-0.5 font-semibold backdrop-blur-sm">
                      <Clock className="h-3 w-3 text-teal-300" />
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-teal-700">{pkg.category}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {pkg.rating} <span className="text-slate-400 font-normal">({pkg.reviews})</span>
                    </span>
                  </div>

                  <h3
                    onClick={() => onSelectPackage(pkg)}
                    className="mt-2 cursor-pointer font-display text-lg font-bold text-slate-900 group-hover:text-teal-700 transition"
                  >
                    {pkg.title}
                  </h3>

                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    {pkg.highlights.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer Price + Buttons */}
                  <div className="mt-auto pt-5">
                    <div className="flex items-end justify-between border-t border-slate-100 pt-4">
                      <div>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{pkg.originalPrice.toLocaleString('en-IN')}
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-xl font-extrabold text-slate-900">
                            ₹{pkg.price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-500">/person</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectPackage(pkg)}
                          className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                        >
                          Itinerary
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-rose-600 transition cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
