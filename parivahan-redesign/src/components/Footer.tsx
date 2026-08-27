import React, { useState } from 'react';
import { ExternalLink, ShieldCheck, X, AlertCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const [a11yModalOpen, setA11yModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const partnerLinks = [
    { label: 'Data.gov.in', url: 'https://data.gov.in', desc: 'Open Government Data' },
    { label: 'Digital India', url: 'https://digitalindia.gov.in', desc: 'National e-Governance Plan' },
    { label: 'MyGov.in', url: 'https://mygov.in', desc: 'Citizen Engagement Platform' },
    { label: 'MoRTH Portal', url: 'https://morth.nic.in', desc: 'Ministry of Road Transport' },
    { label: 'NIC', url: 'https://nic.in', desc: 'National Informatics Centre' }
  ];

  return (
    <footer className="bg-ashoka-navy text-white mt-auto border-t-4 border-saffron" role="contentinfo">
      {/* Partner Portals Strip */}
      <div className="border-b border-white/10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3 text-center sm:text-left">
            Government of India Initiatives & Partner Portals
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {partnerLinks.map(partner => (
              <a
                key={partner.label}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 hover:text-white transition-all group focus-visible:ring-2 focus-visible:ring-focus min-h-[44px]"
                aria-label={`${partner.label} - ${partner.desc} (opens in new tab)`}
              >
                <div>
                  <span className="font-bold block text-sm">{partner.label}</span>
                  <span className="text-[11px] text-slate-400">{partner.desc}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white shrink-0 ml-1.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Compliance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded bg-white text-ashoka-navy font-bold flex items-center justify-center text-xs">
                🇮🇳
              </div>
              <span className="font-extrabold text-base tracking-wide">Parivahan Sewa</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Designed and developed by National Informatics Centre (NIC) for the Ministry of Road Transport & Highways, Government of India.
            </p>
            <div className="flex items-center gap-2 text-xs text-green-300 bg-green-950/60 border border-green-800/80 px-3 py-1.5 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WCAG 2.1 AA Compliant & Aadhaar Contactless Enabled</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">
              Citizen Support & Policies
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => setA11yModalOpen(true)}
                  className="hover:text-white hover:underline focus-visible:ring-1 focus-visible:ring-focus py-1 min-h-[32px] inline-flex items-center text-left"
                >
                  Accessibility Statement & Screen Reader Support
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(true)}
                  className="hover:text-white hover:underline focus-visible:ring-1 focus-visible:ring-focus py-1 min-h-[32px] inline-flex items-center text-left"
                >
                  Report a Portal Issue / Grievance
                </button>
              </li>
              <li>
                <a
                  href="https://parivahan.gov.in/parivahan//en/content/hyperlink-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline focus-visible:ring-1 focus-visible:ring-focus py-1 min-h-[32px] inline-flex items-center gap-1"
                >
                  Hyperlinking & Copyright Policy <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://parivahan.gov.in/parivahan//en/content/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline focus-visible:ring-1 focus-visible:ring-focus py-1 min-h-[32px] inline-flex items-center gap-1"
                >
                  Privacy & Data Retention Policy <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 mb-3">
              Helpdesk Contacts
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Vahan & Sarathi Central Helpdesk:</strong><br />
              📞 Toll Free: 0120-4925505 (6:00 AM - 10:00 PM, all days)<br />
              ✉️ Email: helpdesk-vahan@gov.in / helpdesk-sarathi@gov.in<br />
              🏢 Transport Bhawan, 1, Parliament Street, New Delhi-110001
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-2">
          <span>© 2026 Ministry of Road Transport & Highways, Government of India. All Rights Reserved.</span>
          <span>Last Updated: August 2026 | Version 2.4-GovRedesign</span>
        </div>
      </div>

      {/* Accessibility Statement Modal */}
      {a11yModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="a11y-title"
        >
          <div className="bg-card text-ink w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-line relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => setA11yModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-muted hover:text-ink rounded-lg focus-visible:ring-2 focus-visible:ring-focus min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close accessibility statement"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 id="a11y-title" className="text-lg font-bold text-ashoka-navy mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green" /> Accessibility Statement
            </h3>
            <p className="text-xs text-muted leading-relaxed mb-3">
              The redesigned Parivahan Sewa portal adheres strictly to the <strong>Guidelines for Indian Government Websites (GIGW 3.0)</strong> and the World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
            </p>
            <ul className="text-xs text-ink space-y-2 list-disc pl-5 mb-4">
              <li>High-contrast text tokens meeting &ge; 4.5:1 luminance contrast ratio.</li>
              <li>Full keyboard operability with standard tab stops, arrow navigation, and visible :focus-visible outlines.</li>
              <li>Screen reader friendly with semantic HTML5 landmarks, ARIA live regions, and descriptive alt texts.</li>
              <li>Support for prefers-reduced-motion media query for motion sensitivity.</li>
              <li>Automated axe-core accessibility testing integrated into frontend builds.</li>
            </ul>
            <button
              onClick={() => setA11yModalOpen(false)}
              className="w-full py-2 bg-ashoka-blue text-white text-xs font-semibold rounded-lg hover:bg-ashoka-navy transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Report Problem Modal */}
      {reportModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-title"
        >
          <div className="bg-card text-ink w-full max-w-md rounded-2xl p-6 shadow-2xl border border-line relative">
            <button
              onClick={() => { setReportModalOpen(false); setReportSubmitted(false); }}
              className="absolute top-4 right-4 p-2 text-muted hover:text-ink rounded-lg focus-visible:ring-2 focus-visible:ring-focus min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Close report issue modal"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 id="report-title" className="text-lg font-bold text-ashoka-navy mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-saffron" /> Report a Portal Issue
            </h3>
            {reportSubmitted ? (
              <div className="py-4 text-center space-y-2">
                <div className="w-12 h-12 bg-green/10 text-green rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm text-ink">Ticket Logged Successfully</h4>
                <p className="text-xs text-muted">
                  Grievance ID: <strong>GRV-2026-{(Math.random() * 899999 + 100000).toFixed(0)}</strong>. The technical team will review within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => { setReportModalOpen(false); setReportSubmitted(false); }}
                  className="mt-4 px-4 py-2 bg-ashoka-blue text-white text-xs font-semibold rounded-lg w-full"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setReportSubmitted(true);
                }}
                className="space-y-3"
              >
                <p className="text-xs text-muted">
                  Found a broken link, accessibility barrier, or transaction glitch? Let us know.
                </p>
                <div>
                  <label htmlFor="report-topic" className="block text-xs font-semibold text-ink mb-1">
                    Category <span className="text-danger">*</span>
                  </label>
                  <select
                    id="report-topic"
                    required
                    className="w-full text-xs p-2.5 border border-line rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-focus"
                  >
                    <option value="broken_link">Broken Link / Redirect Loop</option>
                    <option value="payment_stuck">Payment Deducted but Status Pending</option>
                    <option value="a11y_issue">Accessibility Barrier for Screen Reader</option>
                    <option value="otp_issue">Aadhaar / Mobile OTP Delivery Delay</option>
                    <option value="other">Other Portal Grievance</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="report-desc" className="block text-xs font-semibold text-ink mb-1">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="report-desc"
                    required
                    rows={3}
                    placeholder="Describe what went wrong and which page you were on..."
                    className="w-full text-xs p-2.5 border border-line rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-focus"
                  />
                </div>
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs font-bold rounded-lg shadow-sm transition min-h-[44px]"
                  >
                    Submit Grievance
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
