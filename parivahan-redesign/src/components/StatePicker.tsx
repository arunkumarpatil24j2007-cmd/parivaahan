import React from 'react';
import { STATES } from '../data/states';
import { useApp } from '../context/AppContext';
import { MapPin, ChevronDown, Check } from 'lucide-react';

interface StatePickerProps {
  variant?: 'compact' | 'prominent' | 'inline';
  onStateSelected?: (stateCode: string) => void;
  id?: string;
  label?: string;
  required?: boolean;
}

export const StatePicker: React.FC<StatePickerProps> = ({
  variant = 'compact',
  onStateSelected,
  id = 'state-picker-select',
  label,
  required = false
}) => {
  const { selectedState, setSelectedState, t } = useApp();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedState(val);
    if (onStateSelected) {
      onStateSelected(val);
    }
  };

  if (variant === 'compact') {
    return (
      <div className="relative inline-flex items-center">
        <label htmlFor={id} className="sr-only">
          {label || t('selectState')}
        </label>
        <div className="relative flex items-center">
          <MapPin className="absolute left-2.5 w-4 h-4 text-ashoka-blue pointer-events-none" aria-hidden="true" />
          <select
            id={id}
            value={selectedState}
            onChange={handleChange}
            required={required}
            className="pl-8 pr-8 py-1.5 text-sm font-medium text-ink bg-card border border-line rounded-lg shadow-sm focus:border-focus focus:ring-2 focus:ring-focus focus:outline-none appearance-none hover:bg-slate-50 cursor-pointer max-w-[160px] sm:max-w-[200px] truncate"
            aria-label="Select State or Union Territory"
          >
            <option value="">{t('selectState')}</option>
            {STATES.map(s => (
              <option key={s.code} value={s.code}>
                {s.name} ({s.code})
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 w-4 h-4 text-muted pointer-events-none" aria-hidden="true" />
        </div>
        {selectedState && (
          <span className="sr-only" aria-live="polite">
            Currently selected state: {STATES.find(s => s.code === selectedState)?.name}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`w-full ${variant === 'prominent' ? 'bg-white p-5 rounded-xl2 border border-line shadow-sm' : ''}`}>
      <label htmlFor={id} className="block text-sm font-semibold text-ink mb-1.5">
        {label || t('selectState')} {required && <span className="text-danger">*</span>}
      </label>
      <p className="text-xs text-muted mb-3">
        {t('statePromptSubtitle')}
      </p>
      <div className="relative">
        <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-ashoka-blue pointer-events-none" aria-hidden="true" />
        <select
          id={id}
          value={selectedState}
          onChange={handleChange}
          required={required}
          className="w-full pl-11 pr-10 py-3 text-base font-medium text-ink bg-slate-50 border border-line rounded-xl shadow-inner focus:bg-white focus:border-focus focus:ring-2 focus:ring-focus focus:outline-none appearance-none cursor-pointer hover:border-slate-400 transition"
          aria-required={required}
        >
          <option value="">-- Choose your State or Union Territory --</option>
          {STATES.map(s => (
            <option key={s.code} value={s.code}>
              {s.name} ({s.code})
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none" aria-hidden="true" />
      </div>
      {selectedState && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-green font-medium">
          <Check className="w-4 h-4" aria-hidden="true" />
          <span>Selected state: <strong>{STATES.find(s => s.code === selectedState)?.name}</strong></span>
        </div>
      )}
    </div>
  );
};
