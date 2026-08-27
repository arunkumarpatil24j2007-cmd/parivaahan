import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { useApp } from '../context/AppContext';
import {
  Search,
  CheckCircle2,
  Clock,
  Car,
  IdCard,
  Loader2,
  CreditCard,
  Truck,
  RotateCw,
  Bell,
  Download
} from 'lucide-react';

type TabType = 'app' | 'payment' | 'vehicle' | 'licence';

export const TrackStatus: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabType) || 'app';
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const { reconcilePayment } = useApp();

  useEffect(() => {
    const tabParam = searchParams.get('tab') as TabType;
    if (tabParam && ['app', 'payment', 'vehicle', 'licence'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const setTab = (tab: TabType) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Form states
  // Tab 1: Track Application
  const [appNumber, setAppNumber] = useState('');
  const [appDob, setAppDob] = useState('');
  const [appLoading, setAppLoading] = useState(false);
  const [appErrors, setAppErrors] = useState<string[]>([]);
  const [appResult, setAppResult] = useState<any | null>(null);

  // Notifications
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(true);
  const [notifySms, setNotifySms] = useState(true);
  const [notifyEmail, setNotifyEmail] = useState(false);

  // Tab 2: Check Payment Status
  const [paymentRef, setPaymentRef] = useState('');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentResult, setPaymentResult] = useState<any | null>(null);
  const [paymentError, setPaymentError] = useState('');

  // Tab 3: Vehicle Details
  const [vehicleRegNo, setVehicleRegNo] = useState('');
  const [vehicleLoading, setVehicleLoading] = useState(false);
  const [vehicleErrors, setVehicleErrors] = useState<string[]>([]);
  const [vehicleResult, setVehicleResult] = useState<any | null>(null);

  // Tab 4: Licence Details
  const [dlNumber, setDlNumber] = useState('');
  const [dlDob, setDlDob] = useState('');
  const [dlLoading, setDlLoading] = useState(false);
  const [dlErrors, setDlErrors] = useState<string[]>([]);
  const [dlResult, setDlResult] = useState<any | null>(null);

  // Auto-fill demo query if requested
  const handleAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: string[] = [];
    if (!appNumber.trim()) errors.push('Application Number is required.');
    else if (appNumber.trim().length < 6) errors.push('Application Number must be at least 6 characters.');
    if (!appDob.trim()) errors.push('Date of Birth is required to verify application ownership.');

    if (errors.length > 0) {
      setAppErrors(errors);
      setAppResult(null);
      return;
    }

    setAppErrors([]);
    setAppLoading(true);
    setAppResult(null);

    setTimeout(() => {
      setAppLoading(false);
      setAppResult({
        appNumber: appNumber.toUpperCase(),
        serviceName: 'Application for Renewal of Driving Licence',
        rtoOffice: 'DL-01 (Mall Road, North Delhi RTO)',
        appliedDate: '18 August 2026',
        applicantName: 'VIKRAM SINGH',
        currentStage: 'Smart Card Printed & Handed over to Speed Post',
        status: 'Under Process (85% Completed)',
        rtoBacklog: 'Low backlog (Average completion: 36 hrs)',
        speedPostTracking: 'ED938472910IN',
        expectedDelivery: '28 August 2026 (Via India Post)',
        timeline: [
          {
            stage: 'Application Form Submitted & Aadhaar e-KYC Verified',
            date: '18 Aug 2026, 10:14 AM',
            done: true,
            desc: 'Instant Aadhaar OTP validation completed. Zero RTO visit required.'
          },
          {
            stage: 'Fee Payment Reconciled & Treasury Receipt Issued',
            date: '18 Aug 2026, 10:16 AM',
            done: true,
            desc: 'Transaction Ref: TXN-PARI-9847291. Amount ₹200 cleared.'
          },
          {
            stage: 'RTO Document Scrutiny & Approval',
            date: '20 Aug 2026, 03:45 PM',
            done: true,
            desc: 'Approved by Motor Licensing Officer (MLO) North Delhi.'
          },
          {
            stage: 'Smart Card Embossing & Security Chip Encoding',
            date: '22 Aug 2026, 11:30 AM',
            done: true,
            desc: 'Smart Card serial #DL-SC-2026-99482 printed.'
          },
          {
            stage: 'Speed Post Dispatch (India Post Consignment #ED938472910IN)',
            date: 'In Transit • Expected 28 Aug 2026',
            done: false,
            desc: 'Dispatched from Delhi GPO sorting hub to recipient address.'
          }
        ]
      });
    }, 600);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError('');
    if (!paymentRef.trim()) {
      setPaymentError('Please enter a Transaction Reference or Application Number.');
      return;
    }

    setPaymentLoading(true);
    try {
      const res = await reconcilePayment(paymentRef);
      setPaymentResult(res);
      setPaymentLoading(false);
    } catch {
      setPaymentLoading(false);
      setPaymentError('Failed to reconcile with treasury gateway.');
    }
  };

  const handleVehicleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanReg = vehicleRegNo.replace(/\s+/g, '').toUpperCase();
    if (!cleanReg) {
      setVehicleErrors(['Vehicle Registration Number is required.']);
      return;
    }
    setVehicleErrors([]);
    setVehicleLoading(true);
    setTimeout(() => {
      setVehicleLoading(false);
      setVehicleResult({
        regNo: cleanReg,
        model: 'HONDA CITY 1.5 V (PETROL)',
        maker: 'HONDA CARS INDIA LTD',
        ownerName: 'VIKRAM SINGH',
        rcStatus: 'ACTIVE',
        fuelType: 'PETROL / BS-VI',
        regDate: '15 May 2023',
        fitnessUpto: '14 May 2038',
        pucUpto: '15 Sep 2026 (Expiring Soon)',
        insuranceUpto: '12 Jan 2027 (HDFC ERGO General Insurance)',
        rtoOffice: 'DL-01 (Mall Road, North Delhi RTO)'
      });
    }, 500);
  };

  const handleDlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dlNumber.trim()) {
      setDlErrors(['Driving Licence Number is required.']);
      return;
    }
    setDlErrors([]);
    setDlLoading(true);
    setTimeout(() => {
      setDlLoading(false);
      setDlResult({
        dlNumber: dlNumber.toUpperCase(),
        holderName: 'VIKRAM SINGH',
        status: 'ACTIVE',
        issueDate: '10 Feb 2020',
        validUpto: '09 Feb 2040',
        cov: ['MCWG (Motorcycle with Gear)', 'LMV (Light Motor Vehicle - Car)'],
        rtoOffice: 'DL-01 (Mall Road, North Delhi RTO)'
      });
    }, 500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-fadeIn">
      <Breadcrumb items={[{ label: 'Track Application & Verify Records' }]} />

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-ashoka-navy to-ashoka-blue text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold text-saffron uppercase tracking-wider">
            National Transport Registry
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Transparent Status Tracking & Verification
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Real-time courier-style timeline tracking, self-serve payment reconciliation, and instant vehicle/licence record lookup.
          </p>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-line pb-2 overflow-x-auto">
        <button
          onClick={() => setTab('app')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'app'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <Truck className="w-4 h-4" />
          <span>Track Application (Timeline)</span>
        </button>

        <button
          onClick={() => setTab('payment')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'payment'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Check Payment Status (Reconcile)</span>
        </button>

        <button
          onClick={() => setTab('vehicle')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'vehicle'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <Car className="w-4 h-4" />
          <span>Vehicle RC Record</span>
        </button>

        <button
          onClick={() => setTab('licence')}
          className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'licence'
              ? 'bg-ashoka-navy text-white shadow-xs'
              : 'text-muted hover:text-ink hover:bg-slate-100'
          }`}
        >
          <IdCard className="w-4 h-4" />
          <span>Driving Licence Record</span>
        </button>
      </div>

      {/* Tab 1: Application Tracking */}
      {activeTab === 'app' && (
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-line p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <Search className="w-5 h-5 text-ashoka-blue" />
              <span>Track Application Progress</span>
            </h2>

            <form onSubmit={handleAppSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-ink mb-1.5">Application Number</label>
                <input
                  type="text"
                  value={appNumber}
                  onChange={(e) => setAppNumber(e.target.value)}
                  placeholder="e.g. AP-DL-2026-99482"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold uppercase text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-ink mb-1.5">Applicant Date of Birth</label>
                <input
                  type="date"
                  value={appDob}
                  onChange={(e) => setAppDob(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={appLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  {appLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Track</span>
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 text-xs text-muted">
              <span>Quick Demo:</span>
              <button
                type="button"
                onClick={() => {
                  setAppNumber('AP-DL-2026-99482');
                  setAppDob('1990-05-15');
                }}
                className="text-ashoka-blue font-bold hover:underline"
              >
                Auto-fill DL Renewal Application
              </button>
            </div>

            {appErrors.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {appErrors.map((err, i) => (
                  <p key={i}>• {err}</p>
                ))}
              </div>
            )}
          </div>

          {/* Courier-Style Visual Timeline Tracker */}
          {appResult && (
            <div className="bg-card rounded-2xl border border-line p-6 sm:p-8 shadow-md space-y-6 animate-fadeIn">
              {/* Top Meta Summary */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                      {appResult.appNumber}
                    </span>
                    <span className="text-xs font-bold text-ashoka-blue bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      {appResult.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-ink mt-2">{appResult.serviceName}</h3>
                  <p className="text-xs text-muted">
                    Applicant: <strong>{appResult.applicantName}</strong> • RTO: {appResult.rtoOffice}
                  </p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs space-y-1.5 shrink-0">
                  <div className="flex items-center gap-2 text-slate-700 font-semibold">
                    <Clock className="w-4 h-4 text-ashoka-blue" />
                    <span>Backlog: {appResult.rtoBacklog}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700 font-bold">
                    <Truck className="w-4 h-4 text-emerald-600" />
                    <span>Speed Post: {appResult.speedPostTracking}</span>
                  </div>
                  <span className="text-[11px] text-muted block">Expected Delivery: {appResult.expectedDelivery}</span>
                </div>
              </div>

              {/* Visual Timeline Steps */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold text-ink uppercase tracking-wider">
                  Live Stage-by-Stage Milestone Tracker
                </h4>
                <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 space-y-6">
                  {appResult.timeline.map((stage: any, idx: number) => (
                    <div key={idx} className="relative group">
                      {/* Step Circle Indicator */}
                      <div
                        className={`absolute -left-[33px] sm:-left-[41px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center shadow-xs ${
                          stage.done
                            ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                            : 'bg-amber-500 text-white ring-4 ring-amber-100 animate-pulse'
                        }`}
                      >
                        {stage.done ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-3.5 h-3.5" />}
                      </div>

                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <h5 className={`text-xs sm:text-sm font-bold ${stage.done ? 'text-ink' : 'text-amber-900'}`}>
                            {stage.stage}
                          </h5>
                          <span className="text-[11px] font-semibold text-muted bg-slate-100 px-2 py-0.5 rounded-full shrink-0">
                            {stage.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{stage.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-time Push Notification Toggles */}
              <div className="pt-6 border-t border-slate-100 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-saffron" />
                  <span className="text-xs font-bold text-ink">
                    Receive Real-Time Alerts on Every Stage Update
                  </span>
                </div>
                <div className="flex items-center gap-6 flex-wrap text-xs font-semibold text-slate-700">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyWhatsapp}
                      onChange={(e) => setNotifyWhatsapp(e.target.checked)}
                      className="rounded text-ashoka-blue focus:ring-focus"
                    />
                    <span>WhatsApp Updates</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifySms}
                      onChange={(e) => setNotifySms(e.target.checked)}
                      className="rounded text-ashoka-blue focus:ring-focus"
                    />
                    <span>SMS Alerts</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.checked)}
                      className="rounded text-ashoka-blue focus:ring-focus"
                    />
                    <span>Email Digest</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Check Payment Status & Reconciliation Queue */}
      {activeTab === 'payment' && (
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-line p-6 shadow-sm space-y-4">
            <div>
              <h2 className="text-base font-bold text-ink flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-ashoka-blue" />
                <span>Self-Serve Payment Status & Gateway Reconciliation</span>
              </h2>
              <p className="text-xs text-muted mt-1">
                If money was deducted from your bank but your application still shows pending fee, enter your reference to trigger immediate Treasury Gateway re-verification.
              </p>
            </div>

            <form onSubmit={handlePaymentSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                placeholder="Enter Transaction ID (e.g. TXN-PARI-9847291) or Application No"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold uppercase text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
              />
              <button
                type="submit"
                disabled={paymentLoading}
                className="py-2.5 px-5 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 shrink-0"
              >
                {paymentLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking Bank Gateway...</span>
                  </>
                ) : (
                  <>
                    <RotateCw className="w-4 h-4" />
                    <span>Verify & Reconcile Payment</span>
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center gap-2 text-xs text-muted">
              <span>Try Demo Transaction:</span>
              <button
                type="button"
                onClick={() => setPaymentRef('TXN-PARI-9847291')}
                className="text-ashoka-blue font-bold hover:underline"
              >
                TXN-PARI-9847291
              </button>
            </div>

            {paymentError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {paymentError}
              </div>
            )}
          </div>

          {paymentResult && (
            <div className="p-6 rounded-2xl bg-card border border-line shadow-md space-y-4 animate-fadeIn">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Payment Reconciled & Confirmed (SUCCESS)
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-ink mt-2">
                    Official Treasury Payment Receipt
                  </h3>
                </div>
                <button
                  onClick={() => window.print()}
                  className="py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Download / Print Receipt</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Transaction ID</span>
                  <span className="font-mono font-bold text-slate-800">{paymentResult.txnId}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Bank Reference</span>
                  <span className="font-mono font-bold text-slate-800">{paymentResult.bankRef}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Amount Paid</span>
                  <span className="font-bold text-emerald-800">₹{paymentResult.amount}.00</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Settlement Timestamp</span>
                  <span className="font-bold text-slate-800">{paymentResult.initiatedAt}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Vehicle RC */}
      {activeTab === 'vehicle' && (
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-line p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <Car className="w-5 h-5 text-ashoka-blue" />
              <span>Lookup Vehicle Registration Record (VAHAN 4.0)</span>
            </h2>

            <form onSubmit={handleVehicleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={vehicleRegNo}
                onChange={(e) => setVehicleRegNo(e.target.value)}
                placeholder="e.g. DL 01 AB 1234 or KA 01 EF 5678"
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold uppercase text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
              />
              <button
                type="submit"
                disabled={vehicleLoading}
                className="py-2.5 px-5 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2 shrink-0"
              >
                {vehicleLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                <span>Fetch Vehicle RC</span>
              </button>
            </form>

            <div className="flex items-center gap-2 text-xs text-muted">
              <span>Quick Demo:</span>
              <button
                type="button"
                onClick={() => setVehicleRegNo('DL 01 AB 1234')}
                className="text-ashoka-blue font-bold hover:underline"
              >
                DL 01 AB 1234
              </button>
            </div>

            {vehicleErrors.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {vehicleErrors.map((err, i) => (
                  <p key={i}>• {err}</p>
                ))}
              </div>
            )}
          </div>

          {vehicleResult && (
            <div className="bg-card rounded-2xl border border-line p-6 shadow-md space-y-4 animate-fadeIn">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-xs font-extrabold uppercase px-3 py-1 rounded-lg bg-slate-900 text-white">
                    {vehicleResult.regNo}
                  </span>
                  <h3 className="text-base font-bold text-ink mt-2">{vehicleResult.model}</h3>
                  <p className="text-xs text-muted">Owner: {vehicleResult.ownerName}</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  RC Active
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Registration Date</span>
                  <span className="font-bold text-slate-800">{vehicleResult.regDate}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Fitness Valid Upto</span>
                  <span className="font-bold text-slate-800">{vehicleResult.fitnessUpto}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">PUC Compliance</span>
                  <span className="font-bold text-amber-700">{vehicleResult.pucUpto}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Insurance</span>
                  <span className="font-bold text-slate-800">{vehicleResult.insuranceUpto}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Licence */}
      {activeTab === 'licence' && (
        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-line p-6 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-ink flex items-center gap-2">
              <IdCard className="w-5 h-5 text-ashoka-blue" />
              <span>Verify Driving Licence Record (Sarathi Registry)</span>
            </h2>

            <form onSubmit={handleDlSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-6">
                <label className="block text-xs font-bold text-ink mb-1.5">DL Number</label>
                <input
                  type="text"
                  value={dlNumber}
                  onChange={(e) => setDlNumber(e.target.value)}
                  placeholder="e.g. DL-0120200049281"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold uppercase text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-ink mb-1.5">Date of Birth</label>
                <input
                  type="date"
                  value={dlDob}
                  onChange={(e) => setDlDob(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 text-sm font-semibold text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={dlLoading}
                  className="w-full py-2.5 px-4 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
                >
                  {dlLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Verify DL</span>
                </button>
              </div>
            </form>

            <div className="flex items-center gap-2 text-xs text-muted">
              <span>Quick Demo:</span>
              <button
                type="button"
                onClick={() => {
                  setDlNumber('DL-0120200049281');
                  setDlDob('1990-05-15');
                }}
                className="text-ashoka-blue font-bold hover:underline"
              >
                DL-0120200049281
              </button>
            </div>

            {dlErrors.length > 0 && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                {dlErrors.map((err, i) => (
                  <p key={i}>• {err}</p>
                ))}
              </div>
            )}
          </div>

          {dlResult && (
            <div className="bg-card rounded-2xl border border-line p-6 shadow-md space-y-4 animate-fadeIn">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <span className="text-xs font-mono font-extrabold uppercase px-3 py-1 rounded-lg bg-ashoka-blue text-white">
                    {dlResult.dlNumber}
                  </span>
                  <h3 className="text-base font-bold text-ink mt-2">Holder: {dlResult.holderName}</h3>
                  <p className="text-xs text-muted">RTO: {dlResult.rtoOffice}</p>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  DL Active
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Authorized Vehicle Classes</span>
                  <span className="font-bold text-slate-800">{dlResult.cov.join(', ')}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/60">
                  <span className="text-muted block text-[10px]">Validity</span>
                  <span className="font-bold text-slate-800">Valid until {dlResult.validUpto}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
