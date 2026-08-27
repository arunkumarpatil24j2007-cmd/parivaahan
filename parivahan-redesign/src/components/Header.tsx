import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { LanguageToggle } from './LanguageToggle';
import { StatePicker } from './StatePicker';
import { CitizenAuthModal } from './CitizenAuthModal';
import {
  Menu,
  X,
  User,
  ExternalLink,
  Shield,
  Truck,
  Car,
  FileCheck,
  LayoutDashboard,
  Zap,
  LogOut,
  Fingerprint
} from 'lucide-react';

interface RoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCitizenAuth: () => void;
}

const RoleLoginModal: React.FC<RoleModalProps> = ({ isOpen, onClose, onOpenCitizenAuth }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const roles = [
    {
      title: 'Citizen Transport SSO (Aadhaar / Mobile OTP)',
      desc: 'Passwordless single sign-on for all citizen services: Driving Licence, Vehicle RC transfer, eChallan & Permits.',
      icon: Fingerprint,
      badge: 'Recommended',
      isCitizenAction: true,
      primary: true
    },
    {
      title: 'Vehicle Dealer / Automobile Showroom',
      desc: 'Authorized dealerships logging into Vahan 4.0 to generate Form 20 and register new vehicles.',
      icon: Car,
      url: 'https://vahan.parivahan.gov.in/vahan/vahan/ui/login/login.xhtml',
      primary: false
    },
    {
      title: 'RTO / Department Official',
      desc: 'Sarathi & Vahan departmental access for Motor Vehicle Inspectors and licensing authorities.',
      icon: Shield,
      url: 'https://sarathi.parivahan.gov.in/sarathiservice/sarathiHomePublic.do',
      primary: false
    },
    {
      title: 'Commercial Transport & Fleet Operator',
      desc: 'Commercial fleet owners managing National Permits, Tourist Authorizations, and bulk tax.',
      icon: Truck,
      url: 'https://vahan.parivahan.gov.in/npermit/',
      primary: false
    },
    {
      title: 'PUC Testing Center Login',
      desc: 'Authorized pollution testing stations uploading live smoke and emissions compliance data.',
      icon: FileCheck,
      url: 'https://vahan.parivahan.gov.in/puc/',
      primary: false
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-xl bg-card rounded-2xl border border-line shadow-2xl overflow-hidden animate-scaleUp"
      >
        <div className="p-6 bg-slate-50 border-b border-line flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-saffron uppercase tracking-wider">
              Single Sign-On Authentication
            </span>
            <h2 id="role-modal-title" className="text-lg font-bold text-ashoka-navy mt-0.5">
              Select Your Access Portal
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Unified Single Sign-on for citizens, dealers, transport operators, and officials.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-muted hover:text-ink rounded-lg hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-focus min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close login options modal"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3">
          {roles.map((r, idx) => {
            const Icon = r.icon;
            if (r.isCitizenAction) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCitizenAuth();
                  }}
                  className="w-full text-left group flex items-start gap-4 p-4 rounded-xl border border-ashoka-blue/40 bg-blue-50/60 hover:bg-blue-50 hover:border-ashoka-blue transition-all shadow-xs"
                >
                  <div className="p-2.5 rounded-lg bg-ashoka-blue text-white shrink-0 shadow-xs">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-ink text-sm sm:text-base group-hover:text-ashoka-blue transition-colors">
                        {r.title}
                      </h3>
                      {r.badge && (
                        <span className="px-2 py-0.5 text-xs font-bold bg-saffron text-white rounded-full shadow-2xs">
                          {r.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted mt-1 leading-relaxed">{r.desc}</p>
                  </div>
                </button>
              );
            }

            return (
              <a
                key={idx}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-4 rounded-xl border border-line hover:border-slate-300 hover:bg-slate-50 transition-all duration-200"
              >
                <div className="p-2.5 rounded-lg shrink-0 bg-slate-100 text-ashoka-navy group-hover:bg-ashoka-blue group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-ink text-sm sm:text-base group-hover:text-ashoka-blue transition-colors">
                      {r.title}
                    </h3>
                  </div>
                  <p className="text-xs text-muted mt-1 leading-relaxed">{r.desc}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-muted shrink-0 group-hover:text-ashoka-blue mt-1" aria-hidden="true" />
              </a>
            );
          })}
        </div>

        <div className="px-6 py-3 bg-slate-50 border-t border-line text-xs text-muted flex items-center justify-between">
          <span>Protected by National Informatics Centre (NIC) Security Gateway</span>
          <button onClick={onClose} className="font-medium text-ashoka-blue hover:underline">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export const Header: React.FC = () => {
  const {
    t,
    user,
    openAuthModal,
    logout,
    isLowBandwidthMode,
    toggleLowBandwidthMode
  } = useApp();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const navLinks = [
    { to: '/service/driving-licence-renewal', label: 'Renew DL' },
    { to: '/service/echallan-payment', label: 'Pay Challan' },
    { to: '/service/fancy-number', label: 'Fancy Numbers' },
    { to: '/service/rc-transfer-ownership', label: 'Transfer RC' },
    { to: '/service/learners-licence', label: 'Learner Licence' },
    { to: '/service/puc-certificate', label: 'PUC Certificate' }
  ];

  const handleNavKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % navLinks.length;
      navItemsRef.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + navLinks.length) % navLinks.length;
      navItemsRef.current[prevIndex]?.focus();
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-card border-b border-line shadow-sm">
        {/* Top bar with Low Bandwidth Switch */}
        <div className="bg-gradient-to-r from-ashoka-navy via-ashoka-blue to-ashoka-navy text-white text-xs py-1 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-saffron animate-pulse" aria-hidden="true" />
              <span className="font-medium">{t('govtIndia')}</span>
              <span className="text-white/60">|</span>
              <span className="hidden md:inline text-white/80">{t('ministryName')}</span>
            </div>

            <div className="flex items-center gap-4 text-white/90">
              {/* Low-Bandwidth Mode Toggle */}
              <button
                type="button"
                onClick={toggleLowBandwidthMode}
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold transition ${
                  isLowBandwidthMode
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title="Toggle Low Bandwidth / 2G-3G Mode"
              >
                <Zap className="w-3 h-3" />
                <span>{isLowBandwidthMode ? '⚡ Rural/2G Mode ON' : 'Low-Bandwidth Mode'}</span>
              </button>

              <span className="hidden sm:inline">
                Helpline: <strong>0120-4925505</strong>
              </span>
              <a href="#main" className="hover:underline hidden lg:inline focus-visible:ring-1 focus-visible:ring-white">
                Skip to Content
              </a>
            </div>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Emblem & Portal Title */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-focus rounded-lg p-1"
              aria-label="Parivahan Sewa Home Page"
            >
              {/* Ashoka Emblem SVG */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-slate-100 border border-line flex items-center justify-center p-1.5 shrink-0 group-hover:border-ashoka-blue transition-colors">
                <svg viewBox="0 0 100 100" className="w-full h-full text-ashoka-navy fill-current" aria-hidden="true">
                  <circle cx="50" cy="50" r="46" stroke="#FF671F" strokeWidth="4" fill="none" />
                  <circle cx="50" cy="50" r="38" stroke="#04477F" strokeWidth="2" fill="none" />
                  <circle cx="50" cy="50" r="8" fill="#04477F" />
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 360) / 24;
                    return (
                      <line
                        key={i}
                        x1="50"
                        y1="50"
                        x2={50 + 38 * Math.cos((angle * Math.PI) / 180)}
                        y2={50 + 38 * Math.sin((angle * Math.PI) / 180)}
                        stroke="#04477F"
                        strokeWidth="2"
                      />
                    );
                  })}
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-ashoka-navy group-hover:text-ashoka-blue transition-colors">
                    {t('portalName')}
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold bg-green/10 text-green border border-green/30 rounded uppercase tracking-wider hidden sm:inline">
                    Citizen Portal
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-muted font-medium leading-tight line-clamp-1">
                  {t('ministryName')}
                </p>
              </div>
            </Link>

            {/* Controls: StatePicker, LanguageToggle, Login/Dashboard */}
            <div className="hidden lg:flex items-center gap-3">
              <StatePicker variant="compact" />
              <LanguageToggle />

              {user ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-ashoka-navy bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl shadow-2xs transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4 text-ashoka-blue" />
                    <span>{user.name.split(' ')[0]}'s Dashboard</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 text-muted hover:text-rose-600 rounded-lg hover:bg-slate-100"
                    title="Sign Out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLoginModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-ashoka-navy hover:bg-ashoka-blue rounded-xl shadow-xs transition-all focus-visible:ring-2 focus-visible:ring-focus min-h-[40px]"
                >
                  <Fingerprint className="w-4 h-4 text-saffron" />
                  <span>{t('loginRegister')}</span>
                </button>
              )}
            </div>

            {/* Mobile Controls Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <LanguageToggle />
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-lg text-ink hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-focus min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-expanded={isMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Menubar Navigation with Capsule-shaped Pill Buttons */}
        <nav className="border-t border-slate-200/80 bg-slate-100/75 py-2 hidden lg:block" aria-label="Main Navigation">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2" role="menubar">
              {navLinks.map((item, index) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  ref={(el) => {
                    navItemsRef.current[index] = el;
                  }}
                  onKeyDown={(e) => handleNavKeyDown(e, index)}
                  role="menuitem"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 min-h-[38px] ${
                      isActive
                        ? 'bg-ashoka-navy text-white shadow-xs border border-ashoka-navy ring-2 ring-ashoka-navy/20'
                        : 'bg-slate-200/80 hover:bg-slate-300 text-slate-800 border border-slate-300/70 shadow-2xs hover:shadow-xs'
                    } focus-visible:ring-2 focus-visible:ring-focus focus-visible:outline-none`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}

              {user && (
                <NavLink
                  to="/dashboard"
                  role="menuitem"
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 min-h-[38px] ${
                      isActive
                        ? 'bg-emerald-800 text-white shadow-xs border border-emerald-900 ring-2 ring-emerald-800/20'
                        : 'bg-emerald-100/80 hover:bg-emerald-200 text-emerald-900 border border-emerald-300/70 shadow-2xs'
                    }`
                  }
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>My Dashboard</span>
                </NavLink>
              )}
            </div>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-line bg-card px-4 pt-3 pb-5 space-y-4 animate-fadeIn">
            <div className="p-2 bg-slate-50 rounded-xl border border-line">
              <label className="block text-xs font-semibold text-muted mb-1.5">Current State Selection</label>
              <StatePicker variant="compact" />
            </div>

            <div className="space-y-1.5" role="menu">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  role="menuitem"
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                      isActive ? 'bg-ashoka-navy text-white shadow-xs' : 'text-slate-800 bg-slate-100/90 hover:bg-slate-200 border border-slate-200'
                    } min-h-[42px] flex items-center`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {user && (
                <NavLink
                  to="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  role="menuitem"
                  className="block px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-900 bg-emerald-100/90 hover:bg-emerald-200 border border-emerald-300/80 flex items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>My Transport Dashboard</span>
                </NavLink>
              )}
            </div>

            <div className="pt-2 border-t border-line">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-rose-600 bg-rose-50 rounded-xl"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out ({user.name})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsLoginModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-semibold text-white bg-ashoka-blue hover:bg-ashoka-navy rounded-xl shadow-sm min-h-[44px]"
                >
                  <User className="w-5 h-5" aria-hidden="true" />
                  <span>{t('loginRegister')}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Role / SSO Login Choice Modal */}
      <RoleLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onOpenCitizenAuth={openAuthModal}
      />

      {/* Citizen Aadhaar / OTP Auth Modal */}
      <CitizenAuthModal />
    </>
  );
};
