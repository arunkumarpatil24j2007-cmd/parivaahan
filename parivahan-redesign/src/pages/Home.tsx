import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CategorySliderToggle } from '../components/CategorySliderToggle';
import { HeroSearchWidget } from '../components/HeroSearchWidget';
import { StatePicker } from '../components/StatePicker';
import { ServiceCard } from '../components/ServiceCard';
import { ParivahanAppAdvertisement } from '../components/ParivahanAppAdvertisement';
import { SERVICES } from '../data/services';
import {
  IdCard,
  Car,
  Truck,
  Search,
  ChevronDown,
  ArrowRight,
  Bell,
  Building
} from 'lucide-react';

export const Home: React.FC = () => {
  const { selectedState, selectedStateObj } = useApp();
  const [updatesOpen, setUpdatesOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // 5 rotating hero topics requested by user
  const heroSlides = [
    {
      id: 'expressway',
      topic: 'Smart Highways & Expressways',
      title: 'What do you want to do today?',
      subtitle: 'Fast, transparent citizen transport services across all 36 Indian States and Union Territories.',
      image: '/images/hero_expressway_cinematic.jpg',
      badge: 'Unified Central Registry',
      tag: 'National Digital Transport',
      features: ['100% Digital Processing', 'Contactless Aadhaar e-KYC', 'Rule 139 CMVR Valid']
    },
    {
      id: 'fancy-numbers',
      topic: 'Choice & VIP Vehicle Numbers',
      title: 'Book Your Exclusive Vehicle Number',
      subtitle: 'Select and reserve premium VIP registration marks (0001, 9999, 0007) via the official Parivahan e-Auction portal.',
      image: '/images/hero_fancy_car_numbers.jpg',
      badge: 'e-Auction Portal Active',
      tag: 'Choice Vehicle Numbers',
      features: ['VIP Numbers e-Auction', 'Instant Reserve Price Check', 'HSRP Number Plate Direct']
    },
    {
      id: 'bidding-portal',
      topic: 'Live e-Auction Bidding Floor',
      title: 'Participate in Live Number Auctions',
      subtitle: 'Transparent digital bidding with real-time countdown, round tracking, and instant automated reserve price verification.',
      image: '/images/hero_fancy_bidding.jpg',
      badge: 'Live Bidding Active',
      tag: 'Transparent e-Auction',
      features: ['Live Round Bidding', 'Real-Time Bid Matrix', 'Automated Highest Bidder Status']
    },
    {
      id: 'auction-status',
      topic: 'Auction Status & Winner Allotment',
      title: 'Check Live Auction Results & Allotment',
      subtitle: 'Instant allotment letter generation, HSRP high-security plate authorization, and winner certificate downloads.',
      image: '/images/hero_auction_status.jpg',
      badge: 'Instant HSRP Allocation',
      tag: 'Winner Allotment & Delivery',
      features: ['Instant Allotment Letter', 'HSRP Security Chip Link', 'RTO Delivery Lounge Handover']
    },
    {
      id: 'online-payments',
      topic: 'Zero-Failure Online Treasury Payments',
      title: 'Pay Challans & Road Taxes Instantly',
      subtitle: 'Instant Bharatkosh / State Treasury reconciliation for eChallans, vehicle road tax, and permit authorizations.',
      image: '/images/hero_online_payments.jpg',
      badge: 'Zero-Failure Gateway',
      tag: 'Instant Treasury Settlement',
      features: ['Instant eChallan Settlement', 'Treasury Payment Receipt', 'Real-Time Bank Reconcile']
    }
  ];

  // Auto-advance background every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // 6 Most used / popular services
  const popularServices = [
    SERVICES.find((s) => s.id === 'driving-licence-renewal')!,
    SERVICES.find((s) => s.id === 'echallan-payment')!,
    SERVICES.find((s) => s.id === 'know-vehicle-details')!,
    SERVICES.find((s) => s.id === 'puc-certificate')!,
    SERVICES.find((s) => s.id === 'rc-transfer-ownership')!,
    SERVICES.find((s) => s.id === 'fancy-number')!
  ].filter(Boolean);

  // 4 Explore Categories with Capsule toggles
  const taskCategories = [
    {
      id: 'driving-licence',
      title: 'Driving Licence Services',
      icon: IdCard,
      image: '/images/rto_track.jpg',
      link: '/driving-licence',
      subActions: [
        { label: "Apply Learner's Licence", to: '/service/learners-licence' },
        { label: 'Renew Driving Licence', to: '/service/driving-licence-renewal' },
        { label: 'Change of DL Address', to: '/service/dl-change-address' }
      ]
    },
    {
      id: 'vehicle-registration',
      title: 'Vehicle Registration (RC)',
      icon: Car,
      image: '/images/ev_charging.jpg',
      link: '/vehicle-registration',
      subActions: [
        { label: 'Transfer Vehicle Ownership', to: '/service/rc-transfer-ownership' },
        { label: 'Apply Duplicate RC', to: '/service/rc-duplicate' },
        { label: 'Fancy Number Bidding', to: '/service/fancy-number' }
      ]
    },
    {
      id: 'permits-tax',
      title: 'Permits & eChallan',
      icon: Truck,
      image: '/images/hero_highway.jpg',
      link: '/permits-tax',
      subActions: [
        { label: 'Pay Traffic eChallan', to: '/service/echallan-payment' },
        { label: 'All India National Permit', to: '/service/national-permit' },
        { label: 'Check PUC Certificate', to: '/service/puc-certificate' }
      ]
    },
    {
      id: 'track-status',
      title: 'Track, Verify & Digital Docs',
      icon: Search,
      image: '/images/citizen_mparivahan.jpg',
      link: '/track-status',
      subActions: [
        { label: 'Track Application Status', to: '/track-status?tab=app' },
        { label: 'Check Payment Status', to: '/track-status?tab=payment' },
        { label: 'Verify RC / DL Records', to: '/track-status?tab=vehicle' }
      ]
    }
  ];

  const officialNotices = [
    {
      date: '18 Aug 2026',
      tag: 'Gazette Advisory',
      title: 'Universal Aadhaar-based Face Authentication expanded for 18 additional RTO citizen services.',
      link: 'https://morth.nic.in'
    },
    {
      date: '04 Aug 2026',
      tag: 'Rule 139 CMVR',
      title: 'Enforcement advisory on mandatory acceptance of DigiLocker and mParivahan digital certificates by traffic police.',
      link: 'https://parivahan.gov.in'
    },
    {
      date: '22 Jul 2026',
      tag: 'Scrappage Policy',
      title: 'Revised motor vehicle tax concession rules for vehicles registered with Certificate of Deposit (COD).',
      link: 'https://morth.nic.in'
    }
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Visual Hero Section with Smooth Rotating Background and High Contrast Highlights (Expanded Full Screen Height) */}
      <section
        className="relative text-white min-h-[calc(100vh-130px)] flex flex-col justify-center items-center py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-3xl shadow-2xl bg-slate-950"
        aria-labelledby="hero-title"
      >
        {/* Background Image Carousel with Smooth Crossfade */}
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 z-0 overflow-hidden transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.topic}
              className="w-full h-full object-cover object-center transform scale-100"
            />
            {/* Clean high-contrast scrim overlay: clean darkness for crisp text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />
          </div>
        ))}

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto w-full text-center space-y-7 my-auto">
          {/* Dynamic Changing Headline & Subtitle */}
          <div className="space-y-3.5 min-h-[120px] flex flex-col items-center justify-center">
            <h1
              id="hero-title"
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-md"
            >
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              {heroSlides[currentSlide].subtitle}
            </p>
          </div>

          {/* Standalone Apple-style Segmented Category Slider Toggle (Centered) */}
          <div className="w-full flex justify-center pt-2">
            <CategorySliderToggle />
          </div>

          {/* Search Card Widget with Attached Bottom Green Trust Strip */}
          <div className="w-full">
            <HeroSearchWidget />
          </div>
        </div>
      </section>

      {/* State Context Banner with Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Selected State Context">
        <div className="p-4 rounded-2xl bg-card border border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-ashoka-blue shrink-0">
              <Building className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-muted uppercase tracking-wider">Active State</span>
                {selectedState ? (
                  <span className="text-xs font-bold text-green bg-green/10 px-2 py-0.5 rounded border border-green/20">
                    Configured: {selectedStateObj?.name}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    National View (All States)
                  </span>
                )}
              </div>
              <p className="text-xs text-muted mt-0.5">
                {selectedState
                  ? `Showing RTO slot availability, state taxes and eChallan guidelines for ${selectedStateObj?.name}.`
                  : 'Select your state to prefill accurate fees, RTO offices, and test appointment availability.'}
              </p>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <StatePicker variant="compact" label="Change State" />
          </div>
        </div>
      </section>

      {/* Explore by Category: Clean Cards with Capsule-shaped Action Toggles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="categories-title">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 id="categories-title" className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Explore by Category
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Comprehensive citizen transport services across licensing, registration, permits, and verification.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {taskCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="group relative flex flex-col rounded-2xl bg-card border-2 border-slate-200/90 shadow-sm hover:shadow-xl hover:border-ashoka-blue/70 transition-all duration-300 overflow-hidden"
              >
                {/* Visual Header with Image (Tags removed as requested) */}
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />

                  {/* Category Title & Icon on image */}
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-ashoka-blue text-white shrink-0 shadow-md">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-white tracking-tight drop-shadow-sm">
                        {cat.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Body: Uniform Size Theme-Blue Capsule Buttons with Bold Eye-Catching Text */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      Popular Online Services:
                    </span>
                    <div className="flex flex-col items-start gap-2.5">
                      {cat.subActions.map((action, aIdx) => (
                        <Link
                          key={aIdx}
                          to={action.to}
                          className="w-[280px] max-w-full flex items-center justify-between px-4 py-2.5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-[13px] sm:text-sm font-black tracking-tight transition-all duration-200 shadow-xs hover:shadow-md hover:-translate-y-0.5 group/btn"
                        >
                          <span className="truncate">{action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-blue-200 group-hover/btn:text-white group-hover/btn:translate-x-0.5 transition-transform shrink-0 ml-2" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* View All Category Link (Unbolded, muted so buttons command full focus) */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={cat.link}
                      className="inline-flex items-center gap-1.5 text-xs font-normal text-slate-500 hover:text-ashoka-blue transition-colors"
                    >
                      <span>View all {cat.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Most Popular Services Grid (with Generous Spacing for Boulder hover drawers) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 mb-8" aria-labelledby="popular-title">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 id="popular-title" className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Frequently Used Citizen Services
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Direct access to high-volume Parivahan, Sarathi and Vahan portals.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-20">
          {popularServices.map((service) => (
            <ServiceCard key={service.id} service={service} featured={service.id === 'driving-licence-renewal'} />
          ))}
        </div>
      </section>

      {/* Official MoRTH Gazettes & Announcements Accordion */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="notices-title">
        <div className="p-6 rounded-2xl bg-card border border-line shadow-xs space-y-4">
          <div className="flex items-center justify-between cursor-pointer" onClick={() => setUpdatesOpen(!updatesOpen)}>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-700">
                <Bell className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="notices-title" className="text-base font-bold text-ink flex items-center gap-2">
                  <span>Official Notifications & MoRTH Circulars</span>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-saffron text-white rounded-full">
                    Latest 2026
                  </span>
                </h2>
                <p className="text-xs text-muted">Legal circulars, gazette amendments and enforcement advisories.</p>
              </div>
            </div>
            <button
              type="button"
              className="p-2 rounded-lg text-muted hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-focus min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-expanded={updatesOpen}
              aria-label="Toggle official notices list"
            >
              <ChevronDown className={`w-5 h-5 transition-transform ${updatesOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {updatesOpen && (
            <div className="pt-4 border-t border-line space-y-3 animate-fadeIn">
              {officialNotices.map((notice, idx) => (
                <a
                  key={idx}
                  href={notice.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3.5 rounded-xl border border-line hover:bg-slate-50 transition-colors gap-2 text-xs group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 shrink-0">
                      {notice.tag}
                    </span>
                    <span className="font-semibold text-ink group-hover:text-ashoka-blue">{notice.title}</span>
                  </div>
                  <span className="text-muted shrink-0 text-[11px]">{notice.date}</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Advertisement & Promotional Section: NextGen mParivahan App (One step above Footer) */}
      <ParivahanAppAdvertisement />
    </div>
  );
};
