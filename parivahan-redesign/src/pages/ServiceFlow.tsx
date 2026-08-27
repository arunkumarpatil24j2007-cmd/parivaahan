import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES } from '../data/services';
import { useApp } from '../context/AppContext';
import { useLocalStep } from '../hooks/useLocalStep';
import { Breadcrumb } from '../components/Breadcrumb';
import { Stepper } from '../components/Stepper';
import type { StepItem } from '../components/Stepper';
import { StatePicker } from '../components/StatePicker';
import { SmartDocumentUpload, type DocumentSpec } from '../components/SmartDocumentUpload';
import { SlotBookingStudio } from '../components/SlotBookingStudio';
import {
  Clock,
  Key,
  Globe,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  CheckSquare,
  IndianRupee,
  Sparkles,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export const ServiceFlow: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { selectedState, saveDraft, getDraft, clearDraft } = useApp();

  const service = SERVICES.find((s) => s.id === id);

  // If service not found
  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-ashoka-navy">Service Not Found</h1>
        <p className="text-muted text-sm">
          The requested service "{id}" does not exist in the Parivahan catalog.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-ashoka-blue text-white rounded-lg font-semibold text-sm"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  // Persistent document checklist state
  const {
    checkedDocs,
    toggleDoc,
    resetDocs,
    readyCount,
    isAllReady
  } = useLocalStep(service.id, service.docsNeeded);

  const [activeStep, setActiveStep] = useState(0);
  const [draftRestored, setDraftRestored] = useState(false);
  const [slotData, setSlotData] = useState<any | null>(null);

  // Check if draft exists on mount
  useEffect(() => {
    const existingDraft = getDraft(service.id);
    if (existingDraft && !draftRestored) {
      setActiveStep(existingDraft.step || 0);
      setDraftRestored(true);
    }
  }, [service.id]);

  // Autosave form progress whenever activeStep changes
  useEffect(() => {
    saveDraft(service.id, service.title, { checkedDocs, selectedState, slotData }, activeStep);
  }, [activeStep, checkedDocs, selectedState, slotData]);

  // Determine completion of each step
  const isOverviewCompleted = true; // Overview is marked complete by default once accessed
  const isDocsCompleted = activeStep > 1 || isAllReady || readyCount > 0;
  const isStateCompleted = activeStep > 2 || !!selectedState;
  const isSlotCompleted = activeStep > 3 || !!slotData;

  const flowSteps: StepItem[] = [
    { id: 'overview', title: '1. Overview', completed: isOverviewCompleted },
    { id: 'documents', title: '2. Eligibility & Docs', completed: isDocsCompleted },
    { id: 'state', title: '3. Select State', completed: isStateCompleted },
    { id: 'timeline', title: '4. Slot Booking', completed: isSlotCompleted },
    { id: 'proceed', title: '5. Submit & Pay', completed: activeStep === 4 }
  ];

  const categoryLabels: Record<string, string> = {
    licence: 'Driving Licence',
    vehicle: 'Vehicle Registration',
    permit: 'Permits',
    tax: 'eChallan & Tax',
    info: 'Information Lookup'
  };

  const sampleDocSpecs: DocumentSpec[] = [
    {
      id: 'photo',
      name: 'Passport Photograph',
      category: 'PHOTO',
      allowedFormats: ['JPG', 'JPEG', 'PNG'],
      maxSizeKB: 200,
      recommendedDimensions: '200 × 200 px',
      description: 'Recent clear color photograph with white background.',
      isMandatory: true
    },
    {
      id: 'signature',
      name: 'Digital Signature',
      category: 'SIGNATURE',
      allowedFormats: ['JPG', 'JPEG', 'PNG'],
      maxSizeKB: 100,
      recommendedDimensions: '256 × 64 px',
      description: 'Sign with black ink on plain white paper.',
      isMandatory: true
    },
    {
      id: 'aadhaar_doc',
      name: 'Aadhaar / Address Proof',
      category: 'PROOF_DOC',
      allowedFormats: ['JPG', 'PNG', 'PDF'],
      maxSizeKB: 200,
      recommendedDimensions: 'Scanned Document (A4)',
      description: 'Proof of residential address matching your current application.',
      isMandatory: true
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        items={[
          {
            label: categoryLabels[service.category] || 'Services',
            to: `/${
              service.category === 'licence'
                ? 'driving-licence'
                : service.category === 'vehicle'
                ? 'vehicle-registration'
                : 'permits-tax'
            }`
          },
          { label: service.title }
        ]}
      />

      {/* Draft Restored Notification Banner */}
      {draftRestored && (
        <div className="p-3 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-between gap-3 text-xs text-ashoka-navy shadow-xs">
          <div className="flex items-center gap-2 font-semibold">
            <Sparkles className="w-4 h-4 text-saffron" />
            <span>Draft restored from your previous session.</span>
          </div>
          <button
            type="button"
            onClick={() => {
              clearDraft(service.id);
              setDraftRestored(false);
              setActiveStep(0);
            }}
            className="text-xs font-bold text-rose-600 hover:underline shrink-0"
          >
            Start Fresh
          </button>
        </div>
      )}

      {/* Service Header Card */}
      <div className="bg-card rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-ashoka-blue border border-blue-200">
                {categoryLabels[service.category] || service.category}
              </span>
              {service.requiresLogin && (
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                  <Key className="w-3 h-3" /> Login Required
                </span>
              )}
              {service.requiresState ? (
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-800 border border-indigo-200 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> State Specific
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> All-India Universal
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {service.title}
            </h1>
          </div>

          {/* Quick Metrics Badge */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 shrink-0 grid grid-cols-2 gap-4 lg:min-w-[240px]">
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-ashoka-blue" />
                Est. Time
              </div>
              <div className="text-xs font-bold text-slate-900 mt-0.5">{service.estTime}</div>
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-600" />
                Govt Fee
              </div>
              <div className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1" title={service.fee}>
                {service.fee}
              </div>
            </div>
          </div>
        </div>

        {/* Stepper Bar */}
        <div className="pt-4 border-t border-slate-100">
          <Stepper steps={flowSteps} activeStep={activeStep} onStepClick={setActiveStep} />
        </div>
      </div>

      {/* Main Guided Stages Container */}
      <div className="space-y-6">
        {/* Stage 1: Overview */}
        <section className="bg-card rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ashoka-navy text-white text-xs font-black flex items-center justify-center">
                1
              </div>
              <h2 className="text-base font-bold text-slate-900">
                1. Overview & Service Details
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Completed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Processing SLA</span>
              <p className="text-sm font-bold text-slate-900 mt-0.5">{service.estTime}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Fee Structure</span>
              <p className="text-sm font-bold text-slate-900 mt-0.5">{service.fee}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 uppercase block">Auth Method</span>
              <p className="text-sm font-bold text-slate-900 mt-0.5">
                {service.requiresLogin ? 'User Login' : 'Aadhaar / Mobile OTP'}
              </p>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setActiveStep(1)}
              className="py-2.5 px-5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs font-black tracking-tight inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <span>Continue to Documents</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Stage 2: Eligibility & Documents Checklist + Smart Document Upload */}
        <section className="bg-card rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ashoka-navy text-white text-xs font-black flex items-center justify-center">
                2
              </div>
              <h2 className="text-base font-bold text-slate-900">
                2. Eligibility & Smart Document Upload
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {isDocsCompleted && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Completed
                </span>
              )}
              {readyCount > 0 && (
                <button
                  type="button"
                  onClick={resetDocs}
                  className="text-xs text-slate-400 hover:text-rose-600 flex items-center gap-1 font-medium ml-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>
          </div>

          {/* Checklist */}
          <div className="space-y-2" role="group" aria-label="Required Documents Checklist">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Required Proofs:
            </span>
            {service.docsNeeded.map((doc, idx) => {
              const isChecked = !!checkedDocs[doc];
              return (
                <label
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer select-none ${
                    isChecked
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950 font-bold shadow-2xs'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleDoc(doc)}
                    className="sr-only"
                    aria-label={doc}
                  />
                  <div className="shrink-0">
                    {isChecked ? (
                      <div className="w-4 h-4 rounded bg-emerald-600 text-white flex items-center justify-center">
                        <CheckSquare className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <div className="w-4 h-4 rounded border-2 border-slate-300 bg-white" />
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold">{doc}</span>
                </label>
              );
            })}
          </div>

          {/* Document Uploads */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Direct Uploads:
            </span>
            <div className="space-y-3">
              {sampleDocSpecs.map((spec) => (
                <SmartDocumentUpload
                  key={spec.id}
                  spec={spec}
                  onUploadSuccess={(_file, res) => {
                    console.log('Uploaded spec:', spec.id, res);
                  }}
                />
              ))}
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveStep(0)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="py-2.5 px-5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs font-black tracking-tight inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <span>Continue to State Selection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Stage 3: Confirm State */}
        <section className="bg-card rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ashoka-navy text-white text-xs font-black flex items-center justify-center">
                3
              </div>
              <h2 className="text-base font-bold text-slate-900">
                3. Select State & RTO Region
              </h2>
            </div>
            {isStateCompleted && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Completed
              </span>
            )}
          </div>

          <div className="pt-1 max-w-xl">
            <StatePicker variant="prominent" label="Select State / UT" />
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveStep(1)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep(3)}
              className="py-2.5 px-5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs font-black tracking-tight inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <span>Continue to Slot Booking</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Stage 4: Process Steps & Multi-RTO Slot Booking */}
        <section className="bg-card rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ashoka-navy text-white text-xs font-black flex items-center justify-center">
                4
              </div>
              <h2 className="text-base font-bold text-slate-900">
                4. RTO Test Slot Booking
              </h2>
            </div>
            {isSlotCompleted && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Completed
              </span>
            )}
          </div>

          {/* Sequential Process List */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Application Steps:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.steps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="w-5 h-5 rounded-full bg-ashoka-navy text-white text-[10px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <span className="font-semibold text-slate-800">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Integrated Slot Booking Studio if licence service */}
          {service.category === 'licence' && (
            <div className="pt-3 border-t border-slate-100">
              <SlotBookingStudio
                onSlotConfirmed={(slot) => {
                  setSlotData(slot);
                }}
              />
            </div>
          )}

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveStep(2)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveStep(4)}
              className="py-2.5 px-5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs font-black tracking-tight inline-flex items-center gap-1.5 shadow-xs transition"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Stage 5: Final Proceed Action */}
        <section className="bg-gradient-to-br from-blue-50/80 via-white to-blue-50/40 rounded-3xl border border-ashoka-blue/30 p-6 sm:p-7 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-ashoka-navy text-white text-xs font-black flex items-center justify-center">
                5
              </div>
              <h2 className="text-base font-bold text-slate-900">
                5. Submit & Official Payment Gateway
              </h2>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between pt-1">
            <div className="text-xs text-slate-600">
              <span>Govt Gateway: </span>
              <strong className="text-slate-900">{service.externalUrl}</strong>
            </div>

            <a
              href={service.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-saffron hover:bg-saffron/90 text-white font-black text-xs rounded-full shadow-md hover:shadow-lg transition-all"
            >
              <span>Proceed to Official Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
