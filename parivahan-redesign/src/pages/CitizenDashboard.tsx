import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  IdCard,
  Car,
  CheckCircle2,
  Clock,
  ShieldCheck,
  CreditCard,
  RotateCw,
  FileText,
  PlusCircle,
  HelpCircle,
  AlertCircle,
  Trash2,
  Lock,
  LogOut,
  ArrowUpRight
} from 'lucide-react';

export const CitizenDashboard: React.FC = () => {
  const {
    user,
    openAuthModal,
    logout,
    vehicles,
    licences,
    challans,
    drafts,
    clearDraft,
    grievances
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'vehicles' | 'licences' | 'challans' | 'grievances'>('all');

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-ashoka-blue mx-auto flex items-center justify-center shadow-inner">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h1 className="text-2xl font-extrabold text-ashoka-navy">
            Unified Citizen Transport Dashboard
          </h1>
          <p className="text-xs text-muted">
            Access your registered vehicles, driving licences, and challans.
          </p>
        </div>
        <button
          onClick={openAuthModal}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
        >
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Sign In with Aadhaar / Mobile OTP</span>
        </button>
      </div>
    );
  }

  const draftList = Object.values(drafts);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Breadcrumb Navigation */}
      <Breadcrumb items={[{ label: 'Citizen Transport Dashboard' }]} />

      {/* Citizen Identity Header Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-ashoka-navy via-ashoka-navy to-ashoka-blue text-white p-6 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md text-white flex items-center justify-center font-black text-2xl border border-white/20 shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight">{user.name}</h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                  <ShieldCheck className="w-3 h-3" />
                  Aadhaar Verified
                </span>
                {user.trustedDevice && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/10 text-slate-200 border border-white/20">
                    Trusted Device
                  </span>
                )}
              </div>
              <div className="text-xs text-slate-300 flex items-center gap-2 flex-wrap font-medium">
                <span>{user.rtoName}</span>
                <span>•</span>
                <span>{user.mobile}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/driving-licence"
              className="py-2.5 px-4 rounded-xl bg-saffron hover:bg-saffron/90 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Apply for New Service</span>
            </Link>
            <button
              onClick={logout}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 text-xs font-semibold transition flex items-center gap-1"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Urgent Action Alerts (Without dense descriptive text, using Apple-style Learn More ↗) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challans.some((c) => c.status === 'PENDING') && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-100 text-rose-700 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-rose-950">
                  1 Pending eChallan on DL 01 AB 1234 (₹1,000)
                </h3>
                <a
                  href="https://echallan.parivahan.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-[11px] font-normal text-rose-700 hover:text-rose-900 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
            <Link
              to="/service/echallan-payment"
              className="py-1.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shrink-0 transition"
            >
              Pay Online
            </Link>
          </div>
        )}

        {vehicles.some((v) => v.pucStatus === 'EXPIRING_SOON') && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-100 text-amber-800 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-xs sm:text-sm font-bold text-amber-950">
                  PUC Expiring Soon on Honda City (15 Sep 2026)
                </h3>
                <Link
                  to="/service/puc-certificate"
                  className="inline-flex items-center gap-0.5 text-[11px] font-normal text-amber-800 hover:text-amber-950 transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
            <Link
              to="/service/puc-certificate"
              className="py-1.5 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0 transition"
            >
              Find Center
            </Link>
          </div>
        )}
      </div>

      {/* In-Progress Draft Applications (Clean, no verbose paragraphs) */}
      {draftList.length > 0 && (
        <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200 space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-ashoka-navy uppercase tracking-wider">
              Saved Drafts ({draftList.length})
            </h3>
            <a
              href="#draft-info"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-0.5 text-[11px] font-normal text-slate-500 hover:text-ashoka-blue"
            >
              <span>Learn more</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {draftList.map((draft) => (
              <div
                key={draft.serviceId}
                className="p-3.5 rounded-xl bg-white border border-blue-200/80 flex items-center justify-between gap-3 shadow-xs"
              >
                <div>
                  <h4 className="text-xs font-bold text-ink line-clamp-1">{draft.serviceTitle}</h4>
                  <p className="text-[10px] text-muted">Step {draft.step + 1} of 5</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to={`/service/${draft.serviceId}`}
                    className="py-1.5 px-3 rounded-lg bg-ashoka-blue text-white text-xs font-bold hover:bg-ashoka-navy transition"
                  >
                    Resume
                  </Link>
                  <button
                    onClick={() => clearDraft(draft.serviceId)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 transition"
                    title="Discard Draft"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabs Filter */}
      <div className="flex items-center gap-2 border-b border-line pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('all')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition ${
            activeTab === 'all'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          All Transport Assets
        </button>
        <button
          onClick={() => setActiveTab('licences')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'licences'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <IdCard className="w-3.5 h-3.5" />
          <span>Driving Licences ({licences.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('vehicles')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'vehicles'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <Car className="w-3.5 h-3.5" />
          <span>Registered Vehicles ({vehicles.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('challans')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'challans'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>eChallans ({challans.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('grievances')}
          className={`py-2 px-4 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
            activeTab === 'grievances'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Grievance Tickets ({grievances.length})</span>
        </button>
      </div>

      {/* Main Asset Cards Grid */}
      <div className="space-y-6">
        {/* Driving Licences */}
        {(activeTab === 'all' || activeTab === 'licences') && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-ashoka-navy flex items-center gap-2">
                <IdCard className="w-4 h-4 text-ashoka-blue" />
                <span>Driving Licences</span>
              </h2>
              <Link
                to="/driving-licence"
                className="inline-flex items-center gap-0.5 text-xs font-normal text-slate-500 hover:text-ashoka-blue"
              >
                <span>Learn more</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {licences.map((lic) => (
                <div
                  key={lic.id}
                  className="bg-card rounded-2xl border border-line p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-blue-50 text-ashoka-blue border border-blue-200">
                        {lic.type === 'PERMANENT_SMART_CARD' ? 'Permanent Smart Card DL' : 'Learner Licence'}
                      </span>
                      <h3 className="text-base font-bold text-ink mt-1.5">{lic.dlNumber}</h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Active
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2.5 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-muted block text-[11px]">Authorized Vehicles</span>
                      <span className="font-bold text-slate-800">{lic.cov.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-muted block text-[11px]">Valid Until</span>
                      <span className="font-bold text-slate-800">{lic.validUpto}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <Link
                      to="/service/driving-licence-renewal"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Renew DL</span>
                    </Link>
                    <Link
                      to="/service/driving-licence-duplicate"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Issue Duplicate</span>
                    </Link>
                    <Link
                      to="/service/dl-change-address"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1"
                    >
                      <span>Update Address</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Registered Vehicles */}
        {(activeTab === 'all' || activeTab === 'vehicles') && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-ashoka-navy flex items-center gap-2">
                <Car className="w-4 h-4 text-ashoka-blue" />
                <span>Registered Vehicles</span>
              </h2>
              <Link
                to="/vehicle-registration"
                className="inline-flex items-center gap-0.5 text-xs font-normal text-slate-500 hover:text-ashoka-blue"
              >
                <span>Learn more</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {vehicles.map((veh) => (
                <div
                  key={veh.id}
                  className="bg-card rounded-2xl border border-line p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-extrabold uppercase px-3 py-0.5 rounded-lg bg-slate-900 text-white tracking-wider">
                        {veh.regNo}
                      </span>
                      <h3 className="text-base font-bold text-ink mt-1.5">{veh.model}</h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      RC Active
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-slate-100 text-[11px]">
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                      <span className="text-muted block text-[10px]">RC Validity</span>
                      <span className="font-bold text-slate-800">{veh.rcValidUpto}</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                      <span className="text-muted block text-[10px]">PUC Status</span>
                      <span
                        className={`font-bold ${
                          veh.pucStatus === 'EXPIRING_SOON' ? 'text-amber-700' : 'text-emerald-700'
                        }`}
                      >
                        {veh.pucValidUpto}
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/60">
                      <span className="text-muted block text-[10px]">Insurance</span>
                      <span className="font-bold text-slate-800">{veh.insuranceValidUpto}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                    <Link
                      to="/service/rc-transfer-ownership"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Transfer RC
                    </Link>
                    <Link
                      to="/service/puc-certificate"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Download PUC
                    </Link>
                    <Link
                      to="/service/rc-duplicate"
                      className="py-1.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                    >
                      Duplicate RC
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Grievance Tickets */}
        {(activeTab === 'all' || activeTab === 'grievances') && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-ashoka-navy flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-ashoka-blue" />
                <span>Support & Grievances</span>
              </h2>
            </div>

            <div className="space-y-3">
              {grievances.map((grv) => (
                <div
                  key={grv.id}
                  className="bg-card rounded-2xl border border-line p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-ashoka-navy bg-slate-100 px-2 py-0.5 rounded">
                          {grv.ticketNo}
                        </span>
                        <span className="text-xs font-medium text-muted">• {grv.category}</span>
                      </div>
                      <h4 className="text-sm font-bold text-ink mt-1">{grv.subject}</h4>
                    </div>
                    <span
                      className={`text-xs font-bold px-3 py-0.5 rounded-full border shrink-0 ${
                        grv.status === 'RESOLVED'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-blue-50 text-ashoka-blue border-blue-200'
                      }`}
                    >
                      {grv.status === 'RESOLVED' ? 'Resolved' : 'In Progress'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs text-muted">
                    <span>Last updated: {grv.updates[grv.updates.length - 1]?.timestamp}</span>
                    <a
                      href="#ticket-details"
                      onClick={(e) => e.preventDefault()}
                      className="inline-flex items-center gap-0.5 text-xs font-normal text-slate-500 hover:text-ashoka-blue"
                    >
                      <span>Learn more</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
