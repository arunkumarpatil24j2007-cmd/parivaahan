import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
}

interface StepperProps {
  steps: StepItem[];
  activeStep: number;
  onStepClick?: (stepIndex: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep,
  onStepClick
}) => {
  return (
    <div className="w-full py-2" aria-label="Progress">
      {/* Desktop Horizontal Stepper */}
      <ol className="hidden md:flex items-center justify-between w-full">
        {steps.map((step, idx) => {
          const isCompleted = step.completed !== undefined ? step.completed : idx < activeStep;
          const isCurrent = idx === activeStep;

          return (
            <li
              key={step.id}
              className={`relative flex-1 ${idx !== steps.length - 1 ? 'pr-4' : ''}`}
            >
              {/* Connector line */}
              {idx !== steps.length - 1 && (
                <div
                  className={`absolute top-4 left-1/2 w-full h-0.5 -translate-y-1/2 transition-colors ${
                    isCompleted || idx < activeStep ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                  aria-hidden="true"
                />
              )}

              <button
                type="button"
                onClick={() => onStepClick && onStepClick(idx)}
                disabled={!onStepClick}
                className="relative z-10 flex flex-col items-center group w-full text-center focus-visible:ring-2 focus-visible:ring-focus rounded-lg py-1 disabled:cursor-default"
                aria-current={isCurrent ? 'step' : undefined}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-200'
                      : isCurrent
                      ? 'bg-ashoka-blue text-white ring-4 ring-blue-100 shadow-md'
                      : 'bg-white text-slate-500 border-2 border-slate-300 group-hover:border-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4 text-white stroke-[3]" aria-hidden="true" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs max-w-[140px] line-clamp-1 transition-colors ${
                    isCurrent
                      ? 'text-ashoka-navy font-black'
                      : isCompleted
                      ? 'text-slate-900 font-bold'
                      : 'text-slate-500 font-medium'
                  }`}
                >
                  {step.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Mobile Compact Progress Bar */}
      <div className="md:hidden bg-card p-3 rounded-xl border border-line flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-ashoka-blue text-white text-xs font-bold flex items-center justify-center">
            {activeStep + 1}
          </div>
          <div>
            <div className="text-xs font-bold text-ink">
              Step {activeStep + 1} of {steps.length}: {steps[activeStep]?.title}
            </div>
            <div className="text-[11px] text-muted">
              {activeStep === steps.length - 1 ? 'Ready to proceed' : 'Complete all checks'}
            </div>
          </div>
        </div>
        <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full transition-all duration-300"
            style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
