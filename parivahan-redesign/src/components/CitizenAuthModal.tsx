import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { detectRTOFromNumber } from '../lib/rtoDetector';
import {
  ShieldCheck,
  Smartphone,
  Fingerprint,
  X,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Loader2
} from 'lucide-react';

export const CitizenAuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, loginAsCitizen, setSelectedState } = useApp();

  const [authMethod, setAuthMethod] = useState<'aadhaar' | 'mobile'>('aadhaar');
  const [aadhaarNumber, setAadhaarNumber] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [vehicleRegNumber, setVehicleRegNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [trustedDevice, setTrustedDevice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [detectedRTO, setDetectedRTO] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleVehicleChange = (val: string) => {
    setVehicleRegNumber(val);
    const rto = detectRTOFromNumber(val);
    if (rto) {
      setDetectedRTO(`${rto.rtoName} (${rto.stateName})`);
      setSelectedState(rto.stateCode);
    } else {
      setDetectedRTO(null);
    }
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (authMethod === 'aadhaar') {
      const cleanAadhaar = aadhaarNumber.replace(/\s+/g, '');
      if (cleanAadhaar.length < 12) {
        setErrorMsg('Please enter a valid 12-digit Aadhaar Number or Virtual ID (VID).');
        return;
      }
    } else {
      const cleanMobile = mobileNumber.replace(/\D/g, '');
      if (cleanMobile.length < 10) {
        setErrorMsg('Please enter a valid 10-digit mobile number.');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 600);
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue.length < 4) {
      setErrorMsg('Please enter the 6-digit OTP received.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      loginAsCitizen(
        {
          name: 'VIKRAM SINGH',
          mobile: authMethod === 'mobile' ? mobileNumber : '+91 98765 43210',
          aadhaarMasked:
            authMethod === 'aadhaar'
              ? `XXXX-XXXX-${aadhaarNumber.slice(-4) || '8921'}`
              : 'XXXX-XXXX-8921',
          isAadhaarLinked: true,
          stateCode: 'DL',
          rtoCode: 'DL-01',
          rtoName: 'Mall Road, North Delhi RTO'
        },
        trustedDevice
      );
      closeAuthModal();
    }, 500);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-lg bg-card rounded-3xl border border-line shadow-2xl overflow-hidden animate-fadeIn">
        {/* Modal Top Banner */}
        <div className="relative p-6 bg-gradient-to-r from-ashoka-navy to-ashoka-blue text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-white/10 backdrop-blur-md">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-saffron uppercase tracking-wider">
                  National Single Sign-On (SSO)
                </span>
                <h2 id="auth-modal-title" className="text-xl font-extrabold text-white">
                  Citizen Transport Sign In
                </h2>
              </div>
            </div>
            <button
              onClick={closeAuthModal}
              className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition"
              aria-label="Close authentication modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-slate-200 mt-2 leading-relaxed">
            Unified passwordless access for Sarathi (Licencing), VAHAN (Vehicles), and eChallan.
          </p>
        </div>

        <div className="p-6 space-y-5">
          {/* Method Selector Tabs */}
          {!otpSent && (
            <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
              <button
                type="button"
                onClick={() => {
                  setAuthMethod('aadhaar');
                  setErrorMsg('');
                }}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  authMethod === 'aadhaar'
                    ? 'bg-white text-ashoka-navy shadow-xs border border-line'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Fingerprint className="w-4 h-4 text-ashoka-blue" />
                <span>Aadhaar e-KYC (Default)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMethod('mobile');
                  setErrorMsg('');
                }}
                className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all ${
                  authMethod === 'mobile'
                    ? 'bg-white text-ashoka-navy shadow-xs border border-line'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <Smartphone className="w-4 h-4 text-slate-600" />
                <span>Mobile SMS OTP</span>
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {!otpSent ? (
            <form onSubmit={handleSendOTP} className="space-y-4">
              {authMethod === 'aadhaar' ? (
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    12-digit Aadhaar Number / 16-digit Virtual ID
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={14}
                      value={aadhaarNumber}
                      onChange={(e) => setAadhaarNumber(e.target.value)}
                      placeholder="e.g. 5489 1234 8921"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-line bg-slate-50 focus:bg-white text-sm font-semibold tracking-wider text-ink focus:outline-none focus:ring-2 focus:ring-focus"
                      autoFocus
                    />
                    <Fingerprint className="w-4 h-4 text-muted absolute right-3.5 top-3" />
                  </div>
                  <p className="text-[11px] text-muted mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Instant OTP will be sent to UIDAI registered mobile number.
                  </p>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-ink mb-1.5">
                    10-digit Mobile Number
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3 text-xs font-bold text-muted">+91</span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full pl-12 pr-3.5 py-2.5 rounded-xl border border-line bg-slate-50 focus:bg-white text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-focus"
                      autoFocus
                    />
                  </div>
                </div>
              )}

              {/* Smart Auto-Detect State/RTO input */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-bold text-ink mb-1 flex items-center justify-between">
                  <span>Vehicle Reg or DL Number (Optional - Auto-Detects State/RTO)</span>
                  <span className="text-[10px] text-ashoka-blue font-normal">Auto-fills RTO</span>
                </label>
                <input
                  type="text"
                  value={vehicleRegNumber}
                  onChange={(e) => handleVehicleChange(e.target.value)}
                  placeholder="e.g. DL 01 AB 1234 or KA 01"
                  className="w-full px-3.5 py-2 rounded-xl border border-line bg-slate-50 text-xs uppercase font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-focus"
                />
                {detectedRTO && (
                  <div className="mt-1.5 p-2 rounded-lg bg-blue-50 border border-blue-200/60 text-[11px] font-semibold text-ashoka-blue flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Auto-detected: {detectedRTO}</span>
                  </div>
                )}
              </div>

              {/* Persistent Trusted Device Checkbox */}
              <div className="p-3 rounded-xl bg-slate-50 border border-line flex items-start gap-2.5">
                <input
                  type="checkbox"
                  id="trusted-device"
                  checked={trustedDevice}
                  onChange={(e) => setTrustedDevice(e.target.checked)}
                  className="w-4 h-4 mt-0.5 text-ashoka-blue rounded border-line focus:ring-focus"
                />
                <label htmlFor="trusted-device" className="text-xs text-slate-700 leading-snug cursor-pointer">
                  <span className="font-bold text-ink block">Remember this trusted device</span>
                  <span>Enable persistent CAPTCHA-free sign in for future transport requests on this browser.</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-ashoka-navy hover:bg-ashoka-blue text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Contacting UIDAI Gateway...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Secure OTP</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                <div className="font-bold flex items-center gap-1.5 mb-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>OTP Sent Successfully</span>
                </div>
                <p>
                  A 6-digit authentication code has been dispatched to your registered phone ending in{' '}
                  <strong>•••• 4321</strong>.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-ink">Enter 6-digit OTP</label>
                  <button
                    type="button"
                    onClick={() => setOtpValue('749201')}
                    className="text-[11px] font-bold text-saffron hover:underline"
                  >
                    Quick Auto-Fill Demo OTP (749201)
                  </button>
                </div>
                <input
                  type="text"
                  maxLength={6}
                  value={otpValue}
                  onChange={(e) => setOtpValue(e.target.value)}
                  placeholder="749201"
                  className="w-full px-3.5 py-3 rounded-xl border border-line bg-slate-50 focus:bg-white text-center text-lg font-mono font-bold tracking-widest text-ink focus:outline-none focus:ring-2 focus:ring-focus"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify & Access Transport Dashboard</span>
                  </>
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-xs text-muted hover:text-ink hover:underline"
                >
                  Change Aadhaar / Mobile number
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
