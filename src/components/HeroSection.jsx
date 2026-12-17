import { useState } from 'react';
import { MapPin, Calendar, Users, Search, Star, ArrowRight, Compass } from 'lucide-react';
import { DESTINATIONS, HERO_IMAGE } from '../data/travelData';
import SafeImage from './SafeImage';

const TODAY_ISO = new Date().toISOString().split('T')[0];

export default function HeroSection({ popularPackages, onSearch, onSelectPackage }) {
  const [destination, setDestination] = useState('All Destinations');
  const [stateFilter, setStateFilter] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [guests, setGuests] = useState(2);

  const handleStartDateChange = (val) => {
    setStartDate(val);
    if (endDate && val && val > endDate) {
      setEndDate(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch({ destination, stateFilter, startDate, endDate, guests });
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 pb-16 pt-24 sm:pt-28 lg:pb-24">
      {/* Background scenic image + alpine-teal gradient */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Snow-capped Himalayan peaks and pine valleys in Himachal Pradesh"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-950/75 via-teal-900/60 to-slate-950/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Search Bar (mirrors reference top search bar) */}
        <form
          onSubmit={handleSearchSubmit}
          className="mx-auto max-w-6xl rounded-2xl bg-white p-2.5 shadow-2xl shadow-slate-950/30 ring-1 ring-slate-900/5"
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
            {/* State Selector */}
            <div className="lg:col-span-2 flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-slate-50 transition">
              <Compass className="h-4 w-4 shrink-0 text-teal-600" />
              <div className="min-w-0 w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Region
                </label>
                <select
                  value={stateFilter}
                  onChange={(e) => setStateFilter(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer truncate"
                >
                  <option value="All">Himachal & Uttarakhand</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                </select>
              </div>
            </div>

            {/* Destination */}
            <div className="lg:col-span-2 flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-slate-50 transition border-t sm:border-t-0 lg:border-l border-slate-100">
              <MapPin className="h-4 w-4 shrink-0 text-teal-600" />
              <div className="min-w-0 w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Destination
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer truncate"
                >
                  {DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Start Date */}
            <div className="lg:col-span-2 flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-slate-50 transition border-t lg:border-t-0 lg:border-l border-slate-100">
              <Calendar className="h-4 w-4 shrink-0 text-teal-600" />
              <div className="min-w-0 w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Start Date
                </label>
                <input
                  type="date"
                  value={startDate}
                  min={TODAY_ISO}
                  onChange={(e) => handleStartDateChange(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none"
                />
              </div>
            </div>

            {/* End Date */}
            <div className="lg:col-span-2 flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-slate-50 transition border-t lg:border-t-0 lg:border-l border-slate-100">
              <Calendar className="h-4 w-4 shrink-0 text-teal-600" />
              <div className="min-w-0 w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  End Date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || TODAY_ISO}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none"
                />
              </div>
            </div>

            {/* Travellers */}
            <div className="lg:col-span-2 flex items-center gap-2 rounded-xl px-3 py-2.5 hover:bg-slate-50 transition border-t lg:border-t-0 lg:border-l border-slate-100">
              <Users className="h-4 w-4 shrink-0 text-teal-600" />
              <div className="min-w-0 w-full">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Travellers
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full bg-transparent text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Traveller' : 'Travellers'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search CTA */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-rose-500/25 hover:bg-rose-600 active:scale-[0.99] transition cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>

        {/* Hero Headline */}
        <div className="mt-12 max-w-2xl sm:mt-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-100 backdrop-blur-md border border-white/20">
            Himachal-Based Tour Specialists
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
            Himalayan Journeys Crafted for Everyone
          </h1>
          <p className="mt-4 text-base text-teal-50/90 sm:text-lg leading-relaxed">
            Explore handpicked tour packages across Himachal Pradesh and Uttarakhand — from Manali snow valleys and Spiti passes to Nainital lakes and Rishikesh retreats.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 decoration-rose-400 hover:text-teal-200 transition"
            >
              <span>Explore All Packages</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Popular Near You / Popular Packages Strip (mirrors reference hero bottom cards) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              Popular Mountain Packages
            </h2>
            <a
              href="#packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-200 hover:text-white transition"
            >
              <span>View all 9 packages</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularPackages.map((pkg) => (
              <div
                key={pkg.id}
                onClick={() => onSelectPackage(pkg)}
                className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <SafeImage
                    src={pkg.image}
                    alt={pkg.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {pkg.state}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-rose-500 px-2.5 py-1 text-xs font-bold text-white">
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{pkg.duration}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {pkg.rating} ({pkg.reviews})
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-900 line-clamp-1 group-hover:text-teal-700 transition">
                    {pkg.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div>
                      <span className="text-xs text-slate-400">Starting from</span>
                      <p className="text-base font-extrabold text-teal-700">
                        ₹{pkg.price.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-slate-500"> /person</span>
                      </p>
                    </div>
                    <span className="rounded-lg bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700 group-hover:bg-teal-600 group-hover:text-white transition">
                      View Details
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
