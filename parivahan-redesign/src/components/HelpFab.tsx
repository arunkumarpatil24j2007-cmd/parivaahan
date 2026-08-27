import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  X,
  ChevronDown,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Send
} from 'lucide-react';
import { FAQS } from '../data/faqs';
import { SERVICES } from '../data/services';
import type { Service } from '../data/services';
import { useApp } from '../context/AppContext';

export const HelpFab: React.FC = () => {
  const { t, createGrievance } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'triage' | 'faqs' | 'grievance' | 'escalate'>('triage');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Triage state
  const [q1, setQ1] = useState<string>('');
  const [q2, setQ2] = useState<string>('');

  // Grievance form state
  const [grvCategory, setGrvCategory] = useState('Payment Status Re-sync');
  const [grvAppNo, setGrvAppNo] = useState('');
  const [grvSubject, setGrvSubject] = useState('');
  const [grvDetails, setGrvDetails] = useState('');
  const [createdTicket, setCreatedTicket] = useState<any | null>(null);

  const getRecommendedService = (): Service | null => {
    if (!q1) return null;
    if (q1 === 'challan') {
      return SERVICES.find((s) => s.id === 'echallan-payment') || null;
    }
    if (q1 === 'licence') {
      if (q2 === 'first_time') return SERVICES.find((s) => s.id === 'learners-licence') || null;
      if (q2 === 'have_ll') return SERVICES.find((s) => s.id === 'driving-licence-new') || null;
      if (q2 === 'expired') return SERVICES.find((s) => s.id === 'driving-licence-renewal') || null;
      if (q2 === 'lost') return SERVICES.find((s) => s.id === 'driving-licence-duplicate') || null;
      if (q2 === 'address') return SERVICES.find((s) => s.id === 'dl-change-address') || null;
      return SERVICES.find((s) => s.id === 'driving-licence-renewal') || null;
    }
    if (q1 === 'vehicle') {
      if (q2 === 'buying_selling') return SERVICES.find((s) => s.id === 'rc-transfer-ownership') || null;
      if (q2 === 'lost_rc') return SERVICES.find((s) => s.id === 'rc-duplicate') || null;
      if (q2 === 'moving_state') return SERVICES.find((s) => s.id === 'rc-noc') || null;
      if (q2 === 'puc') return SERVICES.find((s) => s.id === 'puc-certificate') || null;
      if (q2 === 'fancy') return SERVICES.find((s) => s.id === 'fancy-number') || null;
      if (q2 === 'loan') return SERVICES.find((s) => s.id === 'rc-hypothecation') || null;
      return SERVICES.find((s) => s.id === 'rc-transfer-ownership') || null;
    }
    return null;
  };

  const recommended = getRecommendedService();

  const resetTriage = () => {
    setQ1('');
    setQ2('');
  };

  const handleGrievanceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grvSubject || !grvDetails) return;
    const ticket = createGrievance({
      category: grvCategory,
      subject: grvSubject,
      details: grvDetails,
      applicationNo: grvAppNo
    });
    setCreatedTicket(ticket);
    setGrvSubject('');
    setGrvDetails('');
    setGrvAppNo('');
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-ashoka-blue to-ashoka-navy text-white font-bold text-sm rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all focus-visible:ring-4 focus-visible:ring-focus min-h-[48px]"
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label="Open citizen help and service finder panel"
        >
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
            <HelpCircle className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <span className="tracking-wide">{t('needHelp')}</span>
          <span className="hidden sm:inline text-xs font-normal text-slate-200 border-l border-white/20 pl-2">
            Support Desk
          </span>
        </button>
      </div>

      {/* Slide-over Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="help-drawer-title"
        >
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
            <div className="w-screen max-w-md bg-card border-l border-line shadow-2xl flex flex-col">
              {/* Drawer Header */}
              <div className="p-5 border-b border-line bg-slate-50 flex items-center justify-between">
                <div>
                  <h2 id="help-drawer-title" className="text-base font-extrabold text-ashoka-navy flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-saffron" aria-hidden="true" />
                    Citizen Help & Grievance Desk
                  </h2>
                  <p className="text-xs text-muted mt-0.5">
                    Live assistance, intelligent service finder & grievance tracking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-muted hover:text-ink rounded-lg hover:bg-slate-200 focus-visible:ring-2 focus-visible:ring-focus min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close help drawer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Tabs */}
              <div className="grid grid-cols-4 border-b border-line text-xs font-bold text-center bg-slate-100/70 p-1">
                <button
                  onClick={() => setActiveTab('triage')}
                  className={`py-2 rounded-lg transition ${
                    activeTab === 'triage' ? 'bg-white text-ashoka-navy shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  Service Finder
                </button>
                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`py-2 rounded-lg transition ${
                    activeTab === 'faqs' ? 'bg-white text-ashoka-navy shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  Top FAQs
                </button>
                <button
                  onClick={() => setActiveTab('grievance')}
                  className={`py-2 rounded-lg transition ${
                    activeTab === 'grievance' ? 'bg-white text-ashoka-navy shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  Lodge Ticket
                </button>
                <button
                  onClick={() => setActiveTab('escalate')}
                  className={`py-2 rounded-lg transition ${
                    activeTab === 'escalate' ? 'bg-white text-ashoka-navy shadow-xs' : 'text-muted hover:text-ink'
                  }`}
                >
                  Officer Queue
                </button>
              </div>

              {/* Content Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* 1. Triage Tab */}
                {activeTab === 'triage' && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200 text-xs text-ashoka-navy">
                      <span className="font-bold block">Need help choosing a service?</span>
                      Answer 2 quick questions to identify the exact application process.
                    </div>

                    {!q1 ? (
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-ink block">What do you want to manage today?</label>
                        <div className="space-y-2">
                          <button
                            onClick={() => setQ1('licence')}
                            className="w-full text-left p-3 rounded-xl border border-line bg-card hover:bg-slate-50 hover:border-ashoka-blue text-xs font-semibold flex items-center justify-between"
                          >
                            <span>Driving Licence (LL, DL, Renewal, Address)</span>
                            <ArrowRight className="w-4 h-4 text-muted" />
                          </button>
                          <button
                            onClick={() => setQ1('vehicle')}
                            className="w-full text-left p-3 rounded-xl border border-line bg-card hover:bg-slate-50 hover:border-ashoka-blue text-xs font-semibold flex items-center justify-between"
                          >
                            <span>Vehicle Registration (RC Transfer, NOC, PUC)</span>
                            <ArrowRight className="w-4 h-4 text-muted" />
                          </button>
                          <button
                            onClick={() => setQ1('challan')}
                            className="w-full text-left p-3 rounded-xl border border-line bg-card hover:bg-slate-50 hover:border-ashoka-blue text-xs font-semibold flex items-center justify-between"
                          >
                            <span>Pay Traffic eChallan or Road Tax</span>
                            <ArrowRight className="w-4 h-4 text-muted" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-ink">Selected: {q1.toUpperCase()}</span>
                          <button onClick={resetTriage} className="text-xs text-ashoka-blue font-semibold hover:underline">
                            Reset
                          </button>
                        </div>

                        {q1 === 'licence' && (
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-muted block">What is your current licence status?</label>
                            {[
                              { id: 'first_time', label: 'Applying for the very first time (Learner Licence)' },
                              { id: 'have_ll', label: 'I hold a Learner Licence (>30 days) and want Permanent DL' },
                              { id: 'expired', label: 'My driving licence is expired or expiring soon' },
                              { id: 'lost', label: 'Lost / Damaged / Torn driving licence card' },
                              { id: 'address', label: 'Changed residence and need to update address on DL' }
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() => setQ2(opt.id)}
                                className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition ${
                                  q2 === opt.id
                                    ? 'border-ashoka-blue bg-blue-50/60 text-ashoka-navy'
                                    : 'border-line hover:bg-slate-50'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {q1 === 'vehicle' && (
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-muted block">What vehicle action do you need?</label>
                            {[
                              { id: 'buying_selling', label: 'Bought / Sold vehicle (Transfer Ownership)' },
                              { id: 'lost_rc', label: 'Lost original Registration Certificate (RC)' },
                              { id: 'moving_state', label: 'Moving to another state (State NOC)' },
                              { id: 'puc', label: 'Check Pollution Under Control (PUC) certificate' }
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                onClick={() => setQ2(opt.id)}
                                className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition ${
                                  q2 === opt.id
                                    ? 'border-ashoka-blue bg-blue-50/60 text-ashoka-navy'
                                    : 'border-line hover:bg-slate-50'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        )}

                        {recommended && (
                          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2 animate-fadeIn mt-4">
                            <div className="flex items-center gap-1.5 text-emerald-900 font-bold text-xs">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              <span>Recommended Service:</span>
                            </div>
                            <h4 className="text-sm font-extrabold text-ink">{recommended.title}</h4>
                            <p className="text-xs text-muted leading-relaxed">{recommended.summary}</p>
                            <Link
                              to={`/service/${recommended.id}`}
                              onClick={() => setIsOpen(false)}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-ashoka-navy hover:bg-ashoka-blue py-2 px-3.5 rounded-lg shadow-xs transition mt-2"
                            >
                              <span>Open Service Guide</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. FAQs Tab */}
                {activeTab === 'faqs' && (
                  <div className="space-y-3">
                    {FAQS.slice(0, 6).map((faq, idx) => {
                      const isExpanded = expandedFaq === idx;
                      return (
                        <div key={idx} className="border border-line rounded-xl overflow-hidden bg-card">
                          <button
                            onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                            className="w-full p-3.5 text-left text-xs font-bold text-ink flex items-center justify-between gap-2 hover:bg-slate-50"
                          >
                            <span>{faq.q}</span>
                            <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                          </button>
                          {isExpanded && (
                            <div className="p-3.5 pt-0 text-xs text-muted leading-relaxed border-t border-slate-100 bg-slate-50/50">
                              {faq.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* 3. In-App Grievance Tab */}
                {activeTab === 'grievance' && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      <span className="font-bold block">In-App Grievance Redressal</span>
                      Lodge complaints for stuck payments, delayed smart card speed post, or rejected document review with a tracked ticket.
                    </div>

                    {createdTicket ? (
                      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3 animate-fadeIn">
                        <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Grievance Lodged Successfully!</span>
                        </div>
                        <div>
                          <span className="text-[11px] text-muted block">Ticket Tracking ID:</span>
                          <span className="font-mono font-bold text-sm text-ashoka-navy bg-white px-2 py-0.5 rounded border border-emerald-300">
                            {createdTicket.ticketNo}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-800">
                          Assigned to State Transport Grievance Cell. SLA Resolution: <strong>{createdTicket.slaEstimatedResolution}</strong>.
                        </p>
                        <button
                          onClick={() => setCreatedTicket(null)}
                          className="text-xs font-bold text-ashoka-blue hover:underline block"
                        >
                          Lodge another grievance
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleGrievanceSubmit} className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-ink mb-1">Grievance Category</label>
                          <select
                            value={grvCategory}
                            onChange={(e) => setGrvCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl border border-line bg-slate-50 text-xs font-semibold text-ink"
                          >
                            <option value="Payment Status Re-sync">Payment deducted but status not updated</option>
                            <option value="Delayed DL Dispatch">Delayed Speed Post Dispatch of Driving Licence</option>
                            <option value="Slot Booking Issue">Automated Track slot canceled / unavailable</option>
                            <option value="Document Scrutiny">Document rejected by RTO inspector without reason</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-ink mb-1">Application / Reference Number (Optional)</label>
                          <input
                            type="text"
                            value={grvAppNo}
                            onChange={(e) => setGrvAppNo(e.target.value)}
                            placeholder="e.g. AP-DL-2026-99482"
                            className="w-full px-3 py-2 rounded-xl border border-line bg-slate-50 text-xs uppercase text-ink"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-ink mb-1">Subject</label>
                          <input
                            type="text"
                            required
                            value={grvSubject}
                            onChange={(e) => setGrvSubject(e.target.value)}
                            placeholder="Brief summary of the issue"
                            className="w-full px-3 py-2 rounded-xl border border-line bg-slate-50 text-xs text-ink"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-ink mb-1">Detailed Description</label>
                          <textarea
                            required
                            rows={3}
                            value={grvDetails}
                            onChange={(e) => setGrvDetails(e.target.value)}
                            placeholder="Provide bank reference, dates, and details..."
                            className="w-full px-3 py-2 rounded-xl border border-line bg-slate-50 text-xs text-ink"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 px-4 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>Submit Grievance Ticket</span>
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* 4. Human Escalation Tab with Visible SLA */}
                {activeTab === 'escalate' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                          Tier 2 Support Active
                        </span>
                        <span className="text-[11px] font-bold text-ashoka-navy flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-ashoka-blue" />
                          Avg Response: 45 Mins
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-ashoka-navy">
                        Human Officer Escalation Queue
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        For critical issues (e.g. failed payment before test slot deadline, stolen DL misuse report).
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3.5 rounded-xl border border-line bg-card space-y-1">
                        <div className="text-xs font-bold text-ink flex items-center justify-between">
                          <span>Central Helpdesk Toll-Free:</span>
                          <strong className="text-ashoka-blue">0120-4925505</strong>
                        </div>
                        <p className="text-[11px] text-muted">Available 06:00 AM to 10:00 PM (All 7 Days)</p>
                      </div>

                      <div className="p-3.5 rounded-xl border border-line bg-card space-y-1">
                        <div className="text-xs font-bold text-ink flex items-center justify-between">
                          <span>WhatsApp Official Bot:</span>
                          <strong className="text-emerald-700">+91 90131 51515</strong>
                        </div>
                        <p className="text-[11px] text-muted">Automated status notifications & e-receipt downloads</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
