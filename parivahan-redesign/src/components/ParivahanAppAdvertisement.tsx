import React, { useState } from 'react';
import {
  QrCode,
  ExternalLink,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

export const ParivahanAppAdvertisement: React.FC = () => {
  const [showQrModal, setShowQrModal] = useState(false);

  return (
    <section
      className="w-full px-2 sm:px-4 lg:px-6 my-10"
      aria-labelledby="app-ad-banner-title"
    >
      {/* Horizontally Edge-to-Edge Minimal Advertisement Banner with Highly Visible Video */}
      <div className="relative w-full overflow-hidden rounded-3xl border border-slate-700/60 shadow-2xl bg-slate-950 min-h-[380px] sm:min-h-[420px] lg:min-h-[450px] flex items-center">
        {/* Background Video Layer */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            src="/videos/A_realistic_warm_daytime_sce.mp4"
            className="w-full h-full object-cover object-center"
            loop
            playsInline
            muted
            autoPlay
          >
            <source src="/videos/A_realistic_warm_daytime_sce.mp4" type="video/mp4" />
          </video>

          {/* Reduced, Subtle Gradient Scrims so the video remains crisp and vividly visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
        </div>

        {/* Minimal, High-Impact Foreground Content */}
        <div className="relative z-10 w-full px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          
          {/* Attention-Grabbing Hero Copy (Minimal 1-2-3 Hierarchy) */}
          <div className="max-w-2xl space-y-4 text-left">
            {/* Secondary Top Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/60 border border-white/20 text-slate-200 text-xs font-semibold backdrop-blur-md">
              <Smartphone className="w-3.5 h-3.5 text-saffron" />
              <span>NextGen mParivahan App</span>
            </div>

            {/* Primary Attention-Grabbing Headline */}
            <h2
              id="app-ad-banner-title"
              className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
            >
              Your Digital Transport Wallet.
            </h2>

            {/* Tertiary Highlight Text */}
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-slate-100 drop-shadow-md pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                100% Legally Valid under CMVR Rule 139
              </span>
              <span className="text-slate-400 hidden sm:inline">•</span>
              <span>Accepted by Traffic Police & RTOs Pan-India</span>
            </div>
          </div>

          {/* Minimal Action CTA Store Buttons & QR Trigger */}
          <div className="flex flex-wrap sm:flex-nowrap lg:flex-col xl:flex-row items-center gap-3 shrink-0">
            {/* Google Play Button */}
            <a
              href="https://play.google.com/store/apps/details?id=com.nic.mparivahan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-white text-slate-950 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all duration-200 group"
              aria-label="Download on Google Play"
            >
              <svg className="w-5 h-5 text-slate-950" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a2.036 2.036 0 0 1-.22-.924V2.738c0-.34.08-.654.22-.924zm11.241 11.244l2.122 2.122-11.758 6.786 9.636-8.908zm0-2.116L5.214 2.034l11.758 6.786-2.122 2.122zm1.472 1.058l3.666-2.115c.983-.568.983-1.493 0-2.061l-3.666-2.115-2.062 2.062 2.062 2.062z" />
              </svg>
              <div className="text-left leading-none">
                <span className="text-[9px] uppercase tracking-wider block text-slate-500 font-bold">
                  GET IT ON
                </span>
                <span className="text-xs sm:text-sm font-black text-slate-950">
                  Google Play
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-950 transition-colors ml-0.5" />
            </a>

            {/* App Store Button */}
            <a
              href="https://apps.apple.com/in/app/nextgen-mparivahan/id1593881459"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-slate-950/70 hover:bg-slate-900/90 border border-white/30 text-white font-bold text-xs sm:text-sm backdrop-blur-md shadow-xl transition-all duration-200 group"
              aria-label="Download on App Store"
            >
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.93.04-2.02.63-2.66 1.38-.56.65-.99 1.7-0.86 2.73 1.05.08 2.05-.52 2.6-1.24z" />
              </svg>
              <div className="text-left leading-none">
                <span className="text-[9px] uppercase tracking-wider block text-slate-300 font-medium">
                  Download on
                </span>
                <span className="text-xs sm:text-sm font-black text-white">
                  App Store
                </span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-300 group-hover:text-white transition-colors ml-0.5" />
            </a>

            {/* Scan QR Button */}
            <button
              type="button"
              onClick={() => setShowQrModal(!showQrModal)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-saffron hover:bg-saffron/90 text-white font-bold text-xs sm:text-sm shadow-xl transition-all duration-200"
              aria-expanded={showQrModal}
            >
              <QrCode className="w-4 h-4" />
              <span>Scan QR</span>
            </button>
          </div>
        </div>

        {/* Expandable QR Code Drawer */}
        {showQrModal && (
          <div className="absolute inset-0 z-30 bg-slate-950/95 backdrop-blur-xl p-6 flex items-center justify-center animate-fadeIn">
            <div className="relative max-w-md w-full p-6 rounded-2xl bg-slate-900 border border-white/20 shadow-2xl flex flex-col sm:flex-row items-center gap-6">
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="absolute top-3 right-3 text-slate-400 hover:text-white p-1"
                aria-label="Close QR Modal"
              >
                ✕
              </button>
              <div className="w-28 h-28 p-2 bg-white rounded-2xl flex items-center justify-center shadow-lg shrink-0">
                <QrCode className="w-24 h-24 text-slate-950" />
              </div>
              <div className="space-y-1.5 text-center sm:text-left">
                <h4 className="text-base font-bold text-white">Scan with Camera</h4>
                <p className="text-xs text-slate-300">
                  Scan this QR code with your smartphone camera to immediately install the official NextGen mParivahan app.
                </p>
                <p className="text-[11px] text-saffron font-bold pt-1">
                  Supported on Android 8.0+ & iOS 14.0+
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
