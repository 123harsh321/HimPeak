import { useState } from 'react';
import { Mountain, Menu, X, Briefcase, PhoneCall } from 'lucide-react';

export default function Navbar({ bookingsCount, onOpenBookings, onOpenCustomPlan }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Packages', href: '#packages' },
    { label: 'Travel Styles', href: '#styles' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQs', href: '#faqs' },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 text-white group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/25 shadow-sm group-hover:bg-white/25 transition">
            <Mountain className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="font-display text-xl font-extrabold tracking-tight block leading-none">
              himpeak
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-teal-100/90">
              Himachal & Uttarakhand
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/90 hover:text-white transition"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md border border-white/25 hover:bg-white/25 transition cursor-pointer"
          >
            <Briefcase className="h-4 w-4" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-bold text-white">
                {bookingsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onOpenCustomPlan}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-teal-900 shadow-sm hover:bg-teal-50 transition cursor-pointer"
          >
            <PhoneCall className="h-4 w-4 text-teal-700" />
            <span>Plan Trip</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative inline-flex items-center justify-center rounded-full bg-white/15 p-2 text-white backdrop-blur-md border border-white/25"
            aria-label="My Bookings"
          >
            <Briefcase className="h-5 w-5" />
            {bookingsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                {bookingsCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl bg-white/15 p-2 text-white backdrop-blur-md border border-white/25"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-4 mt-1 rounded-2xl bg-slate-900/95 p-5 text-white backdrop-blur-lg border border-white/15 shadow-2xl md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-white/90 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCustomPlan();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white hover:bg-rose-600 transition"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Plan Custom Trip</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
