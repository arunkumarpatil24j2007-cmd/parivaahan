import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '../data/services';
import type { Service } from '../data/services';
import { useApp } from '../context/AppContext';
import { detectRTOFromNumber } from '../lib/rtoDetector';

interface HeroSearchWidgetProps {
  id?: string;
  className?: string;
}

export const HeroSearchWidget: React.FC<HeroSearchWidgetProps> = ({
  id = 'hero-search-input',
  className = ''
}) => {
  const { setSelectedState } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-detect RTO from vehicle number query
  const detectedRTO = query.length >= 2 ? detectRTOFromNumber(query) : null;

  // Live filter on title, summary, and category
  const results: Service[] = query.trim()
    ? SERVICES.filter(s => {
        const q = query.toLowerCase();
        return (
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
        );
      }).slice(0, 7)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectService = (service: Service) => {
    setIsOpen(false);
    setQuery('');
    navigate(`/service/${service.id}`);
  };

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (results.length > 0) {
      handleSelectService(results[selectedIndex >= 0 ? selectedIndex : 0]);
    } else if (query.trim()) {
      navigate(`/driving-licence?q=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen && results.length > 0) {
        setIsOpen(true);
        setSelectedIndex(0);
      } else if (results.length > 0) {
        setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : 0));
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : results.length - 1));
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSearchSubmit();
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className={`relative w-full max-w-3xl mx-auto ${className}`}>
      {/* Unified Search & Trust Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden text-left transition-all">
        {/* Search Input Box & Search Button */}
        <form onSubmit={handleSearchSubmit} className="p-3 sm:p-4 flex items-center gap-2">
          <div className="relative flex-1 flex items-center">
            <Search className="w-5 h-5 text-ashoka-blue ml-2 shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              id={id}
              type="text"
              role="combobox"
              aria-expanded={isOpen && results.length > 0}
              aria-controls="search-results-list"
              aria-autocomplete="list"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setIsOpen(true);
                setSelectedIndex(-1);
              }}
              onFocus={() => {
                if (query.trim()) setIsOpen(true);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search any service, enter vehicle number (DL 01 AB 1234), or DL number..."
              className="w-full pl-3 pr-8 py-2.5 sm:py-3.5 text-sm sm:text-base font-semibold text-slate-900 bg-transparent focus:outline-none placeholder:text-slate-400"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setIsOpen(false);
                  inputRef.current?.focus();
                }}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-md"
                aria-label="Clear search input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-6 sm:px-8 py-2.5 sm:py-3.5 rounded-full bg-ashoka-blue hover:bg-ashoka-navy text-white text-xs sm:text-sm font-black tracking-tight flex items-center gap-2 shrink-0 shadow-md hover:shadow-lg transition-all"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </form>

        {/* Bottom Attached Strip: Trust Badges (Green Ribbon like reference image) */}
        <div className="bg-emerald-50/90 border-t border-emerald-100 py-2.5 px-4 sm:px-6 flex items-center justify-between sm:justify-center gap-3 sm:gap-8 flex-wrap text-[11px] sm:text-xs font-bold text-emerald-900">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <span>100% Digital Processing</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <span>Contactless Aadhaar e-KYC</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <span>Rule 139 CMVR Valid</span>
          </div>
        </div>
      </div>

      {/* Live Dropdown Results */}
      {isOpen && query.trim() !== '' && (
        <div
          id="search-results-list"
          role="listbox"
          className="absolute left-0 right-0 top-[102%] z-50 bg-card border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[380px] overflow-y-auto animate-fadeIn"
        >
          {detectedRTO && (
            <div className="p-3 bg-blue-50 border-b border-blue-200 flex items-center justify-between gap-2">
              <div className="text-xs">
                <span className="font-bold text-ashoka-navy block">
                  Auto-Detected: {detectedRTO.rtoName}
                </span>
                <span className="text-[11px] text-slate-600">
                  State set to {detectedRTO.stateName}.
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedState(detectedRTO.stateCode);
                  navigate(`/track-status?tab=vehicle`);
                }}
                className="py-1 px-2.5 rounded-lg bg-ashoka-navy text-white text-[11px] font-bold hover:bg-ashoka-blue shrink-0 shadow-2xs"
              >
                View RC Record
              </button>
            </div>
          )}

          {results.length > 0 ? (
            <div className="p-2 space-y-1">
              <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between border-b border-slate-100">
                <span>Matching Government Services ({results.length})</span>
                <span className="hidden sm:inline text-[10px] font-normal lowercase">Press ↑↓ to navigate, ↵ to select</span>
              </div>
              {results.map((service, index) => {
                const isSelected = selectedIndex === index;
                return (
                  <div
                    key={service.id}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectService(service)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-ashoka-navy'
                        : 'hover:bg-slate-50 text-slate-900'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm line-clamp-1">
                          {service.title}
                        </span>
                        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {service.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {service.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-ashoka-blue text-xs font-bold shrink-0">
                      <span>Start</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center text-slate-500 text-xs space-y-1">
              <p className="font-bold text-slate-900 text-sm">No exact services found for "{query}"</p>
              <p>Try searching for keywords like "driving licence", "rc", "challan", "permit", or "puc".</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
