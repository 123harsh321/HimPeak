import { useState } from 'react';
import {
  MapPin,
  Building2,
  Car,
  IndianRupee,
  SlidersHorizontal,
  CheckCircle2,
  CalendarCheck,
  Headphones,
  ShieldCheck,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Award,
  Phone,
  Mail,
  Mountain,
} from 'lucide-react';
import {
  EDITORIAL_IMAGE,
  WHY_US_BG,
  WHY_US_FEATURES,
  TRAVEL_CATEGORIES,
  TESTIMONIALS,
  READY_CTA_BG,
  FAQS,
  FOOTER_BG,
} from '../data/travelData';
import SafeImage from './SafeImage';
import { supabase } from '../lib/supabase';

const CURRENT_YEAR = new Date().getFullYear();

const ICON_MAP = {
  MapPin,
  Building2,
  Car,
  IndianRupee,
  SlidersHorizontal,
  CheckCircle2,
  CalendarCheck,
  Headphones,
  ShieldCheck,
};

export default function LandingSections({ onSelectCategory, onOpenCustomPlan }) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleNewsletter = async (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed) return;
    if (supabase) {
      await supabase.from('newsletter_subscribers').insert([{ email: trimmed }]);
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* 1. Editorial Split Section (mirrors reference "Online Accommodations Are Not Always What They Seem") */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Why Local Matters
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl leading-tight">
              Generic Online Bookings Don’t Show the Real Mountains
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Photos on big travel portals rarely tell you about steep hairpin approaches, unheated rooms in January, or sudden highway detours in Himachal and Uttarakhand.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              As a Himachal-based tour operator, we personally vet every homestay, boutique resort, and hill driver on our roster. You get transparent INR pricing, local mountain captains, and real-time route guidance — so your family or group travels stress-free.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#why-us"
                className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900 transition"
              >
                <span>See Our Local Advantage</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <SafeImage
                src={EDITORIAL_IMAGE}
                alt="Serene Himalayan mountain valley and wooden retreat"
                className="h-80 w-full object-cover sm:h-[420px]"
              />
            </div>
            <div className="absolute -bottom-5 left-6 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100 sm:left-8">
              <p className="font-display text-2xl font-extrabold text-teal-700">4,500+</p>
              <p className="text-xs font-medium text-slate-500">Happy Indian Travellers Hosted</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Travel With Us? 3x3 Frosted Grid (mirrors reference "Why Stay at a Resort?") */}
      <section id="why-us" className="relative overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0">
          <SafeImage
            src={WHY_US_BG}
            alt="Himalayan alpine ridge"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-teal-950/70 backdrop-blur-[2px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center text-white">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Why Travel With HimPeak?
            </h2>
            <p className="mt-3 text-sm text-teal-100 sm:text-base">
              Built for Indian families, honeymooners, and adventure groups exploring Himachal Pradesh & Uttarakhand.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US_FEATURES.map((feat) => {
              const IconComp = ICON_MAP[feat.icon] || ShieldCheck;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl bg-white/92 p-6 shadow-lg backdrop-blur-md transition hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <IconComp className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Trusted Himalayan Travel Experts Banner (mirrors reference "Trusted Resort Travel Experts") */}
      <section className="relative overflow-hidden bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-700 py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Trusted Himalayan Travel Experts
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-teal-50 sm:text-base">
              Registered in Himachal Pradesh with local ground offices in Shimla, Manali, and Dehradun. From Delhi & Chandigarh pickups to high-altitude Spiti & Auli logistics, we manage every mile.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm border border-white/20">
                <Award className="h-5 w-5 text-amber-300" />
                <span className="text-xs font-bold">HP Tourism Registered</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 backdrop-blur-sm border border-white/20">
                <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
                <span className="text-xs font-bold">4.9★ Google & TripAdvisor</span>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <span className="select-none font-display text-6xl font-black tracking-tighter text-white/15 sm:text-8xl">
              himpeak
            </span>
            <div className="absolute right-0 sm:right-6 rounded-2xl bg-white/15 p-5 backdrop-blur-md border border-white/25 max-w-xs">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-100">
                Direct Ground Network
              </p>
              <p className="mt-1 font-display text-lg font-bold">
                18+ Destinations Across 2 Himalayan States
              </p>
              <p className="mt-1 text-xs text-teal-100">
                Shimla • Manali • Spiti • Kasol • Dharamshala • Nainital • Rishikesh • Mussoorie • Auli
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Travel Himalayan Style 2x2 Grid (mirrors reference "Travel Resort Style") */}
      <section id="styles" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Tailored Experiences
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Travel Himalayan Style
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRAVEL_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative h-64 cursor-pointer overflow-hidden rounded-3xl shadow-md sm:h-72"
              >
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="font-display text-2xl font-extrabold">{cat.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-200 sm:text-sm">
                    {cat.subtitle}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-4 py-1.5 text-xs font-bold text-white group-hover:bg-rose-500 transition">
                    <span>{cat.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials (mirrors reference "Don't just take our word for it") */}
      <section id="reviews" className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Traveller Stories
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Don’t just take our word for it, hear what travellers say
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-700 transition cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => {
              const isFeatured = idx === testimonialIdx;
              return (
                <div
                  key={item.name}
                  onClick={() => setTestimonialIdx(idx)}
                  className={`cursor-pointer rounded-3xl p-6 transition ${
                    isFeatured
                      ? 'bg-white shadow-xl ring-2 ring-teal-500/30 lg:scale-[1.02]'
                      : 'bg-white/70 shadow-sm ring-1 ring-slate-200/70 hover:bg-white'
                  } ${idx === 3 ? 'lg:hidden' : ''}`}
                >
                  <Quote className="h-8 w-8 text-teal-600/80" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{item.quote}”
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.city} • {item.trip}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star key={sIdx} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Guaranteed Reservation Policy Card (mirrors reference blue rounded card) */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-50 via-teal-50 to-sky-100 p-8 sm:p-12 ring-1 ring-teal-200/60">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-teal-700 shadow-sm">
                  <ShieldCheck className="h-4 w-4 text-teal-600" />
                  <span>100% Protected Booking</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Our Guaranteed Reservation Policy
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Reserve your Himachal or Uttarakhand tour with just a 25% booking advance. Enjoy free date rescheduling up to 7 days before departure, instant confirmation IDs, and guaranteed room & cab allocation even during peak summer and snowfall seasons.
                </p>
              </div>
              <div className="shrink-0">
                <button
                  type="button"
                  onClick={onOpenCustomPlan}
                  className="rounded-2xl bg-teal-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-700/20 hover:bg-teal-800 transition cursor-pointer"
                >
                  Request Custom Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Ready to Explore CTA Banner (mirrors reference "Are You Ready to Travel Resort Style?") */}
      <section className="relative overflow-hidden py-20 text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={READY_CTA_BG}
            alt="Himalayan snow peaks at sunrise"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/65" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Are You Ready to Explore the Himalayas?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-200 sm:text-base">
            Whether it’s a family holiday in Shimla & Nainital or an epic road trip through Spiti Valley, your mountain getaway is just one click away.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#packages"
              className="rounded-xl bg-rose-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/30 hover:bg-rose-600 transition"
            >
              Browse Packages
            </a>
            <button
              type="button"
              onClick={onOpenCustomPlan}
              className="rounded-xl bg-white/15 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md border border-white/25 hover:bg-white/25 transition cursor-pointer"
            >
              Talk to a Himachal Expert
            </button>
          </div>
        </div>
      </section>

      {/* 8. FAQs Accordion (mirrors reference "Questions About [Topic]? We've got the Answers!") */}
      <section id="faqs" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Help & Info
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Questions About Your Trip? We’ve Got the Answers!
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition ${
                    isOpen ? 'border-teal-200 bg-teal-50/40' : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm font-bold text-slate-900 sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-teal-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm text-slate-500">Still have a question about routes, snow, or group rates?</p>
            <button
              type="button"
              onClick={onOpenCustomPlan}
              className="mt-3 rounded-full bg-teal-700 px-6 py-2.5 text-sm font-bold text-white hover:bg-teal-800 transition cursor-pointer"
            >
              Ask a Travel Expert
            </button>
          </div>
        </div>
      </section>

      {/* 9. Newsletter + Scenic Footer */}
      <section className="bg-slate-50 py-14 border-t border-slate-200/70">
        <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Get Seasonal Deals & Snowfall Alerts
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Join 12,000+ Indian travellers receiving curated Himachal & Uttarakhand holiday offers.
          </p>
          {subscribed ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 ring-1 ring-teal-200">
              <CheckCircle2 className="h-4 w-4 text-teal-600" />
              <span>Subscribed! Watch your inbox for our next mountain deal.</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="mt-5 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 transition cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-25">
          <SafeImage src={FOOTER_BG} alt="Night sky over Himalayas" className="h-full w-full object-cover" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <Mountain className="h-5 w-5" />
                </div>
                <span className="font-display text-xl font-extrabold">himpeak</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Your trusted Himachal-based travel partner for curated family vacations, treks, and luxury mountain escapes across Himachal Pradesh & Uttarakhand.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-white">Himachal Destinations</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li><a href="#packages" className="hover:text-teal-300">Manali & Solang Valley</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Shimla, Kufri & Narkanda</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Spiti Valley & Chandratal</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Kasol, Tosh & Kheerganga</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Dharamshala & Bir Billing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-white">Uttarakhand Destinations</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li><a href="#packages" className="hover:text-teal-300">Nainital & Jim Corbett</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Rishikesh & Haridwar</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Mussoorie & Landour</a></li>
                <li><a href="#packages" className="hover:text-teal-300">Auli & Chopta Tungnath</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-white">Shimla Head Office</h4>
              <ul className="mt-3 space-y-2.5 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                  <span>Circular Road, Near Mall Road, Shimla, Himachal Pradesh 171001</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-teal-400" />
                  <span>+91 98160 00412 (Mon–Sun, 8 AM – 9 PM)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-teal-400" />
                  <span>hello@himpeaktravels.in</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {CURRENT_YEAR} HimPeak Travels Pvt. Ltd. All rights reserved.</p>
            <p>Crafted in Himachal Pradesh for Indian Travellers</p>
          </div>
        </div>
      </footer>
    </>
  );
}
