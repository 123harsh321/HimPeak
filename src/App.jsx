import { useState, useMemo, useEffect } from 'react';
import { PACKAGES } from './data/travelData';
import { supabase } from './lib/supabase';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PackagesExplorer from './components/PackagesExplorer';
import LandingSections from './components/LandingSections';
import PackageModal from './components/PackageModal';
import BookingModal from './components/BookingModal';
import MyBookingsModal from './components/MyBookingsModal';
import CustomPlanModal from './components/CustomPlanModal';

const STORAGE_KEY = 'himpeak_bookings_v1';

export default function App() {
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDestination, setSelectedDestination] = useState('All Destinations');
  const [sortBy, setSortBy] = useState('recommended');

  const [searchDate, setSearchDate] = useState('');
  const [searchGuests, setSearchGuests] = useState(2);

  const [activePackage, setActivePackage] = useState(null);
  const [bookingPackage, setBookingPackage] = useState(null);
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);
  const [isCustomPlanOpen, setIsCustomPlanOpen] = useState(false);

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [bookings]);

  const popularPackages = useMemo(() => PACKAGES.slice(0, 3), []);

  const filteredPackages = useMemo(() => {
    let list = [...PACKAGES];

    if (selectedState !== 'All') {
      list = list.filter((p) => p.state === selectedState);
    }
    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedDestination !== 'All Destinations') {
      list = list.filter((p) => p.destination === selectedDestination);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'days-asc') {
      list.sort((a, b) => a.days - b.days);
    }

    return list;
  }, [selectedState, selectedCategory, selectedDestination, sortBy]);

  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearch = ({ destination, stateFilter, startDate, guests }) => {
    setSelectedDestination(destination);
    setSelectedState(stateFilter);
    setSelectedCategory('All');
    setSearchDate(startDate || '');
    setSearchGuests(guests);
    scrollToPackages();
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedState('All');
    setSelectedDestination('All Destinations');
    scrollToPackages();
  };

  const handleResetFilters = () => {
    setSelectedState('All');
    setSelectedCategory('All');
    setSelectedDestination('All Destinations');
    setSortBy('recommended');
  };

  const handleConfirmBooking = (record) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleCancelBooking = async (bookingId) => {
    if (supabase) {
      await supabase
        .from('bookings')
        .update({ status: 'Cancelled' })
        .eq('booking_id', bookingId);
    }
    setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        bookingsCount={bookings.length}
        onOpenBookings={() => setIsBookingsOpen(true)}
        onOpenCustomPlan={() => setIsCustomPlanOpen(true)}
      />

      <main>
        <HeroSection
          popularPackages={popularPackages}
          onSearch={handleHeroSearch}
          onSelectPackage={(pkg) => setActivePackage(pkg)}
        />

        <PackagesExplorer
          packages={filteredPackages}
          selectedState={selectedState}
          onChangeState={setSelectedState}
          selectedCategory={selectedCategory}
          onChangeCategory={setSelectedCategory}
          selectedDestination={selectedDestination}
          onResetFilters={handleResetFilters}
          sortBy={sortBy}
          onChangeSort={setSortBy}
          onSelectPackage={(pkg) => setActivePackage(pkg)}
          onBookPackage={(pkg) => setBookingPackage(pkg)}
        />

        <LandingSections
          onSelectCategory={handleSelectCategory}
          onOpenCustomPlan={() => setIsCustomPlanOpen(true)}
        />
      </main>

      {/* Modals */}
      <PackageModal
        pkg={activePackage}
        onClose={() => setActivePackage(null)}
        onBook={(pkg) => {
          setActivePackage(null);
          setBookingPackage(pkg);
        }}
      />

      <BookingModal
        pkg={bookingPackage}
        initialDate={searchDate}
        initialGuests={searchGuests}
        onClose={() => setBookingPackage(null)}
        onConfirmBooking={handleConfirmBooking}
      />

      <MyBookingsModal
        isOpen={isBookingsOpen}
        bookings={bookings}
        onClose={() => setIsBookingsOpen(false)}
        onCancelBooking={handleCancelBooking}
      />

      <CustomPlanModal
        isOpen={isCustomPlanOpen}
        onClose={() => setIsCustomPlanOpen(false)}
      />
    </div>
  );
}
