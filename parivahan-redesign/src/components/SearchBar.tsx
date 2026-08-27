import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import type { Service } from '../data/services';
import { useApp } from '../context/AppContext';
import { detectRTOFromNumber } from '../lib/rtoDetector';

interface SearchBarProps {
  id?: string;
  autoFocus?: boolean;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  id = 'hero-search-input',
  autoFocus = false,
  className = ''
}) => {
  const { t, setSelectedState } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-detect RTO from vehicle number query
  const detectedRTO = query.length >= 2 ? detectRTOFromNumber(query) : null;

  // Live filter on title and summary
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
      if (selectedIndex >= 0 && results[selectedIndex]) {
        handleSelectService(results[selectedIndex]);
      } else if (results.length > 0) {
        handleSelectService(results[0]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <label htmlFor={id} className="sr-only">
        Search Parivahan Services
      </label>

      <div className="relative flex items-center shadow-lg rounded-2xl bg-white border-2 border-slate-200 focus-within:border-focus focus-within:ring-4 focus-within:ring-focus/20 transition-all">
        <Search
          className="absolute left-4 w-5 h-5 text-ashoka-blue pointer-events-none"
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen && results.length > 0}
          aria-controls="search-results-list"
          aria-autocomplete="list"
          value={query}
          autoFocus={autoFocus}
          onChange={e => {
            setQuery(e.target.value);
            setIsOpen(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => {
            if (query.trim()) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t('searchPlaceholder')}
          className="w-full pl-12 pr-12 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-ink bg-transparent rounded-2xl focus:outline-none placeholder:text-muted/70"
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
            className="absolute right-3 p-1.5 text-muted hover:text-ink rounded-lg hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-focus"
            aria-label="Clear search input"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Live Dropdown Results */}
      {isOpen && query.trim() !== '' && (
        <div
          id="search-results-list"
          role="listbox"
          className="absolute left-0 right-0 top-full mt-2 z-50 bg-card border border-line rounded-xl shadow-2xl overflow-hidden max-h-[380px] overflow-y-auto animate-fadeIn"
        >
          {detectedRTO && (
            <div className="p-3 bg-blue-50/80 border-b border-blue-200 flex items-center justify-between gap-2">
              <div className="text-xs">
                <span className="font-bold text-ashoka-navy block">
                  Auto-Detected: {detectedRTO.rtoName}
                </span>
                <span className="text-[11px] text-slate-600">
                  State set to {detectedRTO.stateName}. Track RC or transfer ownership.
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
              <div className="px-3 py-1.5 text-[11px] font-bold text-muted uppercase tracking-wider flex items-center justify-between border-b border-line">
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
                    className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-blue-50 text-ashoka-navy'
                        : 'hover:bg-slate-50 text-ink'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm line-clamp-1">
                          {service.title}
                        </span>
                        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-muted">
                          {service.category}
                        </span>
                      </div>
                      <p className="text-xs text-muted line-clamp-1 mt-0.5">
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
            <div className="p-6 text-center text-muted text-xs space-y-1">
              <p className="font-bold text-ink text-sm">No exact services found for "{query}"</p>
              <p>Try searching for keywords like "driving licence", "rc", "challan", "permit", or "puc".</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
