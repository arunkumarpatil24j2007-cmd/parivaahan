import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IdCard, Car, Truck, Search, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CategorySliderToggle: React.FC = () => {
  const { user } = useApp();
  const location = useLocation();

  const categories = [
    { id: 'licence', label: 'Driving Licence', icon: IdCard, to: '/driving-licence' },
    { id: 'vehicle', label: 'Vehicle Registration', icon: Car, to: '/vehicle-registration' },
    { id: 'permit', label: 'Permits & Tax', icon: Truck, to: '/permits-tax' },
    { id: 'track', label: 'Track & Verify', icon: Search, to: '/track-status' },
    ...(user ? [{ id: 'dashboard', label: 'My Dashboard', icon: LayoutDashboard, to: '/dashboard' }] : [])
  ];

  // Find active index based on route
  const getActiveIndexFromPath = () => {
    const path = location.pathname;
    if (path.includes('driving-licence')) return 0;
    if (path.includes('vehicle-registration')) return 1;
    if (path.includes('permits-tax')) return 2;
    if (path.includes('track-status')) return 3;
    if (path.includes('dashboard')) return 4;
    return 0;
  };

  const [activeIndex, setActiveIndex] = useState(getActiveIndexFromPath());
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 4, width: 140, opacity: 0 });
  const tabRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    setActiveIndex(getActiveIndexFromPath());
  }, [location.pathname]);

  const updateIndicator = (index: number) => {
    const targetTab = tabRefs.current[index];
    if (targetTab) {
      setIndicatorStyle({
        left: targetTab.offsetLeft,
        width: targetTab.offsetWidth,
        opacity: 1
      });
    }
  };

  useEffect(() => {
    const target = hoverIndex !== null ? hoverIndex : activeIndex;
    updateIndicator(target);
  }, [hoverIndex, activeIndex, categories.length]);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateIndicator(activeIndex);
    }, 60);
    window.addEventListener('resize', () => updateIndicator(activeIndex));
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', () => updateIndicator(activeIndex));
    };
  }, [activeIndex]);

  return (
    <div className="flex items-center justify-center w-full">
      {/* Clean White Segmented Capsule Pill Track */}
      <div
        className="relative inline-flex items-center p-1 sm:p-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xl overflow-x-auto max-w-full"
        onMouseLeave={() => setHoverIndex(null)}
      >
        {/* Sliding Indicator Pill: Solid Black */}
        <div
          className="absolute top-1 bottom-1 sm:top-1.5 sm:bottom-1.5 rounded-full bg-black shadow-md transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
            opacity: indicatorStyle.opacity
          }}
        />

        {categories.map((cat, idx) => {
          const isIndicatorHere = (hoverIndex !== null ? hoverIndex : activeIndex) === idx;
          const Icon = cat.icon;

          return (
            <Link
              key={cat.id}
              ref={el => {
                tabRefs.current[idx] = el;
              }}
              to={cat.to}
              onMouseEnter={() => {
                setHoverIndex(idx);
                updateIndicator(idx);
              }}
              onClick={() => setActiveIndex(idx)}
              className={`relative z-10 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-black tracking-tight transition-colors duration-200 flex items-center gap-1.5 sm:gap-2 shrink-0 select-none ${
                isIndicatorHere
                  ? 'text-white'
                  : 'text-slate-800 hover:text-black'
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                  isIndicatorHere ? 'text-white' : 'text-slate-700'
                }`}
              />
              <span>{cat.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
